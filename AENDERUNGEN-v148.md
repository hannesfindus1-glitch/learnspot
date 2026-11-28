# Learnspot v148 – Überarbeitung von v147

Stand: 28.11.2026. Die App wurde überarbeitet und nicht neu geschrieben. GitHub Pages und Supabase bleiben, wie sie sind. Es kommen keine neuen Bibliotheken, keine kostenpflichtigen Dienste, keine KI und keine Analytics dazu.

## 1. Installation / Update

1. Ersetze alle App-Dateien im GitHub-Pages-Repository durch den Inhalt dieses ZIPs.
2. `genesis116.js` darf gelöscht werden. Die Datei wird nicht mehr geladen; liegt sie noch da, passiert nichts.
3. **Es ist kein SQL-Update nötig.** Kein Schema wird geändert, keine Tabelle oder Spalte gelöscht. Die vorhandenen `setup-*.sql` sind unverändert.

## 2. Geänderte und neue Dateien

| Datei | Art | Inhalt |
|---|---|---|
| `learnspot148.js` | neu (~615 Zeilen) | Alle neuen Module als IIFEs. Sie überschreiben bestehende globale Funktionen nach dem vorhandenen Muster der App (`render`, `go`, `home`, `practiceView` …). |
| `learnspot148.css` | neu (~313 Zeilen) | Gemeinsames Designsystem: Tokens, Komponenten, Breakpoints 1100/760/420, Reduced Motion. |
| `index.html` | punktuell geändert | Nur gezielte Ersetzungen, siehe unten. |
| `academy116.js` | punktuell geändert | XP-Schlüssel für Skill Trees; kein Edelstein mehr. |
| `README.txt` | ergänzt | v148-Hinweis. |
| `AENDERUNGEN-v148.md` | neu | Dieses Dokument. |
| `genesis116.js` | nicht mehr enthalten | 3D-Renderer der Genesis-Objekte. Er lief bisher dauerhaft in einer `requestAnimationFrame`-Schleife mit. |

Gezielte Änderungen in `index.html`:
- XP-Aufrufe mit Schlüssel versehen: `rate()` → `card:<id>:<datum>`, Fokus → `focus:<start>:<i>`, Skill-Fragen → `skill:<tree>:<i>`, Tree abgeschlossen → `tree:<name>`.
- Auto-Start der alten Tour (v147) deaktiviert.
- Zentrum des Note Universe auf `bh148()` umgestellt; das Zeichnen pausiert bei verstecktem Tab.
- Sperre „Universe nicht unter 900 px“ entfernt: Das Universe ist jetzt auch mobil nutzbar.
- Toast „Edelstein erhalten“ heißt jetzt „+200 XP“.
- `<script src="genesis116.js">` entfernt.
- `learnspot148.css` und `learnspot148.js` am Ende eingebunden.

## 3. Datenbank / Migrationen

- **Keine DB-Migration.** Alle neuen Zustände liegen im bestehenden JSON-Zustand `S`, der wie bisher über `save()` → `learnspot_state` synchronisiert wird.
- Neue Felder, alle optional und additiv:
  - `S.xp148`: zentrales XP-Konto.
  - `S.plan148`: Lernplan-Abschluss pro Tag.
  - `S.subjectUsed148`: zuletzt geöffnete Fächer, für die Sortierung.
  - `S.settings.tour148`, `tour148Done`, `tour148Off`, `tour148HintOff`: Einführung.
  - `S.settings.focusIntro148`: Fokus-Methoden-Intro gesehen.
  - `S.settings.motion148`: Bewegung `system` oder `reduced`.
  - `S.settings.subjSort148`: Fächersortierung.
- Die Migration ist idempotent: `S.xp148.migrated` verhindert eine zweite Übernahme.
- Genesis/Prestige: `S.genesis114` und die Supabase-Tabellen bzw. -Funktionen aus `setup-trade115.sql` bleiben **unverändert erhalten**. Sie gelten als veraltet und werden nur gelesen, für die XP-Übernahme.

## 4. XP und Level

- **Übernahme:** `total = genesis114.xp + prestige × 99 000`. Diese Formel bildet die bisherige Logik ab, nach der ein Prestige 99 000 XP entsprach. Niemand verliert XP. Der alte Stand wird in `S.xp148.legacyXP` und `legacyPrestige` mitgeschrieben.
- **Zentral:** Alle Vergaben laufen über `XP148.earn(n, key)`. `earn114` ist als Kompatibilitäts-Hülle umgeleitet.
- **Kein Farming und keine Doppelvergabe:** Jede Vergabe mit Schlüssel zählt nur einmal. Schlüssel werden 3 Tage gespeichert. Zusätzlich werden identische Vergaben innerhalb von 800 ms verworfen.
  - Karteikarte: höchstens 10 XP pro Karte und Tag.
  - Skill-Stufe und Tree: je einmal.
  - Probeprüfung: einmal pro Prüfung, `min(60, 10 + 5 × Fragen)`.
  - Lernplan komplett: 15 XP pro Tag.
