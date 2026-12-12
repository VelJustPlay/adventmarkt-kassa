# Adventmarkt Kassa 2026

Eine schlanke Kassa für den Adventmarkt: Artikel antippen, Menge anpassen, Pfand und Gesamtbetrag rechnen sich von selbst. Mit **Abschließen** beginnt die Barzahlung, mit **Fertig** ist der Verkauf abgeschlossen.

Keine Anmeldung, kein Server, keine Installation. Ein Browser genügt.

## Funktionen

- 16 Artikel aus den Preislisten 2026, in vier Kategorien
- Pfand: € 2,00 pro Häferl, € 1,00 pro Flasche oder Dose, Bier ohne Pfand
- Artikel einzeln hinzufügen und entfernen, Menge mit **+** und **−** ändern
- Bon leeren und mit **Rückgängig** wiederherstellen
- Schnellwahl für Scheine, Ziffernblock und automatische Rückgeld-Rechnung
- Verkaufsnummer auf jedem Bon
- Der offene Bon bleibt im Browser gespeichert, auch nach einem Neustart
- Handy, Tablet und Desktop

## Starten

Die Seite braucht einen kleinen Webserver, weil sie ES-Module verwendet.

```bash
python -m http.server 5173
```

Dann <http://localhost:5173> öffnen. Wer die Seite auf GitHub Pages veröffentlicht, kann sie direkt im Browser aufrufen.

## Preise

| Kategorie | Artikel | Preis | Pfand |
| --- | --- | ---: | ---: |
| Heißgetränke | Kinderpunsch | € 3,50 | € 2,00 |
| Heißgetränke | Punsch | € 4,00 | € 2,00 |
| Heißgetränke | Glühmost | € 4,00 | € 2,00 |
| Kaltgetränke | Bier 0,33 l | € 3,50 | – |
| Kaltgetränke | Alkoholfrei (Flasche) | € 3,00 | € 1,00 |
| Kaltgetränke | Alkoholfreie Dose | € 2,50 | € 1,00 |
| Kaltgetränke | Mineral | € 2,00 | € 1,00 |
| Kaltgetränke | Red Bull | € 3,50 | € 1,00 |
| Speisen | Leberkässemmel normal | € 4,00 | – |
| Speisen | Leberkässemmel Käse | € 4,00 | – |
| Speisen | Leberkässemmel Chili | € 4,00 | – |
| Speisen | Raclettebrot mit Toppings | € 4,00 | – |
| Speisen | Kuchen | € 2,00 | – |
| Geschenke | Gebrannte Mandeln ¼ kg | € 4,00 | – |
| Geschenke | Glitzerlikör, kleine Flasche | € 4,00 | – |
| Geschenke | Glitzerlikör, große Flasche | € 6,00 | – |

Quelle: „Adventmarkt 2026 Preisliste Getränke“ und „Adventmarkt 2026 Preisliste Speisen“.

Pfand-Regeln: Häferl können an jedem Stand zurückgegeben werden, der Getränke ausschenkt. Flaschen und Dosen nimmt nur unser Stand zurück.

## Artikel ändern

Alle Artikel stehen in `data.js`:

```js
{ id: 'punsch', name: 'Punsch', category: 'warm', price: 400, pfand: 200, note: 'Häferl' }
```

Die Preise sind in Cent angegeben. Für einen neuen Artikel zusätzlich eine Zeichnung in `art.js` anlegen (Schlüssel = `id`) und die Kategorie in `categories` verwenden.

## Aufbau

| Datei | Zweck |
| --- | --- |
| `index.html` | Aufbau der Seite und der Dialoge |
| `styles.css` | Gestaltung und responsive Ansichten |
| `app.js` | Bon, Summen, Zahlung und Speicherung |
| `data.js` | Artikel und Preise |
| `art.js` | 2D-Zeichnungen für alle Artikel |
| `.github/workflows/pages.yml` | Veröffentlichung über GitHub Pages |

## Veröffentlichen

1. Im Repository **Settings → Pages** öffnen.
2. Unter **Build and deployment** als Source **GitHub Actions** wählen.
3. Jeder Push auf `main` veröffentlicht die Seite.

## Bedienung in Kürze

1. Artikel antippen. Der Bon rechts wächst mit.
2. Menge mit **+** / **−** ändern, mit dem Papierkorb den Artikel entfernen.
3. **Abschließen** tippen.
4. Betrag eingeben oder einen Schein wählen. Das Rückgeld erscheint sofort.
5. **Fertig** tippen, Rückgeld geben und mit **Neuer Verkauf** weitermachen.
