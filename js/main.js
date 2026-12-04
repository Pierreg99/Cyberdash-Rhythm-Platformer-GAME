/**
 * CYBER DASH // MAIN BOOTSTRAPPER & GAME ENGINE
 * Core loop, input routing, state machine, audio sync, and canvas rendering.
 */

import { LEVELS, drawLevelMap } from './levels/level-data.js';
import { Player, BASE_TILE_SIZE } from './engine/player.js';
import { PhysicsEngine } from './engine/physics.js';
import { ParticleSystem } from './engine/particles.js';
import { Camera } from './engine/camera.js';
import { CryoAudioEngine } from './audio/sound-engine.js';
import { LevelEditor, EDITOR_PALETTE } from './levels/editor.js';
import { StorageManager } from './ui/storage.js';
import { MenuManager } from './ui/menu-manager.js';
import { icon as cdIcon } from './ui/icons.js';

const STEP_MS = 1000 / 60;
const MIN_CANVAS_HEIGHT = 540;
const JUMP_KEYS = new Set(['Space', 'ArrowUp', 'KeyW']);

export class CyberDashGame {
    constructor() {
        this.canvas = document.getElementById('render-core');
        this.ctx = this.canvas.getContext('2d');

        this.mode = 'MENU'; // 'MENU', 'PLAYING', 'PAUSED', 'EDITOR', 'EDITOR_PLAY'
        this.activeLevel = LEVELS[0];
        this.isPractice = false;
        this.attempts = 1;
        this.checkpoints = [];
        this.coinsFoundInRun = [false, false, false];

        this.player = new Player();
        this.camera = new Camera();
        this.particles = new ParticleSystem();
        this.soundEngine = new CryoAudioEngine();
        this.editor = new LevelEditor();
        this.menu = new MenuManager(this);

        this.input = { hold: false, tap: false };
        this.jumpInputs = new Set();
        this.groundY = 0;
        this.lastTime = null;
        this.stepBudget = 0;
        this.respawnInMs = 0;
        this.fps = 60;
        this.frameCount = 0;
        this.lastFpsUpdate = 0;

        this.editorPointer = null;
    }

    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
        window.visualViewport?.addEventListener('resize', () => this.resize());
        window.addEventListener('blur', () => this.clearInput());
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) this.handleBackground();
        });
        this.bindTouchControls();
        this.bindInputEvents();
        this.setupEditorPaletteUI();
        this.menu.init();

        // Apply saved garage configuration
        this.player.setCustomization(this.menu.garageConfig);

        this.bindGameControlsUI();

        requestAnimationFrame((t) => this.loop(t));
    }

    resize() {
        const { width, height } = this.canvas.getBoundingClientRect();
        if (width <= 0 || height <= 0) return;

        // Keep enough vertical room for the authored tracks on short landscape screens.
        const h = Math.max(MIN_CANVAS_HEIGHT, Math.round(height));
        const w = Math.round(width * h / height);
        if (w !== this.canvas.width || h !== this.canvas.height || !this.groundY) {
            const groundY = h - Math.max(90, Math.round(h * 0.12));
            const groundShift = groundY - this.groundY;
            if (this.isRunning() || this.mode === 'PAUSED' || this.mode === 'VICTORY') {
                if (this.player.gravityDir !== -1 || this.player.y !== 0) {
                    this.player.y = Math.max(0, this.player.y + groundShift);
                }
                for (const cp of this.checkpoints) {
                    if (cp.gravityDir !== -1 || cp.y !== 0) cp.y = Math.max(0, cp.y + groundShift);
                }
                this.player.trails.length = 0;
                this.particles.reset();
            }
            this.canvas.width = w;
            this.canvas.height = h;
            this.groundY = groundY;
            this.camera.init(w, h, groundY);
        }
        this.updateTouchControls();
    }

    isRunning() {
        return this.mode === 'PLAYING' || this.mode === 'EDITOR_PLAY';
    }

    updateTouchControls() {
        const el = document.getElementById('touch-controls');
        const show = this.isRunning() && window.matchMedia('(any-pointer: coarse), (hover: none)').matches;
        el.classList.toggle('hidden', !show);
        el.setAttribute('aria-hidden', String(!show));
    }

    pressJump(source) {
        if (!this.isRunning() || this.jumpInputs.has(source)) return false;
        this.jumpInputs.add(source);
        this.input.hold = true;
        this.input.tap = true;
        StorageManager.incrementStat('totalJumps', 1);
        return true;
    }

    releaseJump(source) {
        this.jumpInputs.delete(source);
        this.input.hold = this.jumpInputs.size > 0;
    }

    clearInput() {
        this.jumpInputs.clear();
        this.input.hold = false;
        this.input.tap = false;
        this.editorPointer = null;
        document.getElementById('touch-jump').classList.remove('is-active');
    }

    handleBackground() {
        this.clearInput();
        this.lastTime = null;
        if (this.isRunning()) this.togglePause();
    }

    handleBack() {
        const profile = document.getElementById('oauth-modal');
        if (!profile.classList.contains('hidden')) profile.classList.add('hidden');
        else if (this.mode === 'EDITOR_PLAY') this.returnToEditorFromPlay();
        else if (this.mode === 'PLAYING' || this.mode === 'PAUSED') this.togglePause();
        else if (this.mode === 'EDITOR') document.getElementById('btn-editor-exit').click();
        else if (this.mode === 'VICTORY') document.getElementById('btn-victory-hub').click();
        else if (this.menu.currentTab !== 'levels') this.menu.switchTab('levels');
        else return false;
        return true;
    }

    bindTouchControls() {
        const btn = document.getElementById('touch-jump');
        btn.addEventListener('pointerdown', e => {
            if (!e.isPrimary || e.button !== 0 || !this.pressJump(e.pointerId)) return;
            e.preventDefault();
            btn.setPointerCapture(e.pointerId);
            btn.classList.add('is-active');
        });
        const release = e => {
            if (!e.isPrimary) return;
            this.releaseJump(e.pointerId);
            btn.classList.remove('is-active');
        };
        for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
            btn.addEventListener(event, release);
        }
        // Keyboard and assistive activation of the visible button produce a click without a press.
        btn.addEventListener('click', e => {
            if (e.detail === 0 && this.pressJump('jump-button')) this.releaseJump('jump-button');
        });
    }

    canvasPoint(event) {
        const rect = this.canvas.getBoundingClientRect();
        return {
            x: (event.clientX - rect.left) * this.canvas.width / rect.width,
            y: (event.clientY - rect.top) * this.canvas.height / rect.height
        };
    }

    bindInputEvents() {
        window.addEventListener('keydown', e => {
            if (e.repeat || !JUMP_KEYS.has(e.code) || e.target.closest?.('button, input, select, textarea')) return;
            if (this.pressJump(e.code)) e.preventDefault();
        });
        window.addEventListener('keyup', e => {
            if (JUMP_KEYS.has(e.code)) this.releaseJump(e.code);
        });

        this.canvas.addEventListener('pointerdown', e => {
            if (this.mode === 'EDITOR' && !this.editorPointer && (e.button === 0 || e.button === 2)) {
                const { x, y } = this.canvasPoint(e);
                this.editorPointer = { id: e.pointerId, x, erase: e.button === 2 };
                this.canvas.setPointerCapture(e.pointerId);
                if (this.editor.tool !== 'pan') this.editor.handleGridClick(x, y, this.groundY, e.button === 2);
            } else if (e.button === 0 && this.pressJump(e.pointerId)) {
                this.canvas.setPointerCapture(e.pointerId);
            }
        });

        this.canvas.addEventListener('pointermove', e => {
            if (this.mode !== 'EDITOR' || this.editorPointer?.id !== e.pointerId) return;
            const { x, y } = this.canvasPoint(e);
            if (this.editor.tool === 'pan') {
                this.editor.camX = Math.max(0, this.editor.camX + this.editorPointer.x - x);
                this.editorPointer.x = x;
            } else if (x >= 0 && x < this.canvas.width && y >= 0 && y < this.canvas.height) {
                this.editor.handleGridClick(x, y, this.groundY, this.editorPointer.erase);
            }
        });

        for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
            this.canvas.addEventListener(event, e => {
                if (this.editorPointer?.id === e.pointerId) this.editorPointer = null;
                this.releaseJump(e.pointerId);
            });
        }

        this.canvas.addEventListener('contextmenu', (e) => {
            if (this.mode === 'EDITOR') e.preventDefault();
        });

        // Editor Camera Pan (Wheel)
        this.canvas.addEventListener('wheel', (e) => {
            if (this.mode === 'EDITOR') {
                e.preventDefault();
                this.editor.camX = Math.max(0, this.editor.camX + e.deltaY * 0.8 + e.deltaX * 0.8);
            }
        }, { passive: false });

        // Hotkeys
        window.addEventListener('keydown', (e) => {
            if (e.repeat || e.target.closest?.('input, textarea, select')) return;
            if (e.code === 'Escape') {
                if (this.mode === 'PLAYING') this.togglePause();
                else if (this.mode === 'PAUSED') this.togglePause();
                else if (this.mode === 'EDITOR_PLAY') this.returnToEditorFromPlay();
            }

            // Pause Modal Hotkeys
            if (this.mode === 'PAUSED') {
                if (e.code === 'KeyR') document.getElementById('btn-pause-restart').click();
                else if (e.code === 'KeyP' && this.pausedMode === 'PLAYING') {
                    document.getElementById('btn-pause-practice').click();
                } else if (e.code === 'KeyH' || e.code === 'KeyB') {
                    document.getElementById('btn-pause-exit').click();
                }
            }

            if (e.code === 'KeyZ' && this.isPractice && this.mode === 'PLAYING') {
                this.setCheckpoint();
            }
            if (e.code === 'KeyX' && this.isPractice && this.mode === 'PLAYING') {
                this.removeCheckpoint();
            }
        });
    }

    bindGameControlsUI() {
        for (const [id, practice] of [['btn-hub-play', false], ['btn-hub-practice', true]]) {
            document.getElementById(id).onclick = () => {
                const levels = [...LEVELS, ...StorageManager.getCustomLevels()];
                this.startLevel(levels[this.menu.selectedLevelIndex] || LEVELS[0], practice);
            };
        }

        // HUD Pause
        const pauseBtn = document.getElementById('btn-in-game-pause');
        if (pauseBtn) pauseBtn.onclick = () => this.togglePause();

        // Pause Modal Actions
        const resumeBtn = document.getElementById('btn-pause-resume');
        if (resumeBtn) resumeBtn.onclick = () => this.togglePause();

        const restartBtn = document.getElementById('btn-pause-restart');
        if (restartBtn) {
            restartBtn.onclick = () => {
                this.togglePause();
                this.attempts++;
                StorageManager.incrementStat('totalAttempts', 1);
                this.resetRun();
            };
        }

        const pracToggleBtn = document.getElementById('btn-pause-practice');
        if (pracToggleBtn) {
            pracToggleBtn.onclick = () => {
                this.isPractice = !this.isPractice;
                const pracHud = document.getElementById('practice-hud');
                if (pracHud) {
                    if (this.isPractice) pracHud.classList.remove('hidden');
                    else pracHud.classList.add('hidden');
                }
                const txt = document.getElementById('pause-practice-txt');
                if (txt) txt.innerText = this.isPractice ? 'DISABLE PRACTICE MODE' : 'ENABLE PRACTICE MODE';
            };
        }

        const exitBtn = document.getElementById('btn-pause-exit');
        if (exitBtn) exitBtn.onclick = () => {
            if (this.pausedMode === 'EDITOR_PLAY') this.returnToEditorFromPlay();
            else this.returnToMenu();
        };

        // Practice HUD Actions
        const cpAddBtn = document.getElementById('btn-cp-add');
        if (cpAddBtn) cpAddBtn.onclick = () => this.setCheckpoint();

        const cpDelBtn = document.getElementById('btn-cp-del');
        if (cpDelBtn) cpDelBtn.onclick = () => this.removeCheckpoint();

        // Victory Modal Buttons
        const nextLvlBtn = document.getElementById('btn-victory-next');
        if (nextLvlBtn) {
            nextLvlBtn.onclick = () => {
                this.menu.hideVictoryScreen();
                const total = LEVELS.length;
                const nextIdx = (this.activeLevel.id % total);
                this.startLevel(LEVELS[nextIdx], false);
            };
        }

        const returnHubBtn = document.getElementById('btn-victory-hub');
        if (returnHubBtn) {
            returnHubBtn.onclick = () => {
                this.menu.hideVictoryScreen();
                this.returnToMenu();
            };
        }
    }

    setupEditorPaletteUI() {
        const container = document.getElementById('editor-palette-grid');
        if (!container) return;

        container.innerHTML = '';
        EDITOR_PALETTE.forEach(item => {
            const btn = document.createElement('button');
            btn.className = `p-2 rounded-lg text-xs font-bold font-mono flex items-center gap-1.5 border transition-all ${
                this.editor.selectedType === item.type
                    ? 'bg-cyan/20 border-cyan text-white shadow-[0_0_10px_#00f0ff]'
                    : 'bg-panel/80 border-gray-800 text-gray-400 hover:border-cyan/40'
            }`;
            btn.innerHTML = `${cdIcon(item.icon, { size: 16 })} <span>${item.name}</span>`;
            btn.onclick = () => {
                this.editor.selectedType = item.type;
                this.selectEditorTool('place');
                this.setupEditorPaletteUI();
            };
            container.appendChild(btn);
        });

        for (const tool of ['place', 'erase', 'pan']) {
            document.getElementById(`btn-tool-${tool}`).onclick = () => this.selectEditorTool(tool);
        }
        this.selectEditorTool(this.editor.tool);

        const btnTest = document.getElementById('btn-editor-test');
        if (btnTest) {
            btnTest.onclick = () => {
                this.startEditorTestPlay();
            };
        }

        const btnSave = document.getElementById('btn-editor-save');
        if (btnSave) {
            btnSave.onclick = () => {
                const nameInput = document.getElementById('editor-lvl-name');
                if (nameInput && nameInput.value) this.editor.level.name = nameInput.value;

                const lenInput = document.getElementById('editor-lvl-len');
                if (lenInput) this.editor.level.length = parseInt(lenInput.value, 10) || 200;

                this.editor.saveToStorage();
                alert('Level successfully saved to Cyber Databank!');
            };
        }

        const btnExitEditor = document.getElementById('btn-editor-exit');
        if (btnExitEditor) {
            btnExitEditor.onclick = () => {
                document.getElementById('editor-ui-overlay')?.classList.add('hidden');
                this.returnToMenu();
                this.menu.switchTab('editor');
            };
        }

        const btnExport = document.getElementById('btn-editor-export');
        if (btnExport) {
            btnExport.onclick = () => {
                const json = this.editor.exportJSON();
                if (!navigator.clipboard) {
                    prompt('Level JSON:', json);
                    return;
                }
                navigator.clipboard.writeText(json).then(() => {
                    alert('Level JSON copied to clipboard!');
                }).catch(() => prompt('Level JSON:', json));
            };
        }
    }

    selectEditorTool(tool) {
        this.editor.tool = tool;
        for (const name of ['place', 'erase', 'pan']) {
            const button = document.getElementById(`btn-tool-${name}`);
            button.classList.toggle('selected', name === tool);
            button.setAttribute('aria-pressed', String(name === tool));
        }
    }

    openEditor(levelObj = null) {
        this.clearInput();
        this.mode = 'EDITOR';
        this.updateTouchControls();
        this.editor.initLevel(levelObj);

        // Hide Menu & HUD
        document.getElementById('menu-layer')?.classList.add('hidden');
        document.getElementById('hud-layer')?.classList.add('hidden');
        document.getElementById('pause-layer')?.classList.add('hidden');
        document.getElementById('practice-hud')?.classList.add('hidden');

        // Show Editor Overlay
        const overlay = document.getElementById('editor-ui-overlay');
        if (overlay) overlay.classList.remove('hidden');

        const nameInput = document.getElementById('editor-lvl-name');
        if (nameInput) nameInput.value = this.editor.level.name;

        const lenInput = document.getElementById('editor-lvl-len');
        if (lenInput) lenInput.value = this.editor.level.length;

        this.setupEditorPaletteUI();
    }

    startEditorTestPlay() {
        this.startLevel(this.editor.level, true, 'EDITOR_PLAY');
    }

    returnToEditorFromPlay() {
        this.soundEngine.stop();
        this.clearInput();
        this.mode = 'EDITOR';
        this.updateTouchControls();
        for (const id of ['hud-layer', 'pause-layer', 'freeze-vignette', 'btn-editor-return-hud']) {
            document.getElementById(id).classList.add('hidden');
        }
        document.getElementById('editor-ui-overlay').classList.remove('hidden');
    }

    startLevel(level, isPracticeMode = false, mode = 'PLAYING') {
        this.activeLevel = level;
        this.isPractice = isPracticeMode;
        this.attempts = 1;
        this.checkpoints = [];
        this.coinsFoundInRun = [false, false, false];
        this.mode = mode;
        this.updateTouchControls();

        if (mode === 'PLAYING') StorageManager.incrementStat('totalAttempts', 1);

        // Hide all modals & menu immediately and show HUD
        const menuLayer = document.getElementById('menu-layer');
        if (menuLayer) {
            menuLayer.classList.add('hidden');
            menuLayer.style.opacity = '0';
            menuLayer.style.pointerEvents = 'none';
        }

        document.getElementById('editor-ui-overlay').classList.add('hidden');
        document.getElementById('victory-modal')?.classList.add('hidden');
        document.getElementById('pause-layer')?.classList.add('hidden');

        const hudLayer = document.getElementById('hud-layer');
        if (hudLayer) hudLayer.classList.remove('hidden');

        const lvlNameEl = document.getElementById('hud-level-name');
        if (lvlNameEl) lvlNameEl.innerText = level.name;

        const lvlSubEl = document.getElementById('hud-level-subtitle');
        if (lvlSubEl) {
            // Screenshot format: "LEVEL 03 - TIER 02" (per-tier index + star tier)
            const tierOrder = { EASY: [], HARD: [], OMEGA: [], CRYO: [] };
            for (const L of LEVELS) {
                if (tierOrder[L.tier]) tierOrder[L.tier].push(L.id);
            }
            const tierList = tierOrder[level.tier] || [];
            const perTierIdx = Math.max(1, tierList.indexOf(level.id) + 1);
            const lvlNum = String(perTierIdx).padStart(2, '0');
            const tierNum = String(Math.min(5, Math.max(1, level.stars || 1))).padStart(2, '0');
            lvlSubEl.innerText = `LEVEL ${lvlNum} - TIER ${tierNum}`;
        }

        const tierLblEl = document.getElementById('hud-tier-label');
        if (tierLblEl) tierLblEl.innerText = `${level.tier || 'SECTOR'} TIER`;

        // Ambient frost vignette for CRYO levels (Screenshot 2)
        const freezeVignetteInit = document.getElementById('freeze-vignette');
        if (freezeVignetteInit) {
            if (level.tier === 'CRYO') {
                freezeVignetteInit.classList.remove('hidden');
                freezeVignetteInit.classList.add('cryo-ambient');
                freezeVignetteInit.classList.remove('frozen-active');
            } else {
                freezeVignetteInit.classList.add('hidden');
                freezeVignetteInit.classList.remove('cryo-ambient', 'frozen-active');
            }
        }

        document.getElementById('btn-editor-return-hud').classList.toggle('hidden', mode !== 'EDITOR_PLAY');
        const attemptEl = document.getElementById('attempt-counter');
        if (attemptEl) attemptEl.innerText = `ATTEMPT 1`;

        if (isPracticeMode && mode === 'PLAYING') {
            document.getElementById('practice-hud')?.classList.remove('hidden');
        } else {
            document.getElementById('practice-hud')?.classList.add('hidden');
        }

        try {
            this.soundEngine.start(level.audioTrack);
        } catch (e) {
            console.warn('Audio start delayed until user interaction:', e);
        }
        this.resetRun();
    }

    togglePause() {
        if (this.isRunning()) {
            this.pausedMode = this.mode;
            this.mode = 'PAUSED';
            this.clearInput();
            this.stepBudget = 0;
            this.updateTouchControls();
            const pauseLayer = document.getElementById('pause-layer');
            if (pauseLayer) {
                pauseLayer.classList.remove('hidden');
                const editing = this.pausedMode === 'EDITOR_PLAY';
                document.getElementById('btn-pause-practice').classList.toggle('hidden', editing);
                document.getElementById('pause-exit-label').textContent = editing ? 'RETURN TO LAB' : 'RETURN TO SECTOR MATRIX';

                // Populate Level Information
                const lvlNameEl = document.getElementById('pause-lvl-name');
                if (lvlNameEl && this.activeLevel) lvlNameEl.innerText = this.activeLevel.name;

                const lvlTierEl = document.getElementById('pause-lvl-tier');
                if (lvlTierEl && this.activeLevel) lvlTierEl.innerText = `${this.activeLevel.tier || 'SECTOR'} TIER`;

                const attemptEl = document.getElementById('pause-attempt-val');
                if (attemptEl) attemptEl.innerText = `ATTEMPT ${this.attempts}`;

                const progressEl = document.getElementById('pause-progress-val');
                if (progressEl && this.activeLevel) {
                    const totalPx = this.activeLevel.length * BASE_TILE_SIZE;
                    const pct = Math.floor((this.player.x / totalPx) * 100);
                    progressEl.innerText = `${Math.max(0, Math.min(100, pct))}%`;
                }

                const pracTxt = document.getElementById('pause-practice-txt');
                if (pracTxt) pracTxt.innerText = this.isPractice ? 'DISABLE PRACTICE MODE' : 'ENABLE PRACTICE MODE';
            }
            this.soundEngine.pause();
        } else if (this.mode === 'PAUSED') {
            this.mode = this.pausedMode;
            this.lastTime = null;
            this.updateTouchControls();
            document.getElementById('pause-layer')?.classList.add('hidden');
            this.soundEngine.resume();
        }
    }

    returnToMenu() {
        this.clearInput();
        if (this.soundEngine) this.soundEngine.stop();
        this.mode = 'MENU';
        this.updateTouchControls();
        document.getElementById('pause-layer')?.classList.add('hidden');
        document.getElementById('hud-layer')?.classList.add('hidden');
        document.getElementById('practice-hud')?.classList.add('hidden');
        document.getElementById('editor-ui-overlay')?.classList.add('hidden');
        const fv = document.getElementById('freeze-vignette');
        if (fv) {
            fv.classList.add('hidden');
            fv.classList.remove('cryo-ambient', 'frozen-active');
        }

        const menuLayer = document.getElementById('menu-layer');
        if (menuLayer) {
            menuLayer.classList.remove('hidden');
            menuLayer.style.opacity = '1';
            menuLayer.style.pointerEvents = 'auto';
        }
        this.menu.updateLevelSelectUI();
    }

    setCheckpoint() {
        if (this.player.dead) return;
        this.checkpoints.push({
            x: this.player.x,
            y: this.player.y,
            vy: this.player.vy,
            form: this.player.form,
            gravityDir: this.player.gravityDir,
            isMini: this.player.isMini,
            speedMult: this.player.speedMult
        });
        this.soundEngine.playSFX('orb');

        // Visual flash feedback
        const flash = document.createElement('div');
        flash.className = 'absolute inset-0 bg-bio opacity-25 pointer-events-none z-50 transition-opacity duration-300';
        document.body.appendChild(flash);
        setTimeout(() => flash.remove(), 250);
    }

    removeCheckpoint() {
        if (this.checkpoints.length > 0) {
            this.checkpoints.pop();
            this.soundEngine.playSFX('crash');
        }
    }

    handleDeath() {
        if (this.player.dead) return;
        this.player.dead = true;

        this.soundEngine.playSFX('crash');

        // CRYO levels get ice shatter; normal levels get red explosion
        if (this.activeLevel && this.activeLevel.tier === 'CRYO') {
            this.particles.emitDeathIce(
                this.player.x + this.player.s / 2,
                this.player.y + this.player.s / 2
            );
        } else {
            this.particles.emitExplosion(
                this.player.x + this.player.s / 2,
                this.player.y + this.player.s / 2,
                '#ff003c'
            );
        }
        this.camera.shake(20, 300);

        StorageManager.incrementStat('totalCrashes', 1);

        this.respawnInMs = 500;
    }

    respawn() {
        if (this.isPractice && this.checkpoints.length > 0) {
            const cp = this.checkpoints[this.checkpoints.length - 1];
            this.player.x = cp.x;
            this.player.y = cp.y;
            this.player.vy = 0;
            this.player.form = cp.form;
            this.player.gravityDir = cp.gravityDir;
            this.player.isMini = cp.isMini;
            this.player.s = cp.isMini ? this.player.baseSize * 0.65 : this.player.baseSize;
            this.player.setSpeed(cp.speedMult);
            this.player.dead = false;
            this.player.frozen = false;
            this.player.freezeTimer = 0;
            this.clearInput();
        } else {
            this.attempts++;
            StorageManager.incrementStat('totalAttempts', 1);
            const attemptEl = document.getElementById('attempt-counter');
            if (attemptEl) attemptEl.innerText = `ATTEMPT ${this.attempts}`;
            this.resetRun();
        }
    }

    resetRun() {
        this.player.reset();
        this.player.setCustomization(this.menu.garageConfig);
        this.player.y = this.groundY - this.player.s;
        this.player.grounded = true;
        this.player.dead = false;
        this.player.frozen = false;
        this.player.freezeTimer = 0;
        this.particles.reset();
        this.camera.x = 0;
        this.camera.shakeTime = 0;
        this.respawnInMs = 0;
        this.stepBudget = 0;
        this.clearInput();

        const progFill = document.getElementById('progress-fill');
        if (progFill) progFill.style.width = '0%';
        const progPct = document.getElementById('progress-pct');
        if (progPct) progPct.innerText = '0%';
    }

    handleCoinCollect(coinIndex, x, y) {
        if (!this.coinsFoundInRun[coinIndex]) {
            this.coinsFoundInRun[coinIndex] = true;
            this.soundEngine.playSFX('coin');
            this.particles.emitCoinCollect(x, y);

            if (!this.isPractice && typeof this.activeLevel.id === 'number') {
                StorageManager.collectCoin(this.activeLevel.id, coinIndex);
            }
        }
    }

    handleLevelComplete() {
        if (this.mode === 'VICTORY') return;
        if (this.mode === 'EDITOR_PLAY') {
            this.returnToEditorFromPlay();
            alert('TEST RUN COMPLETE!');
            return;
        }
        this.mode = 'VICTORY';
        this.clearInput();
        this.updateTouchControls();

        this.soundEngine.stop();
        this.soundEngine.playSFX('victory');

        if (!this.isPractice && typeof this.activeLevel.id === 'number') {
            StorageManager.setBestScore(this.activeLevel.id, 100);
        }

        // Hide in-game HUD layers
        document.getElementById('hud-layer')?.classList.add('hidden');
        document.getElementById('practice-hud')?.classList.add('hidden');
        document.getElementById('pause-layer')?.classList.add('hidden');

        document.getElementById('btn-victory-next').classList.toggle('hidden', typeof this.activeLevel.id !== 'number');
        this.menu.showVictoryScreen(this.activeLevel, this.attempts, this.coinsFoundInRun);
    }

    updateEqualizerUI() {
        const visualData = this.soundEngine.getVisualizerData();
        const eqBars = document.querySelectorAll('.eq-bar');
        eqBars.forEach((bar, idx) => {
            const val = visualData[idx] || 0;
            const h = Math.max(4, (val / 255) * 24);
            bar.style.height = `${h}px`;
        });
    }

    updateRun(deltaMs) {
        this.camera.update(this.player.x, deltaMs);
        if (this.player.dead) {
            this.respawnInMs -= deltaMs;
            if (this.respawnInMs <= 0) this.respawn();
            return;
        }

        this.player.update(this.input, this.soundEngine);

        // Speed warp particles
        if (this.player.speedMult > 1.0) {
            this.particles.emitSpeedWarp(this.camera.x, this.player.y, this.player.speedMult, this.canvas.width, this.canvas.height);
        }

        // Physics Collision
        PhysicsEngine.check(
            this.player,
            this.activeLevel.data,
            this.groundY,
            this.input,
            this.soundEngine,
            this.particles,
            (coinIdx, cx, cy) => this.handleCoinCollect(coinIdx, cx, cy),
            () => this.handleDeath()
        );
        this.input.tap = false;

        // ── Freeze / CRYO Frost HUD Overlay ─────────────────────────────
        const freezeVignette = document.getElementById('freeze-vignette');
        const freezeBadge = document.getElementById('freeze-hud-badge');
        const isCryoLevel = this.activeLevel && this.activeLevel.tier === 'CRYO';
        const isFrozen = this.player.frozen && this.player.freezeTimer > 0;
        if (freezeVignette) {
            if (isCryoLevel || isFrozen) {
                freezeVignette.classList.remove('hidden');
                freezeVignette.classList.toggle('cryo-ambient', isCryoLevel);
                freezeVignette.classList.toggle('frozen-active', isFrozen);
            } else {
                freezeVignette.classList.add('hidden');
                freezeVignette.classList.remove('cryo-ambient', 'frozen-active');
            }
        }
        if (freezeBadge) {
            if (isFrozen) freezeBadge.classList.remove('hidden');
            else freezeBadge.classList.add('hidden');
        }

        // Emit passive frost particles when frozen and running
        if (this.player.frozen && this.player.freezeTimer % 8 === 0) {
            this.particles.emitFrostRing(
                this.player.x + this.player.s / 2,
                this.player.y + this.player.s / 2
            );
        }

        // Dynamic In-Game Score & Combo (Screenshot 2)
        const scoreEl = document.getElementById('hud-score-val');
        if (scoreEl) scoreEl.innerText = Math.floor(this.player.x * 2.5);

        const comboEl = document.getElementById('hud-combo-val');
        if (comboEl) {
            const comboCount = Math.min(32, Math.max(1, Math.floor(this.player.x / 350) + 1));
            comboEl.innerText = `${comboCount}x`;
        }

        // Progress % Logic
        const totalPx = this.activeLevel.length * BASE_TILE_SIZE;
        let pct = Math.floor((this.player.x / totalPx) * 100);
        pct = Math.max(0, Math.min(100, pct));

        const progFill = document.getElementById('progress-fill');
        if (progFill) progFill.style.width = `${pct}%`;

        const progPct = document.getElementById('progress-pct');
        if (progPct) progPct.innerText = `${pct}%`;

        const timelinePlayer = document.getElementById('hud-timeline-player');
        if (timelinePlayer) timelinePlayer.style.left = `${pct}%`;

        if (!this.isPractice && typeof this.activeLevel.id === 'number') {
            StorageManager.setBestScore(this.activeLevel.id, pct);
        }

        // Victory Trigger
        if (pct >= 100) {
            this.handleLevelComplete();
        }
    }

    loop(timestamp) {
        const deltaMs = this.lastTime === null ? 0 : Math.min(timestamp - this.lastTime, 100);
        this.lastTime = timestamp;

        // FPS calculation
        this.frameCount++;
        if (timestamp - this.lastFpsUpdate >= 1000) {
            this.fps = this.frameCount;
            this.frameCount = 0;
            this.lastFpsUpdate = timestamp;
            const fpsEl = document.getElementById('fps-counter');
            if (fpsEl) fpsEl.innerText = `${this.fps} FPS`;
        }

        this.updateEqualizerUI();

        // 1. EDITOR MODE RENDERING
        if (this.mode === 'EDITOR') {
            this.editor.render(this.ctx, this.groundY);
        }

        // 2. PLAYING / PAUSED / VICTORY MODE
        else if (this.mode === 'PLAYING' || this.mode === 'PAUSED' || this.mode === 'EDITOR_PLAY' || this.mode === 'VICTORY') {
            if (this.isRunning()) {
                this.stepBudget += deltaMs;
                while (this.stepBudget >= STEP_MS && this.isRunning()) {
                    this.stepBudget -= STEP_MS;
                    this.updateRun(STEP_MS);
                }
            }

            // Draw Parallax Horizon & Grid
            this.camera.drawBackground(this.ctx, this.activeLevel, this.soundEngine.visualPulse);
            this.soundEngine.visualPulse *= 0.9;

            // Draw Level Blocks & Hazards
            drawLevelMap(this.ctx, this.activeLevel.data, this.camera.x, this.groundY, this.activeLevel.color);

            // Draw Player & Particles
            this.player.draw(this.ctx, this.camera.x, this.activeLevel.color);
            this.particles.updateAndDraw(this.ctx, this.camera.x, this.canvas.width, this.canvas.height);
        }

        // 3. MENU MODE BACKGROUND
        else if (this.mode === 'MENU') {
            this.camera.x += 1.5 * deltaMs / STEP_MS;
            const previewLevel = LEVELS[this.menu.selectedLevelIndex] || LEVELS[0];
            this.camera.drawBackground(this.ctx, previewLevel, this.soundEngine.visualPulse);
            this.soundEngine.visualPulse *= 0.9;
        }

        requestAnimationFrame((t) => this.loop(t));
    }
}

// Instantiate and boot on DOM load
window.addEventListener('DOMContentLoaded', () => {
    const game = new CyberDashGame();
    game.init();
    window.__cyberGame = game;
});
