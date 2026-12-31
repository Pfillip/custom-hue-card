// A small stand-in for the hass object of Home Assistant, for the test page, the live demo and the README images.
// createMockHass({ dataset, names, lang, onChange, onCall }) → { hass(), setLang(lang), config, featured }
//   dataset 'sample'  : a living room with every kind of light, scenes, switches, a cover and sensors
//   dataset 'ha-demo' : entities copied from demo.home-assistant.io (needs ha-demo-data.js)
//   names   'de'|'en' : language of the sample's rooms, entity ids and names (the card's own language is lang)
window.createMockHass = function createMockHass(options) {
  const opts = Object.assign({ dataset: 'sample', names: 'de', lang: 'de', onChange: null, onCall: null }, options);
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

  let config;
  let featured = null;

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
    config = { type: 'custom:custom-hue-card', area: 'kitchen', include_entities: ['light.floor_lamp', 'light.porch', 'light.dining_room', 'light.hallway', 'switch.tv_plug'] };
  } else {
    // [German, English] for every id and name of the sample.
    const en = opts.names === 'en';
    const p = (de, english) => (en ? english : de);
    const room = p('wohnzimmer', 'living_room');
    const roomName = p('Wohnzimmer', 'Living room');
    Object.assign(areas, {
      [room]: { area_id: room, name: roomName, icon: null },
      [p('kueche', 'kitchen')]: { area_id: p('kueche', 'kitchen'), name: p('Küche', 'Kitchen'), icon: null },
      [p('flur', 'hallway')]: { area_id: p('flur', 'hallway'), name: p('Flur', 'Hallway'), icon: null }
    });
    Object.assign(devices, {
      d_motion: { id: 'd_motion', area_id: room },
      d_plug: { id: 'd_plug', area_id: room },
      d_bridge_group: { id: 'd_bridge_group', area_id: room }
    });
    const L = (id, name, modes, extra = {}) => ({
      entity_id: id, state: extra.on ? 'on' : 'off',
      attributes: Object.assign({ friendly_name: name, supported_color_modes: modes,
        min_color_temp_kelvin: 2000, max_color_temp_kelvin: 6500 }, extra.attrs || {})
    });
    const R = { area_id: room };
    const id = {
      ceiling: p('light.wohnzimmer_decke', 'light.living_room_ceiling'),
      floor: p('light.stehlampe', 'light.floor_lamp'),
      reading: p('light.leselampe', 'light.reading_lamp'),
      shelf: p('light.regal_spots', 'light.shelf_spots'),
      group: p('light.wohnzimmer_gruppe', 'light.living_room_group'),
      hall: p('light.flur_spot', 'light.hallway_spot'),
      kitchen: p('light.kueche_decke', 'light.kitchen_ceiling'),
      energy: p('sensor.steckdose_tv_energie', 'sensor.tv_plug_energy')
    };
    featured = id.floor;
    add(L(id.ceiling, p('Wohnzimmer Deckenlampe', 'Living room Ceiling light'), ['color_temp'], { on: true, attrs: { brightness: 204, color_mode: 'color_temp', color_temp_kelvin: 3500, min_color_temp_kelvin: 2200 } }), R);
    add(L(id.floor, p('Stehlampe', 'Floor lamp'), ['color_temp', 'xy'], { on: true, attrs: { brightness: 140, color_mode: 'xy', hs_color: [30, 70], rgb_color: [255, 170, 77],
      effect: 'off', effect_list: ['off', 'candle', 'sparkle', 'glisten', 'sunrise', 'sunset'], supported_features: 44 } }), R);
    add(L('light.tv_lightstrip', 'TV Lightstrip', ['color_temp', 'xy'], { on: true, attrs: { brightness: 178, color_mode: 'xy', hs_color: [225, 60], rgb_color: [102, 140, 255] } }), R);
    add(L(p('light.kugellampe', 'light.globe_lamp'), p('Kugellampe', 'Globe lamp'), ['color_temp', 'xy'], { on: true, attrs: { brightness: 102, color_mode: 'xy', hs_color: [320, 50], rgb_color: [255, 128, 213] } }), R);
    add(L(id.reading, p('Leselampe', 'Reading lamp'), ['brightness']), R);
    add(L(id.shelf, p('Regal-Spots', 'Shelf spots'), ['onoff']), R);
    add(L(id.group, roomName, ['color_temp', 'xy'], { on: true, attrs: { is_hue_group: true, entity_id: [id.floor] } }), { device_id: 'd_bridge_group' });
    add(L(id.hall, p('Flur Spot', 'Hallway spot'), ['color_temp'], { attrs: { min_color_temp_kelvin: 2200, max_color_temp_kelvin: 6500 } }), { area_id: p('flur', 'hallway') });
    add(L(id.kitchen, p('Küche Decke', 'Kitchen ceiling'), ['brightness'], { on: true, attrs: { brightness: 255 } }), { area_id: p('kueche', 'kitchen') });

    const scene = (sid, name, minAgo) => add({ entity_id: sid, state: iso(minAgo), attributes: { friendly_name: name } }, R);
    const S = (de, english) => [p(`scene.wohnzimmer_${de.toLowerCase()}`, `scene.living_room_${english.toLowerCase()}`), `${roomName} ${p(de, english)}`];
    scene(...S('Entspannen', 'Relax'), 20);
    scene(...S('Lesen', 'Read'), 600);
    scene(...S('Konzentrieren', 'Concentrate'), 900);
    scene(...S('Sonnenuntergang', 'Sunset'), 1500);
    scene(...S('Nordlicht', 'Aurora'), 3000);
    scene(...S('Nachtlicht', 'Nightlight'), 5000);

    add({ entity_id: p('switch.steckdose_tv', 'switch.tv_plug'), state: 'on', attributes: { friendly_name: p('Steckdose TV', 'TV plug') } }, { device_id: 'd_plug' });
    add({ entity_id: p('fan.ventilator', 'fan.ceiling_fan'), state: 'off', attributes: { friendly_name: p('Ventilator', 'Ceiling fan') } }, R);
    add({ entity_id: p('switch.weihnachtsbaum', 'switch.christmas_tree'), state: 'on', attributes: { friendly_name: p('Weihnachtsbaum', 'Christmas tree') } }, R);
    add({ entity_id: p('cover.wohnzimmer_rollladen', 'cover.living_room_shutter'), state: 'open', attributes: { friendly_name: `${roomName} ${p('Rollladen', 'Shutter')}`, current_position: 40, supported_features: 15 } }, R);

    const sensor = (sid, name, state, attrs, reg) => add({ entity_id: sid, state, attributes: Object.assign({ friendly_name: name }, attrs) }, Object.assign({ area_id: room }, reg));
    sensor(p('sensor.wohnzimmer_temperatur', 'sensor.living_room_temperature'), `${roomName} ${p('Temperatur', 'Temperature')}`, '21.4', { unit_of_measurement: '°C', device_class: 'temperature' }, { device_id: 'd_motion', area_id: null });
    sensor(p('sensor.wohnzimmer_luftfeuchte', 'sensor.living_room_humidity'), `${roomName} ${p('Luftfeuchte', 'Humidity')}`, '48', { unit_of_measurement: '%', device_class: 'humidity' });
    sensor(p('sensor.steckdose_tv_leistung', 'sensor.tv_plug_power'), p('Steckdose TV Leistung', 'TV plug Power'), '86', { unit_of_measurement: 'W', device_class: 'power' }, { device_id: 'd_plug', area_id: null });
    sensor(id.energy, p('Steckdose TV Energie gesamt', 'TV plug Energy total'), '312.4', { unit_of_measurement: 'kWh', device_class: 'energy' }, { device_id: 'd_plug', area_id: null });
    sensor(p('binary_sensor.fenster_wohnzimmer', 'binary_sensor.living_room_window'), p('Fenster Wohnzimmer', 'Living room Window'), 'off', { device_class: 'window' });
    sensor(p('binary_sensor.bewegung_wohnzimmer', 'binary_sensor.living_room_motion'), p('Bewegung Wohnzimmer', 'Living room Motion'), 'off', { device_class: 'motion' }, { device_id: 'd_motion', area_id: null });
    sensor(p('sensor.bewegung_wohnzimmer_batterie', 'sensor.motion_sensor_battery'), p('Bewegungsmelder Batterie', 'Motion sensor Battery'), '87', { unit_of_measurement: '%', device_class: 'battery' }, { device_id: 'd_motion', area_id: null, entity_category: 'diagnostic' });
    sensor(p('sensor.wohnzimmer_versteckt', 'sensor.old_sensor'), p('Alter Sensor', 'Old sensor'), '0', {}, { hidden: true });

    config = { type: 'custom:custom-hue-card', area: room, exclude_entities: [id.energy], include_entities: [id.hall] };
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
      const m = (BIN[lang] || BIN.en)[st.attributes.device_class] || [de ? 'Aus' : 'Off', de ? 'An' : 'On'];
      return m[st.state === 'on' ? 1 : 0];
    }
    if (d === 'cover') {
      const pos = st.attributes.current_position;
      const s = st.state === 'open' ? (de ? 'Offen' : 'Open') : (de ? 'Geschlossen' : 'Closed');
      return pos != null && pos > 0 && pos < 100 ? `${s} · ${pos} %` : s;
    }
    if (['light', 'switch', 'fan', 'input_boolean'].includes(d)) return st.state === 'on' ? (de ? 'An' : 'On') : (de ? 'Aus' : 'Off');
    const u = st.attributes.unit_of_measurement;
    const n = Number(st.state);
    const v = Number.isNaN(n) ? st.state : n.toLocaleString(lang);
    return u ? `${v} ${u}` : v;
  }

  const EFFECTS = { off: 'Aus', candle: 'Kerze', sparkle: 'Funkeln', glisten: 'Glitzern', sunrise: 'Sonnenaufgang', sunset: 'Sonnenuntergang' };
  function formatEntityAttributeValue(st, attribute, value) {
    const v = value === undefined ? st.attributes[attribute] : value;
    if (attribute === 'effect' && EFFECTS[v]) return lang === 'de' ? EFFECTS[v] : v.charAt(0).toUpperCase() + v.slice(1);
    return v == null ? '' : String(v);
  }

  function callService(domain, service, data) {
    if (opts.onCall) opts.onCall(domain, service, data);
    for (const eid of [].concat(data.entity_id)) {
      const st = states[eid];
      if (!st) continue;
      const next = JSON.parse(JSON.stringify(st));
      const d = eid.split('.')[0];
      const a = next.attributes;
      if (d === 'scene') next.state = new Date().toISOString();
      else if (service === 'toggle') next.state = next.state === 'on' ? 'off' : 'on';
      else if (service === 'turn_off') next.state = 'off';
      else if (service === 'turn_on') {
        next.state = 'on';
        const modes = a.supported_color_modes || [];
        if (modes.some((m) => m !== 'onoff') && a.brightness == null) a.brightness = 255;
        if (data.brightness_pct != null) a.brightness = Math.round(data.brightness_pct * 2.55);
        if (data.effect) a.effect = data.effect;
        else if (a.effect_list && !a.effect) a.effect = 'off';
        if (data.color_temp_kelvin) { a.color_mode = 'color_temp'; a.color_temp_kelvin = data.color_temp_kelvin; delete a.rgb_color; delete a.hs_color; }
        if (data.hs_color) { a.color_mode = 'hs'; a.hs_color = data.hs_color; delete a.rgb_color; delete a.color_temp_kelvin; }
      } else if (d === 'cover') {
        if (service === 'open_cover') { next.state = 'open'; a.current_position = 100; }
        if (service === 'close_cover') { next.state = 'closed'; a.current_position = 0; }
      }
      if (d === 'light' && next.state === 'off') { delete a.brightness; delete a.color_mode; if (a.effect_list) a.effect = null; }
      next.last_updated = new Date().toISOString();
      states[eid] = next;
    }
    if (opts.onChange) opts.onChange(hass());
    return Promise.resolve();
  }

  function hass() {
    return {
      states: Object.assign({}, states), entities, devices, areas,
      language: lang, locale: { language: lang },
      formatEntityState, formatEntityAttributeValue, formatEntityName: (st) => st.attributes.friendly_name, callService
    };
  }

  return {
    hass,
    config,
    featured,
    setLang(l) { lang = l; if (opts.onChange) opts.onChange(hass()); }
  };
};
