/*!
 * Custom Hue Card for Home Assistant
 * A colorful room card: lights, scenes, switches, covers and
 * sensors on one card, every control inline, no popups.
 * No dependencies, no build step.
 */
(() => {
  'use strict';

  // Set from the release tag by .github/workflows/release.yml.
  const VERSION = '0.2.2';
  const CARD_TAG = 'custom-hue-card';
  const EDITOR_TAG = 'custom-hue-card-editor';
  const SLIDER_TAG = 'custom-hue-slider-card';
  const SLIDER_EDITOR_TAG = 'custom-hue-slider-card-editor';

  // ---------------------------------------------------------------- i18n

  const STRINGS = {
    en: {
      lights_on: '{n} of {total} lights on',
      all_off: 'All lights off',
      room_brightness: 'Room brightness',
      room_brightness_of: 'Brightness of {name}',
      slider_tap_hint: 'Swipe for brightness, tap or press Enter to open',
      scenes: 'Scenes',
      lights: 'Lights',
      devices: 'Switches & devices',
      sensors: 'Sensors',
      off: 'Off',
      on: 'On',
      unavailable: 'Unavailable',
      whites: 'Whites',
      effects: 'Effects',
      effect_of: 'Effect of {name}',
      effect_none: 'No effect',
      colors: 'Colors',
      turn_on: 'Turn on {name}',
      bar_on: 'Turn on',
      bar_off: 'Turn off',
      turn_off: 'Turn off {name}',
      brightness: 'Brightness {name}',
      toggle_room: 'Switch all lights in {name}',
      popup_open: 'Open {name}',
      popup_close: 'Close',
      open: 'Open {name}',
      stop: 'Stop {name}',
      close: 'Close {name}',
      no_area: 'Choose a room in the card editor.',
      area_missing: 'Room "{area}" was not found.',
      empty: 'No entities found in this room.',
      // editor
      e_name: 'Title',
      e_name_hint: 'Empty: the room name',
      e_icon: 'Icon',
      e_icon_hint: 'Empty: the room’s icon',
      e_area: 'Room (Home Assistant area)',
      e_area_none: 'No room',
      e_auto: 'Load entities automatically',
      e_auto_hint: 'Everything assigned to this room, directly or through its device',
      e_found: 'Found entities',
      e_found_hint: 'Untick an entity to leave it out. New devices in the room appear on their own.',
      e_shown: '{n} of {total} shown',
      e_include: 'Also include',
      e_include_hint: 'Entities from other rooms, e.g. the hallway light by the door.',
      e_add: 'Add',
      e_add_placeholder: 'light.hallway',
      e_remove: 'Remove {name}',
      e_sections: 'Sections',
      e_columns: 'Light tiles per row',
      e_actions: 'Actions',
      e_actions_hint: 'A swipe across the bar sets the brightness. A tap or a hold runs these actions, for example to open the room\'s own dashboard. Without a tap action, a tap sets the brightness where you tap.',
      e_actions_yaml: 'Set entity, tap_action and hold_action in the YAML editor, as for any Home Assistant card.',
      e_popup: 'Room card as a popup',
      e_popup_toggle: 'Open the room card on a tap on name or icon',
      e_popup_hint: 'Shows the whole room with scenes, lights, switches and sensors. It takes the room, entities, names, order and size from this card; what it shows is set here. Anything else goes under popup: in YAML, like for the room card.',
      e_entity: 'Entity for the actions (optional, default: the room’s light group or first light)',
      e_tap_action: 'Tap action',
      e_hold_action: 'Hold action',
      e_order: 'Order',
      e_order_hint: 'Move entities up or down. Anything you have not placed keeps the automatic order, at the end of its section.',
      e_up: 'Move {name} up',
      e_down: 'Move {name} down',
      e_order_reset: 'Sort {section} automatically',
      e_order_auto: 'Sort automatically',
      e_edit_scene: 'Change the name and colors of {name}',
      e_scene_colors: 'Colors',
      e_color_n: 'Color {n} of {name}',
      e_color_add: 'Add a color to {name}',
      e_color_remove: 'Remove color {n} of {name}',
      e_color_reset: 'Automatic colors',
      e_room_brightness: 'Room brightness',
      e_rb_relative: 'Relative: every light moves by the same amount',
      e_rb_absolute: 'Absolute: every light gets the same value',
      e_rename: 'Change the display name of {name}',
      e_display_name: 'Display name',
      e_display_name_hint: 'Empty: the name from Home Assistant',
      e_appearance: 'Appearance',
      e_scale: 'Size',
      e_font_scale: 'Text size',
      e_scale_hint: 'Size 85 % and text 100 % are the defaults. Smaller sizes also make the controls smaller.',
      b_onoff: 'On/off',
      b_dim: 'Dimmable',
      b_ct: 'Whites',
      b_color: 'Color',
      b_scene: 'Scene',
      b_device: 'Device',
      b_sensor: 'Sensor',
      b_hidden: 'Hidden in HA',
      b_diagnostic: 'Diagnostic',
      b_group: 'Light group'
    },
    de: {
      lights_on: '{n} von {total} Lichtern an',
      all_off: 'Alle Lichter aus',
      room_brightness: 'Raumhelligkeit',
      room_brightness_of: 'Helligkeit {name}',
      slider_tap_hint: 'Wischen für die Helligkeit, Tippen oder Eingabetaste zum Öffnen',
      scenes: 'Szenen',
      lights: 'Lichter',
      devices: 'Schalter & Geräte',
      sensors: 'Sensoren',
      off: 'Aus',
      on: 'An',
      unavailable: 'Nicht verfügbar',
      whites: 'Weißtöne',
      effects: 'Effekte',
      effect_of: 'Effekt von {name}',
      effect_none: 'Kein Effekt',
      colors: 'Farben',
      turn_on: '{name} einschalten',
      bar_on: 'Einschalten',
      bar_off: 'Ausschalten',
      turn_off: '{name} ausschalten',
      brightness: 'Helligkeit {name}',
      toggle_room: 'Alle Lichter in {name} schalten',
      popup_open: '{name} öffnen',
      popup_close: 'Schließen',
      open: '{name} öffnen',
      stop: '{name} stoppen',
      close: '{name} schließen',
      no_area: 'Wähle im Karten-Editor einen Raum aus.',
      area_missing: 'Raum „{area}“ wurde nicht gefunden.',
      empty: 'In diesem Raum wurden keine Entitäten gefunden.',
      e_name: 'Titel',
      e_name_hint: 'Leer: der Name des Raums',
      e_icon: 'Icon',
      e_icon_hint: 'Leer: das Icon des Raums',
      e_area: 'Raum (Bereich aus Home Assistant)',
      e_area_none: 'Kein Raum',
      e_auto: 'Entitäten automatisch laden',
      e_auto_hint: 'Alles, was diesem Raum zugeordnet ist, direkt oder über das Gerät',
      e_found: 'Gefundene Entitäten',
      e_found_hint: 'Haken entfernen schließt eine Entität aus. Neue Geräte im Raum erscheinen automatisch.',
      e_shown: '{n} von {total} angezeigt',
      e_include: 'Zusätzlich einbinden',
      e_include_hint: 'Entitäten aus anderen Räumen, z. B. das Flurlicht neben der Tür.',
      e_add: 'Hinzufügen',
      e_add_placeholder: 'light.flur',
      e_remove: '{name} entfernen',
      e_sections: 'Bereiche der Karte',
      e_columns: 'Lampen-Kacheln pro Zeile',
      e_actions: 'Aktionen',
      e_actions_hint: 'Wischen über die Leiste setzt die Helligkeit. Tippen oder Gedrückthalten führt diese Aktionen aus, zum Beispiel um das Dashboard des Raums zu öffnen. Ohne Aktion beim Tippen setzt ein Tipp die Helligkeit an dieser Stelle.',
      e_actions_yaml: 'Stelle entity, tap_action und hold_action im YAML-Editor ein, wie bei jeder Home-Assistant-Karte.',
      e_popup: 'Raumkarte als Popup',
      e_popup_toggle: 'Raumkarte beim Tippen auf Name oder Icon öffnen',
      e_popup_hint: 'Zeigt den ganzen Raum mit Szenen, Lichtern, Schaltern und Sensoren. Raum, Entitäten, Namen, Reihenfolge und Größe übernimmt es von dieser Karte, was es zeigt, stellst du hier ein. Alles Weitere unter popup: im YAML, wie bei der Raumkarte.',
      e_entity: 'Entität für die Aktionen (optional, sonst die Lichtgruppe oder erste Lampe des Raums)',
      e_tap_action: 'Aktion beim Tippen',
      e_hold_action: 'Aktion beim Gedrückthalten',
      e_order: 'Reihenfolge',
      e_order_hint: 'Verschiebe Entitäten nach oben oder unten. Was du nicht platziert hast, folgt in der automatischen Reihenfolge am Ende seines Bereichs.',
      e_up: '{name} nach oben',
      e_down: '{name} nach unten',
      e_order_reset: '{section} automatisch sortieren',
      e_order_auto: 'Automatisch sortieren',
      e_edit_scene: 'Name und Farben von {name} ändern',
      e_scene_colors: 'Farben',
      e_color_n: 'Farbe {n} von {name}',
      e_color_add: 'Farbe zu {name} hinzufügen',
      e_color_remove: 'Farbe {n} von {name} entfernen',
      e_color_reset: 'Automatische Farben',
      e_room_brightness: 'Raumhelligkeit',
      e_rb_relative: 'Relativ: alle Lampen ändern sich um denselben Betrag',
      e_rb_absolute: 'Absolut: alle Lampen bekommen denselben Wert',
      e_rename: 'Anzeigenamen von {name} ändern',
      e_display_name: 'Anzeigename',
      e_display_name_hint: 'Leer: der Name aus Home Assistant',
      e_appearance: 'Darstellung',
      e_scale: 'Größe',
      e_font_scale: 'Schriftgröße',
      e_scale_hint: 'Größe 85 % und Schrift 100 % sind der Standard. Kleinere Werte machen auch die Bedienflächen kleiner.',
      b_onoff: 'Ein/Aus',
      b_dim: 'Dimmbar',
      b_ct: 'Weißtöne',
      b_color: 'Farbe',
      b_scene: 'Szene',
      b_device: 'Gerät',
      b_sensor: 'Sensor',
      b_hidden: 'In HA versteckt',
      b_diagnostic: 'Diagnose',
      b_group: 'Lichtgruppe'
    }
  };

  function translator(hass) {
    const lang = ((hass && ((hass.locale && hass.locale.language) || hass.language)) || 'en').slice(0, 2);
    const table = STRINGS[lang] || STRINGS.en;
    return (key, vars) => {
      let s = table[key] != null ? table[key] : (STRINGS.en[key] != null ? STRINGS.en[key] : key);
      if (vars) for (const k of Object.keys(vars)) s = s.split('{' + k + '}').join(vars[k]);
      return s;
    };
  }

  // ---------------------------------------------------------------- helpers

  const esc = (v) => String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const domainOf = (id) => id.split('.')[0];

  function kelvinToRgb(k) {
    const t = k / 100;
    let r, g, b;
    if (t <= 66) {
      r = 255;
      g = 99.4708025861 * Math.log(t) - 161.1195681661;
      b = t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
    } else {
      r = 329.698727446 * Math.pow(t - 60, -0.1332047592);
      g = 288.1221695283 * Math.pow(t - 60, -0.0755148492);
      b = 255;
    }
    return [r, g, b].map((v) => Math.round(clamp(v, 0, 255)));
  }
  function hsToRgb(h, s) {
    const sat = s / 100;
    const f = (n) => {
      const k = (n + h / 60) % 6;
      return Math.round(255 * (1 - sat * Math.max(0, Math.min(k, 4 - k, 1))));
    };
    return [f(5), f(3), f(1)];
  }
  // Channel values always end up as numbers 0–255, whatever an integration reports.
  const channel = (c) => Math.round(clamp(Number(c) || 0, 0, 255));
  const mixWhite = (rgb, w) => rgb.map((c) => channel(channel(c) + (255 - channel(c)) * w));
  const hex = (rgb) => '#' + rgb.slice(0, 3).map((c) => channel(c).toString(16).padStart(2, '0')).join('');

  // Colors from the configuration go into inline styles, so only plain color values pass:
  // #rgb, #rgba, #rrggbb, #rrggbbaa, a CSS color name, rgb()/rgba()/hsl()/hsla() with numbers,
  // or a theme variable like var(--red-color). Anything else is dropped.
  const COLOR_RE = new RegExp([
    '^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$',
    '^[a-z]{3,20}$',
    '^(?:rgb|rgba|hsl|hsla)\\(\\s*[-+0-9.%\\s,/deg]+\\)$',
    '^var\\(--[a-z0-9-]{1,60}\\)$'
  ].join('|'), 'i');
  const safeColor = (v) => (typeof v === 'string' && COLOR_RE.test(v.trim()) ? v.trim() : null);
  function luminance(rgb) {
    const a = rgb.map((c) => {
      const v = c / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  }
  // Dark or white text, whichever contrasts more with the background. The two are equal at a
  // luminance of about 0.195 (dark text #141414 against white text).
  const DARK_TEXT_FROM = 0.195;
  const textFor = (rgb) => (luminance(rgb) > DARK_TEXT_FROM ? '#141414' : '#ffffff');

  // ---------------------------------------------------------------- icons (own stroke icons)

  // Icons follow the card's `scale` (--hrc-s); the editor sets no scale, so its icons keep their size.
  const svg = (body, size = 24, extra = '') =>
    `<svg width="${size}" height="${size}" style="width:calc(${size}px * var(--hrc-s, 1));height:calc(${size}px * var(--hrc-s, 1))" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${body}</svg>`;
  const ICONS = {
    room: '<path d="M4 18v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5"/><path d="M6 11V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3"/><path d="M3 18h18M5 18v2M19 18v2"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    power: '<path d="M12 3v8"/><path d="M6.3 7.3a8 8 0 1 0 11.4 0"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    plug: '<path d="M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0zM12 18v3"/>',
    fan: '<circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 1-7 4-7s2 4-2 7M14 12c4 0 7 1 7 4s-4 2-7-2M12 14c0 4-1 7-4 7s-2-4 2-7M10 12c-4 0-7-1-7-4s4-2 7 2"/>',
    effect: '<path d="M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8z"/><path d="M19 16v4M17 18h4"/>',
    toggle: '<rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="16" cy="12" r="3"/>',
    shutter: '<path d="M4 4h16v16H4zM4 9h16M4 14h16"/>',
    up: '<path d="M6 15l6-6 6 6"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    stop: '<rect x="7" y="7" width="10" height="10" rx="1.5"/>'
  };
  // A user-set icon (entity registry or attribute) wins; otherwise our own icon.
  function iconHtml(hass, id, fallback, size = 24) {
    const reg = id && hass.entities && hass.entities[id];
    const st = id && hass.states[id];
    const custom = (reg && reg.icon) || (st && st.attributes.icon);
    if (custom && customElements.get('ha-icon')) {
      return `<ha-icon icon="${esc(custom)}" style="--mdc-icon-size:calc(${size}px * var(--hrc-s, 1))"></ha-icon>`;
    }
    return svg(ICONS[fallback], size);
  }

  // ---------------------------------------------------------------- discovery

  const SECTION_BY_DOMAIN = {
    light: 'lights',
    scene: 'scenes',
    switch: 'devices',
    fan: 'devices',
    input_boolean: 'devices',
    cover: 'devices',
    sensor: 'sensors',
    binary_sensor: 'sensors'
  };
  const classify = (id) => SECTION_BY_DOMAIN[domainOf(id)] || null;

  function areaOf(hass, id) {
    const e = hass.entities && hass.entities[id];
    if (!e) return null;
    if (e.area_id) return e.area_id;
    const d = e.device_id && hass.devices && hass.devices[e.device_id];
    return (d && d.area_id) || null;
  }

  // "living_room" → "Living room", for areas the frontend has no registry entry for.
  const prettyId = (id) => {
    const s = String(id || '').replace(/_/g, ' ');
    return s.charAt(0).toUpperCase() + s.slice(1);
  };

  // All rooms: the area registry, plus area ids that devices or entities point at.
  let areaCache = null;
  function allAreas(hass) {
    const key = [hass && hass.areas, hass && hass.devices, hass && hass.entities];
    if (areaCache && areaCache.key.every((v, i) => v === key[i])) return areaCache.list;
    const map = new Map();
    for (const a of Object.values((hass && hass.areas) || {})) map.set(a.area_id, { area_id: a.area_id, name: a.name, icon: a.icon });
    const note = (id) => { if (id && !map.has(id)) map.set(id, { area_id: id, name: prettyId(id), icon: null }); };
    for (const d of Object.values((hass && hass.devices) || {})) note(d.area_id);
    for (const e of Object.values((hass && hass.entities) || {})) note(e.area_id);
    const list = [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
    areaCache = { key, list };
    return list;
  }
  const areaInfo = (hass, id) => (id ? allAreas(hass).find((a) => a.area_id === id) || null : null);

  function isLightGroup(st) {
    return !!st && (Array.isArray(st.attributes.entity_id) || st.attributes.is_hue_group === true);
  }

  // Every entity of the room the card can show, with the reason it is left out by default (if any).
  function discover(hass, config) {
    if (!config.area || !hass.entities) return [];
    const out = [];
    for (const id of Object.keys(hass.entities)) {
      const st = hass.states[id];
      if (!st) continue;
      const section = classify(id);
      if (!section) continue;
      if (areaOf(hass, id) !== config.area) continue;
      const reg = hass.entities[id];
      let skip = null;
      if (reg.hidden) skip = 'hidden';
      else if (reg.entity_category) skip = 'diagnostic';
      else if (section === 'lights' && isLightGroup(st)) skip = 'group';
      out.push({ id, section, skip });
    }
    const area = areaInfo(hass, config.area);
    const areaName = area ? area.name : '';
    out.sort((a, b) => displayName(hass, config, a.id, areaName).localeCompare(displayName(hass, config, b.id, areaName)));
    return out;
  }

  // The entities the card shows, per section.
  function resolveEntities(hass, config) {
    const excluded = new Set(config.exclude_entities || []);
    const ids = [];
    if (config.auto_entities !== false) {
      for (const f of discover(hass, config)) if (!f.skip && !excluded.has(f.id)) ids.push(f.id);
    }
    for (const id of config.include_entities || []) {
      if (hass.states[id] && classify(id) && !ids.includes(id)) ids.push(id);
    }
    const out = { lights: [], scenes: [], devices: [], sensors: [] };
    for (const id of ids) out[classify(id)].push(id);
    // `order` comes first, in its order; everything else follows in the automatic order, so a
    // new device in the room still shows up, at the end of its section.
    const rank = new Map((Array.isArray(config.order) ? config.order : []).map((id, i) => [id, i]));
    if (rank.size) {
      for (const section of Object.keys(out)) {
        const pinned = out[section].filter((id) => rank.has(id)).sort((a, b) => rank.get(a) - rank.get(b));
        out[section] = pinned.concat(out[section].filter((id) => !rank.has(id)));
      }
    }
    return out;
  }

  // The frontend's own formatter where it exists, so names follow the user's settings.
  const nameOf = (hass, id) => {
    const st = hass.states[id];
    if (!st) return id;
    if (typeof hass.formatEntityName === 'function') {
      try {
        const n = hass.formatEntityName(st);
        if (n) return String(n).trim();
      } catch (_) { /* fall back to the attribute */ }
    }
    return String(st.attributes.friendly_name || id).trim();
  };
  // "Wohnzimmer Stehlampe" in the room "Wohnzimmer" reads "Stehlampe".
  function shortName(hass, id, areaName) {
    let n = nameOf(hass, id);
    if (areaName) {
      const p = areaName.toLowerCase();
      const lower = n.toLowerCase();
      if (lower.startsWith(p + ' ') && n.length > p.length + 1) n = n.slice(p.length + 1);
      else if (lower.endsWith(' ' + p) && n.length > p.length + 1) n = n.slice(0, n.length - p.length - 1);
    }
    return n.charAt(0).toUpperCase() + n.slice(1);
  }

  // A name the user set in `names` wins over the name from Home Assistant.
  const customName = (config, id) => {
    const v = config && config.names && config.names[id];
    return typeof v === 'string' && v.trim() ? v.trim().slice(0, 80) : null;
  };
  const displayName = (hass, config, id, areaName) => customName(config, id) || shortName(hass, id, areaName);

  // `scale` and `font_scale` are percentages; out-of-range values are pulled back into range.
  const SIZE_DEFAULTS = { scale: 85, font_scale: 100 };
  const percent = (v, min, max, def = 100) => clamp(Math.round(Number(v) || def), min, max) / 100;

  // ---------------------------------------------------------------- light capabilities

  const COLOR_MODES = ['hs', 'xy', 'rgb', 'rgbw', 'rgbww'];
  function lightCaps(st) {
    const a = st.attributes;
    const modes = a.supported_color_modes || [];
    const color = modes.some((m) => COLOR_MODES.includes(m));
    const ct = modes.includes('color_temp');
    const dim = color || ct || modes.includes('brightness') || modes.includes('white') ||
      (!modes.length && a.brightness != null);
    return {
      color, ct, dim,
      kind: color ? 'color' : ct ? 'ct' : dim ? 'dim' : 'onoff',
      kMin: Math.round(clamp(Number(a.min_color_temp_kelvin) || 2000, 1000, 40000)),
      kMax: Math.round(clamp(Number(a.max_color_temp_kelvin) || 6500, 1000, 40000))
    };
  }

  // ---------------------------------------------------------------- light effects

  // "No effect" goes by different names: Hue reports off, ESPHome None, WLED Solid.
  const FX_OFF = /^(off|none)$/i;
  const FX_IDLE = /^(off|none|solid)$/i;
  // Up to this many effects are buttons; WLED and others report over a hundred, which go in a list.
  const FX_BUTTONS = 13;
  // The icons Home Assistant itself uses for the Hue effects.
  const FX_ICONS = Object.assign(Object.create(null), {
    off: 'mdi:star-off', none: 'mdi:star-off',
    candle: 'mdi:candle', cosmos: 'mdi:star-shooting', enchant: 'mdi:magic-staff', fire: 'mdi:fire',
    glisten: 'mdi:creation', opal: 'mdi:diamond-stone', prism: 'mdi:triangle-outline', sparkle: 'mdi:shimmer',
    sunbeam: 'mdi:spotlight-beam', sunrise: 'mdi:weather-sunset-up', sunset: 'mdi:weather-sunset',
    underwater: 'mdi:waves', colorloop: 'mdi:looks'
  });
  // The effects a light offers; empty when there is nothing to choose.
  function effectsOf(st) {
    const list = st.attributes.effect_list;
    if (!Array.isArray(list)) return [];
    const names = [...new Set(list.filter((e) => typeof e === 'string' && e))];
    return names.some((e) => !FX_IDLE.test(e)) ? names : [];
  }
  // The effect as Home Assistant names it in the user's language.
  function effectName(hass, st, effect) {
    let name = '';
    try { name = hass.formatEntityAttributeValue ? hass.formatEntityAttributeValue(st, 'effect', effect) : ''; } catch (_) { /* use the plain name */ }
    if (typeof name !== 'string' || !name || name === effect) {
      name = FX_OFF.test(effect) ? translator(hass)('off') : effect.replace(/_/g, ' ');
    }
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  function lightRgb(st) {
    const a = st.attributes;
    if (Array.isArray(a.rgb_color) && a.rgb_color.length >= 3) return a.rgb_color.slice(0, 3).map(channel);
    const k = Number(a.color_temp_kelvin);
    if (k > 0) return kelvinToRgb(clamp(k, 1000, 40000));
    if (Array.isArray(a.hs_color)) return hsToRgb(clamp(Number(a.hs_color[0]) || 0, 0, 360), clamp(Number(a.hs_color[1]) || 0, 0, 100));
    return WARM_GLOW;
  }

  // Brightness in percent as the card shows it: 0 when off, 100 when on without a brightness.
  function brightnessOf(st) {
    if (st.state !== 'on') return 0;
    const b = Number(st.attributes.brightness);
    return st.attributes.brightness != null && !Number.isNaN(b) ? clamp(Math.round(b / 2.55), 1, 100) : 100;
  }

  // Lights that report no color (on/off, dimmable) glow in a warm gold, like an incandescent bulb.
  const WARM_GLOW = [250, 192, 98];
  // How much white goes into a light's color: enough for dark text, little enough to keep the color.
  const LIGHT_TINT = 0.12;
  // Depth on lit surfaces: a little light from the top left, a little shadow to the bottom right.
  // Under white text (dark colors) only the shadow, so the text keeps its contrast.
  const GLOW = 'linear-gradient(150deg, rgba(255,255,255,.18) 0%, rgba(255,255,255,0) 45%, rgba(0,0,0,.12) 100%)';
  const SHADE = 'linear-gradient(150deg, rgba(0,0,0,0) 45%, rgba(0,0,0,.14) 100%)';
  const litSurface = (base, fg) => `${fg === '#ffffff' ? SHADE : GLOW}, ${base}`;

  const WHITES = [2000, 2700, 3500, 4500, 5500, 6500];
  const COLORS = [[0, 75], [25, 85], [45, 80], [95, 60], [170, 60], [215, 65], [265, 55], [320, 50]];

  // ---------------------------------------------------------------- scene colors

  const SCENE_PRESETS = [
    [/relax|entspann|gemütlich|cozy/i, ['#ffb35c', '#ff8f5a', '#ffd29a']],
    [/read|lesen/i, ['#fff1d6', '#ffe2b8']],
    [/concentrat|konzentr|focus|fokus|arbeit|work/i, ['#f4f8ff', '#dfeaff']],
    [/energ|aktiv/i, ['#eaf4ff', '#bcd9ff']],
    [/night|nacht/i, ['#ff9a4a', '#c9671f']],
    [/dimm|gedimmt/i, ['#ffcf8a', '#e8a05a']],
    [/bright|hell/i, ['#ffffff', '#fff1d6']],
    [/sunset|sonnenunter|savann/i, ['#ff8a5c', '#ff5c8a', '#c69cff']],
    [/aurora|nordlicht|arctic|arktis/i, ['#6fe0d0', '#8fa6ff', '#c69cff']],
    [/tropic|tropen/i, ['#ffd25c', '#ff7a5c', '#6fe0a0']],
    [/spring|frühling|blossom|blüte/i, ['#ffb3d1', '#fff1d6', '#b3e6a0']],
    [/christmas|weihnacht|xmas/i, ['#ff5c5c', '#7ad18a', '#ffd29a']],
    [/movie|film|kino|tv/i, ['#5c6bff', '#b06cff', '#2a2a6a']]
  ];
  const SCENE_FALLBACK = [
    ['#ffb35c', '#ff7a8a'], ['#8fa6ff', '#6fe0d0'], ['#c69cff', '#ff9ccf'],
    ['#ffd29a', '#ffb35c'], ['#6fe0a0', '#8fa6ff'], ['#ff8a5c', '#ffd25c']
  ];
  function sceneColors(config, id, name) {
    const raw = config.scene_colors && config.scene_colors[id];
    const custom = (Array.isArray(raw) ? raw : [raw]).map(safeColor).filter(Boolean);
    if (custom.length) return custom;
    for (const [re, cols] of SCENE_PRESETS) if (re.test(name) || re.test(id)) return cols;
    let h = 0;
    for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return SCENE_FALLBACK[h % SCENE_FALLBACK.length];
  }
  const gradient = (cols) => (cols.length > 1 ? `linear-gradient(135deg, ${cols.join(', ')})` : cols[0]);

  // A color as #rrggbb, the only form a color picker takes. Names and rgb() go through a
  // canvas; what cannot be resolved there (a theme variable) shows as gray in the picker.
  let colorCanvas = null;
  function toHex(color) {
    const s = String(color || '').trim().toLowerCase();
    if (/^#[0-9a-f]{6}$/.test(s)) return s;
    if (/^#[0-9a-f]{3}$/.test(s)) return '#' + s.slice(1).split('').map((ch) => ch + ch).join('');
    if (/^#[0-9a-f]{8}$/.test(s)) return s.slice(0, 7);
    if (colorCanvas === null) colorCanvas = document.createElement('canvas').getContext('2d') || false;
    if (colorCanvas) {
      colorCanvas.fillStyle = '#888888';
      colorCanvas.fillStyle = s;
      if (/^#[0-9a-f]{6}$/.test(colorCanvas.fillStyle)) return colorCanvas.fillStyle;
    }
    return '#888888';
  }

  // ---------------------------------------------------------------- styles

  const CARD_CSS = `
:host{display:block;
  --hrc-accent:var(--custom-hue-card-accent,var(--hue-room-card-accent,#ffb347));
  --hrc-text:var(--primary-text-color,#f2f2f2);
  --hrc-sub:var(--secondary-text-color,#a8a8ae);
  --hrc-card:var(--ha-card-background,var(--card-background-color,#1b1b1e));
  --hrc-tile:var(--custom-hue-card-tile,var(--hue-room-card-tile,rgba(127,127,127,.14)));
  --hrc-chip:rgba(127,127,127,.22);
  --hrc-off:rgba(127,127,127,.5)}
ha-card{display:block;container-type:inline-size;padding:12px;box-sizing:border-box;overflow:hidden;
  background:var(--hrc-card);color:var(--hrc-text);border-radius:var(--ha-card-border-radius,24px)}
.card{display:flex;flex-direction:column;gap:22px}
button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer;text-align:left;-webkit-tap-highlight-color:transparent}
button:disabled{cursor:default;opacity:.45}
button:focus-visible,.slider:focus-visible{outline:2px solid var(--hrc-accent);outline-offset:2px}
.header{border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:14px;background:var(--hrc-tile);transition:background .4s,color .4s}
.hrow{display:flex;align-items:center;gap:12px}
.ricon{width:44px;height:44px;border-radius:14px;background:rgba(127,127,127,.18);display:flex;align-items:center;justify-content:center;flex-shrink:0}
.lit .ricon{background:rgba(0,0,0,.12)}
.title{flex:1;min-width:0}
.title h1{margin:0;font-size:22px;font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.title p{margin:2px 0 0;font-size:14px;opacity:.8}
.switch{width:56px;height:32px;border-radius:16px;padding:3px;box-sizing:border-box;display:flex;background:var(--hrc-off);flex-shrink:0;transition:background .2s}
.switch span{width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:transform .2s}
.switch[aria-pressed="true"]{background:var(--hrc-accent)}
.switch[aria-pressed="true"] span{transform:translateX(24px)}
.lit .switch[aria-pressed="true"]{background:rgba(20,20,20,.78)}
.switch.sm{width:52px;height:30px;border-radius:15px}
.switch.sm span{width:24px;height:24px}
.switch.sm[aria-pressed="true"] span{transform:translateX(22px)}
.slider{position:relative;height:32px;border-radius:10px;background:var(--hrc-chip);overflow:hidden;touch-action:pan-y;cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
.slider .fill{position:absolute;left:0;top:0;bottom:0;background:var(--hrc-off);pointer-events:none;transition:width .15s}
.slider.dragging .fill{transition:none}
.on .slider,.lit .slider{background:rgba(0,0,0,.13)}
.on .slider .fill,.lit .slider .fill{background:rgba(255,255,255,.6)}
.slider.big{height:44px;border-radius:14px}
.slider .lbl{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 14px;font-size:14px;font-weight:600;pointer-events:none}
.slider .lbl span{display:flex;align-items:center;gap:8px}
h2{margin:0 0 12px;padding:0 4px;font-size:15px;font-weight:600;color:var(--hrc-sub)}
.scenes{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;padding:4px}
.scenes::-webkit-scrollbar{display:none}
.scene{display:flex;flex-direction:column;align-items:center;gap:8px;min-width:72px;max-width:96px;flex-shrink:0;text-align:center}
.scene .dot{width:60px;height:60px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(127,127,127,.3)}
.scene[aria-pressed="true"] .dot{box-shadow:0 0 0 2px var(--hrc-card),0 0 0 4px var(--hrc-text)}
.scene .nm{font-size:12px;font-weight:500;line-height:1.25;hyphens:auto;-webkit-hyphens:auto;overflow-wrap:break-word;max-width:100%}
.grid{display:grid;grid-template-columns:repeat(var(--hrc-cols,2),minmax(0,1fr));grid-auto-flow:dense;gap:10px}
@container (max-width:300px){.grid{grid-template-columns:minmax(0,1fr)}}
@container (max-width:340px){.ricon{display:none}}
.tile{border-radius:20px;padding:12px;display:flex;flex-direction:column;gap:12px;background:var(--hrc-tile);transition:background .4s,color .4s;min-width:0}
.tile.wide{grid-column:1/-1}
.tile.unavail{opacity:.5}
.thead{display:flex;align-items:center;gap:8px}
.tmain{flex:1;min-width:0;display:flex;align-items:center;gap:10px;min-height:44px}
.txt{flex:1;min-width:0}
.nm1{display:block;font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sub{display:block;font-size:13px;color:var(--hrc-sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.on .sub,.on .plabel{color:inherit;opacity:.75}
.nm1.wrap{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;hyphens:auto;-webkit-hyphens:auto;overflow-wrap:break-word;line-height:1.25}
.row-sub{display:flex;align-items:center;gap:4px}
.chev{flex-shrink:0;opacity:.7;transition:transform .2s}
[aria-expanded="true"] .chev{transform:rotate(180deg)}
.pwr{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;background:var(--hrc-chip)}
.on .pwr{background:rgba(0,0,0,.12)}
.onbar{width:100%;height:32px;border-radius:10px;background:var(--hrc-chip);display:flex;align-items:center;gap:8px;padding:0 12px;box-sizing:border-box;font-size:13px;font-weight:600;transition:background .2s}
.on .onbar{background:rgba(255,255,255,.6);color:#141414}
.panel{display:flex;flex-direction:column;gap:10px}
.plabel{font-size:12px;font-weight:600;color:var(--hrc-sub)}
.fxs{display:flex;flex-wrap:wrap;gap:8px}
.fxs button{display:flex;align-items:center;gap:7px;min-height:44px;padding:0 14px;border-radius:22px;background:var(--hrc-chip);font-size:13px;font-weight:600}
.on .fxs button{background:rgba(127,127,127,.22)}
.fxs button[aria-pressed="true"]{background:var(--hrc-fx-bg);color:var(--hrc-fx-fg)}
.fxs button:disabled{opacity:.5;cursor:default}
.fxsel{width:100%;height:44px;box-sizing:border-box;border:0;border-radius:12px;padding:0 12px;background:var(--hrc-chip);color:inherit;font:inherit;font-size:1rem;font-weight:600;cursor:pointer}
.on .fxsel{background:rgba(127,127,127,.22)}
.fxsel option{background:var(--hrc-tile);color:var(--primary-text-color)}
.fxnow{min-width:0;overflow:hidden;text-overflow:ellipsis}
.whites{display:flex;gap:8px}
.whites button{flex:1;height:40px;border-radius:12px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}
.colors{display:flex;flex-wrap:wrap;gap:8px}
.colors button{width:44px;height:44px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}
.whites button[aria-pressed="true"],.colors button[aria-pressed="true"]{outline:2px solid currentColor;outline-offset:2px}
.rows{display:flex;flex-direction:column;gap:4px}
.row{display:flex;align-items:center;gap:12px;padding:8px 10px;border-radius:16px;background:var(--hrc-tile)}
.dicon{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:var(--hrc-chip);flex-shrink:0;transition:background .2s}
.row.active .dicon{background:var(--hrc-accent);color:#141414}
.cbtns{display:flex;gap:6px}
.cbtns button{width:44px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:var(--hrc-chip)}
.sensors{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
@container (max-width:360px){.sensors{grid-template-columns:repeat(2,minmax(0,1fr))}}
.sensor{display:block;width:100%;box-sizing:border-box;border-radius:16px;padding:10px 12px;background:var(--hrc-tile);min-width:0;transition:background .2s}
.sensor:hover{background:var(--hrc-chip)}
.sensor .sub{font-size:12px}
.sensor .val{display:block;font-size:17px;font-weight:600;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.msg{padding:16px;color:var(--hrc-sub);font-size:14px}
ha-card.slim{padding:0}
.slim-row{display:flex;flex-direction:column;gap:9px;padding:11px 14px 13px;background:var(--hrc-tile);transition:background .4s,color .4s,box-shadow .4s}
.slim-top{display:flex;align-items:center;gap:12px}
.slim-head{flex:1;min-width:0;display:flex;align-items:center;gap:14px}
.slim-icon{display:flex;align-items:center;justify-content:center;width:42px;height:42px;flex-shrink:0}
.slim-head .nm1{font-size:22px;font-weight:700;line-height:1.15;letter-spacing:-0.01em}
.slim-head .sub{font-size:14.5px;font-weight:500;margin-top:2px}
.slim-row.lit .sub{opacity:.88}
.slim-bar{height:30px;border-radius:10px;background:rgba(127,127,127,.2)}
.lit .sub{color:inherit;opacity:.75}
dialog.pop{border:0;padding:0;margin:auto;background:none;color:var(--primary-text-color);width:min(520px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 48px);overflow:auto;overscroll-behavior:contain;box-sizing:border-box}
dialog.pop[open]{animation:hrc-pop .22s ease-out}
dialog.pop::backdrop{background:rgba(0,0,0,.6)}
dialog.pop custom-hue-card{display:block}
.pop-bar{display:flex;justify-content:flex-end;padding:0 0 8px}
.pop-x{width:40px;height:40px;border-radius:50%;background:rgba(20,20,20,.75);color:#fff;display:flex;align-items:center;justify-content:center;text-align:center}
.pop-x:focus-visible{outline:2px solid #fff;outline-offset:calc(-1 * 4px)}
@keyframes hrc-pop{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
@media (max-width:600px){dialog.pop{margin:auto 0 0;width:100vw;max-height:90dvh;padding-bottom:env(safe-area-inset-bottom)}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`;

  // `scale` (--hrc-s) multiplies every length of the card, `font_scale` (--hrc-fs) every text size
  // on top. Done with CSS variables, not CSS zoom: zoom changes pointer coordinates differently in
  // WebKit (iOS app, Safari) than in Chrome, which broke the sliders there. Lines with @container
  // and @media keep their px, as calc() is not allowed in those conditions.
  const scaleCss = (css) => css.split('\n').map((line) => (/^\s*@(container|media)/.test(line) ? line : line
    .replace(/font-size:(\d+(?:\.\d+)?)px/g, 'font-size:calc($1§ * var(--hrc-s, 1) * var(--hrc-fs, 1))')
    .replace(/(\d+(?:\.\d+)?)px/g, 'calc($1§ * var(--hrc-s, 1))')
    .replace(/§/g, 'px'))).join('\n');
  const CARD_STYLES = scaleCss(CARD_CSS);

  // ---------------------------------------------------------------- updating the DOM in place

  // Brings `parent`'s children in line with the markup in `html`, touching only what differs.
  // Elements that stay keep their identity: focus, a half-done tap, ha-icon instances and the
  // scroll position of the scene row survive an update, and the layout does not shift.
  // Replacing everything with innerHTML on each state change made Safari/iOS jump to the top.
  function morph(parent, html) {
    const tpl = document.createElement('template');
    tpl.innerHTML = html;
    morphChildren(parent, tpl.content);
  }
  function morphChildren(parent, next) {
    const before = Array.from(parent.childNodes);
    const after = Array.from(next.childNodes);
    after.forEach((node, i) => {
      const old = before[i];
      if (!old) {
        parent.appendChild(node);
      } else if (old.nodeType !== node.nodeType || old.nodeName !== node.nodeName) {
        parent.replaceChild(node, old);
      } else if (old.nodeType === Node.ELEMENT_NODE) {
        morphAttributes(old, node);
        // A slot marked data-keep holds elements made in code (Home Assistant's forms and
        // pickers): they stay as they are.
        if (!old.hasAttribute('data-keep')) morphChildren(old, node);
      } else if (old.nodeValue !== node.nodeValue) {
        old.nodeValue = node.nodeValue;
      }
    });
    for (let i = after.length; i < before.length; i++) before[i].remove();
  }
  function morphAttributes(old, next) {
    for (const { name } of Array.from(old.attributes)) {
      // A fitted name's font size is set by _fitNames, not by the markup: leave it.
      if (name === 'style' && old._fit && !next.hasAttribute('style')) continue;
      if (!next.hasAttribute(name)) old.removeAttribute(name);
    }
    for (const { name, value } of Array.from(next.attributes)) if (old.getAttribute(name) !== value) old.setAttribute(name, value);
    // Once a field was used, its value and checked state no longer follow the attributes.
    if (old.tagName === 'INPUT') {
      if (old.type === 'checkbox') old.checked = next.hasAttribute('checked');
      else {
        const v = next.getAttribute('value') || '';
        if (old.value !== v && old !== old.getRootNode().activeElement) old.value = v;
      }
    } else if (old.tagName === 'OPTION') {
      const want = next.hasAttribute('selected');
      if (old.selected !== want) old.selected = want;
    }
  }

  // ---------------------------------------------------------------- the card

  class CustomHueCard extends HTMLElement {
    static getConfigElement() {
      return document.createElement(EDITOR_TAG);
    }

    static getStubConfig(hass) {
      const areas = allAreas(hass);
      const ids = Object.keys((hass && hass.entities) || {});
      const withLights = areas.find((a) => ids.some((id) => domainOf(id) === 'light' && areaOf(hass, id) === a.area_id));
      const area = withLights || areas[0];
      return { area: area ? area.area_id : '' };
    }

    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._expanded = null;
      this._sig = '';
      this._drag = null;
      this._pending = false;
      const root = this.shadowRoot;
      root.addEventListener('click', (ev) => this._onClick(ev));
      root.addEventListener('change', (ev) => {
        const el = ev.target;
        if (el && el.dataset && el.dataset.effectOf) this._setEffect(el.dataset.effectOf, el.value);
      });
      root.addEventListener('pointerdown', (ev) => this._onPointerDown(ev));
      root.addEventListener('pointermove', (ev) => this._onPointerMove(ev));
      root.addEventListener('pointerup', (ev) => this._onPointerUp(ev, true));
      root.addEventListener('pointercancel', (ev) => this._onPointerUp(ev, false));
      root.addEventListener('keydown', (ev) => this._onKeyDown(ev));
      // iOS (Safari and the app) starts scrolling the page on a touch unless the first touchmove
      // is cancelled, and then cancels the pointer. So: once a touch on a slider moves sideways,
      // stop the page from scrolling; a vertical swipe still scrolls.
      root.addEventListener('touchstart', (ev) => this._onTouchStart(ev), { passive: true });
      root.addEventListener('touchmove', (ev) => this._onTouchMove(ev), { passive: false });
      root.addEventListener('touchend', () => { this._touch = null; }, { passive: true });
      root.addEventListener('touchcancel', () => { this._touch = null; }, { passive: true });
    }

    setConfig(config) {
      if (!config || typeof config !== 'object') throw new Error('Invalid configuration');
      for (const key of ['exclude_entities', 'include_entities', 'order']) {
        if (config[key] != null && !Array.isArray(config[key])) throw new Error(`${key} must be a list`);
      }
      if (config.names != null && (typeof config.names !== 'object' || Array.isArray(config.names))) {
        throw new Error('names must map entity ids to names, e.g. light.desk: Desk');
      }
      if (config.icon != null && (typeof config.icon !== 'string' || !/^[a-z0-9_-]+:[a-z0-9_-]+$/.test(config.icon))) {
        throw new Error('icon must be an icon name, e.g. mdi:sofa');
      }
      if (config.room_brightness != null && !['relative', 'absolute'].includes(config.room_brightness)) {
        throw new Error('room_brightness must be relative or absolute');
      }
      this._config = {
        auto_entities: true,
        show_scenes: true,
        show_lights: true,
        show_devices: true,
        show_sensors: true,
        show_effects: true,
        columns: 2,
        ...config
      };
      this._sig = '';
      this._update();
    }

    set hass(hass) {
      this._hass = hass;
      this._update();
    }

    get hass() {
      return this._hass;
    }

    getCardSize() {
      const e = this._ents;
      if (!e) return 6;
      const cols = this._config.columns || 2;
      const rows = 3 + (e.scenes.length ? 2 : 0) + Math.ceil(e.lights.length / cols) * 2 +
        e.devices.length + Math.ceil(e.sensors.length / 3);
      return Math.max(1, Math.round(rows * percent(this._config.scale, 60, 140, SIZE_DEFAULTS.scale)));
    }

    getGridOptions() {
      return { columns: 12, min_columns: 6 };
    }

    // Re-render only when something this card shows has changed.
    _update() {
      if (!this._hass || !this._config) return;
      const h = this._hass;
      this._ents = resolveEntities(h, this._config);
      const all = [].concat(this._ents.lights, this._ents.scenes, this._ents.devices, this._ents.sensors);
      const area = areaInfo(h, this._config.area);
      // Home Assistant replaces its formatters when translations arrive, and its registries when
      // a name, icon or room changes. Neither shows in the states, so a change of them counts too;
      // the DOM is still only touched where the output differs.
      const deps = [h.formatEntityState, h.formatEntityName, h.formatEntityAttributeValue, h.localize, h.entities, h.devices, h.areas];
      if (!this._deps || deps.some((d, i) => d !== this._deps[i])) {
        this._deps = deps;
        this._sig = '';
      }
      const sig = JSON.stringify([
        this._config, this._expanded, h.locale && h.locale.language, area && [area.name, area.icon],
        all.map((id) => [id, h.states[id] && h.states[id].last_updated])
      ]);
      if (sig === this._sig) return;
      this._sig = sig;
      if (this._drag || this._keying) {
        this._pending = true;
        return;
      }
      this._render();
    }

    _render() {
      const h = this._hass;
      const c = this._config;
      const t = translator(h);
      this._t = t;
      const area = areaInfo(h, c.area);

      let body;
      if (!c.area && !(c.include_entities || []).length) {
        body = `<div class="msg">${esc(t('no_area'))}</div>`;
      } else if (c.area && !area) {
        body = `<div class="msg">${esc(t('area_missing', { area: c.area }))}</div>`;
      } else {
        body = this._renderCard(area);
      }
      // The ha-card element is made once and kept. Replacing it on every update let the card
      // collapse to zero height for a moment (ha-card renders its own content asynchronously),
      // and Safari/iOS, which has no scroll anchoring, then jumped the page to the top.
      if (!this._card) {
        this.shadowRoot.innerHTML = `<style>${CARD_STYLES}</style><ha-card></ha-card>`;
        this._card = this.shadowRoot.querySelector('ha-card');
      }
      const card = this._card;
      let restyled = false;
      const set = (prop, value) => {
        if (card.style.getPropertyValue(prop) === value) return;
        card.style.setProperty(prop, value);
        restyled = true;
      };
      const lang = ((h.locale && h.locale.language) || h.language || 'en').replace(/[^a-zA-Z-]/g, '');
      if (card.getAttribute('lang') !== lang) card.setAttribute('lang', lang);
      if (card.classList.contains('slim') !== !!this._slim) card.classList.toggle('slim', !!this._slim);
      set('--hrc-cols', String(clamp(Number(c.columns) || 2, 1, 4)));
      set('--hrc-s', String(percent(c.scale, 60, 140, SIZE_DEFAULTS.scale)));
      set('--hrc-fs', String(percent(c.font_scale, 70, 160)));

      // Most updates (a sensor's last_updated, a value that formats the same) change nothing
      // visible: leave the DOM alone then. Otherwise change only what differs. Names are fitted
      // again when the markup or the size changed.
      const changed = body !== this._body;
      if (changed) {
        this._body = body;
        morph(card, body);
      }
      if (changed || restyled) this._fitNames();
    }

    // A single long word ("Schreibtischlampe") must not break in the middle where the browser
    // cannot hyphenate (Chrome on Windows has no German dictionary). Shrink that name's text a
    // little, down to 80 %, so its longest word fits; only beyond that does it break.
    // Measures with a canvas, so fitting never adds anything to the card's DOM. A name is
    // measured again only when its text, the card's width or the size settings changed;
    // otherwise it is not touched at all, so an update elsewhere leaves it alone.
    _fitNames() {
      const ctx = (this._measure = this._measure || document.createElement('canvas').getContext('2d'));
      const card = this._card;
      const layout = card ? `${this.clientWidth}|${card.style.getPropertyValue('--hrc-s')}|${card.style.getPropertyValue('--hrc-fs')}|${card.style.getPropertyValue('--hrc-cols')}` : '';
      for (const el of this.shadowRoot.querySelectorAll('.nm1.wrap, .scene .nm')) {
        const text = el.textContent;
        const key = `${text}|${layout}`;
        if (el._fit && el._fit.key === key) continue;
        // Measured at the name's natural size.
        if (el.style.fontSize) el.style.fontSize = '';
        const available = el.clientWidth;
        const cs = getComputedStyle(el);
        let size = '';
        if (available && ctx) {
          ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
          const needed = Math.max(...text.split(/\s+/).map((word) => ctx.measureText(word).width));
          if (needed > available) {
            const natural = parseFloat(cs.fontSize);
            size = `${Math.max(natural * 0.8, natural * (available / needed) - 0.2).toFixed(2)}px`;
          }
        }
        el._fit = { key, size };
        if (size) el.style.fontSize = size;
      }
    }

    connectedCallback() {
      // Re-fit names when the card changes width (layout, sidebar, rotation). Only on a change
      // of width: a change of height alone never changes how a name fits.
      if (!this._resize && window.ResizeObserver) {
        this._resize = new ResizeObserver((entries) => {
          const width = Math.round(entries[0].contentRect.width);
          if (width === this._width) return;
          this._width = width;
          cancelAnimationFrame(this._fitFrame);
          this._fitFrame = requestAnimationFrame(() => this._fitNames());
        });
      }
      if (this._resize) this._resize.observe(this);
    }

    disconnectedCallback() {
      if (this._resize) this._resize.disconnect();
      cancelAnimationFrame(this._fitFrame);
    }

    _renderCard(area) {
      const c = this._config;
      const t = this._t;
      const e = this._ents;
      const areaName = area ? area.name : '';
      const title = c.name || areaName;
      const lights = e.lights.map((id) => this._lightModel(id, areaName));
      const lit = lights.filter((l) => l.on);
      const parts = [this._renderHeader(title, lights, lit, area)];

      if (c.show_scenes && e.scenes.length) parts.push(this._renderScenes(e.scenes, areaName, lit.length > 0));
      if (c.show_lights && lights.length) {
        parts.push(`<section><h2>${esc(t('lights'))}</h2><div class="grid">${lights.map((l) => this._renderTile(l)).join('')}</div></section>`);
      }
      if (c.show_devices && e.devices.length) {
        parts.push(`<section><h2>${esc(t('devices'))}</h2><div class="rows">${e.devices.map((id) => this._renderDevice(id, areaName)).join('')}</div></section>`);
      }
      if (c.show_sensors && e.sensors.length) {
        parts.push(`<section><h2>${esc(t('sensors'))}</h2><div class="sensors">${e.sensors.map((id) => this._renderSensor(id, areaName)).join('')}</div></section>`);
      }
      if (!lights.length && !e.scenes.length && !e.devices.length && !e.sensors.length) {
        parts.push(`<div class="msg">${esc(t('empty'))}</div>`);
      }
      return `<div class="card">${parts.join('')}</div>`;
    }

    _lightModel(id, areaName) {
      const st = this._hass.states[id];
      const on = st.state === 'on';
      const caps = lightCaps(st);
      const bri = brightnessOf(st);
      const rgb = mixWhite(lightRgb(st), LIGHT_TINT);
      return {
        id, st, on, caps, bri, rgb,
        unavailable: st.state === 'unavailable' || st.state === 'unknown',
        name: displayName(this._hass, this._config, id, areaName),
        bg: hex(rgb),
        fg: textFor(rgb)
      };
    }

    // What the room slider and the room's colors show, for the header and the room slider card.
    _roomSummary(lights, lit, area) {
      const t = this._t;
      // The room slider shows the average of the dimmable lights that are on (the point the
      // relative room brightness moves from); with none dimmable, of all lights that are on.
      const dimmed = lit.filter((l) => l.caps.dim);
      const base = dimmed.length ? dimmed : lit;
      const avg = base.length ? Math.round(base.reduce((s, l) => s + l.bri, 0) / base.length) : 0;
      let style = '';
      if (lit.length) {
        // A calm, sideways blend of the lights' colors with solid ends (one color: a plain
        // surface), shaded from the bottom by how dim the room is: light at 100 %, deep at a
        // low brightness, like the light itself. The text sits at the top, where the shade is
        // light, and is dark or white by contrast with the colors.
        const cols = [...new Set(lit.map((l) => l.bg))];
        const bg = cols.length > 1
          ? `linear-gradient(100deg, ${cols.map((col, i) => {
            const at = Math.round((i / (cols.length - 1)) * 100);
            const span = i === 0 ? `${col} 0%, ${col} 7%` : i === cols.length - 1 ? `${col} 93%, ${col} 100%` : `${col} ${at}%`;
            return span;
          }).join(', ')})`
          : cols[0];
        // The shade rises from the bottom over the lower half only, where the slider is, so the
        // name and status keep the lights' own colors and their contrast (measured on rendered
        // pixels: a shade reaching the text left neither dark nor white text readable on both lines).
        const shade = (0.12 + 0.5 * (1 - avg / 100)).toFixed(2);
        const mean = [0, 1, 2].map((i) => lit.reduce((s, l) => s + l.rgb[i], 0) / lit.length);
        const fg = textFor(mean);
        style = `background:linear-gradient(to top, rgba(0,0,0,${shade}) 0%, rgba(0,0,0,0) 55%), ${bg};color:${fg}`;
      }
      const status = lights.length
        ? (lit.length ? t('lights_on', { n: lit.length, total: lights.length }) : t('all_off'))
        : '';
      const icon = this._roomIcon(area, 24);
      return { avg, style, status, icon, briLabel: lit.length ? avg + ' %' : t('off') };
    }

    _renderHeader(title, lights, lit, area) {
      const h = this._hass;
      const t = this._t;
      const { avg, style, status, icon: areaIcon } = this._roomSummary(lights, lit, area);
      const temp = this._ents.sensors.find((id) => h.states[id].attributes.device_class === 'temperature');
      const meta = [status, temp ? this._fmt(temp) : ''].filter(Boolean).join(' · ');

      let controls = '';
      if (lights.length) {
        controls = `
<div class="slider big" data-slider="__room" data-fk="s-__room" role="slider" tabindex="0" aria-label="${esc(t('room_brightness'))}" aria-valuemin="1" aria-valuemax="100" aria-valuenow="${avg}">
  <div class="fill" style="width:${avg}%"></div>
  <div class="lbl"><span>${svg(ICONS.sun, 18)}${esc(t('room_brightness'))}</span><span data-bri-label="__room">${lit.length ? avg + ' %' : esc(t('off'))}</span></div>
</div>`;
      }
      return `
<header class="header ${lit.length ? 'lit' : ''}" style="${style}">
  <div class="hrow">
    <div class="ricon">${areaIcon}</div>
    <div class="title"><h1>${esc(title)}</h1>${meta ? `<p>${esc(meta)}</p>` : ''}</div>
    ${lights.length ? `<button class="switch" data-action="room" data-fk="room" aria-pressed="${lit.length > 0}" aria-label="${esc(t('toggle_room', { name: title }))}"><span></span></button>` : ''}
  </div>
  ${controls}
</header>`;
    }

    _renderScenes(ids, areaName, anyOn) {
      const h = this._hass;
      // The scene activated last counts as active while lights are on.
      let active = null;
      if (anyOn) {
        let best = 0;
        for (const id of ids) {
          const ts = Date.parse(h.states[id].state);
          if (!Number.isNaN(ts) && ts > best) { best = ts; active = id; }
        }
      }
      const items = ids.map((id) => {
        const name = displayName(h, this._config, id, areaName);
        return `<button class="scene" data-action="scene" data-id="${esc(id)}" data-fk="sc-${esc(id)}" aria-pressed="${id === active}">
  <span class="dot" style="background:${esc(gradient(sceneColors(this._config, id, name)))}"></span>
  <span class="nm">${esc(name)}</span></button>`;
      }).join('');
      return `<section><h2>${esc(this._t('scenes'))}</h2><div class="scenes">${items}</div></section>`;
    }

    _renderTile(l) {
      const t = this._t;
      const effects = this._config.show_effects !== false ? effectsOf(l.st) : [];
      const effect = l.on && typeof l.st.attributes.effect === 'string' ? l.st.attributes.effect : '';
      const canExpand = (l.caps.color || l.caps.ct || effects.length > 0) && !l.unavailable;
      const ex = canExpand && this._expanded === l.id;
      const sub = l.unavailable ? t('unavailable') : !l.on ? t('off') : l.caps.dim ? l.bri + ' %' : t('on');
      const style = l.on ? `background:${litSurface(l.bg, l.fg)};color:${l.fg}` : '';
      const dis = l.unavailable ? 'disabled' : '';
      const icon = iconHtml(this._hass, l.id, 'bulb', 26);
      const chev = canExpand ? svg(ICONS.chevron, 16, 'class="chev"') : '';
      // A running effect shows on the tile, so a flickering light explains itself.
      const fxNow = effects.length && effect && !FX_IDLE.test(effect) ? `<span class="fxnow">· ${esc(effectName(this._hass, l.st, effect))}</span>` : '';
      const text = `<span class="txt"><span class="nm1 wrap">${esc(l.name)}</span><span class="sub row-sub"><span data-bri-label="${esc(l.id)}">${esc(sub)}</span>${fxNow}${chev}</span></span>`;
      const main = canExpand
        ? `<button class="tmain" data-action="expand" data-id="${esc(l.id)}" data-fk="x-${esc(l.id)}" aria-expanded="${ex}">${icon}${text}</button>`
        : `<div class="tmain">${icon}${text}</div>`;
      const label = t(l.on ? 'turn_off' : 'turn_on', { name: l.name });

      // A light that can only switch has no slider: the power button is all it needs.
      // Dimmable lights get the slider; lights that only switch get a switch bar in the same
      // place, so every tile has the same shape. The bar is their only switch.
      const control = l.caps.dim
        ? `<div class="slider" data-slider="${esc(l.id)}" data-fk="s-${esc(l.id)}" role="slider" tabindex="${l.unavailable ? -1 : 0}" aria-disabled="${l.unavailable}" aria-label="${esc(t('brightness', { name: l.name }))}" aria-valuemin="1" aria-valuemax="100" aria-valuenow="${l.bri}"><div class="fill" style="width:${l.bri}%"></div></div>`
        : `<button class="onbar" data-action="toggle" data-id="${esc(l.id)}" data-fk="b-${esc(l.id)}" aria-pressed="${l.on}" aria-label="${esc(label)}" ${dis}>${svg(ICONS.power, 16)}<span>${esc(t(l.on ? 'bar_off' : 'bar_on'))}</span></button>`;
      const power = l.caps.dim
        ? `<button class="pwr" data-action="toggle" data-id="${esc(l.id)}" data-fk="p-${esc(l.id)}" aria-pressed="${l.on}" aria-label="${esc(label)}" ${dis}>${svg(ICONS.power, 20)}</button>`
        : '';

      let panel = '';
      if (ex) {
        const a = l.st.attributes;
        const parts = [];
        if (l.caps.ct) {
          const whites = WHITES.filter((k) => k >= l.caps.kMin - 50 && k <= l.caps.kMax + 50);
          const sel = (k) => l.on && a.color_mode === 'color_temp' && Math.abs((a.color_temp_kelvin || 0) - k) < 300;
          parts.push(`<span class="plabel">${esc(t('whites'))} · ${l.caps.kMin}–${l.caps.kMax} K</span>
<div class="whites">${whites.map((k) => `<button data-action="ct" data-id="${esc(l.id)}" data-k="${k}" data-fk="ct-${esc(l.id)}-${k}" aria-pressed="${sel(k)}" aria-label="${k} K" style="background:${hex(mixWhite(kelvinToRgb(k), 0.25))}"></button>`).join('')}</div>`);
        }
        if (l.caps.color) {
          const hs = a.hs_color;
          const sel = ([hh, ss]) => l.on && Array.isArray(hs) && a.color_mode !== 'color_temp' &&
            Math.min(Math.abs(hs[0] - hh), 360 - Math.abs(hs[0] - hh)) < 14 && Math.abs(hs[1] - ss) < 20;
          parts.push(`<span class="plabel">${esc(t('colors'))}</span>
<div class="colors">${COLORS.map((c) => `<button data-action="hs" data-id="${esc(l.id)}" data-h="${c[0]}" data-s="${c[1]}" data-fk="hs-${esc(l.id)}-${c[0]}" aria-pressed="${sel(c)}" aria-label="${esc(t('colors'))} ${c[0]}°" style="background:${hex(mixWhite(hsToRgb(c[0], c[1]), 0.1))}"></button>`).join('')}</div>`);
        }
        if (effects.length) parts.push(this._renderEffects(l, effects, effect));
        panel = `<div class="panel"${l.on ? ` style="--hrc-fx-bg:${l.fg};--hrc-fx-fg:${l.bg}"` : ''}>${parts.join('')}</div>`;
      }

      return `<div class="tile ${l.on ? 'on' : ''} ${ex ? 'wide' : ''} ${l.unavailable ? 'unavail' : ''}" style="${style}">
  <div class="thead">${main}${power}</div>
  ${control}${panel}
</div>`;
    }

    _renderEffects(l, effects, effect) {
      const t = this._t;
      const id = esc(l.id);
      const label = esc(t('effect_of', { name: l.name }));
      const nameOfEffect = (e) => esc(effectName(this._hass, l.st, e));
      const head = `<span class="plabel">${esc(t('effects'))}</span>`;
      if (effects.length > FX_BUTTONS) {
        const none = effects.includes(effect) ? '' : `<option value="" selected disabled>${esc(t('effect_none'))}</option>`;
        return `${head}
<select class="fxsel" data-effect-of="${id}" data-fk="fx-${id}" aria-label="${label}">${none}${effects.map((e) => `<option value="${esc(e)}" ${e === effect ? 'selected' : ''}>${nameOfEffect(e)}</option>`).join('')}</select>`;
      }
      const idle = !effect || FX_OFF.test(effect);
      const buttons = effects.map((e, i) => {
        const off = FX_OFF.test(e);
        const icon = customElements.get('ha-icon')
          ? `<ha-icon icon="${FX_ICONS[e.toLowerCase()] || 'mdi:star-four-points-outline'}" style="--mdc-icon-size:calc(18px * var(--hrc-s, 1))"></ha-icon>`
          : off ? '' : svg(ICONS.effect, 18);
        return `<button data-action="effect" data-id="${id}" data-effect="${esc(e)}" data-fk="fx-${id}-${i}" aria-pressed="${l.on && (off ? idle : e === effect)}" ${off && !l.on ? 'disabled' : ''}>${icon}<span>${nameOfEffect(e)}</span></button>`;
      }).join('');
      return `${head}
<div class="fxs" role="group" aria-label="${label}">${buttons}</div>`;
    }

    // "Off" only ends a running effect. Sent without one it would turn a light on that is off,
    // and Hue lights can misbehave.
    _setEffect(id, effect) {
      const st = this._hass.states[id];
      if (!st || !effect) return;
      const now = st.state === 'on' ? st.attributes.effect : '';
      if (FX_OFF.test(effect) && (!now || FX_OFF.test(now))) return;
      this._call('light', 'turn_on', { entity_id: id, effect });
    }

    _renderDevice(id, areaName) {
      const h = this._hass;
      const t = this._t;
      const st = h.states[id];
      const d = domainOf(id);
      const name = displayName(h, this._config, id, areaName);
      const unavailable = st.state === 'unavailable';
      if (d === 'cover') {
        const f = st.attributes.supported_features || 0;
        const btn = (svc, icon, key, bit) => ((f & bit) || !f)
          ? `<button data-action="cover" data-svc="${svc}" data-id="${esc(id)}" data-fk="cv-${svc}-${esc(id)}" aria-label="${esc(t(key, { name }))}" ${unavailable ? 'disabled' : ''}>${svg(ICONS[icon], 18)}</button>` : '';
        return `<div class="row ${st.state === 'open' ? 'active' : ''}">
  <span class="dicon">${iconHtml(h, id, 'shutter', 20)}</span>
  <span class="txt"><span class="nm1">${esc(name)}</span><span class="sub">${esc(this._fmt(id))}</span></span>
  <div class="cbtns">${btn('open_cover', 'up', 'open', 1)}${btn('stop_cover', 'stop', 'stop', 8)}${btn('close_cover', 'down', 'close', 2)}</div>
</div>`;
      }
      const on = st.state === 'on';
      const icon = d === 'fan' ? 'fan' : d === 'input_boolean' ? 'toggle' : 'plug';
      return `<div class="row ${on ? 'active' : ''}">
  <span class="dicon">${iconHtml(h, id, icon, 20)}</span>
  <span class="txt"><span class="nm1">${esc(name)}</span><span class="sub">${esc(this._fmt(id))}</span></span>
  <button class="switch sm" data-action="toggle" data-id="${esc(id)}" data-fk="t-${esc(id)}" aria-pressed="${on}" aria-label="${esc(t(on ? 'turn_off' : 'turn_on', { name }))}" ${unavailable ? 'disabled' : ''}><span></span></button>
</div>`;
    }

    // A sensor opens Home Assistant's own more-info dialog, with its history.
    _renderSensor(id, areaName) {
      const name = displayName(this._hass, this._config, id, areaName);
      return `<button class="sensor" data-action="more-info" data-id="${esc(id)}" data-fk="m-${esc(id)}" aria-haspopup="dialog"><span class="sub">${esc(name)}</span><span class="val">${esc(this._fmt(id))}</span></button>`;
    }

    _fmt(id) {
      const st = this._hass.states[id];
      if (!st) return '';
      if (typeof this._hass.formatEntityState === 'function') return this._hass.formatEntityState(st);
      const unit = st.attributes.unit_of_measurement;
      return unit ? `${st.state} ${unit}` : st.state;
    }

    // ---------------------------------------------------------------- actions

    _call(domain, service, data) {
      this.dispatchEvent(new CustomEvent('haptic', { detail: 'light', bubbles: true, composed: true }));
      return this._hass.callService(domain, service, data);
    }

    // The room's icon: `icon` from the card, else the area's icon, else our own room icon.
    _roomIcon(area, size) {
      const name = this._config.icon || (area && area.icon);
      if (name && customElements.get('ha-icon')) {
        return `<ha-icon icon="${esc(name)}" style="--mdc-icon-size:calc(${size}px * var(--hrc-s, 1))"></ha-icon>`;
      }
      return svg(ICONS.room, size);
    }

    _roomLights() {
      return this._ents.lights.filter((id) => {
        const s = this._hass.states[id].state;
        return s !== 'unavailable' && s !== 'unknown';
      });
    }

    _onClick(ev) {
      const el = ev.composedPath().find((n) => n.dataset && n.dataset.action);
      if (!el || el.disabled) return;
      const { action, id } = el.dataset;
      switch (action) {
        case 'expand':
          this._expanded = this._expanded === id ? null : id;
          this._sig = '';
          this._update();
          break;
        case 'toggle':
          if (domainOf(id) === 'light') this._call('light', 'toggle', { entity_id: id });
          else this._call('homeassistant', 'toggle', { entity_id: id });
          break;
        case 'room': {
          const ids = this._roomLights();
          const anyOn = ids.some((i) => this._hass.states[i].state === 'on');
          if (ids.length) this._call('light', anyOn ? 'turn_off' : 'turn_on', { entity_id: ids });
          break;
        }
        case 'scene':
          this._call('scene', 'turn_on', { entity_id: id });
          break;
        case 'ct':
          this._call('light', 'turn_on', { entity_id: id, color_temp_kelvin: Number(el.dataset.k) });
          break;
        case 'hs':
          this._call('light', 'turn_on', { entity_id: id, hs_color: [Number(el.dataset.h), Number(el.dataset.s)] });
          break;
        case 'effect':
          this._setEffect(id, el.dataset.effect);
          break;
        case 'cover':
          this._call('cover', el.dataset.svc, { entity_id: id });
          break;
        case 'tap':
          this._fireAction('tap');
          break;
        case 'more-info':
          // The standard way a card opens Home Assistant's dialog for an entity.
          this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true }));
          break;
        default:
          break;
      }
    }

    // Sliders: own pointer handling so a swipe anywhere on the bar works on every device.
    _sliderFrom(ev) {
      return ev.composedPath().find((n) => n.dataset && n.dataset.slider);
    }

    _pctAt(el, clientX) {
      const r = el.getBoundingClientRect();
      return clamp(Math.round(((clientX - r.left) / r.width) * 100), 1, 100);
    }

    _setSlider(el, pct) {
      this._showSlider(el, pct);
      // Relative room brightness: every light moves by the same amount, shown live on its tile.
      if (el.dataset.slider === '__room' && this._relativeRoom()) {
        const plan = (this._roomPlan = this._roomPlan || this._makeRoomPlan());
        for (const l of plan.lights) {
          const tile = this.shadowRoot.querySelector(`[data-slider="${CSS.escape(l.id)}"]`);
          if (tile) this._showSlider(tile, clamp(l.bri + pct - plan.start, 1, 100));
        }
      }
    }

    _showSlider(el, pct) {
      el.setAttribute('aria-valuenow', String(pct));
      const fill = el.querySelector('.fill');
      if (fill) fill.style.width = pct + '%';
      const label = this.shadowRoot.querySelector(`[data-bri-label="${CSS.escape(el.dataset.slider)}"]`);
      if (label) label.textContent = pct + ' %';
    }

    _relativeRoom() {
      return this._config.room_brightness !== 'absolute';
    }

    // The dimmable lights that are on, with their brightness, when a room slider movement starts.
    // The movement is measured from here, so dragging past 100 % and back restores the spread.
    _makeRoomPlan() {
      const lights = this._roomLights()
        .map((id) => this._hass.states[id])
        .filter((st) => st.state === 'on' && lightCaps(st).dim)
        .map((st) => ({ id: st.entity_id, bri: brightnessOf(st) }));
      const start = lights.length ? Math.round(lights.reduce((s, l) => s + l.bri, 0) / lights.length) : 0;
      return { start, lights };
    }

    _commitSlider(el) {
      const pct = Number(el.getAttribute('aria-valuenow'));
      const id = el.dataset.slider;
      if (id !== '__room') {
        this._call('light', 'turn_on', { entity_id: id, brightness_pct: pct });
        return;
      }
      const plan = this._roomPlan || this._makeRoomPlan();
      this._roomPlan = null;
      if (this._relativeRoom() && plan.lights.length) {
        // Lights that end up at the same value share one call.
        const byValue = new Map();
        for (const l of plan.lights) {
          const value = clamp(l.bri + pct - plan.start, 1, 100);
          if (!byValue.has(value)) byValue.set(value, []);
          byValue.get(value).push(l.id);
        }
        for (const [value, ids] of byValue) {
          this._call('light', 'turn_on', { entity_id: ids.length === 1 ? ids[0] : ids, brightness_pct: value });
        }
        return;
      }
      // Absolute, or no dimmable light on: every light (the ones on, else all) gets this value.
      const ids = this._roomLights();
      const on = ids.filter((i) => this._hass.states[i].state === 'on');
      const target = on.length ? on : ids;
      if (target.length) this._call('light', 'turn_on', { entity_id: target, brightness_pct: pct });
    }

    // ---- Home Assistant's standard actions (tap_action, hold_action), on a slider that has them:
    // a tap or a hold runs the action, a swipe still sets the brightness.
    _actionsOn(el) {
      return !!this._sliderActions && el.dataset.slider === '__room';
    }

    _hasAction(kind) {
      const a = this._config[`${kind}_action`];
      return !!(a && a.action && a.action !== 'none');
    }

    // The standard way a card hands an action to Home Assistant, which runs it as for its own
    // cards: navigate, more-info, url, perform-action, toggle, with a confirmation if set.
    // The entity Home Assistant's actions (more-info, toggle, …) act on: the configured one, else
    // the room's light group (a Hue room), else its first light.
    _actionEntity() {
      const c = this._config;
      if (c.entity) return c.entity;
      if (this._hass) {
        const group = discover(this._hass, c).find((e) => e.skip === 'group' && this._hass.states[e.id]);
        if (group) return group.id;
      }
      return (this._ents && this._ents.lights[0]) || undefined;
    }

    _fireAction(kind) {
      const c = this._config;
      const config = { entity: this._actionEntity(), tap_action: c.tap_action, hold_action: c.hold_action };
      this.dispatchEvent(new CustomEvent('hass-action', { detail: { config, action: kind }, bubbles: true, composed: true }));
    }

    _onPointerDown(ev) {
      const el = this._sliderFrom(ev);
      if (!el || el.getAttribute('aria-disabled') === 'true' || ev.button > 0) return;
      if (el.dataset.slider === '__room') this._roomPlan = null;
      const actions = this._actionsOn(el);
      // With actions, a mouse press is a tap until it moves, like a finger.
      const d = { el, pointerId: ev.pointerId, startX: ev.clientX, startY: ev.clientY, active: ev.pointerType === 'mouse' && !actions };
      this._drag = d;
      try { el.setPointerCapture(ev.pointerId); } catch (_) { /* ignore */ }
      if (actions && this._hasAction('hold')) {
        d.holdTimer = setTimeout(() => {
          if (this._drag === d && !d.active) {
            d.held = true;
            this._fireAction('hold');
          }
        }, 500);
      }
      if (d.active) {
        el.classList.add('dragging');
        this._setSlider(el, this._pctAt(el, ev.clientX));
      }
    }

    _onPointerMove(ev) {
      const d = this._drag;
      if (!d || d.pointerId !== ev.pointerId || d.held) return;
      if (!d.active) {
        // On touch, start only once the finger clearly moves sideways; vertical swipes scroll the page.
        if (Math.abs(ev.clientX - d.startX) < 6) return;
        d.active = true;
        clearTimeout(d.holdTimer);
        d.el.classList.add('dragging');
      }
      this._setSlider(d.el, this._pctAt(d.el, ev.clientX));
    }

    _onPointerUp(ev, commit) {
      const d = this._drag;
      if (!d || d.pointerId !== ev.pointerId) return;
      this._drag = null;
      clearTimeout(d.holdTimer);
      d.el.classList.remove('dragging');
      if (d.held) {
        // The hold action ran already; the brightness stays as it was.
        this._roomPlan = null;
        commit = false;
      } else if (commit && !d.active && this._actionsOn(d.el) && this._hasAction('tap')) {
        this._fireAction('tap');
        this._roomPlan = null;
        commit = false;
      }
      if (commit) {
        // A tap without movement sets the value where it landed.
        if (!d.active) this._setSlider(d.el, this._pctAt(d.el, ev.clientX));
        this._commitSlider(d.el);
      }
      // A cancelled drag (the page scrolled instead) shows the light's real value again.
      if (!commit) this._roomPlan = null;
      if (this._pending || !commit) {
        this._pending = false;
        this._sig = '';
        this._update();
      }
    }

    _onTouchStart(ev) {
      const el = this._sliderFrom(ev);
      const t = ev.touches && ev.touches[0];
      this._touch = el && t && ev.touches.length === 1 ? { x: t.clientX, y: t.clientY, horizontal: null } : null;
    }

    _onTouchMove(ev) {
      const s = this._touch;
      const t = ev.touches && ev.touches[0];
      if (!s || !t) return;
      if (s.horizontal === null) {
        const dx = Math.abs(t.clientX - s.x);
        const dy = Math.abs(t.clientY - s.y);
        if (dx < 4 && dy < 4) return;
        s.horizontal = dx > dy;
      }
      if (s.horizontal && ev.cancelable) ev.preventDefault();
    }

    _onKeyDown(ev) {
      const el = this._sliderFrom(ev);
      if (!el || el.getAttribute('aria-disabled') === 'true') return;
      // Enter or Space on a slider with a tap action runs it, like a tap.
      if ((ev.key === 'Enter' || ev.key === ' ') && this._actionsOn(el) && this._hasAction('tap')) {
        ev.preventDefault();
        this._fireAction('tap');
        return;
      }
      const now = Number(el.getAttribute('aria-valuenow')) || 0;
      const steps = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -10, PageUp: 10 };
      let next;
      if (ev.key in steps) next = now + steps[ev.key];
      else if (ev.key === 'Home') next = 1;
      else if (ev.key === 'End') next = 100;
      else return;
      ev.preventDefault();
      // Until the keys rest, updates from Home Assistant wait, like during a drag, so the
      // preview and the value to send are not reset under the keyboard.
      this._keying = true;
      this._setSlider(el, clamp(next, 1, 100));
      clearTimeout(this._keyTimer);
      this._keyTimer = setTimeout(() => {
        this._keying = false;
        this._commitSlider(el);
        if (this._pending) {
          this._pending = false;
          this._sig = '';
          this._update();
        }
      }, 350);
    }
  }

  // ---------------------------------------------------------------- the room slider card

  // Only the room: one slim bar that is the room's brightness slider, in the colors of its
  // lights, with the room switch. A swipe sets the brightness; a tap or a hold runs Home
  // Assistant's standard actions, for example to open the room's own dashboard.
  class CustomHueSliderCard extends CustomHueCard {
    static getConfigElement() {
      return document.createElement(SLIDER_EDITOR_TAG);
    }

    static getStubConfig(hass) {
      return CustomHueCard.getStubConfig(hass);
    }

    constructor() {
      super();
      this._slim = true;
      this._sliderActions = true;
    }

    setConfig(config) {
      if (config && config.entity != null && (typeof config.entity !== 'string' || !config.entity.includes('.'))) {
        throw new Error('entity must be an entity id, e.g. light.living_room');
      }
      for (const key of ['tap_action', 'hold_action']) {
        if (config && config[key] != null && (typeof config[key] !== 'object' || Array.isArray(config[key]))) {
          throw new Error(`${key} must be an action, e.g. action: navigate`);
        }
      }
      if (config && config.popup != null && typeof config.popup !== 'boolean' && (typeof config.popup !== 'object' || Array.isArray(config.popup))) {
        throw new Error('popup must be true or options of the room card, e.g. show_sensors: false');
      }
      super.setConfig(config);
      // An open popup follows the new configuration (the card editor's preview).
      if (this._pop) {
        const cfg = this._popupConfig();
        if (cfg) this._pop.card.setConfig(cfg); else this._closePopup();
      }
    }

    set hass(hass) {
      super.hass = hass;
      if (this._pop) this._pop.card.hass = hass;
    }

    get hass() {
      return this._hass;
    }

    disconnectedCallback() {
      super.disconnectedCallback();
      this._closePopup();
    }

    // The room card in the popup: the room, entities, names, order and size of this card,
    // and on top of them whatever `popup` sets, like any option of the room card.
    _popupConfig() {
      const c = this._config;
      if (!c || !c.popup) return null;
      const cfg = { type: 'custom:' + CARD_TAG };
      for (const k of ['area', 'name', 'icon', 'auto_entities', 'exclude_entities', 'include_entities', 'names', 'order', 'scene_colors', 'room_brightness', 'scale', 'font_scale']) {
        if (c[k] !== undefined) cfg[k] = c[k];
      }
      return c.popup === true ? cfg : { ...cfg, ...c.popup, type: cfg.type };
    }

    _openPopup() {
      if (this._pop || !this._hass) return;
      const cfg = this._popupConfig();
      if (!cfg) return;
      const t = this._t;
      const dlg = document.createElement('dialog');
      dlg.className = 'pop';
      const area = areaInfo(this._hass, this._config.area);
      dlg.setAttribute('aria-label', this._config.name || (area && area.name) || '');
      dlg.innerHTML = `<div class="pop-bar"><button class="pop-x" aria-label="${esc(t('popup_close'))}">${svg('<path d="M6 6l12 12M18 6L6 18"/>', 20)}</button></div>`;
      const card = document.createElement(CARD_TAG);
      card.setConfig(cfg);
      dlg.appendChild(card);
      // The room card handles its own taps and swipes; this card must not see them as well.
      for (const type of ['click', 'pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'keydown']) {
        dlg.addEventListener(type, (ev) => ev.stopPropagation());
      }
      for (const type of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) {
        dlg.addEventListener(type, (ev) => ev.stopPropagation(), { passive: true });
      }
      dlg.addEventListener('click', (ev) => {
        // A tap on the backdrop lands on the dialog itself.
        if (ev.target === dlg || ev.composedPath().some((n) => n.classList && n.classList.contains('pop-x'))) this._closePopup();
      });
      dlg.addEventListener('close', () => this._closePopup());
      this.shadowRoot.appendChild(dlg);
      card.hass = this._hass;
      this._pop = { dlg, card };
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    }

    _closePopup() {
      const pop = this._pop;
      if (!pop) return;
      this._pop = null;
      if (pop.dlg.open && typeof pop.dlg.close === 'function') pop.dlg.close();
      pop.dlg.remove();
      const head = this.shadowRoot.querySelector('[data-action="popup"]');
      if (head && this.isConnected) head.focus({ preventScroll: true });
    }

    _onClick(ev) {
      const el = ev.composedPath().find((n) => n.dataset && n.dataset.action);
      if (el && el.dataset.action === 'popup') {
        this._openPopup();
        return;
      }
      super._onClick(ev);
    }

    getCardSize() {
      return 2;
    }

    getGridOptions() {
      return { columns: 6, min_columns: 3 };
    }

    _renderCard(area) {
      const c = this._config;
      const t = this._t;
      const areaName = area ? area.name : '';
      const title = c.name || areaName;
      const lights = this._ents.lights.map((id) => this._lightModel(id, areaName));
      if (!lights.length) return `<div class="msg">${esc(t('empty'))}</div>`;
      const lit = lights.filter((l) => l.on);
      const { avg, style, status, briLabel } = this._roomSummary(lights, lit, area);
      const icon = this._roomIcon(area, 34);
      const hint = this._hasAction('tap') ? ` aria-description="${esc(t('slider_tap_hint'))}"` : '';
      // Two rows: icon, name and status with the room switch, and below
      // them the brightness bar across the full width. With a tap action, the name runs it too.
      const head = `<span class="slim-icon">${icon}</span><span class="txt"><span class="nm1">${esc(title)}</span><span class="sub">${esc(status)}${lit.length ? ` · <span data-bri-label="__room">${esc(briLabel)}</span>` : ''}</span></span>`;
      return `<div class="slim-row ${lit.length ? 'lit' : ''}" style="${style}">
  <div class="slim-top">
    ${c.popup
      ? `<button class="slim-head" data-action="popup" data-fk="head" aria-haspopup="dialog" aria-label="${esc(t('popup_open', { name: title }))}">${head}</button>`
      : this._hasAction('tap')
        ? `<button class="slim-head" data-action="tap" data-fk="head">${head}</button>`
        : `<div class="slim-head">${head}</div>`}
    <button class="switch" data-action="room" data-fk="room" aria-pressed="${lit.length > 0}" aria-label="${esc(t('toggle_room', { name: title }))}"><span></span></button>
  </div>
  <div class="slider slim-bar" data-slider="__room" data-fk="s-__room" role="slider" tabindex="0" aria-label="${esc(t('room_brightness_of', { name: title }))}"${hint} aria-valuemin="1" aria-valuemax="100" aria-valuenow="${avg}">
    <div class="fill" style="width:${avg}%"></div>
  </div>
</div>`;
    }
  }

  // ---------------------------------------------------------------- the editor

  const EDITOR_CSS = `
:host{display:block;--hrc-accent:var(--custom-hue-card-accent,var(--hue-room-card-accent,#ffb347));color:var(--primary-text-color)}
.ed{display:flex;flex-direction:column;gap:22px}
label.f{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:var(--secondary-text-color)}
input[type=text],select{height:44px;border-radius:10px;border:1px solid var(--divider-color,rgba(127,127,127,.4));background:var(--card-background-color,transparent);color:var(--primary-text-color);padding:0 12px;font:inherit;font-size:15px}
.box{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:12px;background:var(--secondary-background-color,rgba(127,127,127,.12))}
.box .t{flex:1;min-width:0}
.t b{display:block;font-size:15px;font-weight:600}
.t small{display:block;font-size:13px;color:var(--secondary-text-color)}
h3{margin:0;font-size:16px;font-weight:600}
h4{margin:6px 0 6px;font-size:12px;font-weight:600;color:var(--secondary-text-color);text-transform:uppercase;letter-spacing:.06em}
p.hint{margin:4px 0 0;font-size:13px;color:var(--secondary-text-color)}
.hd{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.hd span{font-size:13px;color:var(--secondary-text-color)}
.list{display:flex;flex-direction:column;gap:4px}
.item{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:6px 6px 6px 12px;border-radius:10px;background:var(--secondary-background-color,rgba(127,127,127,.12))}
.item.off>.t,.item.off>.badge{opacity:.6}
.item.locked{opacity:.6}
.item .t{flex:1;min-width:0;cursor:pointer}
.item.locked .t{cursor:default}
.icon-btn{width:36px;height:36px;border-radius:50%;border:0;background:none;color:inherit;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;opacity:.75}
.icon-btn:hover,.icon-btn[aria-expanded="true"]{opacity:1;background:rgba(127,127,127,.18)}
.rename{flex-basis:100%;display:flex;flex-direction:column;gap:4px;padding:2px 6px 6px 30px;font-size:12px;color:var(--secondary-text-color)}
.rename input{height:38px;font-size:14px}
.range{display:grid;grid-template-columns:minmax(90px,auto) 1fr 52px;align-items:center;gap:12px;font-size:14px}
.range input{width:100%;accent-color:var(--hrc-accent);margin:0;height:28px}
.range output{text-align:right;font-variant-numeric:tabular-nums;color:var(--secondary-text-color)}
.item .t b{font-size:14px}
.item .t small{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
input[type=checkbox]{width:20px;height:20px;margin:0;accent-color:var(--hrc-accent);flex-shrink:0;cursor:pointer}
.badge{font-size:12px;font-weight:600;padding:3px 9px;border-radius:9px;white-space:nowrap;background:rgba(127,127,127,.2)}
.b-color{background:rgba(160,130,255,.25)}.b-ct{background:rgba(255,200,120,.28)}.b-dim{background:rgba(255,190,110,.18)}
.chips{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.chip{display:flex;align-items:center;gap:4px;padding:4px 4px 4px 12px;border-radius:18px;background:rgba(127,127,127,.2);font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px}
.chip button{width:30px;height:30px;border-radius:50%;border:0;background:none;color:inherit;cursor:pointer;display:flex;align-items:center;justify-content:center}
.add{display:flex;gap:8px}
.add input{flex:1;min-width:0}
.add button,.btn{height:44px;padding:0 16px;border-radius:10px;border:0;background:var(--hrc-accent);color:#141414;font:inherit;font-weight:600;cursor:pointer}
.checks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.checks label{display:flex;align-items:center;gap:10px;font-size:14px;padding:8px 10px;border-radius:10px;background:var(--secondary-background-color,rgba(127,127,127,.12));cursor:pointer}
button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:2px solid var(--hrc-accent);outline-offset:2px}
details.order>summary{cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px}
details.order>summary::-webkit-details-marker{display:none}
details.order>summary h3{margin:0}
details.order>summary .chev{transition:transform .2s;opacity:.7}
details.order[open]>summary .chev{transform:rotate(180deg)}
.ord{display:flex;align-items:center;gap:6px;padding:4px 6px 4px 12px;border-radius:10px;background:var(--secondary-background-color,rgba(127,127,127,.12))}
.ord .t{flex:1;min-width:0}
.ord .t b{font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}
.ord-hd{display:flex;align-items:baseline;justify-content:space-between;gap:8px}
.link{border:0;background:none;color:var(--hrc-accent);font:inherit;font-size:13px;font-weight:600;cursor:pointer;padding:8px 4px;min-height:36px}
.icon-btn:disabled{opacity:.25;cursor:default;background:none}
.rename label{display:flex;flex-direction:column;gap:4px}
.colors-edit{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:6px}
.swatch{display:flex;align-items:center;gap:2px;padding:3px;border-radius:22px;background:rgba(127,127,127,.15)}
.swatch input[type=color]{width:38px;height:38px;padding:0;border:0;border-radius:50%;background:none;cursor:pointer}
.swatch input[type=color]::-webkit-color-swatch-wrapper{padding:0}
.swatch input[type=color]::-webkit-color-swatch{border:none;border-radius:50%}
.swatch input[type=color]::-moz-color-swatch{border:none;border-radius:50%}
.swatch .icon-btn{width:30px;height:30px}
`;

  class CustomHueCardEditor extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      const root = this.shadowRoot;
      this._renaming = new Set();
      this._orderOpen = false;
      root.addEventListener('change', (ev) => this._onChange(ev));
      root.addEventListener('click', (ev) => this._onClick(ev));
      // Remember whether "Order" is open, so a change in it does not fold it away.
      root.addEventListener('toggle', (ev) => {
        if (ev.target && ev.target.classList && ev.target.classList.contains('order')) this._orderOpen = ev.target.open;
      }, true);
      // Show the slider value while it moves; the config changes when it is let go.
      root.addEventListener('input', (ev) => {
        const el = ev.target;
        if (el && el.type === 'range') {
          const out = root.querySelector(`output[data-for="${el.dataset.k}"]`);
          if (out) out.textContent = el.value + ' %';
        }
      });
      root.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' && ev.target && ev.target.dataset && ev.target.dataset.k === 'add_input') {
          ev.preventDefault();
          this._addInclude();
        }
      });
    }

    setConfig(config) {
      this._config = { ...config };
      this._render();
    }

    set hass(hass) {
      const first = !this._hass;
      this._hass = hass;
      if (first) {
        this._render();
        this._loadPicker();
      }
      for (const el of [this._picker, this._iconForm, this._actionsForm]) if (el) el.hass = hass;
    }

    // HA loads its entity picker lazily; borrowing the entities card editor makes it available.
    async _loadPicker() {
      if ((customElements.get('ha-entity-picker') && customElements.get('ha-form')) || !window.loadCardHelpers) return;
      try {
        const helpers = await window.loadCardHelpers();
        const card = await helpers.createCardElement({ type: 'entities', entities: [] });
        if (card && card.constructor.getConfigElement) await card.constructor.getConfigElement();
        if (customElements.get('ha-entity-picker') || customElements.get('ha-form')) this._render();
      } catch (_) { /* fall back to the text field */ }
    }

    _emit(config) {
      const clean = { ...config };
      if (clean.auto_entities !== false) delete clean.auto_entities;
      for (const k of ['exclude_entities', 'include_entities']) if (Array.isArray(clean[k]) && !clean[k].length) delete clean[k];
      for (const k of ['show_scenes', 'show_lights', 'show_devices', 'show_sensors', 'show_effects']) if (clean[k] !== false) delete clean[k];
      if (!clean.name) delete clean.name;
      if (!clean.entity) delete clean.entity;
      if (!clean.icon) delete clean.icon;
      if (clean.popup && typeof clean.popup === 'object') {
        const p = { ...clean.popup };
        for (const k of ['show_scenes', 'show_lights', 'show_devices', 'show_sensors', 'show_effects']) if (p[k] !== false) delete p[k];
        if (Number(p.columns) === 2 || !p.columns) delete p.columns;
        clean.popup = Object.keys(p).length ? p : true;
      } else if (!clean.popup) delete clean.popup;
      if (Number(clean.columns) === 2 || !clean.columns) delete clean.columns;
      if (clean.room_brightness !== 'absolute') delete clean.room_brightness;
      for (const k of ['scale', 'font_scale']) if (!clean[k] || Number(clean[k]) === SIZE_DEFAULTS[k]) delete clean[k];
      if (clean.names) {
        const names = {};
        for (const [id, n] of Object.entries(clean.names)) if (typeof n === 'string' && n.trim()) names[id] = n.trim();
        if (Object.keys(names).length) clean.names = names; else delete clean.names;
      }
      for (const k of ['tap_action', 'hold_action']) if (!clean[k] || !clean[k].action) delete clean[k];
      if (Array.isArray(clean.order)) clean.order = [...new Set(clean.order)];
      if (Array.isArray(clean.order) && !clean.order.length) delete clean.order;
      if (clean.scene_colors) {
        const colors = {};
        for (const [id, list] of Object.entries(clean.scene_colors)) if (Array.isArray(list) && list.length) colors[id] = list;
        if (Object.keys(colors).length) clean.scene_colors = colors; else delete clean.scene_colors;
      }
      this._config = clean;
      this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: clean }, bubbles: true, composed: true }));
      this._render();
    }

    _onChange(ev) {
      const el = ev.target;
      const k = el && el.dataset && el.dataset.k;
      if (!k || k === 'add_input') return;
      const c = { ...this._config };
      if (k === 'name') c.name = el.value.trim();
      else if (k === 'icon') c.icon = el.value.trim();
      else if (k === 'area') {
        c.area = el.value;
        delete c.exclude_entities;
      } else if (k === 'auto') c.auto_entities = el.checked;
      else if (k === 'columns') c.columns = Number(el.value);
      else if (k === 'room_brightness') c.room_brightness = el.value;
      else if (k === 'scale' || k === 'font_scale') c[k] = Number(el.value);
      else if (k === 'rename') c.names = { ...(c.names || {}), [el.dataset.id]: el.value };
      else if (k === 'scene-color') {
        const list = this._sceneColors(el.dataset.id);
        list[Number(el.dataset.i)] = el.value;
        c.scene_colors = { ...(c.scene_colors || {}), [el.dataset.id]: list };
      }
      else if (k.startsWith('show_')) c[k] = el.checked;
      else if (k === 'popup') {
        if (el.checked) c.popup = c.popup || true; else delete c.popup;
      } else if (k.startsWith('popup_')) {
        const opt = { ...(c.popup && typeof c.popup === 'object' ? c.popup : {}) };
        const key = k.slice(6);
        opt[key] = key === 'columns' ? Number(el.value) : el.checked;
        c.popup = opt;
      }
      else if (k === 'entity') {
        const id = el.dataset.id;
        const ex = new Set(c.exclude_entities || []);
        if (el.checked) ex.delete(id); else ex.add(id);
        c.exclude_entities = [...ex];
      } else return;
      this._emit(c);
    }

    _onClick(ev) {
      const el = ev.composedPath().find((n) => n.dataset && n.dataset.act);
      if (!el) return;
      if (el.dataset.act === 'rename-toggle') {
        const id = el.dataset.id;
        if (this._renaming.has(id)) this._renaming.delete(id); else this._renaming.add(id);
        this._render();
        const input = this.shadowRoot.querySelector(`input[data-k="rename"][data-id="${CSS.escape(id)}"]`);
        if (input) input.focus();
      } else if (el.dataset.act === 'remove') {
        const id = el.dataset.id;
        this._emit({ ...this._config, include_entities: (this._config.include_entities || []).filter((x) => x !== id) });
      } else if (el.dataset.act === 'add') {
        this._addInclude();
      } else if (el.dataset.act === 'move') {
        this._move(el.dataset.section, el.dataset.id, Number(el.dataset.dir));
      } else if (el.dataset.act === 'order-reset') {
        const list = resolveEntities(this._hass, this._config)[el.dataset.section];
        this._emit({ ...this._config, order: (this._config.order || []).filter((id) => !list.includes(id)) });
      } else if (el.dataset.act === 'color-add' || el.dataset.act === 'color-remove') {
        const id = el.dataset.id;
        const list = this._sceneColors(id);
        if (el.dataset.act === 'color-add' && list.length < 4) list.push(list[list.length - 1]);
        if (el.dataset.act === 'color-remove' && list.length > 1) list.splice(Number(el.dataset.i), 1);
        this._emit({ ...this._config, scene_colors: { ...(this._config.scene_colors || {}), [id]: list } });
      } else if (el.dataset.act === 'color-reset') {
        const colors = { ...(this._config.scene_colors || {}) };
        delete colors[el.dataset.id];
        this._emit({ ...this._config, scene_colors: colors });
      }
    }

    // Moves an entity one place within its section. The section's whole shown order is written,
    // so it reads in the YAML as the card shows it; other sections keep theirs.
    _move(section, id, dir) {
      const list = resolveEntities(this._hass, this._config)[section].slice();
      const i = list.indexOf(id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= list.length) return;
      [list[i], list[j]] = [list[j], list[i]];
      const others = (this._config.order || []).filter((x) => !list.includes(x));
      this._emit({ ...this._config, order: others.concat(list) });
    }

    // The colors a scene circle shows now (set, or guessed from the name), as #rrggbb.
    _sceneColors(id) {
      const area = areaInfo(this._hass, this._config.area);
      const name = displayName(this._hass, this._config, id, area ? area.name : '');
      return sceneColors(this._config, id, name).map(toHex);
    }

    _addInclude(value) {
      const input = this.shadowRoot.querySelector('[data-k="add_input"]');
      const id = (value != null ? value : (input ? input.value : '')).trim();
      if (!id || !this._hass.states[id] || !classify(id)) {
        if (input && id) input.setAttribute('aria-invalid', 'true');
        return;
      }
      const list = this._config.include_entities || [];
      if (!list.includes(id)) this._emit({ ...this._config, include_entities: [...list, id] });
    }

    _render() {
      if (!this._hass || !this._config) return;
      const h = this._hass;
      const c = this._config;
      const t = translator(h);
      const active = this.shadowRoot.activeElement;
      const focusKey = active && active.dataset ? (active.dataset.k + (active.dataset.id || '')) : null;

      const areas = allAreas(h);
      const area = areaInfo(h, c.area);
      const auto = c.auto_entities !== false;
      const excluded = new Set(c.exclude_entities || []);
      const areaName = area ? area.name : '';

      // A pencil opens a name field right under the entity, in the list itself; for a scene also
      // its colors, each with a color picker.
      const isScene = (id) => domainOf(id) === 'scene';
      const pencil = (id, name) => `<button class="icon-btn" data-act="rename-toggle" data-id="${esc(id)}" aria-expanded="${this._renaming.has(id)}" aria-label="${esc(t(isScene(id) ? 'e_edit_scene' : 'e_rename', { name }))}">${svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>', 16)}</button>`;
      const colorsEdit = (id, name) => {
        const list = this._sceneColors(id);
        const custom = !!(c.scene_colors && c.scene_colors[id]);
        const swatches = list.map((col, i) => `<span class="swatch">
  <input type="color" data-k="scene-color" data-id="${esc(id)}" data-i="${i}" value="${col}" aria-label="${esc(t('e_color_n', { n: i + 1, name }))}">
  ${list.length > 1 ? `<button class="icon-btn" data-act="color-remove" data-id="${esc(id)}" data-i="${i}" aria-label="${esc(t('e_color_remove', { n: i + 1, name }))}">${svg('<path d="M6 6l12 12M18 6L6 18"/>', 14)}</button>` : ''}
</span>`).join('');
        return `<div class="colors-edit" role="group" aria-label="${esc(t('e_scene_colors'))}">
  <span>${esc(t('e_scene_colors'))}</span>
  ${swatches}
  ${list.length < 4 ? `<button class="icon-btn" data-act="color-add" data-id="${esc(id)}" aria-label="${esc(t('e_color_add', { name }))}">${svg('<path d="M12 5v14M5 12h14"/>', 16)}</button>` : ''}
  ${custom ? `<button class="link" data-act="color-reset" data-id="${esc(id)}">${esc(t('e_color_reset'))}</button>` : ''}
</div>`;
      };
      const renameRow = (id, def) => this._renaming.has(id)
        ? `<div class="rename"><label>${esc(t('e_display_name'))}<input type="text" data-k="rename" data-id="${esc(id)}" value="${esc(customName(c, id) || '')}" placeholder="${esc(def)}" aria-describedby="hrc-name-hint"></label>${isScene(id) ? colorsEdit(id, customName(c, id) || def) : ''}</div>`
        : '';

      // "Order": what the card shows, per section, with buttons to move each entity.
      const shownBySection = resolveEntities(h, c);
      const sectionTitles = { lights: t('lights'), scenes: t('scenes'), devices: t('devices'), sensors: t('sensors') };
      const orderSet = new Set(c.order || []);
      const arrow = (path) => svg(`<path d="${path}"/>`, 16);
      const orderGroups = Object.keys(shownBySection).filter((s) => shownBySection[s].length > 1).map((s) => {
        const list = shownBySection[s];
        const rows = list.map((id, i) => {
          const name = displayName(h, c, id, areaName);
          return `<div class="ord">
  <span class="t"><b>${esc(name)}</b></span>
  <button class="icon-btn" data-act="move" data-k="move-up" data-section="${s}" data-id="${esc(id)}" data-dir="-1" aria-label="${esc(t('e_up', { name }))}" ${i === 0 ? 'disabled' : ''}>${arrow('M6 15l6-6 6 6')}</button>
  <button class="icon-btn" data-act="move" data-k="move-down" data-section="${s}" data-id="${esc(id)}" data-dir="1" aria-label="${esc(t('e_down', { name }))}" ${i === list.length - 1 ? 'disabled' : ''}>${arrow('M6 9l6 6 6-6')}</button>
</div>`;
        }).join('');
        const placed = list.some((id) => orderSet.has(id));
        return `<div class="ord-hd"><h4>${esc(sectionTitles[s])}</h4>${placed ? `<button class="link" data-act="order-reset" data-section="${s}" aria-label="${esc(t('e_order_reset', { section: sectionTitles[s] }))}">${esc(t('e_order_auto'))}</button>` : ''}</div>
<div class="list">${rows}</div>`;
      }).join('');
      const orderSection = orderGroups && !this._slim ? `<details class="order" ${this._orderOpen ? 'open' : ''}>
    <summary><h3>${esc(t('e_order'))}</h3>${svg('<path d="M6 9l6 6 6-6"/>', 18, 'class="chev"')}</summary>
    <p class="hint">${esc(t('e_order_hint'))}</p>
    ${orderGroups}
  </details>` : '';
      let row = 0;

      let found = '';
      if (c.area && auto) {
        // The room slider card only uses the lights.
        const items = discover(h, c).filter((f) => !this._slim || f.section === 'lights');
        const groups = { lights: [], scenes: [], devices: [], sensors: [] };
        for (const f of items) groups[f.section].push(f);
        const total = items.length;
        const shown = items.filter((f) => !f.skip && !excluded.has(f.id)).length;
        const titles = { lights: t('lights'), scenes: t('scenes'), devices: t('devices'), sensors: t('sensors') };
        const badge = (f) => {
          if (f.skip) return [t('b_' + f.skip), ''];
          if (f.section === 'lights') {
            const k = lightCaps(h.states[f.id]).kind;
            return [t('b_' + k), 'b-' + k];
          }
          return [t(f.section === 'scenes' ? 'b_scene' : f.section === 'devices' ? 'b_device' : 'b_sensor'), ''];
        };
        const list = Object.keys(groups).filter((g) => groups[g].length).map((g) => `
<h4>${esc(titles[g])} (${groups[g].length})</h4>
<div class="list">${groups[g].map((f) => {
          const inc = !f.skip && !excluded.has(f.id);
          const [b, cls] = badge(f);
          const def = shortName(h, f.id, areaName);
          const cb = `hrc-cb-${row++}`;
          return `<div class="item ${f.skip ? 'locked' : inc ? '' : 'off'}">
  <input type="checkbox" id="${cb}" data-k="entity" data-id="${esc(f.id)}" ${inc ? 'checked' : ''} ${f.skip ? 'disabled' : ''}>
  <label class="t" for="${cb}"><b>${esc(customName(c, f.id) || def)}</b><small>${esc(f.id)}</small></label>
  <span class="badge ${cls}">${esc(b)}</span>
  ${f.skip ? '' : pencil(f.id, def)}
  ${f.skip ? '' : renameRow(f.id, def)}
</div>`;
        }).join('')}</div>`).join('');
        found = `<section>
  <div class="hd"><h3>${esc(t('e_found'))}</h3><span>${esc(t('e_shown', { n: shown, total }))}</span></div>
  <p class="hint">${esc(t('e_found_hint'))}</p>
  ${list}
</section>`;
      }

      const includes = (c.include_entities || []).map((id) => {
        const def = shortName(h, id, areaName);
        return `<div class="item">
  <span class="t"><b>${esc(customName(c, id) || def)}</b><small>${esc(id)}</small></span>
  ${pencil(id, def)}
  <button class="icon-btn" data-act="remove" data-id="${esc(id)}" aria-label="${esc(t('e_remove', { name: def }))}">${svg('<path d="M6 6l12 12M18 6L6 18"/>', 16)}</button>
  ${renameRow(id, def)}
</div>`;
      }).join('');
      const range = (k, label, min, max) => {
        const v = Math.round(percent(c[k], min, max, SIZE_DEFAULTS[k]) * 100);
        return `<div class="range"><label for="hrc-${k}">${esc(label)}</label><input type="range" id="hrc-${k}" data-k="${k}" min="${min}" max="${max}" step="5" value="${v}"><output data-for="${k}" for="hrc-${k}">${v} %</output></div>`;
      };
      const usePicker = !!customElements.get('ha-entity-picker');
      const options = Object.keys(h.states).filter((id) => classify(id)).sort()
        .map((id) => `<option value="${esc(id)}">${esc(nameOf(h, id))}</option>`).join('');
      const adder = usePicker
        ? '<div data-picker data-keep></div>'
        : `<div class="add"><input type="text" list="hrc-ents" data-k="add_input" placeholder="${esc(t('e_add_placeholder'))}" aria-label="${esc(t('e_include'))}"><datalist id="hrc-ents">${options}</datalist><button data-act="add">${esc(t('e_add'))}</button></div>`;

      const popOpt = c.popup && typeof c.popup === 'object' ? c.popup : {};
      const showBox = (k, label) => `<label><input type="checkbox" data-k="${k}" ${c[k] !== false ? 'checked' : ''}>${esc(label)}</label>`;

      // Updated in place, like the card: rebuilding the whole editor on every change let it
      // collapse for a moment while Home Assistant's forms drew again, and iOS jumped to the top.
      morph(this.shadowRoot, `<style>${EDITOR_CSS}</style>
<div class="ed">
  <label class="f">${esc(t('e_name'))}
    <input type="text" data-k="name" value="${esc(c.name || '')}" placeholder="${esc((area && area.name) || t('e_name_hint'))}">
  </label>
  ${customElements.get('ha-form') ? '<div data-icon data-keep></div>' : `<label class="f">${esc(t('e_icon'))}
    <input type="text" data-k="icon" value="${esc(c.icon || '')}" placeholder="${esc((area && area.icon) || 'mdi:sofa')}">
  </label>`}
  <label class="f">${esc(t('e_area'))}
    <select data-k="area">
      <option value="" ${!c.area ? 'selected' : ''}>${esc(t('e_area_none'))}</option>
      ${areas.map((a) => `<option value="${esc(a.area_id)}" ${a.area_id === c.area ? 'selected' : ''}>${esc(a.name)}</option>`).join('')}
    </select>
  </label>
  <label class="box">
    <span class="t"><b>${esc(t('e_auto'))}</b><small>${esc(t('e_auto_hint'))}</small></span>
    <input type="checkbox" data-k="auto" ${auto ? 'checked' : ''}>
  </label>
  ${found}
  <section>
    <h3>${esc(t('e_include'))}</h3>
    <p class="hint">${esc(t('e_include_hint'))}</p>
    <div class="list" style="margin-top:10px">${includes}</div>
    <div style="margin-top:10px">${adder}</div>
    <p class="hint" id="hrc-name-hint">${esc(t('e_display_name_hint'))}</p>
  </section>
  ${orderSection}
  ${this._slim ? `<section>
    <h3>${esc(t('e_actions'))}</h3>
    <p class="hint">${esc(t('e_actions_hint'))}</p>
    ${customElements.get('ha-form') ? '<div data-actions data-keep style="margin-top:10px"></div>' : `<p class="hint">${esc(t('e_actions_yaml'))}</p>`}
  </section>
  <section>
    <h3>${esc(t('e_popup'))}</h3>
    <label class="box" style="margin-top:10px">
      <span class="t"><b>${esc(t('e_popup_toggle'))}</b><small>${esc(t('e_popup_hint'))}</small></span>
      <input type="checkbox" data-k="popup" ${c.popup ? 'checked' : ''}>
    </label>
    ${c.popup ? `<div class="checks" style="margin-top:10px">
      ${['show_scenes', 'show_lights', 'show_devices', 'show_sensors', 'show_effects'].map((k) => `<label><input type="checkbox" data-k="popup_${k}" ${popOpt[k] !== false ? 'checked' : ''}>${esc(t(k.slice(5)))}</label>`).join('')}
    </div>
    <label class="f" style="margin-top:14px">${esc(t('e_columns'))}
      <select data-k="popup_columns">${[1, 2, 3, 4].map((n) => `<option value="${n}" ${Number(popOpt.columns || 2) === n ? 'selected' : ''}>${n}</option>`).join('')}</select>
    </label>` : ''}
  </section>` : `<section>
    <h3>${esc(t('e_sections'))}</h3>
    <div class="checks" style="margin-top:10px">
      ${showBox('show_scenes', t('scenes'))}${showBox('show_lights', t('lights'))}
      ${showBox('show_devices', t('devices'))}${showBox('show_sensors', t('sensors'))}
      ${showBox('show_effects', t('effects'))}
    </div>
  </section>`}
  <section>
    <h3>${esc(t('e_appearance'))}</h3>
    <div style="display:flex;flex-direction:column;gap:10px;margin-top:10px">
      ${range('scale', t('e_scale'), 60, 140)}
      ${range('font_scale', t('e_font_scale'), 70, 160)}
    </div>
    <p class="hint">${esc(t('e_scale_hint'))}</p>
    <label class="f" style="margin-top:14px">${esc(t('e_room_brightness'))}
      <select data-k="room_brightness">
        <option value="relative" ${c.room_brightness !== 'absolute' ? 'selected' : ''}>${esc(t('e_rb_relative'))}</option>
        <option value="absolute" ${c.room_brightness === 'absolute' ? 'selected' : ''}>${esc(t('e_rb_absolute'))}</option>
      </select>
    </label>
    ${this._slim ? '' : `<label class="f" style="margin-top:14px">${esc(t('e_columns'))}
      <select data-k="columns">${[1, 2, 3, 4].map((n) => `<option value="${n}" ${Number(c.columns || 2) === n ? 'selected' : ''}>${n}</option>`).join('')}</select>
    </label>`}
  </section>
</div>`);

      // Home Assistant's forms and picker are made once and then only updated: made anew on each
      // change they draw from scratch, which shifts the page.
      const keep = (sel, key, tag, init) => {
        const slot = this.shadowRoot.querySelector(sel);
        if (!slot) { this[key] = null; return null; }
        let el = this[key];
        if (!el) { el = document.createElement(tag); init(el); this[key] = el; }
        if (el.parentNode !== slot) slot.appendChild(el);
        el.hass = h;
        return el;
      };
      const setSchema = (form, schema) => {
        const s = JSON.stringify(schema);
        if (form._schemaKey !== s) { form._schemaKey = s; form.schema = schema; }
      };

      // The icon uses Home Assistant's own icon picker, through ha-form's icon selector.
      const iconForm = keep('[data-icon]', '_iconForm', 'ha-form', (form) => {
        form.addEventListener('value-changed', (ev) => {
          const v = (ev.detail && ev.detail.value) || {};
          this._emit({ ...this._config, icon: v.icon });
        });
      });
      if (iconForm) {
        iconForm.computeLabel = () => t('e_icon');
        iconForm.computeHelper = () => t('e_icon_hint');
        setSchema(iconForm, [{ name: 'icon', selector: { icon: area && area.icon ? { placeholder: area.icon } : {} } }]);
        iconForm.data = { icon: c.icon };
      }

      // Tap and hold use Home Assistant's own action editor, the one its built-in cards use.
      const actionsForm = keep('[data-actions]', '_actionsForm', 'ha-form', (form) => {
        form.addEventListener('value-changed', (ev) => {
          const v = (ev.detail && ev.detail.value) || {};
          this._emit({ ...this._config, entity: v.entity, tap_action: v.tap_action, hold_action: v.hold_action });
        });
      });
      if (actionsForm) {
        actionsForm.computeLabel = (s) => t(`e_${s.name}`);
        setSchema(actionsForm, [
          { name: 'entity', selector: { entity: {} } },
          { name: 'tap_action', selector: { ui_action: {} } },
          { name: 'hold_action', selector: { ui_action: {} } }
        ]);
        actionsForm.data = { entity: c.entity, tap_action: c.tap_action, hold_action: c.hold_action };
      }

      const picker = usePicker ? keep('[data-picker]', '_picker', 'ha-entity-picker', (p) => {
        p.addEventListener('value-changed', (ev) => {
          const v = ev.detail && ev.detail.value;
          if (!v) return;
          this._addInclude(v);
          p.value = '';
        });
      }) : null;
      if (picker) {
        picker.label = t('e_add');
        picker.includeDomains = this._slim ? ['light'] : Object.keys(SECTION_BY_DOMAIN);
      } else {
        this._picker = null;
      }

      if (focusKey) {
        let el = [...this.shadowRoot.querySelectorAll('[data-k]')].find((n) => (n.dataset.k + (n.dataset.id || '')) === focusKey);
        // An entity moved to the top or bottom: its arrow is now off, so focus the other one.
        if (el && el.disabled && el.dataset.act === 'move') {
          el = el.parentElement.querySelector('[data-act="move"]:not([disabled])') || el;
        }
        if (el && !el.disabled) el.focus({ preventScroll: true });
      }
    }
  }

  // The room slider card's editor: the same, with the lights only and the tap and hold actions
  // in place of scenes, order, sections and columns.
  class CustomHueSliderCardEditor extends CustomHueCardEditor {
    constructor() {
      super();
      this._slim = true;
    }
  }

  // ---------------------------------------------------------------- registration

  if (!customElements.get(CARD_TAG)) customElements.define(CARD_TAG, CustomHueCard);
  // The names up to v0.2.1 (custom:hue-room-card), so dashboards that use them keep working.
  // They are not in the card picker.
  if (!customElements.get('hue-room-card')) customElements.define('hue-room-card', class extends CustomHueCard {});
  if (!customElements.get('hue-room-slider-card')) customElements.define('hue-room-slider-card', class extends CustomHueSliderCard {});
  if (!customElements.get(EDITOR_TAG)) customElements.define(EDITOR_TAG, CustomHueCardEditor);
  if (!customElements.get(SLIDER_TAG)) customElements.define(SLIDER_TAG, CustomHueSliderCard);
  if (!customElements.get(SLIDER_EDITOR_TAG)) customElements.define(SLIDER_EDITOR_TAG, CustomHueSliderCardEditor);

  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === SLIDER_TAG)) {
    window.customCards.push({
      type: SLIDER_TAG,
      name: 'Custom Hue Slider Card',
      description: 'One slim bar for a room: its brightness in the colors of its lights, a switch, and a tap action to open its dashboard.',
      preview: true,
      documentationURL: 'https://github.com/Pfillip/custom-hue-card#room-slider-card',
      getEntitySuggestion: (hass, entityId) => {
        if (domainOf(entityId) !== 'light') return null;
        const area = areaOf(hass, entityId);
        return area ? { config: { type: 'custom:' + SLIDER_TAG, area } } : null;
      }
    });
  }
  if (!window.customCards.some((c) => c.type === CARD_TAG)) {
    window.customCards.push({
      type: CARD_TAG,
      name: 'Custom Hue Card',
      description: 'Lights, scenes, switches and sensors of a room every control inline.',
      preview: true,
      documentationURL: 'https://github.com/Pfillip/custom-hue-card#readme',
      // Offered in the card picker for a light that belongs to a room.
      getEntitySuggestion: (hass, entityId) => {
        if (domainOf(entityId) !== 'light') return null;
        const area = areaOf(hass, entityId);
        return area ? { config: { type: 'custom:' + CARD_TAG, area } } : null;
      }
    });
  }

  console.info(`%c CUSTOM-HUE-CARD %c ${VERSION} `, 'color:#141414;background:#ffb347;font-weight:700', 'color:#ffb347;background:#141414');
})();
