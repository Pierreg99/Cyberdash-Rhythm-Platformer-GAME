<div align="center">

<img src="assets/readme-banner.svg" width="100%" alt="CYBER DASH — precision in motion, neon rhythm platformer">

# CYBER DASH

**Find the beat. Break the grid. Survive the freeze.**

A cyberpunk rhythm platformer built with HTML5 Canvas, vanilla JavaScript and procedural Web Audio.

[![START PLAYING](https://img.shields.io/badge/START%20PLAYING-007D92?style=for-the-badge&logo=html5&logoColor=white)](#quick-start)
[![ANDROID PREVIEW](https://img.shields.io/badge/ANDROID%20PREVIEW-397B45?style=for-the-badge&logo=android&logoColor=white)](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME/releases/tag/v2.0.4-android)
[![EXPLORE THE EDITOR](https://img.shields.io/badge/EXPLORE%20THE%20EDITOR-7446B5?style=for-the-badge&logo=codepen&logoColor=white)](#level-lab)

[![VIEW RELEASES](https://img.shields.io/badge/VIEW%20RELEASES-182237?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME/releases)
[![REPORT A BUG](https://img.shields.io/badge/REPORT%20A%20BUG-B42A52?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME/issues/new)
[![STAR THE PROJECT](https://img.shields.io/badge/STAR%20THE%20PROJECT-8A6500?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME)

[![Version](https://img.shields.io/badge/version-2.0.4-00a5b8?style=flat-square)](VERSION)
[![License](https://img.shields.io/badge/license-MIT-39a86b?style=flat-square)](LICENSE)
[![Sectors](https://img.shields.io/badge/sectors-16-b026ff?style=flat-square)](#sector-matrix)
[![Forms](https://img.shields.io/badge/forms-6-ff477e?style=flat-square)](#gameplay)
[![Objects](https://img.shields.io/badge/objects-38-007d92?style=flat-square)](#level-lab)
[![Pages workflow](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME/actions/workflows/deploy.yml/badge.svg)](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME/actions/workflows/deploy.yml)

[Gameplay](#gameplay) · [Sectors](#sector-matrix) · [Quick start](#quick-start) · [Android](#android-preview) · [Docs](#developer-hub) · [Deutsch](docs/README.de.md)

</div>

## Enter the grid

<img src="docs/images/banner.jpg" width="100%" alt="Actual Cyber Dash Sector Matrix showing 16 tracks">

CYBER DASH combines timing-based movement, changing player forms, neon hazards and synthesized music. Progress from introductory city tracks to high-speed OMEGA sequences and the icy CRYO sector. Practice difficult sections, collect coins and crystals, or build your own track in the editor.

<table>
<tr>
<td width="50%" align="center"><img src="docs/images/icons/jump.svg" width="36" alt=""><br><b>PRECISION</b><br>One-button movement and timing-based obstacles.</td>
<td width="50%" align="center"><img src="docs/images/icons/portal.svg" width="36" alt=""><br><b>TRANSFORM</b><br>Six forms with distinct movement mechanics.</td>
</tr>
<tr>
<td align="center"><img src="docs/images/icons/cryo.svg" width="36" alt=""><br><b>SUB-ZERO</b><br>Ice platforms, freeze zones and crystal effects.</td>
<td align="center"><img src="docs/images/icons/orbs.svg" width="36" alt=""><br><b>CREATE</b><br>Design custom levels, test them and exchange JSON.</td>
</tr>
</table>

## Gameplay

- **Six forms:** CUBE, SHIP, UFO, WAVE, BALL and ROBOT.
- **16 built-in tracks:** four sectors per tier, with music tempos from 126 to 180 BPM.
- **Practice mode:** place checkpoints and retry challenging passages.
- **Progression:** collectible cyber coins and ice crystals, local progress, cosmetics and achievements.
- **Kinetic audio:** procedural synthesis, sound effects and rhythm-driven atmosphere.
- **Responsive browser UI:** touch JUMP control, safe-area layout and custom SVG icons.

### Screenshots

<table>
<tr><td width="50%"><img src="docs/images/level_menu.jpg" alt="Sector Matrix level selection"><br><b>01 // Sector Matrix</b></td><td width="50%"><img src="docs/images/cryo_level.jpg" alt="CRYO GENESIS gameplay"><br><b>02 // CRYO GENESIS</b></td></tr>
<tr><td><img src="docs/images/cover-gameplay.jpg" alt="Cyber Alleyway gameplay"><br><b>03 // CYBER ALLEYWAY</b></td><td><img src="docs/images/splash.jpg" alt="CRYO mid-run screenshot"><br><b>04 // Sub-zero run</b></td></tr>
</table>

<sub>Existing project screenshots are documented as live captures at 1376 × 768. See [visual assets](docs/images/README.md); the illustrated header is branding, not gameplay footage.</sub>

## Sector matrix

| Tier | Tracks | Stars | BPM |
|:--|:--|:--:|:--:|
| EASY | Cyber Alleyway · Circuit Breaker · Neon Roofs · Data Shard | 1–2 | 128–138 |
| HARD | Grid Overload · Matrix Cortex · Chrome Peak · Synthrun | 3–4 | 144–158 |
| OMEGA | Plasma Spire · Chaos Node · Void Reactor · Quantum Core | 5 | 162–180 |
| CRYO | Cryo Genesis · Glacier Path · Ice Cache · Cryo Chamber | 2–5 | 126–165 |

Track names, ratings and tempos are taken from [the level registry](js/levels/level-data.js).

### CRYO // Enter the freeze

<img src="docs/images/cryo_level.jpg" width="100%" alt="Ice-themed CRYO gameplay with neon blue HUD">

Slippery ice blocks, crystalline spikes, freeze orbs, ice pads and freeze zones change the flow of a run. Boost pads and dash rings add momentum; ice crystals reward careful routes. Snow, mist, frost particles and a blue freeze overlay give the tier its own visual identity.

## Quick start

**Browser edition · Node.js 20 recommended (matching the deployment workflow).**

No npm packages need to be installed for the local server. Use HTTP rather than double-clicking the HTML file: the game uses ES modules, which browsers may block under `file://`.

```bash
git clone https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME.git
cd Cyberdash-Rhythm-Platformer-GAME
npm start
```

Open [http://localhost:8080](http://localhost:8080) in a modern browser. Choose a track in the Sector Matrix and start playing. Click or tap to unlock browser audio if needed.

> The web edition loads Tailwind CSS from a CDN, so an internet connection is recommended for the intended UI. Offline support for the web edition is not asserted.

| Action | Keyboard | Mouse / touch |
|:--|:--|:--|
| Jump / activate / hold | Space, Up arrow, W | Click or tap / hold JUMP |
| Pause / resume | Esc | Pause button |
| Retry (while paused) | R | Pause menu |
| Toggle practice (while paused) | P | Pause menu |
| Return to hub (while paused) | H or B | Pause menu |
| Add / remove practice checkpoint | Z / X | Practice HUD |

## Downloads v2.2.0 (Android · Windows · Linux)

[![GET v2.2.0](https://img.shields.io/badge/GET%20v2.2.0-00F0FF?style=for-the-badge&logo=github&logoColor=black)](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME/releases/tag/v2.2.0)

| Platform | File | Notes |
|---|---|---|
| Android 8.0+ | `Cyber-Dash-2.2.0-code-3-android-debug.apk` | Debug-signed for sideloading. Installs over 2.1.0 (same key). Coming from the v2.0.4 prerelease APK: uninstall it first (different key; local progress on the phone is lost). |
| Windows x64 | `Cyber-Dash-2.2.0-windows-x64-setup.exe` / `-portable.exe` | Not code-signed; SmartScreen will warn. Built on Linux, not tested on Windows. |
| Linux x64 | `Cyber-Dash-2.2.0-linux-x86_64.AppImage` / `-linux-amd64.deb` | AppImage start-tested under Xvfb. |

**Mobile & tablet (2.2.0):** sharp rendering on high-DPI screens (capped for performance), effects at the same speed on 60/90/120 Hz displays, multi-touch JUMP, rotate hint for phones held upright, larger touch controls on tablets. Landscape is the intended way to play on phones.

Check downloads against `SHA256SUMS.txt` in the release. All builds run the same offline game files; progress is stored locally.

Build them yourself (Node 20+, JDK 17+, Android SDK Platform 36; Windows builds on Linux need Wine):

```sh
npm ci
npm run desktop:linux     # release/*.AppImage + *.deb
npm run desktop:windows   # release/*-setup.exe + *-portable.exe
npm run android:debug     # android/app/build/outputs/apk/debug/app-debug.apk
```

## Android preview

<div align="center">

<img src="docs/images/icon-192.png" width="80" alt="Cyber Dash application icon">

[![GET ANDROID PRERELEASE](https://img.shields.io/badge/GET%20ANDROID%20PRERELEASE-397B45?style=for-the-badge&logo=android&logoColor=white)](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME/releases/tag/v2.0.4-android)

</div>

The published **v2.0.4 Android prerelease** targets Android 8.0 and newer. Its release notes describe offline play, updated touch controls and editor panning. Follow the APK link in the release notes.

**Distribution status:** debug-signed APK for sideloading, not a Play Store production release. The release notes report successful signature checks and emulator installation; the emulator launch check timed out. Physical-device compatibility and complete launch validation are not established here.

## Level lab

Create a custom track in the in-game editor, choose objects, test the route and export/import its JSON representation. See [level design guide](docs/LEVEL_DESIGN_GUIDE.md).

| Category | Available objects |
|:--|:--|
| Platforms | Block, half block, ice block |
| Hazards | Spike, sawblade, ice spike |
| Orbs | Yellow, pink, red, blue, green, black, freeze |
| Pads | Yellow, pink, red, blue, ice, boost |
| Portals | Ship, cube, UFO, wave, ball, robot, mini, growth, normal/inverted gravity |
| Speed gates | 0.5×, 1×, 2×, 3×, 4× |
| Collectibles | Cyber coin, ice crystal |
| Special | Freeze zone, dash ring |

All 38 types are defined in [physics.js](js/engine/physics.js).

[![LEVEL DESIGN GUIDE](https://img.shields.io/badge/LEVEL%20DESIGN%20GUIDE-7446B5?style=for-the-badge&logo=github&logoColor=white)](docs/LEVEL_DESIGN_GUIDE.md)
[![VIEW EDITOR SOURCE](https://img.shields.io/badge/VIEW%20EDITOR%20SOURCE-007D92?style=for-the-badge&logo=javascript&logoColor=white)](js/levels/editor.js)

## Developer hub

| Layer | Implementation |
|:--|:--|
| Game shell | [index.html](index.html), [styles.css](css/styles.css) |
| Runtime | [main.js](js/main.js), [engine modules](js/engine/) |
| Levels and editor | [levels](js/levels/) |
| Audio | [sound-engine.js](js/audio/sound-engine.js) |
| Interface and persistence | [UI modules](js/ui/) |
| Production | [build.js](build.js), [dist](dist/), [Pages workflow](.github/workflows/deploy.yml) |

```bash
npm run build    # generate dist/
npm test         # current placeholder script; not a real test suite
```

The deployment workflow builds and publishes `dist/` on pushes to `master`. Check [Actions](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME/actions) for deployment status. A running public Pages URL is not asserted here.

| Documentation | Purpose |
|:--|:--|
| [Architecture](docs/ARCHITECTURE.md) | Subsystems and lifecycle |
| [Physics](docs/PHYSICS_ENGINE.md) | Collision and movement |
| [Audio](docs/AUDIO_SYSTEM.md) | Synthesis and rhythm |
| [API reference](docs/API_REFERENCE.md) | Engine interfaces |
| [Level design](docs/LEVEL_DESIGN_GUIDE.md) | Authoring and objects |
| [Quality audit](QUALITY_AUDIT.md) | Historical technical findings |
| [Plan](PLAN.md) · [Progress](PROGRESS.md) | Implementation history |
| [Changelog](CHANGELOG.md) · [Roadmap](ROADMAP.md) | Releases and future scope |

## What's next?

The [roadmap](ROADMAP.md) proposes ghost replays, leaderboards, daily challenges, level sharing, INFERNO levels and eventually multiplayer/mod support. These are plans or ideas, not promises of current functionality.

## Contribute

Build a new sector, report a reproducible bug, improve accessibility or refine the engine. Read the [contribution guide](CONTRIBUTING.md) and open a pull request against `master`.

<div align="center">

[![CONTRIBUTE](https://img.shields.io/badge/CONTRIBUTE-007D92?style=for-the-badge&logo=github&logoColor=white)](CONTRIBUTING.md)
[![OPEN AN ISSUE](https://img.shields.io/badge/OPEN%20AN%20ISSUE-B42A52?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME/issues/new)
[![FORK PROJECT](https://img.shields.io/badge/FORK%20PROJECT-7446B5?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME/fork)

<img src="docs/images/icons/cryo.svg" width="38" alt="">

**CYBER DASH // Built by [Pierreg99](https://github.com/Pierreg99)**

[MIT License](LICENSE) · [Source](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME) · [All releases](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME/releases)

</div>
