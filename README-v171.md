# Learnspot v171 — Cinematic Note Universe

## Installation
Die vollständige ZIP entpacken und sämtliche Projektdateien einschließlich `assets/`, `universe171.js` und `universe171.css` in das bisherige GitHub-Pages-Projekt übernehmen. Keine neue SQL-Datei, Edge Function oder KI erforderlich. Bestehende Konten und Nutzerdaten nicht löschen.

## Änderungen
- Neuer eigenständiger Canvas-Renderer mit perspektivisch projizierten 3D-Sternkoordinaten und eigener prozeduraler Milchstraßen- und Akkretionsscheibentextur. Zentraler Lichtring mit dunklem Kern, horizontaler Akkretionsscheibe, umlaufenden Lichtschichten, animiertem Staub und Außenbahnen.
- Physikalisch inspirierte Lichtkrümmung als Textur, keine echte relativistische Raytracing-Simulation. Kein Three.js/CDN, keine KI und keine zusätzlichen Laufzeitabhängigkeiten.
- Grund-/Leistungskurse, vorhandene Notizen, Karteikarten, zugeordnete Skill Trees und Materialien; Verbindungen aus Zuordnungen, Tags und vorhandenen manuellen Links. Dekorative Sterne sind keine Wissensobjekte und werden nicht in Statistiken gezählt. Bei wenig Lernmaterial daher weniger echte Verbindungslinien als im Referenzvideo.
- Suchbares Home-Dashboard, Themenverzeichnis mit Filtern und Sortierung, Detailpanel, lokal gespeicherter Öffnungsverlauf pro Konto, eigenes Dock, Rotation, Zoom, Pinch-Logik, Vollbild und Einstellungen.
- Neue Darstellungspräferenzen unter `universe171`: frühere ausgeschaltete Effekte werden nicht übernommen, spätere Änderungen bleiben lokal erhalten. Die bestehenden Datenstrukturen bleiben unverändert. XP-Badge und alter Installationsbutton werden nur auf der Universe-Ansicht ausgeblendet, damit sie die Navigation nicht verdecken.

## Tests
`tests/smoke171.py` führt einen Chromium-Browsertest mit Testdaten und lokal bereitgestellten Bildressourcen aus. Geprüft: Desktop- und Mobilviewport, Öffnen/Schließen, Zoom, Drehung per Maus, Kursauswahl, Dashboard, Suche, Detailansicht, vorhandene Tag-Verbindung, Filter, Einstellungsänderung, Rotationsschalter, Routenwechsel und erneuter Einstieg. Keine beobachteten JavaScript-Seitenfehler im Test. JavaScript-Syntax mit Node geprüft.

## Einschränkungen
Keine Live-Anmeldung am Supabase-Projekt und kein Test auf einem physischen Touchgerät; Pinch-Geste und tatsächlicher Vollbildmodus nicht separat getestet. Kein garantierter FPS-Wert. Die Darstellung ist visuell angenähert, keine pixelidentische Kopie des Videos. Die Historie erfasst neue Öffnungen lokal, nicht rückwirkend alle Aktivitäten. Nicht zu einem vorhandenen Fach zugeordnete Skill Trees werden derzeit nicht separat angezeigt. Datenabhängige Statistiken werden nur für tatsächlich vorhandene Daten berechnet. In anderen App-Bereichen wurde kein vollständiger Regressionstest durchgeführt.