- **Levelkurve (stetig):** `kosten(L) = L<100 ? round(300 + 700·((L−1)/99)^1.1) : 1000 + 60·(L−100)`.
  - Die Kosten pro Level liegen unter Level 100 nie über den alten 1000 XP. Deshalb steigt **niemand ab**. Fast alle Nutzer steigen nominell auf, zum Beispiel 23 450 XP: vorher Level 24, jetzt Level 52. Diese Verschiebung ist bewusst so gewählt.
  - Level 100 braucht 62 349 XP gesamt.
- **Levelsymbole:** parametrisches SVG. Polygonseiten, Ringe, Orbits und Glow wachsen mit der Stufe. Es gibt keine Bilddateien.
- **Profil:** Level, Symbol, Fortschrittsbalken und „noch X XP bis Level Y“, dazu aufklappbar „So bekommst du XP“. Die Prestige-Kachel ist entfernt.

## 5. Einführung (Tour)

- Die Tour hat 8 Stationen: Heute/Lernplan, Fächer/Materialien, Üben, Fokus, Skill Trees, Note Universe, Chat/Freunde, Profil/XP.
- Ein echter Spotlight liegt auf echten Elementen. Wo die Station es verlangt, klickt man selbst, zum Beispiel auf „Fächer“. Ist das Ziel unsichtbar, etwa in der mobilen Navigation, öffnet „Öffnen“ die Seite direkt.
- Steuerung: Zurück, Weiter, Station überspringen, Beenden (mit Rückfrage) und „Nicht mehr automatisch anzeigen“.
- Die Browser-Zurück-Taste springt zur passenden Station.
- Escape fragt nach, Tab bleibt im Panel, und eine Live-Region sagt Stationswechsel an. Das Panel wird so platziert, dass es das Ziel nicht verdeckt.
- **Start:** Neue Nutzer sehen die Tour automatisch auf „Heute“. Bestehende Nutzer, die die v147-Tour schon gesehen haben, bekommen dort nur eine Hinweis-Karte, die sich ausblenden lässt.
- **Wiederholen:** „Mehr“ → Hilfe → „Einführung erneut ansehen“, oder Einstellungen → Lernen & Hilfe.

## 6. Bereiche (Kurzüberblick)

- **Navigation / Mehr:**
  - Genesis ist überall entfernt; `go('genesis114')` leitet zum Profil um.
  - „Mehr“ ist ein Dialog mit Gruppen und einem Hilfe-Bereich.
  - Es ist immer nur ein Overlay offen. Klick außerhalb und Escape schließen.
  - Jede Ansicht steht im URL-Hash: Zurück, Vor und Neu laden funktionieren.
- **Heute:**
  - Reihenfolge: Begrüßung → Termine/Aufgaben → Lernplan (kompakt, ausklappbar) → Schnellaktionen → Statistik.
  - Der Lernplan entsteht nur aus echten Daten: fällige Karten nach Fach und Ordner, Prüfungen in den nächsten 14 Tagen, begonnene Skill Trees.
  - Ohne Daten erscheint ein ehrlicher Leerzustand mit Alternativen.
- **Fächer:**
  - Filter Alle/LK/GK und Sortierung (Standard, A–Z, zuletzt genutzt).
  - Themenordner erscheinen als Karten.
  - „+ Material“ öffnet eine Typauswahl (Notiz, Foto, PDF, Link, Karteikarte).
  - „Noten“ ist ein eigener, auffälliger Button.
- **Üben:**
  - Empfehlungen aus echten Daten, gruppiert nach LK/GK, Filter Alle/LK/GK.
  - Ohne passende Daten erscheint ein ehrlicher Leerzustand und „Alle Fächer anzeigen“.
- **Fokus:**
  - Ein Methoden-Intro erscheint einmal; „Methoden erklären“ ist immer verfügbar.
  - Die Methoden liegen als Kartenstapel, bedienbar mit Hover, Touch und Tastatur.
- **Chats/Freunde:**
  - Getrennte Tabs.
  - „Freunde hinzufügen“ ist prominent, in 3 Schritten mit eigenem Code.
  - Status-Überschriften: „Gesendet – wartet auf Annahme“ und „Anfragen an dich“.
- **Skill Trees:**
  - Alle Trees bleiben, auch Sozialkunde.
  - Sanfte Kamerafahrt zum Tree und eine Zurück-Taste.
