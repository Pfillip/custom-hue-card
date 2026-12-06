// A small stand-in for the hass object of Home Assistant, for the test page and the README images.
// createMockHass({ dataset, lang, onChange }) → { hass(), setLang(lang), config, log }
//   dataset 'sample'  : a living room with every kind of light, scenes, switches, a cover and sensors
//   dataset 'ha-demo' : entities copied from demo.home-assistant.io (needs ha-demo-data.js)
window.createMockHass = function createMockHass(options) {
  const opts = Object.assign({ dataset: 'sample', lang: 'de', onChange: null, onCall: null }, options);
  const now = Date.now();
  const iso = (minAgo) => new Date(now - minAgo * 60000).toISOString();
  const areas = {};
  const devices = {};
  const states = {};
  const entities = {};
  const realFmt = {};
  let lang = opts.lang;

  const add = (st, reg) => {
    states[st.entity_id] = Object.assign({ last_updated: iso(5), last_changed: iso(5) }, st);
    entities[st.entity_id] = Object.assign({ entity_id: st.entity_id }, reg);
  };

  if (opts.dataset === 'ha-demo') {
    // The demo leaves hass.areas empty; rooms come only from devices.
    for (const [id, [state, attrs, fmt, , entArea, devArea, cat]] of Object.entries(window.HA_DEMO_DATA || {})) {
      const reg = { area_id: entArea, entity_category: cat };
      if (devArea !== null) {
        reg.device_id = 'dev_' + id;
        devices[reg.device_id] = { id: reg.device_id, area_id: devArea === 'none' ? null : devArea };
      }
      add({ entity_id: id, state, attributes: attrs }, reg);
      realFmt[id] = { state, text: fmt };
    }
  } else {
    Object.assign(areas, {
      wohnzimmer: { area_id: 'wohnzimmer', name: 'Wohnzimmer', icon: null },
      kueche: { area_id: 'kueche', name: 'Küche', icon: null },
      flur: { area_id: 'flur', name: 'Flur', icon: null }
    });
    Object.assign(devices, {
      d_motion: { id: 'd_motion', area_id: 'wohnzimmer' },
      d_plug: { id: 'd_plug', area_id: 'wohnzimmer' },
      d_bridge_group: { id: 'd_bridge_group', area_id: 'wohnzimmer' }
    });
    const L = (id, name, modes, extra = {}) => ({
      entity_id: id, state: extra.on ? 'on' : 'off',
      attributes: Object.assign({ friendly_name: name, supported_color_modes: modes,
        min_color_temp_kelvin: 2000, max_color_temp_kelvin: 6500 }, extra.attrs || {})
    });
    const W = { area_id: 'wohnzimmer' };
    add(L('light.wohnzimmer_decke', 'Wohnzimmer Deckenlampe', ['color_temp'], { on: true, attrs: { brightness: 204, color_mode: 'color_temp', color_temp_kelvin: 3500, min_color_temp_kelvin: 2200 } }), W);
    add(L('light.stehlampe', 'Stehlampe', ['color_temp', 'xy'], { on: true, attrs: { brightness: 140, color_mode: 'xy', hs_color: [30, 70], rgb_color: [255, 170, 77] } }), W);
    add(L('light.tv_lightstrip', 'TV Lightstrip', ['color_temp', 'xy'], { on: true, attrs: { brightness: 178, color_mode: 'xy', hs_color: [225, 60], rgb_color: [102, 140, 255] } }), W);
    add(L('light.hue_go', 'Hue Go', ['color_temp', 'xy'], { on: true, attrs: { brightness: 102, color_mode: 'xy', hs_color: [320, 50], rgb_color: [255, 128, 213] } }), W);
    add(L('light.leselampe', 'Leselampe', ['brightness']), W);
    add(L('light.regal_spots', 'Regal-Spots', ['onoff']), W);
    add(L('light.wohnzimmer_gruppe', 'Wohnzimmer', ['color_temp', 'xy'], { on: true, attrs: { is_hue_group: true, entity_id: ['light.stehlampe'] } }), { device_id: 'd_bridge_group' });
    add(L('light.flur_spot', 'Flur Spot', ['color_temp'], { attrs: { min_color_temp_kelvin: 2200, max_color_temp_kelvin: 6500 } }), { area_id: 'flur' });
    add(L('light.kueche_decke', 'Küche Decke', ['brightness'], { on: true, attrs: { brightness: 255 } }), { area_id: 'kueche' });

    const scene = (id, name, minAgo) => add({ entity_id: id, state: iso(minAgo), attributes: { friendly_name: name } }, W);
    scene('scene.wohnzimmer_entspannen', 'Wohnzimmer Entspannen', 20);
    scene('scene.wohnzimmer_lesen', 'Wohnzimmer Lesen', 600);
    scene('scene.wohnzimmer_konzentrieren', 'Wohnzimmer Konzentrieren', 900);
    scene('scene.wohnzimmer_sonnenuntergang', 'Wohnzimmer Sonnenuntergang', 1500);
    scene('scene.wohnzimmer_nordlicht', 'Wohnzimmer Nordlicht', 3000);
    scene('scene.wohnzimmer_nachtlicht', 'Wohnzimmer Nachtlicht', 5000);

    add({ entity_id: 'switch.steckdose_tv', state: 'on', attributes: { friendly_name: 'Steckdose TV' } }, { device_id: 'd_plug' });
    add({ entity_id: 'fan.ventilator', state: 'off', attributes: { friendly_name: 'Ventilator' } }, W);
    add({ entity_id: 'switch.weihnachtsbaum', state: 'on', attributes: { friendly_name: 'Weihnachtsbaum' } }, W);
    add({ entity_id: 'cover.wohnzimmer_rollladen', state: 'open', attributes: { friendly_name: 'Wohnzimmer Rollladen', current_position: 40, supported_features: 15 } }, W);

    const sensor = (id, name, state, attrs, reg) => add({ entity_id: id, state, attributes: Object.assign({ friendly_name: name }, attrs) }, Object.assign({ area_id: 'wohnzimmer' }, reg));
    sensor('sensor.wohnzimmer_temperatur', 'Wohnzimmer Temperatur', '21.4', { unit_of_measurement: '°C', device_class: 'temperature' }, { device_id: 'd_motion', area_id: null });
    sensor('sensor.wohnzimmer_luftfeuchte', 'Wohnzimmer Luftfeuchte', '48', { unit_of_measurement: '%', device_class: 'humidity' });
    sensor('sensor.steckdose_tv_leistung', 'Steckdose TV Leistung', '86', { unit_of_measurement: 'W', device_class: 'power' }, { device_id: 'd_plug', area_id: null });
    sensor('sensor.steckdose_tv_energie', 'Steckdose TV Energie gesamt', '312.4', { unit_of_measurement: 'kWh', device_class: 'energy' }, { device_id: 'd_plug', area_id: null });
    sensor('binary_sensor.fenster_wohnzimmer', 'Fenster Wohnzimmer', 'off', { device_class: 'window' });
    sensor('binary_sensor.bewegung_wohnzimmer', 'Bewegung Wohnzimmer', 'off', { device_class: 'motion' }, { device_id: 'd_motion', area_id: null });
    sensor('sensor.bewegung_wohnzimmer_batterie', 'Bewegungsmelder Batterie', '87', { unit_of_measurement: '%', device_class: 'battery' }, { device_id: 'd_motion', area_id: null, entity_category: 'diagnostic' });
    sensor('sensor.wohnzimmer_versteckt', 'Alter Sensor', '0', {}, { hidden: true });
  }

  const BIN = {
    de: { window: ['Geschlossen', 'Offen'], motion: ['Frei', 'Erkannt'] },
    en: { window: ['Closed', 'Open'], motion: ['Clear', 'Detected'] }
  };
  function formatEntityState(st) {
    const real = realFmt[st.entity_id];
    if (real && real.state === st.state && lang === 'de') return real.text;
    const d = st.entity_id.split('.')[0];
    const de = lang === 'de';
    if (st.state === 'unavailable') return de ? 'Nicht verfügbar' : 'Unavailable';
    if (d === 'binary_sensor') {
      const m = BIN[lang][st.attributes.device_class] || [de ? 'Aus' : 'Off', de ? 'An' : 'On'];
      return m[st.state === 'on' ? 1 : 0];
    }
    if (d === 'cover') {
      const p = st.attributes.current_position;
      const s = st.state === 'open' ? (de ? 'Offen' : 'Open') : (de ? 'Geschlossen' : 'Closed');
      return p != null && p > 0 && p < 100 ? `${s} · ${p} %` : s;
    }
    if (['light', 'switch', 'fan', 'input_boolean'].includes(d)) return st.state === 'on' ? (de ? 'An' : 'On') : (de ? 'Aus' : 'Off');
    const u = st.attributes.unit_of_measurement;
    const n = Number(st.state);
    const v = Number.isNaN(n) ? st.state : n.toLocaleString(lang);
    return u ? `${v} ${u}` : v;
  }

  function callService(domain, service, data) {
    if (opts.onCall) opts.onCall(domain, service, data);
    for (const id of [].concat(data.entity_id)) {
      const st = states[id];
      if (!st) continue;
      const next = JSON.parse(JSON.stringify(st));
      const d = id.split('.')[0];
      const a = next.attributes;
      if (d === 'scene') next.state = new Date().toISOString();
      else if (service === 'toggle') next.state = next.state === 'on' ? 'off' : 'on';
      else if (service === 'turn_off') next.state = 'off';
      else if (service === 'turn_on') {
        next.state = 'on';
        const modes = a.supported_color_modes || [];
        if (modes.some((m) => m !== 'onoff') && a.brightness == null) a.brightness = 255;
        if (data.brightness_pct != null) a.brightness = Math.round(data.brightness_pct * 2.55);
        if (data.color_temp_kelvin) { a.color_mode = 'color_temp'; a.color_temp_kelvin = data.color_temp_kelvin; delete a.rgb_color; delete a.hs_color; }
        if (data.hs_color) { a.color_mode = 'hs'; a.hs_color = data.hs_color; delete a.rgb_color; delete a.color_temp_kelvin; }
      } else if (d === 'cover') {
        if (service === 'open_cover') { next.state = 'open'; a.current_position = 100; }
        if (service === 'close_cover') { next.state = 'closed'; a.current_position = 0; }
      }
      if (d === 'light' && next.state === 'off') { delete a.brightness; delete a.color_mode; }
      next.last_updated = new Date().toISOString();
      states[id] = next;
    }
    if (opts.onChange) opts.onChange(hass());
    return Promise.resolve();
  }

  function hass() {
    return {
      states: Object.assign({}, states), entities, devices, areas,
      language: lang, locale: { language: lang },
      formatEntityState, formatEntityName: (st) => st.attributes.friendly_name, callService
    };
  }

  const config = opts.dataset === 'ha-demo'
    ? { type: 'custom:hue-room-card', area: 'kitchen', include_entities: ['light.floor_lamp', 'light.porch', 'light.dining_room', 'light.hallway', 'switch.tv_plug'] }
    : { type: 'custom:hue-room-card', area: 'wohnzimmer', exclude_entities: ['sensor.steckdose_tv_energie'], include_entities: ['light.flur_spot'] };

  return {
    hass,
    config,
    setLang(l) { lang = l; if (opts.onChange) opts.onChange(hass()); }
  };
};
