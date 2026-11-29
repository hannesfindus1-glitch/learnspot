# Learnspot v176 – Workspace & Universe Polish
Basis: v175. Keine neue Datenbankmigration, keine KI. Alle vorhandenen Nutzerdaten bleiben in den bisherigen Strukturen.

- Skill Trees: separate Ansichten für Entdecken, begonnene Lernpfade und aktiven Baum; kompakte Fächerliste und Themenraster. Mastery im Lernpfad-Bereich.
- Üben: LK/GK/Alle filtert den vorhandenen Bereich ohne render() oder Routenwechsel; freies Wiederholen und Empfehlungen bleiben getrennt.
- Universe: zusätzliche ausstrahlende Lichtkorona und feine Lichtstrahlen für die Lichtkugel, sichtbarer gezeichnete vorhandene Kanten; zusätzliche lokale Ähnlichkeitsvorschläge auch innerhalb eines Fachs, priorisiert fachübergreifend. Keine künstlichen Wissensknoten oder Beziehungen. Neu formatierte Panels, geschlossene Themengruppen, Außenklick auf die Sternkarte schließt das Panel. Vollbild füllt den Viewport und nutzt höhere Canvas-Pixeldichte.
- Focus: punktiertes Muster entfernt; Illustrationen begrenzt. Chat: großzügigere Unterhaltungsleiste. Profil: breite Desktop-Ansicht. Exam Lab: klar abgesetzte Arbeitsbereich-Navigation. Wrapped: Kopierfunktion entfernt und Kartenantworten umbenannt. Kalender: Archiv separat und Terminfilter mit erklärtem Zweck; Filter wirkt auf die Vorschau der nächsten 7 Tage unter Heute.
- Einführung: präzisere Zielauswahl und unverkleinertes sichtbares Zielrechteck; ohne zusätzliche Scrollanimation während des Einrichtens der Markierung.

Installation: Alle Dateien einschließlich assets und neuem universe176.js, polish176.js, polish176.css hochladen. Die alten Dateien können beim vollständigen Austausch entfallen. Keine Supabase-Einrichtung nötig.

Tests: tests/smoke176.py (lokaler Chromium mit Testdaten): Außenklick, Universe-Vollbild und Canvas-Pixelauflösung, Skill-Tree-Ansichten und Themenwahl, Kursfilter ohne Neuaufbau, Exam Lab, Wrapped, Kalender, Profil, kleine Bildschirmgröße, Lichtkugel, Einstieg und Zielgeometrie der Einführung. Keine beobachteten JavaScript-Seitenfehler. Syntaxprüfung. Kein Test mit Live-Supabase, physischem Mobilgerät oder Windows-PWA auf dem Nutzer-PC; Einführung nicht vollständig über alle Stationen getestet. Optische Effekte sind eine visuelle Nachbildung, keine physikalische Simulation. Textvernetzung basiert auf tatsächlich vorhandenem Text, nicht auf OCR oder KI.
