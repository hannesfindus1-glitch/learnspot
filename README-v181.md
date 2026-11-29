# Learnspot v181 – Update-Fix

Basis v180. Neue Dashboard- und Musikfunktionen sind jetzt direkt in index.html eingebettet, damit sie auch bei nicht geladenen neuen design180-Dateien verfügbar sind. Alle bisherigen Abhängigkeiten bleiben erhalten. Die Anzeige „v181 · Dashboard“ unter der Begrüßung bestätigt die neue Version. Die Musiklinks und Dashboard-Reihenfolge verwenden weiterhin die bisherigen v180-Speicherschlüssel. Der neue Service Worker übernimmt ohne Wartephase und enthält keinen Anwendungscache.

Installation: ZIP entpacken und alle Dateien im bisherigen GitHub-Pages-Veröffentlichungsverzeichnis ersetzen; insbesondere index.html und sw.js. Anschließend Website neu laden (Strg+F5 im Browser). Keine Supabase-Änderungen, keine Browserdaten löschen. Bei fehlender Versionsanzeige die GitHub-Pages-Veröffentlichung überprüfen.

Spotify bleibt ein offizieller Embed; volle Wiedergabe ist nicht garantiert.
