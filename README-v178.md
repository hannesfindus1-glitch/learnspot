# Learnspot v178

Basis: v177. Keine SQL-Migration, keine neuen Abhängigkeiten, keine Änderung an Daten oder Logik.

## Neue Dateien
- `mac178.css`, `design178.js` (als letzte Schicht in `index.html` eingebunden)
- `assets/inter-400/500/600/700.woff` (Inter, SIL OFL, Lizenz in `assets/inter-LICENSE.txt`)

## Änderungen
**macOS-Look (App-weit)**
- Schrift: auf Mac die Systemschrift (SF), sonst gebündeltes Inter statt Segoe UI. Das war der größte Windows-Eindruck.
- Seitenleiste mit Vibrancy (Blur + Sättigung), Auswahl in Akzentfarbe, Hairline-Ränder, feine Innenlichter statt harter Glows.
- Karten, Felder, Buttons, segmentierte Schalter, iOS/macOS-Switches und Dialoge (als Sheets mit Blur) neu gestaltet.
- Akzent: neutrale Themes bekommen das macOS-Blau, farbige Themes behalten ihre Akzentfarbe. Hell und Dunkel unterstützt.
- Versalien-Beschriftungen auf Sentence Case umgestellt.

**Community Library**
- Hero mit Aurora-Effekt und Live-Statistik, schwebende Glas-Suchleiste (sticky), Fach-Chips zum Filtern.
- Lernsets als Cover-Karten: Fachfarbe, Kartenstapel-Grafik, Kartenanzahl, Spotlight- und leichter Tilt-Effekt beim Hover (nur Maus), gestaffeltes Einblenden, Skeleton-Ladezustand.

**Class Hub**
- Klassen als Kacheln mit App-Icon-Look und eigener Farbe, Hero mit Statistik, gleitender Tab-Schalter.
- Termine als Kalenderblatt mit „in 3 Tagen“, Lernsets mit Fach-Icon, Einladungscode als großes Ticket mit Glanz; Tippen kopiert den Code.

Bewegung nutzt nur transform/opacity und respektiert „Bewegung reduzieren“.

## Prüfung
Lokaler Chromium-Test mit Supabase-Stub und Testdaten: alle Hauptansichten ohne JavaScript-Fehler, Class Hub und Library in Dunkel/Hell, Desktop und 390 px Breite, Fach-Chip-Filter, Tabs, Einladungscode.
Nicht geprüft: Live-Supabase, echte Mac-/Windows-/Mobilgeräte, Electron. Die SF-Systemschrift lässt sich ohne Mac nicht testen.
Hinweis: Browser- und Betriebssystem-Titelleisten kann eine Web-App nicht gestalten.

## Installation
ZIP entpacken, alle Dateien (inkl. `assets`) im bestehenden Projekt ersetzen.
