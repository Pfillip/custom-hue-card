<div align="center">

# Hue Room Card

**Lampen, Szenen, Schalter und Sensoren eines Raums auf einer Home-Assistant-Karte im Stil der Hue-App. Alles auf einen Blick, jede Bedienung direkt in der Karte, ohne Popups.**

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/docs/faq/custom_repositories)
[![Release](https://img.shields.io/github/v/release/Pfillip/custom-hue-card?include_prereleases)](https://github.com/Pfillip/custom-hue-card/releases)
[![Validate](https://github.com/Pfillip/custom-hue-card/actions/workflows/validate.yml/badge.svg)](https://github.com/Pfillip/custom-hue-card/actions/workflows/validate.yml)
[![Lizenz: MIT](https://img.shields.io/github/license/Pfillip/custom-hue-card)](LICENSE)

[**▶ Live-Demo**](https://pfillip.github.io/custom-hue-card/) · [Installation](#installation) · [Schnellstart](#schnellstart) · [Optionen](#optionen) · [Changelog](CHANGELOG.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="https://raw.githubusercontent.com/Pfillip/custom-hue-card/main/docs/images/card-dark.png" alt="Die Karte im dunklen Design: Kopfzeile im Farbverlauf der eingeschalteten Lampen, Szenen als Farbkreise, Lampen-Kacheln mit Helligkeits-Slidern, die aufgeklappte Stehlampe mit Weißtönen und Farben, darunter Schalter, Rollladen und Sensoren">
      <p align="center"><b>Dunkles Design</b><br><sub>die Stehlampe ist aufgeklappt</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="https://raw.githubusercontent.com/Pfillip/custom-hue-card/main/docs/images/card-light.png" alt="Dieselbe Karte im hellen Design">
      <p align="center"><b>Helles Design</b><br><sub>die Farben folgen deinem Home-Assistant-Theme</sub></p>
    </td>
  </tr>
</table>

<sub>Alle Bilder zeigen simulierte Geräte. Probier die Karte selbst in der <a href="https://pfillip.github.io/custom-hue-card/">Live-Demo</a> aus.</sub>

## Funktionen

- 🏠 **Raum wählen, fertig** – die Karte holt sich alle Entitäten, die dem Raum zugeordnet sind, direkt oder über ihr Gerät. Neue Geräte erscheinen von selbst.
- ✂️ **Ausschließen und einbinden** – einzelne Entitäten abwählen oder Entitäten aus anderen Räumen dazunehmen.
- 💡 **Kacheln nach Fähigkeit** – jede Lampe zeigt nur, was sie kann: Ein/Aus, Helligkeit, Weißtöne im eigenen Kelvin-Bereich oder Farben.
- 👆 **Inline statt Popup** – ein Tipp auf eine Lampe klappt Weißtöne und Farben in der Karte auf. Helligkeit per Wischen, Szenen mit einem Tipp.
- 🌈 **Hue-Look** – die Kopfzeile übernimmt die Farben der eingeschalteten Lampen, Szenen erscheinen als Farbkreise.
- 🎛️ **Visueller Editor** – alles lässt sich im Dashboard einstellen, YAML ist optional. Deutsch und Englisch.

<!-- ha-marketplace:exclude-start -->
## Installation

### Marketplace / HACS (empfohlen)

[![Öffne deine Home-Assistant-Instanz und dieses Repository im Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Pfillip&repository=custom-hue-card&category=plugin)
[![Öffne deine Home-Assistant-Instanz und dieses Repository in HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Pfillip&repository=custom-hue-card&category=plugin)

Der erste Button öffnet den Marketplace (ab Home Assistant 2026.11), der zweite HACS. Ist die Karte dort noch nicht gelistet, bieten beide an, sie als benutzerdefiniertes Repository hinzuzufügen.

Oder von Hand: HACS › ⋮ › **Benutzerdefinierte Repositories** › `https://github.com/Pfillip/custom-hue-card` mit Typ **Dashboard** hinzufügen, dann **Hue Room Card** herunterladen und die Seite neu laden.

Solange es nur Vorab-Versionen gibt, schalte bei der Karte in HACS **Beta-Versionen anzeigen** ein.

<details>
<summary>Manuelle Installation</summary>

1. `hue-room-card.js` aus dem [neuesten Release](https://github.com/Pfillip/custom-hue-card/releases) herunterladen.
2. In den Ordner `config/www/` kopieren.
3. Als Dashboard-Ressource hinzufügen: **Einstellungen › Dashboards › ⋮ › Ressourcen**, URL `/local/hue-room-card.js`, Typ *JavaScript-Modul*.
4. Die Seite neu laden.

</details>

Voraussetzung: Home Assistant 2024.1 oder neuer.
<!-- ha-marketplace:exclude-end -->

## Schnellstart

Im Dashboard **Karte hinzufügen** wählen und im Bereich der Community-Karten **Hue Room Card** suchen. Wenn du eine Lampe auswählst, die einem Raum zugeordnet ist, schlägt Home Assistant die Karte für diesen Raum auch direkt vor.

```yaml
type: custom:hue-room-card
area: wohnzimmer
```

Alles Weitere stellst du im visuellen Editor ein: Raum wählen, einzelne Entitäten abwählen, Entitäten aus anderen Räumen dazunehmen, Bereiche ein- und ausblenden.

<p align="center">
  <img src="https://raw.githubusercontent.com/Pfillip/custom-hue-card/main/docs/images/editor.png" alt="Der visuelle Editor: Titel, Raum-Auswahl, Schalter für das automatische Laden und die Liste der gefundenen Entitäten mit Haken und Etiketten wie Weißtöne, Farbe, Dimmbar, Ein/Aus und Lichtgruppe" width="420">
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

<details>
<summary>Ein vollständiges Beispiel</summary>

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

</details>

Farben in `scene_colors` werden geprüft, bevor die Karte sie verwendet. Erlaubt sind Hex-Werte (`#rgb`, `#rrggbb`, auch mit Alpha), CSS-Farbnamen, `rgb()`/`hsl()` mit Zahlen und Theme-Variablen wie `var(--red-color)`. Alles andere wird ignoriert, der Kreis bekommt dann seine Standardfarben.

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

## Bekannte Grenzen

- Welche Szene aktiv ist, weiß Home Assistant nicht. Die Karte markiert die zuletzt aktivierte Szene, solange Lichter an sind.
- Die Farben der Szenen-Kreise werden aus dem Namen erraten (z. B. „Entspannen“, „Lesen“, „Nordlicht“). Mit `scene_colors` legst du sie selbst fest.

## Fehlerbehebung

- **Nach einem Update sieht die Karte noch aus wie vorher.** Die Seite mit leerem Cache neu laden oder die Home-Assistant-App neu starten.
- **Eine Lampe oder ein Sensor fehlt.** Prüfe, ob die Entität oder ihr Gerät dem Raum zugeordnet ist (**Einstellungen › Bereiche**). Versteckte und Diagnose-Entitäten lässt die Karte absichtlich weg; mit `include_entities` holst du sie trotzdem dazu.
- **Eine Lampe zeigt keine Farben.** Die Karte zeigt nur, was die Lampe in `supported_color_modes` meldet. Unter **Entwicklerwerkzeuge › Zustände** siehst du, was deine Lampe kann.

<!-- ha-marketplace:exclude-start -->
## Entwicklung

Die Karte ist eine einzelne JavaScript-Datei ohne Abhängigkeiten und ohne Build-Schritt.

- `demo/` – die [Live-Demo](https://pfillip.github.io/custom-hue-card/). Sie lässt die Karte im offiziellen Live-Demo-Embed von Home Assistant laufen und braucht Zugriff auf `demo.home-assistant.io`. Bei jedem Push auf `main` wird sie auf GitHub Pages veröffentlicht.
- `dev/` – eine Testseite mit Karte und Editor, ohne Internet. Unter Windows startet `dev/serve.ps1` einen Webserver auf `http://localhost:8765`; mit `?data=ha-demo` lädt sie Entitäten aus der offiziellen Home-Assistant-Demo.
- `docs/make-images.ps1` erzeugt die Bilder dieses README und das Vorschaubild des Repos aus `docs/shot.html` (braucht Edge oder Chrome).

Releases baut GitHub Actions: Ein Release mit einem Tag wie `v0.2.0` oder `v0.2.0-beta.1` veröffentlichen, dann schreibt der Workflow `Release` die Version in `hue-room-card.js` und hängt die Datei an das Release an. HACS installiert genau diese Datei. Für ein Release, das vor dem Workflow entstanden ist: **Actions › Release › Run workflow** und den Tag eintragen.
<!-- ha-marketplace:exclude-end -->

## Lizenz

MIT, siehe [LICENSE](LICENSE).
