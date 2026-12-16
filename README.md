# Mein Fortschritt – iPhone-Web-App

Eine private Progressive Web App (PWA) mit Dunkelmodus. Keine Installation von Node.js oder Programmierkenntnisse nötig.

## Schnellstart am Windows-PC
1. Alle Dateien dieses Ordners zusammenlassen.
2. Kostenloses GitHub-Konto erstellen und ein neues **öffentliches** Repository `mein-fortschritt` anlegen.
3. Alle Dateien **aus dem ZIP** in die oberste Ebene des Repositorys hochladen (nicht die ZIP selbst).
4. Unter **Settings → Pages → Build and deployment** `Deploy from a branch`, `main` und `/ (root)` wählen, dann speichern.
5. Die veröffentlichte Adresse ist in der Regel `https://BENUTZERNAME.github.io/mein-fortschritt/`.
6. Auf dem iPhone diese Adresse in Safari öffnen, Teilen → Zum Home-Bildschirm hinzufügen → Als Web-App öffnen → Hinzufügen.

## Nutzung
- **Heute:** vier einfache Tageschecklisten.
- **Träume:** Traumtagebuch, Klartraum-Markierung, Suchfunktion.
- **Rücken:** Übungen, Dauer und Schmerzbewertung.
- **Ich:** Stil, Hobbys, persönliche Erkenntnisse, kleine Fotos (unter 1 MB).
- **Handy:** Bildschirmzeit täglich manuell erfassen, Ziel anpassen.
- **Statistik:** 7, 30, 90 und 365 Tage.
- **Mehr:** **Gesamtes Backup herunterladen (JSON)**, CSV für Excel, nur Träume als CSV und JSON-Import.

## Wichtige Hinweise
- Der Code ist bei einem öffentlichen GitHub-Repository öffentlich. Persönliche Einträge werden **nicht** in GitHub gespeichert, sondern lokal in IndexedDB des jeweiligen Browsers.
- Die App synchronisiert **nicht** zwischen PC und iPhone. Wenn du sie auf beiden Geräten nutzt, hat jedes Gerät zunächst eigene Daten. Mit JSON-Export und Import kannst du Daten übertragen, dabei werden die bisherigen Einträge des Zielgeräts ersetzt.
- Ein JSON-Backup enthält **alle persönlichen Texte und Fotos im Klartext**. Bewahre es geschützt auf.
- Ein CSV-Export enthält keine Bilder und keine Checklisten. Für eine vollständige Sicherung **JSON** verwenden.
- Browserdaten können gelöscht werden. Deshalb regelmäßig ein Backup herunterladen und beispielsweise in iCloud Drive oder OneDrive speichern.
- Die App misst Bildschirmzeit nicht automatisch; sie wird manuell vom iPhone übernommen.
- Der Rückenbereich ist ein Protokoll, keine medizinische Übungsanweisung.
- Ein Öffnen von `index.html` per Doppelklick funktioniert wegen Browser-Sicherheitsregeln nicht zuverlässig. Nutze HTTPS-Hosting oder einen lokalen Webserver.
- Die App benötigt kein Build-System und keine kostenpflichtigen APIs.
