# Learnspot v180 – Focus Music & Dashboard

Basis: v179-Cohesive-Design. Keine neue Datenbankmigration.

- Dunkleres, neutraleres Standardtheme mit abgestuften Graphit-/Schwarzflächen und abgestimmter Navigation. Andere Themes behalten ihre Farbfamilie. Universe- und Focus-Hintergrund wurden nicht ersetzt.
- Größeres Mehr-Menü mit größeren Icons, Texten und Klickflächen.
- Heute: Wochenübersicht, Einführung, Start-in-5-Schritten, Termine, Lernplan, Schnellaktionen und Fächer separat anordnen. Mausgriff mit grab/grabbing-Cursor, flüssiges Verschieben der Nachbarbereiche, lokale Reihenfolge pro Konto/Browser, Zurücksetzen, Pfeiltasten und Touch-Unterstützung (nicht auf physischem Touchgerät getestet). Termine/Lernplan stehen auf ausreichend breiten Bildschirmen nebeneinander, wenn sie direkt aufeinander folgen. Die Grußzeile bleibt oben.
- Focus Music: direkte HTTPS-Links zu Spotify-Playlist, -Album oder -Titel sowie YouTube-Videos und -Playlists speichern und im jeweiligen offiziellen Player öffnen. Öffnen beim Fokusbereich, auch bei laufender Session. Schließen oder Wechsel aus Fokus entfernt den Player; Wiedergabe endet dabei. Der Player wird bei normalen Fokus-Neurendern nicht neu erzeugt. Links/optionale Namen bleiben lokal pro Konto gespeichert. Kein Spotify-Schlüssel und keine automatisierte Spotify-zu-YouTube-Titelübertragung. Spotify kann Hörproben liefern; vollständige Spotify-Wiedergabe hängt von Konto, Dienst und Browser ab. YouTube kann Werbung anzeigen und einzelne Videos für Embeds sperren. Ein externer Öffnen-Link bleibt verfügbar.

## Tests
`tests/smoke180.py`: lokaler Chromium-Test mit simulierten Kontodaten, In-Memory-Storage (Testbrowser blockiert direkte Navigation) und nachgebildeten Embed-Dokumenten. Maus-/Tastaturreihenfolge, Wiederherstellung bei Neurendern, Zurücksetzen, Menüsuchfunktion, Linkvalidierung für die geprüften Beispiele, Wechsel der Player, Playlist-Liste und Verlassen von Fokus, mobile Breite. Keine beobachteten JavaScript-Seitenfehler. Echte Musikwiedergabe, browserübergreifende Speicherung, volle Windows-App und Live-Supabase nicht geprüft.

## Installation
Alle Dateien aus der ZIP einschließlich assets wie gewohnt ersetzen. Keine SQL-Ausführung erforderlich.
