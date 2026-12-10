# Änderungen

## v0.7.1 – 2026-12-10

Rechtschreibung, richtige Produkte und bessere Fotos.

Commit: [2702114](https://github.com/vogelleonard5-maker/lebensmittel-scanner/commit/27021143a15155cda39d5108cbc663fa396d1698)

- Beispielprodukte sind jetzt echte Produkte mit Barcode statt „Eigenmarke“ oder „Importware“: Blütenzarte Köllnflocken, Nutella 450 g, Coca-Cola 0,33 l, GUT&GÜNSTIG Vollmilch, Gouda und Bio-Eier (Edeka), Milbona Joghurt (Lidl), Ehrmann Almighurt Erdbeere, Müller’s Mühle Beluga-Linsen, Seeberger Walnusskerne, funny-frisch Chipsfrisch, Golden Seafood Lachs (Aldi), Wiltmann Rauchsalami, Alnatura Soja Drink, Gerolsteiner Sprudel, ja! Roggenvollkornbrot. Nährwerte, Zutaten, Siegel und Märkte einzeln geprüft
- Die zwei Gentechnik-Beispiele heißen jetzt „Popcorn aus Gentechnik-Mais“ und „Erdnuss-Riegel mit Gentechnik“ und sind überall als „Ausgedachtes Beispiel“ markiert
- Herkunft mit Quelle (z. B. Kölln: Hafer je zur Hälfte aus Norddeutschland und Finnland; Aldi: Lachs aus Norwegen) und Betriebscode
- Gentechnik-Abzeichen eindeutig: JA, NEIN oder UNKLAR mit Grund („mit Siegel“, „laut Packung“, „wegen Milch“), Spaltenkopf „Gentechnik?“; „Nicht deklariert“ heißt jetzt „Keine Gentechnik (laut Packung)“
- Filter: Mit Gentechnik, Ohne Gentechnik, Nur mit Siegel, Unklar
- Prüfung erkennt auch Stärke, Glukosesirup, Dextrose, Lecithin und Pflanzenöl als Zutaten, die oft aus Gentechnik-Pflanzen stammen (nicht bei Weizen, Kartoffel oder Sonnenblume)
- Obst und Gemüse: „Von diesem Obst oder Gemüse gibt es in der EU keine zugelassenen Gentechnik-Sorten.“
- Fotos: geprüftes Frontfoto sofort, online wird das neueste nachgeladen; weitere Frontfotos, ausgewähltes Foto und erstes hochgeladenes Foto als Ersatz; Bildpfad für 8-stellige Barcodes (z. B. Lidl) korrigiert
- Gescannte Beispielprodukte zeigen die geprüften Daten, Suchergebnisse doppeln sie nicht mehr
- Texte korrigiert: Grammatik („enthält aber viel …“), Siegelname „Ohne GenTechnik“, „Gesündere Wahl“, Tipps und leere Profil-Ansicht
- Zuckergrenze: Obergrenze der WHO von 50 g, gezählt wird nur zugesetzter Zucker (nicht der aus Obst und Milch)
- DGE-Empfehlungen aktualisiert (z. B. etwa ein Ei pro Woche, mindestens 125 g Hülsenfrüchte pro Woche)
- Gespeicherte Beispieltage aus v0.7.0 werden einmalig durch neue mit den echten Produkten ersetzt; eigene Einträge bleiben

## v0.7.0 – 2026-12-10

Neues Layout, Login fürs Handy und Beispielprofil. Alles einmal durchgeprüft.

Commit: [07e97b0](https://github.com/vogelleonard5-maker/lebensmittel-scanner/commit/07e97b06935aa4b08e6811a589c84c6c6a609b1b)

- Neues Design „Prüfbericht“: Scanner als runde Linse mit DNA-Ring, Ergebnis als großer Prüfstempel auf der Statusfarbe
- Prüfprotokoll mit fünf Punkten und farbig markierter Zutatenliste (rot = gentechnisch verändert, gelb = Risiko-Pflanze, unterstrichen = tierisch)
- Alternative ohne Gentechnik direkt im Gentechnik-Reiter
- Kopf im Produktfenster schrumpft beim Scrollen, damit mehr Platz zum Lesen bleibt
- Profil neu: Gentechnik-Bilanz als Ring, Tage ohne Gentechnik in Folge, Kalender der letzten 14 Tage, Ernährungs-Durchschnitt, Tipps, Tagesliste mit kcal und Rückgängig beim Löschen
- Beispieldaten: 14 Beispieltage im Profil, im Profil mit einem Tipp wieder entfernbar
- Login fürs Handy: Vollbild, große Felder, passende Handy-Tastatur, Passwort anzeigen, Anmelden, Registrieren, Login-Link per E-Mail, Passwort vergessen, „Ohne Konto weiter“
- Gezeichnete Produktbilder je Kategorie (Riegel, Chipstüte, Käse, Brot, Becher, Flasche …), wenn kein Foto gefunden wird
- Neue Beispielprodukte: Eier mit Siegel, Bio-Sojadrink, Erdnuss-Riegel mit Gentechnik (Import)
- Prüfung verbessert: erkennt Verneinungen wie „ohne Einsatz gentechnisch veränderter …“ und „GVO-frei“, keine Fehlalarme mehr bei Kakaobutter, Kokosmilch oder Milchsäure
- Suche schont Open Food Facts: Zwischenspeicher, höchstens 8 Suchen pro Minute, Suche erst ab 3 Zeichen
- Beim Scannen werden Live-Daten bevorzugt, Beispieldaten nur noch als Ersatz
- Code aufgeteilt in `index.html`, `css/app.css`, `js/data.js` und `js/app.js`
- Dunkelmodus und ältere iPhones (ohne `light-dark()`) unterstützt

## v0.6.0 – 2026-12-10

Gentechnik als Hauptfokus („Gentechnik-Check“).

Commit: [8f14c45](https://github.com/vogelleonard5-maker/lebensmittel-scanner/commit/8f14c45f8033f9df1ebb3491bd2b1837272f55b8)

- Neuer Name und Startseite „Ist Gentechnik drin?“
- Jedes Produkt zeigt groß zuerst den Gentechnik-Status: Mit Gentechnik / Ohne Gentechnik / Keine Gentechnik deklariert / Unklar (Tierfutter) / Keine Daten
- Liste mit Gentechnik-Abzeichen statt Bewertung, Produkte mit Gentechnik stehen oben
- Filter nach Gentechnik-Status
- Profil zeigt, wie viele gegessene Produkte Gentechnik enthielten
- Datenbank-Schema: neue Spalte `gmo`

## v0.5.1 – 2026-12-10

Gentechnik-Meldung kommt zuerst.

Commit: [2405a9d](https://github.com/vogelleonard5-maker/lebensmittel-scanner/commit/2405a9d3d1047df50666147a5b7713df4502dd76)

- Bei gekennzeichneten Produkten erscheint die Gentechnik-Meldung sofort als erste Info, noch bevor das Infofenster aufgeht; erst nach „Verstanden“ öffnet sich das Produkt
- Rotes Gentechnik-Banner steht ganz oben im Infofenster
- Erkennung prüft zusätzlich die englische und allgemeine Zutatenliste von Open Food Facts

## v0.5.0 – 2026-12-10

Aktuellere Produktfotos, erzeugte Bilder und Gentechnik-Warnung.

Commit: [cf1df5e](https://github.com/vogelleonard5-maker/lebensmittel-scanner/commit/cf1df5ec111800e9e9b24896c1181beb98f0a889)

- Produktfoto: Unter allen Vorderseiten-Fotos bei Open Food Facts wird das zuletzt hochgeladene gewählt (statt des Standardfotos); Upload-Datum wird angezeigt, Fotos älter als 2 Jahre werden markiert
- Eigenes Foto aufnehmen (wird auf dem Gerät gespeichert und hat Vorrang), Link zum Aktualisieren auf Open Food Facts
- Produkte ohne Foto bekommen ein automatisch erzeugtes Bild (Flasche, Packung, Obst, Fisch in Markenfarbe mit Initialen)
- Gentechnik: Bei deklarierten gentechnisch veränderten Zutaten erscheint eine große rote Meldung, die man mit „Verstanden“ wegtippen muss, dazu ein rotes Banner im Infofenster und ein „GVO“-Hinweis in der Liste
- „Ohne Gentechnik“ bzw. Bio wird grün markiert; bei tierischen Produkten Hinweis auf möglicherweise gentechnisch verändertes Futter
- Beispielprodukt mit Gentechnik zum Testen (Mikrowellen-Popcorn, Importware)

## v0.4.0 – 2026-12-10

Produktbilder, Ernährungsprofil und Login.

Commit: [79b3090](https://github.com/vogelleonard5-maker/lebensmittel-scanner/commit/79b30906e6b269c2b12c7e088eb6eb6111203e52)

- Produktbilder aus Open Food Facts in Liste und Infofenster (sonst ein Kategorie-Symbol)
- „Zum Profil hinzufügen“ mit Portionswahl im Infofenster
- Profil: Ø-Bewertung, Tagesdurchschnitt von Energie, Zucker, ges. Fett, Salz, Ballaststoffen, Eiweiß (heute / 7 / 30 Tage), Tipps, Liste „Gegessen“ mit Löschen
- „Gescannt, noch nicht hinzugefügt“ mit Plus-Knopf
- Login per E-Mail und Passwort über Supabase (`config.js`, `supabase/schema.sql`); ohne Einrichtung lokale Speicherung

## v0.3.0 – 2026-12-10

Scanner repariert, übersichtlicheres Infofenster, Herkunft und klare Empfehlung.

Commit: [9b89e1d](https://github.com/vogelleonard5-maker/lebensmittel-scanner/commit/9b89e1d172cd5d0791617f411ecade4a95060faf)

- Scanner: nutzt das eingebaute BarcodeDetector-API und lädt sonst einen Polyfill (barcode-detector 3.2.5 / zxing-wasm), damit das Scannen auch auf dem iPhone funktioniert; klarere Fehlermeldungen, Vibration bei Treffer
- Infofenster mit drei Reitern: Überblick, Nährwerte, Herkunft
- Klare Empfehlung oben: Empfohlen / In Maßen / Nur selten / Lieber weglassen (wenn ein Produkt keine nennenswerten Vorteile bringt)
- Vorschlag für eine bessere Alternative
- Neuer Reiter „Herkunft“: Herkunft der Zutaten, Herstellungsort, Hersteller, Märkte, Allergene, Zutaten
- Startseite aufgeräumt: „Zuletzt angesehen“, Kategorie-Auswahl entfernt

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
