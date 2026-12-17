# CHANGELOG — CYBER DASH

## [2.2.0] — 2026-12-17 — MOBILE & TABLET PASS

### Fixed
- **Sharp on high-DPI screens:** the canvas used to render at CSS pixels (or less), so phones and tablets with 2–3× displays showed a blurry, upscaled game. It now renders at device resolution, capped at 2× (1.5× on devices with ≤4 CPU cores or ≤3 GB RAM) and at 2560×1440 backing pixels. If a run stays under 45 FPS for 3 s, the resolution drops a step (never below 1×). Gameplay coordinates are unchanged.
- **Effects at the same speed on every screen:** particles, rings, speed lines, floating texts, player trails and the audio pulse advanced once per drawn frame, so they ran twice as fast on 120 Hz phones/iPads and half speed at 30 FPS. They now advance per 60 Hz step like the physics already did.
- **Multi-touch:** a second finger on the JUMP button was ignored (only the primary pointer counted). Each finger is now tracked.
- **Long-press:** no context menu / iOS callout during a run; no pull-to-refresh or rubber-band scrolling; no text-size inflation.
- **Audio unlock:** Web Audio is created/resumed on the first touch, click or key (iOS Safari, Android WebView), without un-pausing a paused run.

### Added
- **Phone portrait:** when a run starts or the phone turns upright mid-run, the run pauses and a "Rotate to landscape" hint appears (the upright view shows too little track ahead). "Play upright anyway" dismisses it for that run. Tablets in portrait are wide enough and play normally.
- **Touch layout:** on short landscape phones the JUMP button is 64 px, lower and see-through so incoming obstacles at the right edge stay visible (the whole screen still jumps). On tablets it is 112 px. The bottom HUD row keeps clear of the button.
- **Tablet portrait menu:** two wide sector cards per row instead of four truncated ones; store/character/achievement lists use more of a tall screen.
- **Android wrapper:** WebView text zoom fixed at 100 % (system font size no longer breaks the layout), media playback without an extra gesture, explicit hardware acceleration, resizable activity, and no WebView restart on density/UI-mode/keyboard changes.
- Web app meta tags for home-screen fullscreen (iOS/Android); theme colour matches the dark background.

### Changed
- Version 2.1.0 → 2.2.0, Android `versionCode` 3. The APK is signed with the same debug key as 2.1.0, so it installs over 2.1.0.

## [2.1.0] — 2026-12-17 — MULTIPLATFORM RELEASE

### Added
- Desktop builds with Electron 44.5.0 / electron-builder 26.15.3: Windows x64 (NSIS setup + portable) and Linux x64 (AppImage + .deb). The game is served from a private `cyberdash://` scheme; no local server, no network access needed, navigation outside the game is blocked (`desktop/`, `scripts/stage-desktop.mjs`, `electron-builder.yml`).
- npm scripts `desktop:stage`, `desktop:dev`, `desktop:linux`, `desktop:windows`, `android:debug`.

### Changed
- Android packaging from branch `android-apk-v2.0.4` (native WebView wrapper, offline Tailwind CSS, touch/pause fixes) merged into the release line; Android `versionCode` 2.
- Version 2.0.4 → 2.1.0 (`package.json`, `VERSION`, `build.js`, UI pill).

### Known limits
- Android APK is debug-signed (new debug key → uninstall v2.0.4 first). Windows builds are unsigned and untested on Windows. No physical-device test.

## [2.0.4] — 2026-09-29

### Mobile / responsive
- Viewport `viewport-fit=cover`, safe-area insets on menu/HUD, `100dvh` layout, no horizontal overflow
- Flexible Sector Matrix / top bar / nav tabs (horizontal scroll on small screens)
- Readable 44px tap targets; canvas scales with visualViewport
- Coarse-pointer JUMP touch control during play

### Custom icons (no emoji)
- New `js/ui/icons.js` gameplay SVG set (cube, bits, orbs, cryo, editor objects, pilots)
- Replaced emoji/generic icons across menus, store, pass, achievements, editor palette, HUD chips
- Static SVG pack under `docs/images/icons/` for docs/marketing parity


