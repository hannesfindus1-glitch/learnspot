# Learnspot v168 – Premium Learning Update

## Installation / GitHub Pages
Den Inhalt des Archivs wie bisher in das Learnspot-Repository übernehmen (index.html und alle JS/CSS-Dateien im selben Verzeichnis). Bestehende Supabase-Daten bleiben unverändert; neue Lernbereiche werden im vorhandenen accountbezogenen S-Datenmodell gespeichert. Alte Kalender-Lernpläne und Übungen bleiben verfügbar. Kein Genesis-Reaktivieren. Vor dem Update Backup des Repositories erstellen.

## Einmalige KI-Einrichtung (notwendig)
Version 167 enthielt nur regelbasierte Lernpläne. Version 168 enthält eine echte serverseitige KI-Anbindung. Ohne Einrichtung zeigt die App einen Fehler, statt Lerninhalte vorzutäuschen.

1. In deinem bestehenden Supabase-Projekt im SQL Editor `setup-study168.sql` ausführen (Tageskontingent, keine Änderung bisheriger Tabellen).
2. In Supabase eine Edge Function mit dem Namen `learnspot-study168` erstellen und den gesamten Inhalt von `supabase/functions/learnspot-study168/index.ts` übernehmen. Alternativ über die CLI: `supabase functions deploy learnspot-study168 --project-ref jjnelkckoxjmwgdzdhnb`.
3. In Supabase Edge Functions > Secrets `OPENAI_API_KEY` mit deinem eigenen API-Schlüssel speichern. Nicht in config.js, GitHub oder im Browser ablegen! Optional `LEARNSPOT_AI_MODEL` setzen (Standard gpt-4.1-mini, ein kompatibles Modell mit JSON-Modus erforderlich). API-Nutzung kann Kosten verursachen. Die ChatGPT-Mitgliedschaft umfasst die API-Abrechnung nicht.
4. Falls der Gateway-JWT-Check bei deinem Supabase-Schlüsseltyp inkompatibel ist, kann er für diese Funktion deaktiviert werden (`--no-verify-jwt`); die Funktion prüft selbst bei jedem Aufruf den Benutzer mit `auth.getUser()` und lehnt fehlende/ungültige JWTs ab. Die SQL-Quota-Funktion ist nur für die Service-Rolle ausführbar.
5. Mit einem angemeldeten Testkonto in Exam Lab „Sozialkunde – Gesetzgebung“ eingeben, Lerninhalte generieren und fachlich prüfen. 40 KI-Aufrufe pro Konto/UTC-Tag; zusätzlich globales Ausgabenlimit beim Anbieter konfigurieren. Keine personenbezogenen Daten Dritter oder vertraulichen Schulmaterialien übermitteln. Texte und erzeugte Inhalte werden im bisherigen Account-Speicher gespeichert, zur Generierung werden ausgewählte Texte an den KI-Anbieter gesendet. PDF- und Bildtextextraktion nutzt wie v167 PDF.js/Tesseract CDN und Internetzugang.

## Änderungen
- Exam Lab: Lernstudio mit Freitext, optionalem Fach/Niveau/Datum/Tiefe, mehreren Dateien, Drag-and-drop, OCR/PDF/Textimport, Notizimport und Entfernen von Quellen. KI erzeugt strukturierte Zusammenfassungen, Beispiele, Fachbegriffe und Übungen. Gespeicherte Lernbereiche, Übersicht, Lernen, Üben, Karteikarten, Probeklausur, Wissenskarte, Wiederholen. Multiple Choice lokal, offene Antworten und Klausuren über KI; Bewertung nur Orientierung. Wiederholungsdatum aus echten Antworten. Alte Übungen separat erreichbar. Keine Webrecherche durch KI implementiert; kein Anspruch auf garantierte Richtigkeit.
- Node Universe: standardmäßig Wissensgraph ohne schwarzes Loch; optionaler Universumsmodus und Schwarzes-Loch-Schalter, größere Knoten, ruhigere Darstellung, Verschieben, Zoom, semantische Beschriftungen, Fokus, direkte Verbindungen, Lernbereiche als Nodes, History nach Datum gruppiert; bisherige semantische Treffer bleiben heuristisch. Shift+Ziehen dreht im Universumsmodus.
- Focus Lab: kompakte Methodennavigation und großer aktiver Arbeitsbereich, mobile horizontale Auswahl, animierte Umschaltung, bestehende Timer und eigene Methoden bleiben erhalten.
- Level Discovery: zentraler Emblem-Showcase, XP, interaktiv navigierbare Level-Vorschau; nutzt bestehende progressiven SVG-Embleme und XP-Logik. Keine Änderungen an XP-Schwellen.
- Stabilität: verwaiste Dropdown-Dialoge werden auch bei Teilupdates geschlossen; verwaiste inert-Zustände werden bei Render geprüft; keine neuen globalen Overlays. Shift+Esc bleibt als Wiederherstellungshilfe verfügbar.

## Prüfstatus / offene Punkte
- JavaScript-Syntax (alle externen und eingebetteten Skripte) geprüft.
- Lokaler Chromium-DOM-Test mit isoliertem Testkonto und simuliertem KI-Resultat: Exam-Erstellung, Themenansicht, MC-Auswertung, Fokuswechsel, Graph-Einstellungen, Level-Dialog. Kein Live-Account, keine echten API-Aufrufe und kein Deployment in Supabase/GitHub erfolgt.
- Nicht alle Anforderungen aus dem umfangreichen Prompt sind abgeschlossen: keine separate Cluster-/Constellation-Ansicht, keine frei bearbeitbaren typisierten Graph-Kanten, keine historische Zeitreise, keine echte Quellenrecherche, kein automatisches Erstellen von globalen Karteikarten aus Lernpaketen, kein adaptiver KI-Aufgabenpool, kein separater Klausur-Countdown, keine neuen Level-up-Effekte oder umfassende Überarbeitung aller übrigen Seiten. Keine vollständigen WCAG-, Geräte- und Regressionstests; bestehende Funktionen müssen im echten Konto geprüft werden.
- CLI/Deno/SQL-Ausführung und echte OCR-/PDF-Imports nicht in Produktionsumgebung verifiziert.

Technische Referenz: https://supabase.com/docs/guides/functions/auth und https://supabase.com/docs/guides/functions.
