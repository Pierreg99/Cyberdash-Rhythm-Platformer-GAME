# Contributing to CYBER DASH

[![Start developing](https://img.shields.io/badge/START-DEVELOPING-007D92?style=for-the-badge&logo=github)](#local-setup)
[![Report a bug](https://img.shields.io/badge/REPORT-BUG-B42A52?style=for-the-badge&logo=github)](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME/issues/new)

[Home](README.md) · [Architecture](docs/ARCHITECTURE.md) · [Level guide](docs/LEVEL_DESIGN_GUIDE.md)

## Local setup

Fork the project, clone your fork (or the upstream repository for local experimentation), and run the Node static server. Node.js 20 matches the deployment workflow.

```bash
git clone https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME.git
cd Cyberdash-Rhythm-Platformer-GAME
npm start
```

Open http://localhost:8080. No npm dependencies need installation; the browser loads Tailwind from a CDN. Use HTTP for ES module loading.

## Level design

1. Open the custom level editor, build a sector and test it.
2. Align jumps with the intended rhythm and place three coins or crystals for official-track submissions.
3. Export JSON and consult the [level design guide](docs/LEVEL_DESIGN_GUIDE.md).
4. For proposed official tracks, update the level registry and submit a PR.

## Pull requests

Use a descriptive branch and a focused change. Follow the existing ES module boundaries, keep npm dependencies minimal and implement new objects consistently in physics and rendering. Open a PR targeting master with a description, reproduction or test steps, and screenshots for visible changes. Preserve MIT licensing.

## Validation checklist

- [ ] Run `npm run build` and inspect the resulting dist directory.
- [ ] Start the browser edition; test level selection, controls, pause and retry.
- [ ] For relevant changes, verify practice checkpoints, editor import/export and CRYO mechanics.
- [ ] Check Chrome and Firefox, plus a touch viewport if UI/input changed.
- [ ] For audio changes, verify activation and playback after a user gesture.
- [ ] Update documentation and distinguish observed results from expectations.

The current `npm test` script only prints a message; it does not validate game behavior. Manual browser tests are still required. For Android changes, document APK signing, install and launch results separately.

## Issue reports

Include the version, browser/device, reproduction steps, expected behavior, actual behavior, and relevant screenshots or console messages. Do not include private data or secrets.
