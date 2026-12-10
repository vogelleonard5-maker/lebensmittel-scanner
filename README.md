# Lebensmittel-Scanner Berlin

Mobile Website (HTML/CSS/JavaScript, ohne Build-Schritt), mit der man im Supermarkt den Barcode eines Lebensmittels scannt oder ein Produkt sucht und dann sieht:

- Nährwerte pro 100 g und pro Portion, mit Anteil am Tagesbedarf
- eine Bewertung von 0 bis 100 (Gut / In Maßen / Selten)
- „Gut für“: welche Organe und Körperfunktionen profitieren
- „Darauf achten“: Zucker, Salz, gesättigte Fette, Zusatzstoffe, Allergene
- „Wie viel ist sinnvoll?“ nach Empfehlungen von DGE und WHO
- einen Katalog, filterbar nach Berliner Supermarktketten (Edeka, Rewe, Aldi, Lidl, Netto, Penny, Kaufland)

**Kein medizinischer Rat.** Die Angaben dienen der allgemeinen Information.

## Profil und Login

Produkte lassen sich nach dem Scannen mit „Zum Profil hinzufügen“ ins Profil übernehmen (oder eben nicht). Das Profil zeigt den Tagesdurchschnitt von Energie, Zucker, gesättigten Fetten, Salz, Ballaststoffen und Eiweiß für heute, 7 oder 30 Tage, eine Ø-Bewertung und Tipps.

Ohne Einrichtung speichert die Seite das Profil nur lokal im Browser. Für Login und Speicherung auf allen Geräten:

1. Kostenloses Projekt auf [supabase.com](https://supabase.com) anlegen (Region z. B. Frankfurt).
2. Im **SQL Editor** den Inhalt von [`supabase/schema.sql`](supabase/schema.sql) ausführen.
3. Unter **Authentication → URL Configuration** die Site URL `https://vogelleonard5-maker.github.io/lebensmittel-scanner/` eintragen.
4. Unter **Project Settings → API** die Project URL und den `anon public` Key in [`config.js`](config.js) eintragen.

Der anon-Key darf öffentlich im Code stehen; die Daten schützt Row Level Security (jede Person sieht nur ihre eigenen Einträge). Lokal gespeicherte Einträge werden beim ersten Login ins Konto übernommen.

## Datenquelle

[Open Food Facts](https://world.openfoodfacts.org) (Daten: ODbL, Produktbilder: CC BY-SA). Ohne Internetzugriff (z. B. in der Claude-Vorschau) zeigt die Seite 18 Beispielprodukte mit gerundeten Durchschnittswerten.

## Lokal starten

Kamera-Zugriff braucht HTTPS oder `localhost`:

```bash
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

## Versionen

Jede Version ist ein eigener Commit, dessen Titel mit der Versionsnummer beginnt (`v0.1.0: …`, `v0.2.0: …`). Die Liste aller Versionen mit Commit-Links steht in [CHANGELOG.md](CHANGELOG.md).

Zu einer älteren Version springen:

- **Auf GitHub:** im CHANGELOG auf den Commit der Version klicken, dann „Browse files“. Dort lässt sich der Stand auch als ZIP herunterladen.
- **Mit Git:**

```bash
git log --oneline          # alle Versionen anzeigen
git checkout <commit>      # alte Version ansehen
git checkout main          # zurück zur neuesten Version
```
