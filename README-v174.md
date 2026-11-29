# Learnspot v174 – Cinematic Polish

Basis: v173. Alle bisherigen Konten, XP, Lernfortschritte, Notizen und bestehenden Datenbankanbindungen werden weiterverwendet. Keine KI, keine neue SQL-Migration erforderlich.

## Änderungen
- Note Universe: Schwarzloch- und Milchstraßentexturen im Renderer eingebettet; Bildpfade können das Zentrum nicht mehr auf einen einfachen Ring reduzieren. Ein direkt gezeichneter Akkretionsstreifen, mehrschichtiger Glow und animierte Partikel funktionieren auch während der Bilddekodierung. Sternverteilung innen verdichtet, Meteore näher am Zentrum. Darstellung „Lichtzentrum“ zwischen Schwarzem Loch (Standard) und Lichtkugel umschaltbar. Einmalige Migration aktiviert Milchstraße und normale Leuchtkraft, spätere Einstellungen bleiben erhalten.
- Bestehende Fokus-Rückkehr und Kursanimationen bleiben erhalten. Home-Hover bleibt positionsstabil.
- Focus Lab: neutrale Milchstraßenatmosphäre statt Ecklicht im dunklen Theme. Beim Wechsel während einer aktiven Methoden-Session Auswahl zwischen Fortsetzen, Pausieren und Wechseln, oder Beenden und Wechseln. Bereits abgeschlossene Phasen bleiben erhalten.
- Level Discovery: kompakteres Fenster, Schließen bei Klick auf den Hintergrund oder Escape. Profil: getrennte Status-Pills und mehr Abstand zwischen Bereichen, kompakter Level-Button.
- Heute: sichtbare Hover-Anhebung, klarer Rand, sanfter Schatten und animierte Icons. Chat: mehr Innenabstände und klarere Trennung. Üben: Empfehlungen und freie Wiederholung als getrennte Ansichten.
- Class Hub und Community Library: unterschiedliche visuelle Header, luftigere Karten und Navigation. Kalender: verständlicherer Klausurvorbereitungsbereich, klarer Tagesagenda-Titel.

## Installation
ZIP entpacken, die Projektdateien einschließlich `assets`, `universe174.js`, `premium174.js`, `finish174.js` und `finish174.css` in das bestehende Hosting übernehmen. `index.html` verwendet die neuen Dateinamen, um alte Renderer-Caches zu umgehen. Bestehende `config.js`-Konfiguration beibehalten. Die früheren `universe171.js` und `premium168.js` werden von der neuen Index-Datei nicht mehr geladen. Falls die installierte App noch v173 zeigt, einmal vollständig schließen und neu öffnen bzw. im Browser aktualisieren.

## Tests
`tests/smoke174.py`: lokale Chromium-Tests mit simuliertem Benutzer und Testdaten (kein echter Supabase-Zugriff). Geprüft: Universe-Suche, Kursfokus und Rückkehr, Auswahl Lichtzentrum über benutzerdefiniertes Menü, Profilstatus, Einstellungssuche, Focus-Timer und Abbruch, Navigationsschutz und Pause/Fortsetzen, Level-Außenklick/Escape, Übungsmodus, Exam-Lab-Navigation, Kalender-Tageswechsel und schmale Profilansicht. Keine beobachteten JS-Seitenfehler. Nicht geprüft: Live-Chat-/Community-RPCs, echte Konten, physische Smartphones und tatsächliche Grafikleistung auf dem Nutzergerät. Keine pixelidentische Kopie der Referenzvideos; Canvas-Visualisierung statt physikalisch simulierter Akkretionsscheibe.
