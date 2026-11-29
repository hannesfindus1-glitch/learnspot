# Learnspot v173 — Interface polish

Basis: v172. Keine neuen SQL-Migrationen, keine KI, keine Änderung an XP-/Lernfortschrittsdaten. Alle Projektdateien einschließlich neuer `polish173.js` und `polish173.css` und `assets` gemeinsam hochladen.

- Heute: feste Hover-Geometrie der Schnellaktionen; mehr Abstand zum Fachformular.
- Profil: kompakter Level- und Statistikbereich, aufklappbare Bearbeitung/Privatsphäre/Mastery, Statuswechsel ohne Neurendern.
- Einstellungen: Realschule in Einstellungen und Onboarding, Suchfilter für Einstellungsgruppen.
- Focus: Live-Countdown-Ring, nativer modaler Bestätigungsdialog im eigenen Design.
- Üben: Tonsteuerung mit Icon, gestraffte Übersicht.
- Exam Lab: sequenzieller Prüfungsassistent (Fach/Thema, Konfiguration, Zusammenfassung), bestehende Themenplanung und lokale Aufgabenbank bleiben.
- Universe: verstärkte Partikelaura, fixierte Hover-Position für beide Home-Buttons, zuverlässiges Ausblenden des Dashboards bei Suchergebnissen, überarbeitetes Dashboard.
- Chat: keine sichtbare Gesendet-Beschriftung, temporär graue Nachricht während des Sendens, weiß nach erfolgreicher Serverantwort. Keine Zustell-/Lesebestätigung implementiert.

Getestet: `python tests/smoke173.py` mit lokalem Chromium und Testkonto: Universe-Suche, Profil und Status ohne DOM-Neuaufbau, Einstellungssuche, Timer/Abbruch, Exam-Schritte, Tonsteuerung und mobile Profilansicht. Keine beobachteten JS-Seitenfehler. Kein echter Supabase-/Nachrichten-Live-Test und keine Prüfung auf physischem Mobilgerät. Die KI bleibt entfernt.
