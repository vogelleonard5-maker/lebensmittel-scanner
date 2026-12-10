# Änderungen

## v0.2.0 – 2026-12-10

Kompakte Handy-Oberfläche mit einer einzigen Ansicht.

Commit: [e27ecbb](https://github.com/vogelleonard5-maker/lebensmittel-scanner/commit/e27ecbbd1c2039abe918619a2dd408a6528fe51c)

- Alles auf einer Seite: Scanner oben, darunter Suche, Markt-Filter und Produktliste
- Produktinfos öffnen sich als kompaktes Infofenster (von unten, am Desktop zentriert)
- Nährwerte als Ampel-Kacheln (4 × 2), „Gut für“ als kleine Chips, Warnhinweise als Punktliste
- Portion, Tagesbedarf und Zutaten aufklappbar, damit das Fenster kurz bleibt
- Barcode-Nummer direkt ins Suchfeld eintippbar
- Kleinere Schriften und Abstände, Breite auf 520 px begrenzt

## v0.1.0 – 2026-12-10

Commit: [33e9e05](https://github.com/vogelleonard5-maker/lebensmittel-scanner/commit/33e9e05ae864034f24df955a7e17b9904218bdd3)

Erste Grundstruktur.

- Scanner: Barcode per Kamera (BarcodeDetector, sonst ZXing), per Foto oder per eingetippter Nummer
- Produktsuche (Open Food Facts, sonst Beispielprodukte)
- Katalog nach Supermarktkette und Kategorie
- Produktseite mit Bewertung, Nährwerttabelle, „Gut für“, „Darauf achten“, Mengenempfehlung, Zutaten
- Hinweis „Kein medizinischer Rat“
- 18 Beispielprodukte für die Offline-Vorschau
