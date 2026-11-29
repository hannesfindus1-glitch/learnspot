# Learnspot v175 – Universe Detail & Interface
Basis v174; keine neue Supabase-Konfiguration oder KI-Anbindung.

- Universe: Zentrum skaliert beim Hineinzoomen bis zur begrenzten Maximalgröße; die beiden Home-Schaltflächen behalten ihre Position. Höhere adaptive Canvas-Pixeldichte, feinere und mehr Aura-Partikel, verstärkter Lichtring und heller runder Lichtkugel-Kern.
- Lokale fachübergreifende Textähnlichkeitsvorschläge für vorhandene Titel und Textinhalte. Gemeinsame Begriffe werden als Begründung angezeigt, gestrichelte Kanten unterscheiden Vorschläge von bestehenden Verknüpfungen. Keine semantische KI, keine automatische PDF-/Bildanalyse für diesen Zweck.
- Dezenter gemeinsamer Hintergrund; Lernplan-Schaltfläche neutraler, Klausurdatum formatiert; Profil-Status und Level-Schaltfläche, Chat-Senden, kompakter Fächerbereich in Skill Trees, Orientierung in Üben, methodenspezifische Fokusgrafiken, Community-Header ohne Bilddekoration und Tour-Positionierung angepasst.
- Lokaler Chromium-Test mit Testdaten (tests/smoke175.py) erfolgreich: fachübergreifender Vorschlag, Home-Hover, Zoom, Suche, Profil, Einstellungen, Focus und Navigationsschutz, Exam Lab, Üben, Level-Außenklick, Lichtzentrum, Kalender. Keine beobachteten JS-Seitenfehler. Nicht geprüft: echte Supabase-Daten, physische Smartphones, Tour vollständig, Community-Live-Funktionen und Grafikleistung auf Nutzerhardware.
- Installation: vollständige ZIP-Dateien einschließlich assets hochladen; bestehende config.js beibehalten. Neuer Renderer universe175.js sowie detail175.js/css werden von index.html geladen.