All notable changes to this project are documented here.
Format based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [2.0.3] — 2026-09-29 — VISUAL PARITY SCREENSHOTS

### Changed
- **Marketing images** (`docs/images/*`) replaced with **live captures** from the running build (1376×768): Sector Matrix hub, CRYO GENESIS gameplay, EASY cover, splash.
- **Icons** (`icon-512.png`, `icon-192.png`) match player cube palette (`#00f0ff` / `#ffd700`).
- README embeds now show real UI/HUD/gameplay (no concept-art placeholders); CRYO level names corrected to CRYO GENESIS / GLACIER PATH / ICE CACHE / CRYO CHAMBER.
- `index.html` / `dist`: favicon + Open Graph meta pointing at live banner; UI version pill → **v2.0.3**.
- `build.js` copies `docs/images` into `dist` as binary (Pages/OG ready).

---

## [2.0.2] — 2026-09-06 — SHIP-COMPLETE / UI ALIGNMENT

### Fixed
- **Sector Matrix + CRYO visuals** aligned to reference screenshots (pause hub, level-complete sequence, HUD/victory modal).
- **VERSION file** synced (was stuck at `2.0.0` while package/UI showed `2.0.1`).

### Changed
- Version badges → **2.0.2**; ship-complete docs pass for progress-track 100%.

---

## [2.0.1] — 2026-08-27 — VECTOR ASSET & ENGINE STABILITY PATCH

### Fixed
- **Level Load Reliability**: Resolved missing `getOAuthProfile` helper in `StorageManager`, preventing script interruption on game boot and guaranteeing instantaneous level loading.
- **Immediate Layer Transition**: Refactored `startLevel` to instantly hide `menu-layer` and release pointer events, eliminating UI lock-up when launching sectors.
- **Audio Autoplay Safety**: Wrapped audio context activation in a resilient try-catch handler to prevent browser audio policy rejections from blocking gameplay.
- **Progression Loop Scope**: Updated `approveAllLevelsAndTrophies` and `resetAllProgression` to encompass all 16 sectors.

### Changed
- **Pure Vector Asset Overhaul**: Replaced all raw unicode emojis with crisp inline SVG vector assets and procedural canvas geometry:
  - Procedural 6-branched crystalline snowflake vectors with branch spurs in `camera.js`.
  - Dual-rotating vector snowflakes for `FREEZE_ZONE` in `level-data.js`.
  - Inline glowing vector SVG icons for all tiers (EASY, HARD, OMEGA, CRYO, CUSTOM) in `menu-manager.js`.
  - Glowing gold vector stars and diamond/hexagonal crystal SVGs in level matrix and victory screens.
  - Lucide-style navigation SVGs across the entire top app bar in `index.html`.

---

## [2.0.0] — 2026-08-27 — THE CRYO UPDATE


### Added
- **CRYO Tier** — 4 brand-new ice-themed levels:
  - `CRYO GENESIS` (EASY, 2 stars) — intro to freeze mechanics
  - `FROST MATRIX` (NORMAL, 3 stars) — UFO through freeze zones
  - `ARCTIC PULSE` (HARD, 5 stars) — high-speed ice wave run
  - `ABSOLUTE ZERO` (DEMON, 7 stars) — ultimate CRYO apex boss
- **8 new object types** (IDs 31–38):
  - `ICE_BLOCK` (31) — slippery solid platform, frost crack surface
  - `ICE_SPIKE` (32) — lethal crystalline spike with facet rendering
  - `ORB_FREEZE` (33) — spinning snowflake orb, freeze-jump mechanic
  - `PAD_ICE` (34) — icy bounce pad with frost gradient
  - `FREEZE_ZONE` (35) — area that slows player 50% for ~2 seconds
  - `BOOST_PAD` (36) — horizontal speed burst pad
  - `DASH_RING` (37) — tap-activated instant forward dash
  - `ICE_CRYSTAL` (38) — collectible hexagon crystal (CRYO coin equivalent)
