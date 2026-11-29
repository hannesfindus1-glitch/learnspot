# Learnspot v179 – Cohesive Design

Basis: die hochgeladene v178. Keine neue Datenbankmigration und keine neue Abhängigkeit.

- Farbgebung: kein erzwungenes macOS-Blau bei dunklem Standardtheme. Warme neutrale Akzente, gemeinsame abgestufte Hintergrund- und Navigationsfarben; andere Themes behalten ihre Farbfamilie.
- Mehr-Menü: neue Gruppen, Beschreibungen, dezente farbige Icons, Live-Suche und Schließen durch Außenklick. Alle bisherigen Aktionen und Schnellzugriffseinstellungen bleiben erhalten.
- Class Hub: freie Einleitung, großzügige Kursauswahl, klarer Kopfbereich und getrennte Arbeitsflächen, keine dekorativen Aurora-Banner.
- Community Library: kompakte farblich abgestimmte Lernset-Vorschauen, ruhiger Header, mehr Abstand, Suche und Fachfilter bleiben erhalten.
- Heute: stimmige Start-in-5-Schritten-Farben; allgemeine Karten und Navigation angepasst.
- Der Universe-Renderer, Datenmodelle und Lernlogik wurden nicht geändert. Die gemeinsame Navigation und übergeordnete Styles können auch in diesen Bereichen wirken.

## Prüfung
`tests/smoke179.py`: lokaler Chromium-Test mit simulierten Kontodaten und Community-RPC-Antworten: Mehr-Menü und Suche, Class-Hub-Tabs, Library-Suche, Universe-Aufruf, mobile Breite 390 px; keine beobachteten JavaScript-Seitenfehler. Screenshots aus diesem Test. Live-Supabase, echte Windows-App und weitere Theme-/Gerätekombinationen nicht vollständig getestet. Keine Behauptung einer pixelgenauen Kopie der Videos.

## Installation
Alle Dateien aus der ZIP (inkl. assets) wie gewohnt im GitHub-Projekt ersetzen. Keine zusätzliche SQL-Einrichtung nötig.
