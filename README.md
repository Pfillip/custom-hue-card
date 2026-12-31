<div align="center">

# Custom Hue Card

**The lights, scenes, switches and sensors of a room on one colorful Home Assistant card. Everything at a glance, every control right in the card, no popups.**

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/docs/faq/custom_repositories)
[![Release](https://img.shields.io/github/v/release/Pfillip/custom-hue-card?include_prereleases)](https://github.com/Pfillip/custom-hue-card/releases)
[![Validate](https://github.com/Pfillip/custom-hue-card/actions/workflows/validate.yml/badge.svg)](https://github.com/Pfillip/custom-hue-card/actions/workflows/validate.yml)
[![Test](https://github.com/Pfillip/custom-hue-card/actions/workflows/test.yml/badge.svg)](https://github.com/Pfillip/custom-hue-card/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/github/license/Pfillip/custom-hue-card)](LICENSE)

[**▶ Live demo**](https://pfillip.github.io/custom-hue-card/) · [Installation](#installation) · [Quick start](#quick-start) · [Examples](#examples) · [Room slider card](#room-slider-card) · [Options](#options) · [Changelog](CHANGELOG.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="https://raw.githubusercontent.com/Pfillip/custom-hue-card/main/docs/images/card-dark.png" alt="The card in a dark theme: a header in the colors of the lights that are on, scenes as color circles, light tiles with brightness sliders, the floor lamp expanded with whites, colors and effects, then switches, a shutter and sensors">
      <p align="center"><b>Dark theme</b><br><sub>the floor lamp is expanded</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="https://raw.githubusercontent.com/Pfillip/custom-hue-card/main/docs/images/card-light.png" alt="The same card in a light theme">
      <p align="center"><b>Light theme</b><br><sub>colors follow your Home Assistant theme</sub></p>
    </td>
  </tr>
</table>

<sub>All pictures use simulated devices. Try the card yourself in the <a href="https://pfillip.github.io/custom-hue-card/">live demo</a>.</sub>

## Features

- 🏠 **Pick a room, done** – the card collects every entity assigned to the room, directly or through its device. New devices show up on their own.
- ✂️ **Exclude and include** – leave out single entities, or add entities from other rooms.
- 💡 **Tiles that fit each light** – every light shows only what it can do: on/off, brightness, whites within its own kelvin range, colors, and effects like candle or sunset.
- 👆 **Inline instead of popups** – tap a light to expand its whites, colors and effects inside the card. Swipe for brightness, tap a scene to activate it. Only sensors open Home Assistant's dialog, for their history.
- 🌈 **The colors of your room** – the header takes on the colors of the lights that are on, scenes appear as color circles.
- ✏️ **Your names, your size** – rename any entity, scale the card and its text to fit your dashboard.
- 🎚️ **Room slider card** – a second, compact card with just the room and its brightness bar; a tap can open the room's own dashboard.
- 🎛️ **Visual editor** – set everything up in the dashboard, YAML is optional. English and German.

<!-- ha-marketplace:exclude-start -->
## Installation

### Marketplace / HACS (recommended)

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Pfillip&repository=custom-hue-card&category=plugin)
[![Open your Home Assistant instance and open this repository in HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Pfillip&repository=custom-hue-card&category=plugin)

The first button opens the Marketplace (Home Assistant 2026.11 and later), the second one HACS. If the card is not listed yet, both offer to add it as a custom repository.

Or by hand: HACS → ⋮ → **Custom repositories** → add `https://github.com/Pfillip/custom-hue-card` with type **Dashboard**, then download **Custom Hue Card** and reload the browser.

To try new features early, turn on **Show beta versions** for the card in HACS.

<details>
<summary>Manual installation</summary>

1. Download `custom-hue-card.js` from the [latest release](https://github.com/Pfillip/custom-hue-card/releases).
2. Copy it to `config/www/`.
3. Add it as a dashboard resource: **Settings → Dashboards → ⋮ → Resources**, URL `/local/custom-hue-card.js`, type *JavaScript module*.
4. Reload the browser.

</details>

Requires Home Assistant 2024.1 or later.
<!-- ha-marketplace:exclude-end -->

## Quick start

In a dashboard choose **Add card** and look for **Custom Hue Card** among the community cards. When you pick a light that belongs to a room, Home Assistant also suggests the card for that room.

```yaml
type: custom:custom-hue-card
area: living_room
```

Everything else is in the visual editor: pick the room, untick single entities, rename them, put them in your own order, pick scene colors, add entities from other rooms, show or hide sections, change size and text size.

<p align="center">
  <img src="https://raw.githubusercontent.com/Pfillip/custom-hue-card/main/docs/images/editor.png" alt="The visual editor: title, room picker, a switch to load entities automatically and the list of found entities with check boxes and labels such as Whites, Color, Dimmable, On/off and Light group" width="420">
</p>

## Examples

The room card with different options. Each example can be set up in the visual editor as well, and you can try them all in the [live demo](https://pfillip.github.io/custom-hue-card/#lights).

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="https://raw.githubusercontent.com/Pfillip/custom-hue-card/main/docs/images/lights-only.png" alt="The room card with the header, the scenes and six light tiles, without switches and sensors">
      <p align="center"><b>Scenes and lights only</b><br><sub>no switches, devices or sensors</sub></p>

```yaml
type: custom:custom-hue-card
area: living_room
show_devices: false
show_sensors: false
```

</td>
    <td width="50%" valign="top">
      <img src="https://raw.githubusercontent.com/Pfillip/custom-hue-card/main/docs/images/selection.png" alt="A card named Movie corner with a sofa icon, three hand-picked lights and a TV plug; the floor lamp is expanded and runs the candle effect">
      <p align="center"><b>Your own selection, without a room</b><br><sub>the floor lamp is expanded and runs an effect</sub></p>

```yaml
type: custom:custom-hue-card
name: Movie corner
icon: mdi:sofa
auto_entities: false
include_entities:
  - light.floor_lamp
  - light.tv_lightstrip
  - light.globe_lamp
  - switch.tv_plug
```

</td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="https://raw.githubusercontent.com/Pfillip/custom-hue-card/main/docs/images/columns.png" alt="A wide room card with the header and six light tiles in three columns">
      <p align="center"><b>Three tiles per row</b><br><sub>for a wide card</sub></p>

```yaml
type: custom:custom-hue-card
area: living_room
columns: 3
show_scenes: false
show_devices: false
show_sensors: false
```

</td>
    <td width="50%" valign="top">
      <img src="https://raw.githubusercontent.com/Pfillip/custom-hue-card/main/docs/images/scenes-only.png" alt="A small room card with only the header and the row of scenes">
      <p align="center"><b>Scenes only</b><br><sub>room switch, brightness and scenes</sub></p>

```yaml
type: custom:custom-hue-card
area: living_room
show_lights: false
show_devices: false
show_sensors: false
```

</td>
  </tr>
</table>

## Room slider card

A compact card with just the room, in the colors of the lights that are on: its icon, name and status with the room switch, and the room's brightness slider across the full width below. It takes two rows of a sections view; put several next to each other as an overview of your home.

<p align="center">
  <img src="https://raw.githubusercontent.com/Pfillip/custom-hue-card/main/docs/images/slider.png" alt="Two room slider cards: a living room in the colors of its lights at 61 percent, and a hallway with all lights off" width="420">
</p>

```yaml
type: custom:custom-hue-slider-card
area: living_room
tap_action:
  action: navigate
  navigation_path: /dashboard-lights/living-room
```

- **Swipe** across the bar to set the brightness, relative or absolute as in the room card (`room_brightness`).
- **Tap** and **hold** on the bar run Home Assistant's standard actions, `tap_action` and `hold_action`: open another dashboard (`navigate`), `more-info`, `url`, `perform-action`, with a confirmation if you set one. A tap on the room's name runs the tap action too. In the card editor they use the same action editor as the built-in cards. Without a tap action, a tap on the bar sets the brightness where you tap.
- Actions that need an entity (`more-info`, `toggle`) use `entity`. Without it, the card picks the room's light group (a Hue room) or, if there is none, its first light.
- With the keyboard, the arrow keys set the brightness and Enter runs the tap action.

### The room as a popup

With `popup`, a tap on the room's name or icon opens the full room card in a dialog: scenes, lights, switches and sensors, all controls inline. It takes the room, entities, names, order and size from the slider card; anything under `popup` is passed on as options of the room card. In the editor, turn it on under "Room card as a popup" and pick what it shows. The bar keeps its swipe, tap and hold. The dialog closes with ✕, a tap outside it or Escape; on a phone it slides up from the bottom. [Try it in the live demo](https://pfillip.github.io/custom-hue-card/#popup).

<table>
  <tr>
    <td width="64%" valign="top">
      <img src="https://raw.githubusercontent.com/Pfillip/custom-hue-card/main/docs/images/popup.png" alt="A dashboard with three room slider cards, dimmed; over it the living room's full card with scenes, lights and sensors and a close button">
      <p align="center"><b>On a computer or tablet</b><br><sub>here with <code>show_devices: false</code></sub></p>
    </td>
    <td width="36%" valign="top">
      <img src="https://raw.githubusercontent.com/Pfillip/custom-hue-card/main/docs/images/popup-phone.png" alt="The same popup on a phone, coming up from the bottom and filling most of the screen">
      <p align="center"><b>On a phone</b></p>
    </td>
  </tr>
</table>

```yaml
type: custom:custom-hue-slider-card
area: living_room
popup: true            # or room card options:
# popup:
#   show_sensors: false
#   columns: 3
```

It takes `area`, `name`, `icon`, `auto_entities`, `exclude_entities`, `include_entities`, `names`, `room_brightness`, `scale` and `font_scale` like the room card, and only uses the lights.

## Options

| Option | Type | Default | What it does |
|---|---|---|---|
| `area` | text | – | ID of the Home Assistant area (room) |
| `name` | text | name of the room | Your own title for the card |
| `icon` | icon | icon of the room | Your own icon for the room, e.g. `mdi:sofa`. In the editor with Home Assistant's icon picker; handy for a card without a room |
| `auto_entities` | boolean | `true` | Load the entities of the room automatically |
| `exclude_entities` | list | – | Entities of the room the card leaves out |
| `include_entities` | list | – | Extra entities, for example from other rooms |
| `show_scenes` | boolean | `true` | Show scenes |
| `show_lights` | boolean | `true` | Show lights |
| `show_devices` | boolean | `true` | Show switches and devices |
| `show_sensors` | boolean | `true` | Show sensors |
| `show_effects` | boolean | `true` | Show the effects of lights that have them (candle, sparkle, sunset …) when a light is expanded, and the running one on its tile |
| `names` | mapping | – | Your own display names, by entity ID |
| `order` | list | – | Entities in the order you want them; the rest follows automatically |
| `scale` | 60–140 | `85` | Size of the whole card in percent: tiles, spacing, sliders and text |
| `font_scale` | 70–160 | `100` | Text size in percent, on top of `scale` |
| `room_brightness` | `relative`, `absolute` | `relative` | How the room slider changes the lights, see below |
| `columns` | 1–4 | `2` | Light tiles per row |
| `scene_colors` | mapping | – | Your own colors for the scene circles |

<details>
<summary>A full example</summary>

```yaml
type: custom:custom-hue-card
area: living_room
name: Living
exclude_entities:
  - sensor.tv_plug_energy
include_entities:
  - light.hallway_spot
names:
  switch.tv_plug: TV
  sensor.living_room_humidity: Air
order:
  - light.floor_lamp
  - light.living_room_ceiling
  - scene.living_room_relax
scale: 90
font_scale: 110
columns: 2
scene_colors:
  scene.living_room_movie: ["#5c6bff", "#b06cff"]
```

</details>

### Room brightness

The slider in the header shows the average brightness of the dimmable lights that are on.

- `relative` (default) moves every light by the same amount and keeps the spacing between them: lights at 50 % and 80 % go to 60 % and 90 % when you drag the room from 65 % to 75 %. The light tiles follow while you drag. No light goes above 100 % or below 1 %, so dimming the room never turns a light off; within one drag the card counts from where you started, so dragging to the top and back brings the spacing back.
- `absolute` sets every light that is on to the same value.

With no light on, the slider turns every light of the room on at the chosen value. Lights that can only switch on and off have no brightness and are left as they are.

### Order

By default each section is sorted by name. To choose the order yourself, open **Order** in the card editor and move entities up or down, or list them under `order` in YAML. Entities you have placed come first, in your order; anything else follows in the automatic order at the end of its section, so a new device in the room still shows up. **Sort automatically** next to a section removes your order for it.

### Scene colors

The circle of a scene gets colors guessed from its name ("Relax", "Read", "Aurora", also in German). To pick them yourself, tap the pencil next to the scene in the card editor: under the name field you can change each color with a color picker, add colors (up to four) or remove them; **Automatic colors** brings the guessed ones back. In YAML they live under `scene_colors`.

### Display names

By default the card shows the name from Home Assistant without the room name. To change a name, open the card editor and tap the pencil next to the entity, or set it in YAML under `names`. An empty name brings back the one from Home Assistant.

### Size

By default the card is drawn at 85 %, which sits well next to the built-in cards. `scale` makes everything larger or smaller at once, `font_scale` changes only the text. Both are sliders under **Appearance** in the editor. Below about 80 %, buttons get smaller than the recommended 44 px touch target; `scale: 100` gives the roomiest touch targets.

A single long word that does not fit into a tile (like "Schreibtischlampe") gets slightly smaller text, down to 80 %, instead of breaking in the middle.

Colors in `scene_colors` are checked before the card uses them. Hex values (`#rgb`, `#rrggbb`, also with alpha), CSS color names, `rgb()`/`hsl()` with numbers and theme variables like `var(--red-color)` are allowed. Anything else is ignored and the circle keeps its default colors.

## What the card shows

| Section | Domains | Controls |
|---|---|---|
| Header | all lights | All on/off, room brightness; a gradient from the lights that are on |
| Scenes | `scene` | Tap to activate |
| Lights | `light` | On/off, brightness, whites, colors, depending on the light |
| Switches & devices | `switch`, `fan`, `input_boolean`, `cover` | Switches; covers open/stop/close |
| Sensors | `sensor`, `binary_sensor` | Shown in the format and language of Home Assistant; tap one for its more-info dialog with the history |

### What a light can do

The card reads `supported_color_modes` and the kelvin range of the light:

| The light supports | Tile |
|---|---|
| only `onoff` | A switch bar in place of the slider, does not expand |
| `brightness` | Brightness slider |
| `color_temp` | Slider, expands to whites within the light's range |
| `hs`, `xy`, `rgb`, `rgbw`, `rgbww` | Slider, expands to colors (and whites if the light supports `color_temp`) |

### What is left out automatically

- Entities that are **hidden** in Home Assistant
- **Diagnostic** and **configuration** entities (for example the battery of a Hue motion sensor)
- **Light groups** (Hue rooms and zones), so lights don't show up twice. Add a group with `include_entities` if you want it anyway.

Names are shown without the room name: "Living room Floor lamp" becomes "Floor lamp".

## Updating from v0.2.0 or earlier

With v0.2.1 the cards got new names. Dashboards that use the old ones keep working, nothing has to be changed. In the card picker you find only the new names.

| Up to v0.2.0 | From v0.2.1 |
|---|---|
| `custom:hue-room-card` | `custom:custom-hue-card` |
| `custom:hue-room-slider-card` | `custom:custom-hue-slider-card` |
| `hue-room-card.js` | `custom-hue-card.js` |
| `hue-room-card-accent`, `hue-room-card-tile` in a theme | `custom-hue-card-accent`, `custom-hue-card-tile` |

HACS switches the dashboard resource to the new file when it updates the card. If you installed the card by hand, or manage your resources in YAML, change the resource to the new file name.

## Styling

The card uses the colors of your Home Assistant theme. Two variables of its own are available:

```yaml
# in your theme
custom-hue-card-accent: "#ffb347"   # active switches and focus
custom-hue-card-tile: "rgba(127,127,127,.14)"   # background of tiles that are off
```

## Controls and accessibility

- Every control is a real button with a name for screen readers.
- Sliders work with the arrow keys, Page Up/Down, Home and End.
- On a phone a slider only starts with a sideways swipe; swiping up and down scrolls the page.
- The card tells Home Assistant its size for the sections view (`getGridOptions`) and the masonry view (`getCardSize`).
- With "reduce motion" turned on in the system, nothing animates.

## Known limitations

- Home Assistant does not know which scene is active. The card marks the scene activated last, as long as lights are on.
- The colors of the scene circles are guessed from the name (for example "Relax", "Read", "Aurora", also in German). Pick them yourself in the editor or with `scene_colors`.

## Troubleshooting

- **The card still looks like the old version after an update.** Reload the page with an empty cache, or restart the Home Assistant app.
- **A light or sensor is missing.** Check that the entity or its device is assigned to the room (**Settings → Areas**). The card leaves out hidden and diagnostic entities on purpose; add them with `include_entities`.
- **A light shows no colors.** The card shows only what the light reports in `supported_color_modes`. **Developer tools → States** shows what your light supports.

<!-- ha-marketplace:exclude-start -->
## Development

The card is a single JavaScript file without dependencies and without a build step.

- `demo/` – the [live demo](https://pfillip.github.io/custom-hue-card/). It runs the card in the official Home Assistant live-demo embed and needs access to `demo.home-assistant.io`. The example configurations are in `EXAMPLES`; a link opens one directly, e.g. `#popup`. Every push to `main` publishes it to GitHub Pages.
- `dev/` – an offline test page with the card and the editor (in German). On Windows `dev/serve.ps1` starts a web server on `http://localhost:8765`; with `?data=ha-demo` it loads entities taken from the official Home Assistant demo.
- `test/` – the tests: room discovery, tiles by light capability, names, size, color checks, contrast, controls, in-place updates and the editor. `npm install` then `npm run lint` and `npm test` run them with Node and jsdom; GitHub runs them on every push. Without Node, open `dev/tests.html` through the dev server to run the same cases in your browser.
- `docs/make-images.ps1` renders the pictures of this README and the social preview from `docs/shot.html` (needs Edge or Chrome).

Releases are built by GitHub Actions: publish a release with a tag like `v0.2.0` or `v0.2.0-beta.1`, and the `Release` workflow writes the version into `custom-hue-card.js` and attaches the file to the release. HACS installs exactly that file. For a release made before the workflow existed: **Actions → Release → Run workflow** with its tag.
<!-- ha-marketplace:exclude-end -->

## Trademarks

This is an independent open-source project. It is not made by, affiliated with, sponsored or endorsed by Signify or Philips. "Philips Hue" and "Hue" are trademarks of Signify Holding B.V.; the name of this card only describes that it also works with Philips Hue lights, through Home Assistant. It works with the lights of any brand. All other trademarks belong to their owners.

## License

MIT, see [LICENSE](LICENSE).
