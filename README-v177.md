# Learnspot v177

Basis: v176. Die vollständigen App-Dateien liegen direkt im ZIP-Stamm.

## Änderungen
- Neutraler Hintergrund, überarbeitete Seitenleiste, segmentierte Schalter, Icons und Schnellaktionen, größere und ausgewogenere Profiltypografie.
- Note Universe: Cursor-zentrierter Mauszoom und Zoom um den Mittelpunkt der Touch-Geste; der Kameraausschnitt kehrt beim Zurücksetzen zur Mitte zurück. Desktop-Ansicht ohne Innenabstände, größere Beschriftungen im Themenmenü, klarere Gruppen. Die bisherige Karte und ihre Verbindungen bleiben erhalten.
- Fächer: LK-/GK-Filter ersetzt nur die Ergebnisliste; Eingabeentwürfe bleiben erhalten.
- Wrapped: Monat/Jahr wechseln die Statistiken, ohne die Seite oder den Hintergrund-Canvas neu aufzubauen.
- Chats: auf Desktop bleibt der Arbeitsbereich innerhalb der Fensterhöhe; Unterhaltungen und Nachrichten können separat scrollen.
- Skill Trees: kompakte Fachauswahl statt langer Liste; Themen bleiben verfügbar.
- Einstellungen: lesbare Abschnitte, kompakte Schulform-/Jahrgangsauswahl mit typischen Bildungsgängen. Realschule bis Klasse 10, Hauptschule 9/10, Gymnasium 12/13; Gesamt-/Gemeinschaftsschule abhängig vom Bildungsgang. Berufliches Gymnasium bis 13. Die Auswahl bildet nicht sämtliche landesspezifischen Sonderfälle ab.
- Class Hub und Community Library: dekorative Banner entfernt.
- Level Discovery: XP-Balken und Beschriftungen deutlicher gestaltet.
- Originaler kurzer Startklang, in Einstellungen abschaltbar. Browser können automatische Audiowiedergabe verhindern; in diesem Fall wird er erst bei der ersten Interaktion abgespielt.

## Prüfung
Lokaler Chromium-Browsertest mit Testdaten: LK/GK ohne Neuaufbau des Formulars, Wrapped-Zeitraum ohne Canvas-Neuaufbau, Realschul- und Gymnasialregeln, Skill-Tree-Fachauswahl, Note-Universe-Zoom abseits der Mitte, Vollbild, Chat-Fensterhöhe und mobile Karten-/Fachauswahl. Keine JavaScript-Seitenfehler im Test. Keine Live-Prüfung gegen ein produktives Supabase-Konto, keine Geräteprüfung auf macOS. Browserrahmen und Betriebssystem-Titelleisten können von der Web-App nicht vollständig gestaltet werden.

## Installation
Wie in v176: ZIP entpacken und die App-Dateien im bestehenden Projekt ersetzen. Bestehende Supabase-Konfiguration beibehalten. Keine neue SQL-Migration notwendig.