- **Freeze Mechanic** — `player.frozen` state:
  - Player slows to ~55% speed while frozen, gradually recovers
  - Spinning ice crystal overlay renders around player
  - Blue "FROZEN" HUD badge appears in top-right
  - Freeze vignette (blue edge glow) covers screen
  - Passive frost ring particles emitted while frozen
- **Ice Particle Effects** (`particles.js`):
  - `emitFreezeShatter(x, y)` — 22-shard crystal burst + frost ring + floating text
  - `emitFrostRing(x, y)` — expanding cyan ring + sparks
  - `emitDeathIce(x, y)` — 35-shard blue/white explosion for CRYO deaths
  - `emitIceCrystalCollect(x, y)` — crystal collect effect with ice text
- **Diamond-shaped shard particles** (`type: 'shard'`) in particle renderer
- **CRYO atmospheric background** (`camera.js`):
  - Falling snowflakes (20 animated particles)
  - 3-layer icy mist atmosphere
  - Blue-tinted twinkling stars
  - Frost gradient on floor line
- **CRYO filter button** in Level Select: `CRYO (4)`
- **CRYO-themed level cards** with frost shimmer, ice coin icons (/❅), icy blue glow
- **CSS additions** (`styles.css`):
  - `.kinetic-glass-cryo`, `.btn-cryo`, `.neon-text-ice`
  - `.freeze-vignette`, `.hud-freeze-badge` with pulse animation
  - `.cryo-card-shimmer` (frost shimmer on level cards)
  - Snowfall animation keyframes

### Changed
- **`drawLevelMap` completely rewritten** — all 38 object types rendered with:
  - Gradient block fills with corner rivet dots
  - Gradient spike bodies with tip sparkle
  - 10-tooth sawblade with radial gradient and hub highlight ring
  - Orbs use radial gradient + outer glow ring + inner shine
  - Pads have animated bounce arrow
  - Portals render with animated scan-line effect
  - Speed gates render 3 triple-chevron arrows with fade
  - Cyber coins have outer rotating ring + radial gradient body
- **Level Select upgraded** from 12 to 16 levels (4×4 grid)
- **Level cards** now show tier icon, animated star ratings, tier-colored badges, gradient progress bar with glow, `✓ CLEAR` completion badge
- **Death explosion** now uses `emitDeathIce` on CRYO levels instead of red explosion
- **Player trail** turns icy blue (`#88ddff`) while frozen

### Fixed
- Duplicate `drawLevelMap` code removed from `level-data.js`
- `isOnIce` flag properly resets each frame in `player.js`

---

## [1.5.0] — 2026-07 — THE OMEGA EXPANSION

### Added
- OMEGA tier — 4 extreme difficulty levels (QUANTUM COLLAPSE, ZERO POINT, VOID HORIZON, OMEGA NEXUS)
- SAWBLADE object type (ID 29) with rotating teeth
- HALF_BLOCK object type (ID 30)
- CYBER_COIN collectibles (3 per level) with collect tracking
- Level modifiers drawer (speed 0.75x–1.5x, hitbox CASUAL/NORMAL/OMEGA)
- Tier configuration system (`window.cyberDashTierConfig`)

### Changed
- Level select expanded from 8 to 12 levels
- Physics engine refactored with `PhysicsEngine.check()` static method

---

## [1.0.0] — 2026-06 — INITIAL RELEASE

### Added
- 8 levels across EASY (4) and HARD (4) tiers
- 6 player forms: CUBE, SHIP, UFO, WAVE, BALL, ROBOT
- 28 base object types including orbs, pads, portals, speed gates
- Procedural audio engine (120–148 BPM)
- Practice mode with checkpoints
- Custom level editor
- Parallax starfield background with city silhouettes
- Particle system (explosions, speed lines, orb hits, floating text)
- Local storage for progress, coins, and currency
- Achievement toast system
- Cyber Store (cosmetics — trails, characters, colors)
- Daily bonus faucet
