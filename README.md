# Lebensmittel-Scanner Berlin

Mobile Website (HTML/CSS/JavaScript, ohne Build-Schritt), mit der man im Supermarkt den Barcode eines Lebensmittels scannt oder ein Produkt sucht und dann sieht:

- Nährwerte pro 100 g und pro Portion, mit Anteil am Tagesbedarf
- eine Bewertung von 0 bis 100 (Gut / In Maßen / Selten)
- „Gut für“: welche Organe und Körperfunktionen profitieren
- „Darauf achten“: Zucker, Salz, gesättigte Fette, Zusatzstoffe, Allergene
- „Wie viel ist sinnvoll?“ nach Empfehlungen von DGE und WHO
- einen Katalog, filterbar nach Berliner Supermarktketten (Edeka, Rewe, Aldi, Lidl, Netto, Penny, Kaufland)

**Kein medizinischer Rat.** Die Angaben dienen der allgemeinen Information.

## Datenquelle

[Open Food Facts](https://world.openfoodfacts.org) (Lizenz ODbL). Ohne Internetzugriff (z. B. in der Claude-Vorschau) zeigt die Seite 18 Beispielprodukte mit gerundeten Durchschnittswerten.

## Lokal starten

Kamera-Zugriff braucht HTTPS oder `localhost`:

```bash
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

## Versionen

Jede Version ist ein Git-Tag (`v0.1.0`, `v0.2.0`, …) mit einem GitHub-Release. Änderungen stehen in [CHANGELOG.md](CHANGELOG.md).

Zu einer älteren Version springen:

```bash
git checkout v0.1.0      # alte Version ansehen
git checkout main        # zurück zur neuesten Version
```

Auf GitHub: unter **Releases** oder **Tags** die gewünschte Version auswählen und „Source code (zip)“ herunterladen.