- **Exam Lab:**
  - Der Ablauf ist in 4 Schritten erklärt.
  - Eine Prüfung entsteht aus Fach und Thema, auch **ohne eigene Karteikarten**. Quellen sind Themenvorlagen aus dem vorhandenen Lehrplan, eigene Karten und in Mathe lokal generierte Rechenaufgaben.
  - Vor dem Start gibt es eine Zusammenfassung und einen Hinweis, wenn weniger Fragen verfügbar sind.
  - Es gibt keine KI. Freie Antworten bewertet man selbst.
- **Class Hub:** Klassenkarten und Tabs Überblick, Lernsets, Termine und Einladen.
- **Community Library:**
  - Suche, Filter, Sortierung und „Passend zu deinen Fächern“.
  - Es werden nur vorhandene Qualitätssignale gezeigt (Kartenzahl, Datum). Bewertungen werden nicht erfunden.
- **Kalender:** Beim Tages- und Monatswechsel werden nur Kalender und Agenda ausgetauscht; die Seite wird nicht neu gerendert. Damit ist das schwarze Flackern beseitigt.
- **Wrapped:**
  - Partikel schießen kräftig nach oben und werden stetig langsamer, berechnet als `1 + 46·e^(−t/0,42)`.
  - Bei Reduced Motion erscheint ein Standbild.
- **Note Universe:**
  - Dynamisches Schwarzes Loch mit Ereignishorizont, Photonenring, Akkretionsscheibe, Lensing-Bögen und Doppler-Asymmetrie. Die Geschwindigkeit hängt vom Radius ab (ω ∝ r^−1,5).
  - Drehen, Neigen, Zoomen; mobil auch per Pinch.
  - Neue Standardfarbe „Radiant White“. Die Farbe wirkt auf alle Elemente.
  - Einstellungen in 4 Kategorien: Aussehen, Universum, Bewegung, Erweitert.
- **Einstellungen:** gruppiert in Darstellung, Lernen & Hilfe (Tagesziel, Bewegung, Einführung, Methoden) und aufklappbar Grunddaten, Status, Dienste und Konto.

## 7. Performance

- Das Universe zeichnet in einer einzigen `requestAnimationFrame`-Schleife.
- Partikel liegen in vorab angelegten `Float32Array`-Pools; im Frame entstehen keine neuen Objekte.
- Glow und Photonenring kommen aus gecachten Sprites.
- Die Qualität passt sich an: 260, 520 oder 900 Scheiben-Partikel, je nach gemessener Frame-Zeit.
- Ist der Tab unsichtbar, pausiert das Universe: Der Browser drosselt `requestAnimationFrame`, und zusätzlich prüft `document.hidden` im Zeichenloop. Verlässt man die Seite, endet der Loop.
- FPS, Frame-Zeit, Stufe und Long Tasks sind in `window.__perf148` lesbar.
- Der Genesis-Renderer läuft nicht mehr dauerhaft mit (siehe Abschnitt 2).
- Die Qualität steigt nach etwa 400 flüssigen Frames (unter 17,5 ms) eine Stufe und sinkt nach etwa 90 langsamen Frames (über 24 ms). Bei bis zu 4 CPU-Kernen oder unter 600 px Breite startet sie auf „sparsam“. In den Einstellungen lässt sie sich unter „Erweitert“ fest auf niedrig oder hoch setzen.
- Gemessene Werte stammen **nur aus Headless-Chrome ohne GPU**: meist 59–60 FPS mit Aufstieg auf „mittel“ (520 Partikel), in einem Lauf nur 18 FPS. Diese Werte sind **nicht repräsentativ für echte Geräte**.

## 8. Barrierefreiheit

- Aktuelle Seite in der Navigation mit `aria-current`.
- Tabs mit `role=tab` / `aria-selected`; Segmente mit `aria-pressed`.
- Dialoge mit Fokusführung; Escape schließt.
- Die Tour hat eine Live-Region und einen Fokus-Trap.
- Das Universe-Canvas hat ein `aria-label`; der Einstellungs-Button hat `aria-expanded`.
- Seitentitel bleiben als `h1` für Screenreader erhalten.
- Reduced Motion gilt per Systemeinstellung **oder** per App-Einstellung „Bewegung: reduziert“ (`body.rm148`).

## 9. Teststatus (ehrlich)

**Statisch geprüft**
- Syntax aller JS-Dateien.
- Jede Ersetzung in `index.html` und `academy116.js` wurde per Assert auf genau einen Treffer geprüft.

**Automatisiert getestet** (headless Chrome, Playwright, **Supabase-Mock**; Skript nicht im ZIP)

