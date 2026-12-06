# Hue Room Card

[![HACS](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://hacs.xyz/docs/faq/custom_repositories/)
[![Validate](https://github.com/Pfillip/custom-hue-card/actions/workflows/validate.yml/badge.svg)](https://github.com/Pfillip/custom-hue-card/actions/workflows/validate.yml)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)

Eine Raumkarte für Home Assistant im Stil der Hue-App. Lampen, Szenen, Schalter, Rollläden und Sensoren eines Raums auf einer Karte, und jede Bedienung passiert direkt in der Karte, ohne Popups.

<p align="center">
  <img src="docs/images/card-dark.png" alt="Die Karte im dunklen Design: Kopfzeile im Farbverlauf der eingeschalteten Lampen, Szenen als Farbkreise, Lampen-Kacheln mit Helligkeits-Slidern, die aufgeklappte Stehlampe mit Weißtönen und Farben, darunter Schalter, Rollladen und Sensoren" width="380">
  &nbsp;
  <img src="docs/images/card-light.png" alt="Dieselbe Karte im hellen Design" width="380">
</p>

- **Raum wählen, fertig:** Die Karte holt sich alle Entitäten, die dem Raum zugeordnet sind, direkt oder über ihr Gerät. Neue Geräte erscheinen von selbst.
- **Ausschließen und einbinden:** Einzelne Entitäten abwählen oder Entitäten aus anderen Räumen dazunehmen.
- **Kacheln nach Fähigkeit:** Jede Lampe zeigt nur, was sie kann: Ein/Aus, Helligkeit, Weißtöne im eigenen Kelvin-Bereich oder Farben.
- **Inline statt Popup:** Ein Tipp auf eine Lampe klappt Weißtöne und Farben in der Karte auf.
- **Visueller Editor:** Alles lässt sich im Dashboard einstellen, YAML ist optional.

## Installation

### Über HACS

1. HACS öffnen, oben rechts **⋮ › Benutzerdefinierte Repositories**.
2. `https://github.com/Pfillip/custom-hue-card` eintragen, Typ **Dashboard**.
3. **Hue Room Card** installieren und die Seite neu laden.

### Von Hand

1. `hue-room-card.js` aus dem [neuesten Release](https://github.com/Pfillip/custom-hue-card/releases) herunterladen und in den Ordner `config/www/` kopieren.
2. **Einstellungen › Dashboards › ⋮ › Ressourcen › Ressource hinzufügen**:
   URL `/local/hue-room-card.js`, Typ **JavaScript-Modul**.
3. Die Seite neu laden.

Voraussetzung: Home Assistant 2024.1 oder neuer.

## Karte hinzufügen

Im Dashboard **Karte hinzufügen** wählen und im Bereich der Community-Karten **Hue Room Card** suchen. Wenn du eine Lampe auswählst, die einem Raum zugeordnet ist, schlägt Home Assistant die Karte für diesen Raum auch direkt vor.

```yaml
type: custom:hue-room-card
area: wohnzimmer
```

Alles Weitere stellst du im visuellen Editor ein: Raum wählen, einzelne Entitäten abwählen, Entitäten aus anderen Räumen dazunehmen, Bereiche ein- und ausblenden.

<p align="center">
  <img src="docs/images/editor.png" alt="Der visuelle Editor: Titel, Raum-Auswahl, Schalter für das automatische Laden und die Liste der gefundenen Entitäten mit Haken und Etiketten wie Weißtöne, Farbe, Dimmbar, Ein/Aus und Lichtgruppe" width="420">
</p>

## Optionen

| Option | Typ | Standard | Bedeutung |
|---|---|---|---|
| `area` | Text | – | ID des Bereichs (Raum) aus Home Assistant |
| `name` | Text | Name des Raums | Eigener Titel der Karte |
| `auto_entities` | ja/nein | `true` | Entitäten des Raums automatisch laden |
| `exclude_entities` | Liste | – | Entitäten des Raums, die nicht angezeigt werden |
| `include_entities` | Liste | – | Zusätzliche Entitäten, z. B. aus anderen Räumen |
| `show_scenes` | ja/nein | `true` | Szenen anzeigen |
| `show_lights` | ja/nein | `true` | Lampen anzeigen |
| `show_devices` | ja/nein | `true` | Schalter und Geräte anzeigen |
| `show_sensors` | ja/nein | `true` | Sensoren anzeigen |
| `columns` | 1–4 | `2` | Lampen-Kacheln pro Zeile |
| `scene_colors` | Zuordnung | – | Eigene Farben für Szenen-Kreise |

Ein vollständiges Beispiel:

```yaml
type: custom:hue-room-card
area: wohnzimmer
name: Wohnen
exclude_entities:
  - sensor.steckdose_tv_energie
include_entities:
  - light.flur_spot
columns: 2
scene_colors:
  scene.wohnzimmer_kino: ["#5c6bff", "#b06cff"]
```

## Was die Karte anzeigt

| Bereich | Domänen | Bedienung |
|---|---|---|
| Kopfzeile | alle Lampen | Alle an/aus, Raumhelligkeit; Farbverlauf aus den eingeschalteten Lampen |
| Szenen | `scene` | Ein Tipp aktiviert die Szene |
| Lichter | `light` | An/aus, Helligkeit, Weißtöne, Farben, je nach Lampe |
| Schalter & Geräte | `switch`, `fan`, `input_boolean`, `cover` | Schalter; Rollläden auf/stopp/ab |
| Sensoren | `sensor`, `binary_sensor` | Anzeige im Format und in der Sprache von Home Assistant |

### Was eine Lampe kann

Die Karte liest `supported_color_modes` und den Kelvin-Bereich der Lampe:

| Lampe kann | Kachel |
|---|---|
| nur `onoff` | Ein/Aus-Knopf, kein Slider, nicht aufklappbar |
| `brightness` | Helligkeits-Slider |
| `color_temp` | Slider, aufklappbar mit Weißtönen im Bereich der Lampe |
| `hs`, `xy`, `rgb`, `rgbw`, `rgbww` | Slider, aufklappbar mit Farben (und Weißtönen, wenn die Lampe `color_temp` kann) |

### Was automatisch weggelassen wird

- Entitäten, die in Home Assistant **versteckt** sind
- **Diagnose**- und **Konfigurations**-Entitäten (z. B. Batteriestand eines Hue-Bewegungsmelders)
- **Lichtgruppen** (Hue-Räume und Gruppen), damit Lampen nicht doppelt erscheinen. Eine Gruppe lässt sich mit `include_entities` trotzdem anzeigen.

Namen werden ohne den Raumnamen angezeigt: aus „Wohnzimmer Stehlampe“ wird „Stehlampe“.

## Design anpassen

Die Karte nutzt die Farben deines Home-Assistant-Themes. Zusätzlich gibt es zwei eigene Variablen:

```yaml
# in deinem Theme
hue-room-card-accent: "#ffb347"   # Farbe für aktive Schalter und Fokus
hue-room-card-tile: "rgba(127,127,127,.14)"   # Hintergrund ausgeschalteter Kacheln
```

## Bedienung und Barrierefreiheit

- Alle Bedienelemente sind echte Buttons mit Namen für Screenreader.
- Slider lassen sich mit den Pfeiltasten, Bild auf/ab, Pos1 und Ende bedienen.
- Auf dem Handy startet ein Slider erst bei einer seitlichen Wischbewegung, senkrechtes Wischen scrollt die Seite.
- Die Karte meldet Home Assistant ihre Größe für die Abschnitts-Ansicht (`getGridOptions`) und die Masonry-Ansicht (`getCardSize`).
- Bei „Bewegung reduzieren“ im System laufen keine Übergänge.

## Testseite

`demo/index.html` zeigt die Karte und den Editor mit Beispieldaten, ohne Home Assistant. Unter Windows startet `demo/serve.ps1` einen kleinen Webserver auf `http://localhost:8765`. Mit `?data=ha-demo` lädt die Seite Entitäten aus der offiziellen Home-Assistant-Demo.

## Ein Release veröffentlichen

1. Auf GitHub ein Release mit einem Tag wie `v0.2.0` oder `v0.2.0-beta.1` veröffentlichen.
2. Der Workflow `Release` schreibt die Version aus dem Tag in `hue-room-card.js` und hängt die Datei an das Release an. HACS installiert genau diese Datei.

Für ein Release, das vor dem Workflow entstanden ist: **Actions › Release › Run workflow** und den Tag eintragen.

## Bilder

Die Bilder in diesem README und das Vorschaubild des Repos erzeugt `docs/make-images.ps1` aus `docs/shot.html` (braucht Edge oder Chrome).

## Bekannte Grenzen

- Welche Szene aktiv ist, weiß Home Assistant nicht. Die Karte markiert die zuletzt aktivierte Szene, solange Lichter an sind.
- Die Farben der Szenen-Kreise werden aus dem Namen erraten (z. B. „Entspannen“, „Lesen“, „Nordlicht“). Mit `scene_colors` legst du sie selbst fest.

## Lizenz

MIT, siehe [LICENSE](LICENSE).
