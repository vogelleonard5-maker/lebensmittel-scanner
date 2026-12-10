# Gentechnik-Check

Mobile Website (HTML, CSS, JavaScript, ohne Build-Schritt) für den Einkauf: Barcode scannen oder Produkt suchen und sofort sehen, **ob ein Lebensmittel Gentechnik enthält**.

Live: https://vogelleonard5-maker.github.io/lebensmittel-scanner/

**Kein medizinischer Rat.** Maßgeblich ist immer die Kennzeichnung auf der Packung.

## Was die App zeigt

- **Gentechnik-Status als Prüfstempel:** Mit Gentechnik, Ohne Gentechnik (Siegel „Ohne GenTechnik“ oder Bio), Nicht deklariert, Unklar (tierische Zutaten ohne Siegel) oder Keine Daten.
- **Meldung zum Wegtippen:** Bei Produkten mit Gentechnik erscheint zuerst eine rote Vollbild-Meldung. Erst nach „Verstanden“ öffnet sich das Produkt.
- **Prüfprotokoll:** fünf Punkte (Zutatenliste, Kennzeichnung, Siegel, tierische Zutaten, Risiko-Pflanzen wie Soja, Mais, Raps, Zuckerrübe) und die Zutatenliste mit farbigen Markierungen.
- **Alternative** ohne Gentechnik aus derselben Kategorie.
- **Ernährung:** Bewertung 0 bis 100, „Lieber weglassen“, wenn ein Produkt keinen nennenswerten Nutzen hat, Nährwerte, „Gut für“, Mengenempfehlung nach DGE und WHO.
- **Herkunft:** Herkunftsland, Hersteller, Produktfoto (das neueste von Open Food Facts, sonst ein gezeichnetes Bild; eigenes Foto möglich).
- **Profil:** Gentechnik-Bilanz, Tage ohne Gentechnik in Folge, Kalender der letzten 14 Tage, Ernährungs-Durchschnitt, Tipps, Liste der gegessenen Produkte mit Rückgängig.
- **Beispieldaten:** Beim ersten Besuch füllt die App das Profil mit 14 Beispieltagen, damit man sieht, wie ein gefülltes Profil aussieht. Ein Tipp auf „Entfernen“ im Profil löscht sie wieder.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Seitengerüst |
| `css/app.css` | Gestaltung (hell und dunkel) |
| `js/data.js` | Beispielprodukte, Nährstoff-Tabellen, Empfehlungen, Herkunft |
| `js/app.js` | App-Logik: Scanner, Gentechnik-Prüfung, Produktfenster, Profil, Login |
| `config.js` | Zugangsdaten für den Login-Server (Supabase) |
| `supabase/schema.sql` | Datenbank-Tabelle für das Profil |

## Login einrichten

Ohne Einrichtung speichert die App das Profil auf dem jeweiligen Gerät. Für Login und Speicherung auf allen Geräten:

1. Kostenloses Projekt auf [supabase.com](https://supabase.com) anlegen (Region z. B. Frankfurt).
2. Im **SQL Editor** den Inhalt von [`supabase/schema.sql`](supabase/schema.sql) ausführen.
3. Unter **Authentication → URL Configuration** die Site URL `https://vogelleonard5-maker.github.io/lebensmittel-scanner/` eintragen und dieselbe Adresse unter **Redirect URLs** hinzufügen (nötig für Bestätigungs-Mail, Login-Link und „Passwort vergessen“).
4. Unter **Project Settings → API** die Project URL und den `anon public` Key in [`config.js`](config.js) eintragen.

Der anon-Key darf öffentlich im Code stehen; die Daten schützt Row Level Security (jede Person sieht nur ihre eigenen Einträge). Einträge, die vor dem ersten Login auf dem Gerät gesammelt wurden, werden beim Anmelden ins Konto übernommen. Beispieldaten bleiben nur auf dem Gerät.

Der Login bietet Anmelden mit Passwort, Registrieren, Login-Link per E-Mail und „Passwort vergessen“.

## Datenquelle

[Open Food Facts](https://world.openfoodfacts.org) (Daten: ODbL, Produktbilder: CC BY-SA). Ohne Internetzugriff (z. B. in der Claude-Vorschau) zeigt die Seite 22 Beispielprodukte mit gerundeten Durchschnittswerten; zwei davon sind ausgedachte Importprodukte mit Gentechnik zum Ausprobieren.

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