27 Prüfungen, alle bestanden, keine JS-Fehler, mit dem Datenstand eines bestehenden Nutzers:
- XP und Level:
  - XP-Übernahme ergibt 122 450.
  - Ein gleicher Schlüssel zählt einmal; verschiedene Schlüssel zählen einzeln.
  - Eine Karte zweimal am selben Tag bewerten gibt nur 10 XP.
  - Die Levelkurve ist monoton und kostet unter Level 100 höchstens 1000.
- Genesis ist nicht erreichbar und nicht im Menü.
- Hash und Browser-Zurück funktionieren.
- Kalender: Tag- und Monatswechsel ohne `render()`.
- Exam Lab:
  - Die Prüfung startet für Englisch ohne Karten.
  - Für Mathe gibt es Rechenthemen.
- Material: Panel mit 5 Typen; eine Notiz lässt sich speichern.
- Fokus-Intro erscheint.
- Es ist nur ein Dialog gleichzeitig offen; Escape schließt.
- Tour: 8 Stationen, „Nicht mehr anzeigen“ und Beenden werden gespeichert.
- Universe: FPS-Messung läuft, die Qualität steigt bei flüssigen Frames von 260 auf 520 Partikel, Radiant White ist Standard, die Einstellungen haben 4 Kategorien.
- `save()` schreibt in den Mock.

Mit dem Datenstand eines Neunutzers: alle bis auf eine bestanden. Das Fokus-Intro erscheint absichtlich nicht, solange die Einführung läuft.

**Lokal im Browser geprüft** (Screenshots, headless Chrome)
- Desktop 1366 × 860 und Mobil 390 × 844, alle Hauptseiten.
- Tourablauf mit echtem Klick, Zurück-Taste und Escape-Rückfrage.
- Nahaufnahme des Schwarzen Lochs.
- Wrapped mit Reduced Motion.

**Manuell getestet:** nichts. Es gab kein echtes Gerät und keine echte Person.

**Nicht getestet**
- Echtes Supabase: Login, Sync zwischen Geräten, Chat-, Freundes-, Community- und Class-Hub-RPCs mit echten Daten. Mit dem Mock liefern diese nur leere Listen.
- Safari/iOS, Firefox, echte Touch-Gesten (Pinch war nur synthetisch).
- Echte Screenreader (NVDA, VoiceOver).
- Bild- und PDF-Upload über das neue Material-Panel; es nutzt die bestehenden Upload-Felder weiter.
- Die Wrapped-Animation in Bewegung; nur Standbilder wurden angesehen.
- Leistung auf echten, schwachen Geräten.

## 10. Bekannte Grenzen / offene Punkte

- **Class Hub:** Es gibt keinen Tab „Mitglieder“, weil die Datenbank keine RPC für Mitgliederlisten hat. Eine neue RPC wäre eine Schemaänderung und wurde deshalb nicht gebaut.
- **Freundesanfragen:** Der Status „abgelehnt“ wird nicht angezeigt, weil die vorhandene RPC ihn nicht liefert.
- **Community Library:** Es gibt keine Bewertungen oder Downloadzahlen, weil diese Daten nicht existieren. Angezeigt werden nur Kartenzahl, Fach und Datum.
- **Exam Lab:**
  - Freie Antworten werden selbst bewertet, nicht automatisch.
  - Die Themenvorlagen kommen aus dem vorhandenen Lehrplan der App und sind nicht für jedes Fach gleich umfangreich.
- **Levelverschiebung:** Durch die neue Kurve haben die meisten Nutzer nominell ein höheres Level als vorher. Die XP bleiben identisch.
- **Gespeicherter Edelstein- und Genesis-Bestand:** bleibt in den Daten, ist aber nicht mehr sichtbar oder handelbar.
- **`sw.js`:** war in v147 leer und bleibt leer. Offline-Caching gibt es also weiterhin nicht.

## 11. Bewusst unverändert

- Datenmodell für Fächer, Karten, Notizen, Ordner, Noten, Termine und Fokus-Sessions.
- Lernalgorithmus der Karteikarten (Boxen und Intervalle).
- Supabase-Anbindung, Auth, RPCs, alle `setup-*.sql`.
- Inhalte der Skill Trees und des Lehrplans.
- Chat-Funktion und Benachrichtigungen.
- Themes und Profilbild/Banner.
- Datenexport und Löschen des Kontos.

## v149
- Fokus-Karten ohne Überlappung, vollständige Beschriftung und Scrollposition.
- Exklusives animiertes Methoden-Akkordeon.
- Dekorative Headergrafiken entfernt; dezente UI-Animationen mit Reduced Motion.
