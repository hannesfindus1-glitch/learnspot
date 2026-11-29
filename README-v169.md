# Learnspot v169 – lokale KI + Lernchat

## Installation
Den kompletten ZIP-Inhalt wie bisher in das Repository übernehmen (Backup empfohlen). Für die lokale KI sind keine neuen SQL-Migrationen, API-Schlüssel, Supabase Edge Functions oder kostenpflichtigen KI-Konten erforderlich. Bestehende Learnspot-Anmeldung und Datensynchronisierung bleiben unverändert. Die in v168 eingeführte Online-KI bleibt als ausdrücklich wählbare Alternative enthalten; dafür gilt README-v168.md.

## Lokale KI benutzen
1. Learnspot über HTTPS öffnen, vorzugsweise mit aktuellem Chrome oder Edge auf einem geeigneten PC.
2. Exam Lab öffnen, „Lokale KI · ohne API“ wählen (Standard) und Themen eingeben. Alternativ über „Lernchat öffnen“ oder das Mehr-Menü den freien Lernchat öffnen.
3. Beim ersten Start den Modell-Download bestätigen. Internetzugang, mehrere GB freier Speicher und eine WebGPU-fähige Grafikeinheit sind notwendig. Das Modell wird vom WebLLM-CDN / Modellhost heruntergeladen; die Browser-Cache-Verfügbarkeit bestimmt, ob es beim nächsten Besuch erneut geladen werden muss.
4. Im KI-Modellmenü steht standardmäßig Qwen2.5 3B zur Verfügung (geschätzt 2,8 GB VRAM laut WebLLM, zusätzliche Geräte-Ressourcen erforderlich); alternativ das kompaktere Qwen2.5 1,5B (ca. 1,8 GB VRAM). Die tatsächliche Download-Größe ist abhängig von Modellartefakten und Cache. Die Modelle sind nicht in der ZIP enthalten.
5. Lernpakete, Erklärungen und offene Antwortbewertungen werden lokal erzeugt. Die App zeigt Fortschritt und Fehler an; mit „KI stoppen“ kann ein lokaler Vorgang beendet werden. Bei langen Dokumenten mehrere Lernbereiche erstellen (lokal maximal sechs Textabschnitte von ca. 2.400 Zeichen; kleinere Themenblöcke sind für gute Ergebnisse vorzuziehen).

Der freie Lernchat verwendet immer die lokale KI. Chatverlauf wird nicht dauerhaft gespeichert. Exam-Lab-Lernpakete und Antworten werden wie bisher im bestehenden kontobezogenen Datenspeicher gespeichert und gegebenenfalls mit Supabase synchronisiert. Lokale Modellinferenz überträgt die Prompts nicht an einen KI-Anbieter; Download/Browser-Bibliotheken, bestehende App-Synchronisierung und sonstige Netzwerkfunktionen bleiben bestehen. Keine Live-Webrecherche, keine garantierte fachliche Richtigkeit. Kleine Modelle können schlechter erklären, Fragen auslassen oder ungültige Antworten liefern. Keine vorgetäuschten KI-Inhalte bei Fehlern. Smartphone-/iOS-Kompatibilität und tatsächliche Modellleistung hängen vom Gerät ab; nicht garantiert.

## Technische Umsetzung
- `localai169.js`: Modell-/Modusauswahl, Worker-Lebenszyklus, begrenzte strukturierte Generierung, Erklärungen, Bewertung, Lernchat und Fehlerbehandlung.
- `localai169-worker.js`: echte WebLLM-Inferenz mit gepinnter CDN-Version 0.2.89, Qwen2.5-Modelle, JSON-Modus.
- `premium168.js`: lokale Standardroute, explizit wählbare Online-Route, Status/Bedienelemente.
- `localai169.css`: Chat und responsive Steuerung.

## Tests und Grenzen
- JavaScript-Syntax geprüft.
- Desktop-Smoke-Test (Chromium, simulierte Online-KI): Lernpaket, Übung, Fokuswechsel, Graph-Einstellungen und Level-Dialog bestanden.
- Lokaler Adapter mit simuliertem Worker: Generierung, Bewertungsgrenzen, Klausurbewertung, Erklärungen und ungültige Antworten geprüft. Kein echter Modelldownload oder WebGPU-Inferenztest in dieser Umgebung. Kein Live-Deployment, kein vollständiger Mobiltest. Bitte echte Generierung auf dem Zielgerät prüfen.
- Die offenen Design-/Funktionsanforderungen von v168 bleiben bestehen; v169 fokussiert sich auf die lokale KI.

Dokumentation: https://webllm.mlc.ai/docs/user/get_started.html und https://webllm.mlc.ai/models/.
