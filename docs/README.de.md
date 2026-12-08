<div align="center">

<img src="../assets/readme-banner.svg" alt="Cyber Dash" width="100%">

# CYBER DASH — Deutsch

**Finde den Rhythmus. Überwinde das Raster. Überlebe die Kälte.**

[English](../README.md) · [Android-Vorabversion](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME/releases/tag/v2.0.4-android) · [Fehler melden](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME/issues/new)

</div>

## Das Spiel

Cyberpunk-Rhythmus-Plattformer mit 16 Strecken, vier Schwierigkeitsbereichen (EASY, HARD, OMEGA, CRYO), sechs Spielformen und einem Level-Editor. Die Musik wird prozedural erzeugt. CRYO bietet Eisblöcke, Gefrierzonen, Kristalle und Frost-Effekte.

<img src="images/level_menu.jpg" alt="Level-Auswahl" width="100%">

## Browser starten

Node.js 20 empfohlen; keine npm-Paketinstallation erforderlich.

```bash
git clone https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME.git
cd Cyberdash-Rhythm-Platformer-GAME
npm start
```

Öffne [localhost:8080](http://localhost:8080). Für die per CDN geladene Tailwind-Oberfläche wird eine Internetverbindung empfohlen. Die HTML-Datei nicht direkt per Doppelklick öffnen, da ES-Module über file:// blockiert werden können.

| Aktion | Steuerung |
|:--|:--|
| Springen / aktivieren | Leertaste, W, Pfeil nach oben, Klick oder Touch |
| Pause / fortsetzen | Esc |
| Neustart im Pausenmenü | R |
| Übungsmodus im Pausenmenü | P |
| Checkpoint setzen / entfernen | Z / X (Übungsmodus) |

## Android

Die [Android-Vorabversion v2.0.4](https://github.com/Pierreg99/Cyberdash-Rhythm-Platformer-GAME/releases/tag/v2.0.4-android) enthält einen APK-Link für Android 8.0 und neuer. Die APK ist debug-signiert und für manuelle Installation vorgesehen. Laut Release-Notizen war die Emulatorinstallation erfolgreich; die Startprüfung lief in ein Zeitlimit. Kein bestätigtes Play-Store-Release und keine bestätigte Gerätekompatibilität.

## Mitentwickeln

[Level-Editor](LEVEL_DESIGN_GUIDE.md) · [Architektur](ARCHITECTURE.md) · [Mitwirken](../CONTRIBUTING.md) · [Roadmap](../ROADMAP.md) · [MIT-Lizenz](../LICENSE)

Der [Quellcode](../README.md) enthält weitere Details. Zukünftige Features in der Roadmap sind keine bereits implementierten Funktionen.
