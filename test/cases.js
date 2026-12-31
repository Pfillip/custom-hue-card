/*
 * Test cases for the Custom Hue Card. They use the card the way Home Assistant does (setConfig, hass,
 * clicks) and check what it shows and which actions it calls, with the sample room of
 * dev/mock-hass.js. The same cases run in Node with jsdom (test/card.test.mjs, in CI) and in a
 * real browser without Node (dev/tests.html).
 *
 * Each case gets { window, assert }; assert offers equal, ok, deepEqual and match.
 */
(function (root) {
  'use strict';

  const tick = (w, ms = 0) => new Promise((resolve) => w.setTimeout(resolve, ms));

  // Puts a card on the page with the sample living room; returns helpers to look into it.
  async function mount(w, config = {}, mockOptions = {}) {
    const calls = [];
    let card = null;
    const mock = w.createMockHass(Object.assign({ dataset: 'sample', lang: 'de' }, mockOptions, {
      onCall: (domain, service, data) => calls.push({ domain, service, data }),
      onChange: (hass) => { if (card) card.hass = hass; }
    }));
    card = w.document.createElement('custom-hue-card');
    w.document.body.appendChild(card);
    card.setConfig(Object.assign({}, mock.config, config));
    card.hass = mock.hass();
    await tick(w);
    const sr = card.shadowRoot;
    return {
      card, sr, calls, mock,
      $: (sel) => sr.querySelector(sel),
      $$: (sel) => Array.from(sr.querySelectorAll(sel)),
      tile: (id) => {
        const el = sr.querySelector(`[data-slider="${id}"], .onbar[data-id="${id}"], .pwr[data-id="${id}"]`);
        return el ? el.closest('.tile') : null;
      },
      done: () => card.remove()
    };
  }

  // Sends a state that differs from the sample in the given way, like Home Assistant would.
  function pushState(w, t, id, change) {
    const h = t.card.hass;
    const st = JSON.parse(JSON.stringify(h.states[id]));
    if (change.state !== undefined) st.state = change.state;
    Object.assign(st.attributes, change.attributes || {});
    st.last_updated = new Date(Date.now() + Math.random() * 1000).toISOString();
    t.card.hass = Object.assign({}, h, { states: Object.assign({}, h.states, { [id]: st }) });
  }

  function pointer(w, el, type, x) {
    const init = { bubbles: true, composed: true, cancelable: true, clientX: x, clientY: 5, button: 0, pointerId: 1, pointerType: 'mouse' };
    const ev = w.PointerEvent ? new w.PointerEvent(type, init) : new w.MouseEvent(type, init);
    if (ev.pointerType !== 'mouse') Object.defineProperty(ev, 'pointerType', { value: 'mouse' });
    if (ev.pointerId !== 1) Object.defineProperty(ev, 'pointerId', { value: 1 });
    el.dispatchEvent(ev);
  }

  // A fixed geometry, so slider positions are the same in jsdom and in a real browser.
  function fixRect(el) {
    el.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 32, right: 200, bottom: 32, x: 0, y: 0 });
  }

  function luminance(hex) {
    const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  }
  const contrast = (a, b) => {
    const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };

  const cases = [
    {
      name: 'registers the card, its editor and a card picker entry',
      run: ({ window: w, assert }) => {
        assert.ok(w.customElements.get('custom-hue-card'));
        assert.ok(w.customElements.get('custom-hue-card-editor'));
        const entry = w.customCards.find((c) => c.type === 'custom-hue-card');
        assert.ok(entry, 'entry in window.customCards');
        assert.equal(entry.preview, true);
        assert.match(entry.documentationURL, /github\.com\/Pfillip\/custom-hue-card/);
      }
    },
    {
      name: 'keeps dashboards with the names up to v0.2.1 working, without offering them in the card picker',
      run: async ({ window: w, assert }) => {
        const hass = w.createMockHass({ dataset: 'sample' }).hass();
        for (const [old, now] of [['hue-room-card', 'custom-hue-card'], ['hue-room-slider-card', 'custom-hue-slider-card']]) {
          const card = w.document.createElement(old);
          card.setConfig({ type: `custom:${old}`, area: 'wohnzimmer' });
          w.document.body.appendChild(card);
          card.hass = hass;
          await tick(w);
          assert.ok(card.shadowRoot.textContent.includes('Wohnzimmer'), `${old} draws the room`);
          assert.equal(card.constructor.getConfigElement().localName, `${now}-editor`);
          assert.ok(!w.customCards.some((c) => c.type === old), `${old} is not in the picker`);
          card.remove();
        }
      }
    },
    {
      name: 'suggests itself for a light that belongs to a room, not for other entities',
      run: ({ window: w, assert }) => {
        const entry = w.customCards.find((c) => c.type === 'custom-hue-card');
        const hass = w.createMockHass({ dataset: 'sample' }).hass();
        assert.deepEqual(entry.getEntitySuggestion(hass, 'light.stehlampe'), { config: { type: 'custom:custom-hue-card', area: 'wohnzimmer' } });
        assert.equal(entry.getEntitySuggestion(hass, 'sensor.wohnzimmer_temperatur'), null);
      }
    },
    {
      name: 'rejects invalid configuration with a clear error',
      run: ({ window: w, assert }) => {
        const card = w.document.createElement('custom-hue-card');
        let message = '';
        try { card.setConfig({ type: 'custom:custom-hue-card', exclude_entities: 'light.x' }); } catch (e) { message = e.message; }
        assert.match(message, /exclude_entities must be a list/);
        message = '';
        try { card.setConfig({ type: 'custom:custom-hue-card', names: ['x'] }); } catch (e) { message = e.message; }
        assert.match(message, /names must map/);
      }
    },
    {
      name: 'finds the entities of the room, directly and through their device',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        const lights = t.$$('.tile').map((tile) => tile.querySelector('.nm1').textContent);
        assert.deepEqual(lights, ['Deckenlampe', 'Kugellampe', 'Leselampe', 'Regal-Spots', 'Stehlampe', 'TV Lightstrip', 'Flur Spot']);
        const sensors = t.$$('.sensor .sub').map((n) => n.textContent);
        // The temperature and power sensors belong to the room only through their devices.
        assert.ok(sensors.includes('Temperatur'), 'sensor through its device');
        assert.ok(sensors.includes('Steckdose TV Leistung'), 'sensor through its device');
        assert.equal(t.$$('.scene').length, 6);
        assert.equal(t.$$('.row').length, 4);
        t.done();
      }
    },
    {
      name: 'leaves out hidden, diagnostic and light group entities, and excluded ones',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        const text = t.sr.textContent;
        assert.ok(!text.includes('Bewegungsmelder Batterie'), 'diagnostic entity');
        assert.ok(!text.includes('Alter Sensor'), 'hidden entity');
        assert.ok(!t.$('[data-id="light.wohnzimmer_gruppe"]'), 'light group');
        assert.ok(!text.includes('Energie gesamt'), 'entity in exclude_entities');
        t.done();
      }
    },
    {
      name: 'shows a light group when it is included on purpose',
      run: async ({ window: w, assert }) => {
        const t = await mount(w, { include_entities: ['light.wohnzimmer_gruppe'] });
        assert.ok(t.tile('light.wohnzimmer_gruppe'));
        t.done();
      }
    },
    {
      name: 'takes the room from devices when Home Assistant has no area registry',
      run: async ({ window: w, assert }) => {
        const t = await mount(w, {}, { dataset: 'ha-demo' });
        assert.equal(t.$('h1').textContent, 'Kitchen');
        assert.ok(t.tile('light.kitchen_ceiling'), 'light of the room');
        assert.ok(t.tile('light.porch'), 'included light');
        t.done();
      }
    },
    {
      name: 'gives each light the controls it supports',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        // on/off only: the switch bar is its only switch
        const onoff = t.tile('light.regal_spots');
        assert.ok(onoff.querySelector('.onbar'), 'switch bar');
        assert.ok(!onoff.querySelector('.pwr'), 'no round power button');
        assert.ok(!onoff.querySelector('.slider'), 'no slider');
        assert.ok(!onoff.querySelector('[data-action="expand"]'), 'does not expand');
        // dimmable: slider, no expanding
        const dim = t.tile('light.leselampe');
        assert.ok(dim.querySelector('.slider') && dim.querySelector('.pwr'));
        assert.ok(!dim.querySelector('[data-action="expand"]'));
        // color temperature: whites within the light's own range, no colors
        t.$('[data-action="expand"][data-id="light.wohnzimmer_decke"]').click();
        await tick(w);
        const ct = t.tile('light.wohnzimmer_decke');
        const kelvins = Array.from(ct.querySelectorAll('[data-action="ct"]')).map((b) => Number(b.dataset.k));
        assert.deepEqual(kelvins, [2700, 3500, 4500, 5500, 6500]);
        assert.ok(!ct.querySelector('[data-action="hs"]'), 'no colors');
        assert.match(ct.querySelector('.plabel').textContent, /2200–6500 K/);
        // color: whites and colors
        t.$('[data-action="expand"][data-id="light.stehlampe"]').click();
        await tick(w);
        const color = t.tile('light.stehlampe');
        assert.equal(color.querySelectorAll('[data-action="ct"]').length, 6);
        assert.equal(color.querySelectorAll('[data-action="hs"]').length, 8);
        assert.ok(!t.tile('light.wohnzimmer_decke').classList.contains('wide'), 'only one light expanded at a time');
        t.done();
      }
    },
    {
      name: 'shows names without the room name, and custom names over them',
      run: async ({ window: w, assert }) => {
        const t = await mount(w, { names: { 'light.leselampe': 'Schreibtisch', 'binary_sensor.fenster_wohnzimmer': '  ' } });
        const names = t.$$('.nm1').map((n) => n.textContent);
        assert.ok(names.includes('Deckenlampe'), '"Wohnzimmer Deckenlampe" without the room');
        assert.ok(names.includes('Schreibtisch'), 'custom name');
        assert.ok(t.$$('.sensor .sub').some((n) => n.textContent === 'Fenster'), 'an empty custom name falls back, room name at the end removed');
        t.done();
      }
    },
    {
      name: 'shrinks a name whose widest word does not fit, short words too',
      run: async ({ window: w, assert }) => {
        const t = await mount(w, { names: { 'light.leselampe': 'Reading lamp' } });
        const name = t.$$('.nm1.wrap').find((n) => n.textContent === 'Reading lamp');
        const original = w.getComputedStyle;
        const measured = t.card._measure;
        // Ten pixels per letter, so "Reading" needs 70.
        t.card._measure = { measureText: (word) => ({ width: word.length * 10 }) };
        w.getComputedStyle = () => ({ fontStyle: 'normal', fontWeight: '600', fontSize: '15px', fontFamily: 'sans-serif' });
        let available = 63;
        Object.defineProperty(name, 'clientWidth', { configurable: true, get: () => available });
        try {
          name._fit = null;
          t.card._fitNames();
          assert.equal(name.style.fontSize, '13.3px', 'a little smaller');
          available = 80;
          name._fit = null;
          t.card._fitNames();
          assert.equal(name.style.fontSize, '', 'natural size when it fits');
        } finally {
          w.getComputedStyle = original;
          t.card._measure = measured;
        }
        t.done();
      }
    },
    {
      name: 'switches lights, sets brightness, color and color temperature',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        t.$('.onbar[data-id="light.regal_spots"]').click();
        assert.deepEqual(t.calls.pop(), { domain: 'light', service: 'toggle', data: { entity_id: 'light.regal_spots' } });
        t.$('.pwr[data-id="light.leselampe"]').click();
        assert.deepEqual(t.calls.pop(), { domain: 'light', service: 'toggle', data: { entity_id: 'light.leselampe' } });

        const slider = t.$('[data-slider="light.stehlampe"]');
        fixRect(slider);
        pointer(w, slider, 'pointerdown', 50);
        pointer(w, slider, 'pointermove', 120);
        pointer(w, slider, 'pointerup', 120);
        assert.deepEqual(t.calls.pop(), { domain: 'light', service: 'turn_on', data: { entity_id: 'light.stehlampe', brightness_pct: 60 } });

        t.$('[data-action="expand"][data-id="light.stehlampe"]').click();
        await tick(w);
        t.tile('light.stehlampe').querySelector('[data-action="hs"][data-h="215"]').click();
        assert.deepEqual(t.calls.pop(), { domain: 'light', service: 'turn_on', data: { entity_id: 'light.stehlampe', hs_color: [215, 65] } });
        t.tile('light.stehlampe').querySelector('[data-action="ct"][data-k="2700"]').click();
        assert.deepEqual(t.calls.pop(), { domain: 'light', service: 'turn_on', data: { entity_id: 'light.stehlampe', color_temp_kelvin: 2700 } });
        t.done();
      }
    },
    {
      name: 'steps a slider with the keyboard',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        const slider = t.$('[data-slider="light.kugellampe"]');
        const before = Number(slider.getAttribute('aria-valuenow'));
        slider.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, composed: true }));
        assert.equal(Number(slider.getAttribute('aria-valuenow')), before + 5);
        await tick(w, 400);
        assert.deepEqual(t.calls.pop(), { domain: 'light', service: 'turn_on', data: { entity_id: 'light.kugellampe', brightness_pct: before + 5 } });
        t.done();
      }
    },
    {
      name: 'controls the whole room, scenes, switches and covers',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        t.$('[data-action="room"]').click();
        const room = t.calls.pop();
        assert.equal(room.service, 'turn_off', 'lights are on, so the room switch turns them off');
        assert.equal(room.data.entity_id.length, 7);
        t.$('[data-action="scene"][data-id="scene.wohnzimmer_lesen"]').click();
        assert.deepEqual(t.calls.pop(), { domain: 'scene', service: 'turn_on', data: { entity_id: 'scene.wohnzimmer_lesen' } });
        t.$('[data-action="toggle"][data-id="fan.ventilator"]').click();
        assert.deepEqual(t.calls.pop(), { domain: 'homeassistant', service: 'toggle', data: { entity_id: 'fan.ventilator' } });
        t.$('[data-action="cover"][data-svc="close_cover"]').click();
        assert.deepEqual(t.calls.pop(), { domain: 'cover', service: 'close_cover', data: { entity_id: 'cover.wohnzimmer_rollladen' } });
        t.done();
      }
    },
    {
      name: 'locks the controls of an unavailable light',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        pushState(w, t, 'light.regal_spots', { state: 'unavailable' });
        await tick(w);
        const bar = t.$('.onbar[data-id="light.regal_spots"]');
        assert.equal(bar.disabled, true);
        bar.click();
        assert.equal(t.calls.length, 0);
        t.done();
      }
    },
    {
      name: 'changes nothing in the DOM when a sensor repeats its value',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        const haCard = t.$('ha-card');
        const records = [];
        const mo = new w.MutationObserver((r) => records.push(...r));
        mo.observe(t.sr, { subtree: true, childList: true, attributes: true, characterData: true });
        pushState(w, t, 'sensor.steckdose_tv_leistung', { attributes: { tick: 1 } });
        await tick(w);
        mo.disconnect();
        assert.equal(records.length, 0);
        assert.equal(t.$('ha-card'), haCard, 'ha-card is kept');
        t.done();
      }
    },
    {
      name: 'changes only the value when a sensor reports a new one',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        const tiles = t.$$('.tile');
        const records = [];
        const mo = new w.MutationObserver((r) => records.push(...r));
        mo.observe(t.sr, { subtree: true, childList: true, attributes: true, characterData: true });
        pushState(w, t, 'sensor.steckdose_tv_leistung', { state: '91' });
        await tick(w);
        mo.disconnect();
        assert.equal(records.length, 1);
        assert.equal(records[0].type, 'characterData');
        assert.equal(records[0].target.nodeValue, '91 W');
        assert.ok(t.$$('.tile').every((tile, i) => tile === tiles[i]), 'tiles keep their identity');
        t.done();
      }
    },
    {
      name: 'is drawn at 85 % by default and scales without CSS zoom',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        const haCard = t.$('ha-card');
        assert.equal(haCard.style.getPropertyValue('--hrc-s'), '0.85');
        assert.equal(haCard.style.getPropertyValue('--hrc-fs'), '1');
        assert.equal(haCard.style.zoom || '', '');
        t.card.setConfig(Object.assign({}, t.mock.config, { scale: 100, font_scale: 120 }));
        await tick(w);
        assert.equal(haCard.style.getPropertyValue('--hrc-s'), '1');
        assert.equal(haCard.style.getPropertyValue('--hrc-fs'), '1.2');
        t.card.setConfig(Object.assign({}, t.mock.config, { scale: 500 }));
        await tick(w);
        assert.equal(haCard.style.getPropertyValue('--hrc-s'), '1.4', 'out of range is pulled back');
        assert.equal(t.$('ha-card'), haCard, 'ha-card is kept');
        t.done();
      }
    },
    {
      name: 'accepts only plain colors from scene_colors',
      run: async ({ window: w, assert }) => {
        w.__hrcInjected = 0;
        const t = await mount(w, {
          scene_colors: {
            'scene.wohnzimmer_lesen': ['red', 'url(https://example.invalid/x.png)', '#12345g', 'rgb(1, 2, 3)', 'var(--red-color)'],
            'scene.wohnzimmer_entspannen': '"><img src=x onerror="window.__hrcInjected=1">',
            'scene.wohnzimmer_nachtlicht': '#ff00aa'
          }
        });
        const dot = (id) => t.$(`[data-id="${id}"] .dot`).getAttribute('style');
        assert.equal(dot('scene.wohnzimmer_lesen'), 'background:linear-gradient(135deg, red, rgb(1, 2, 3), var(--red-color))');
        assert.equal(dot('scene.wohnzimmer_nachtlicht'), 'background:#ff00aa');
        assert.ok(!/img|onerror/.test(dot('scene.wohnzimmer_entspannen')), 'injection dropped');
        assert.equal(t.$$('img').length, 0);
        await tick(w, 50);
        assert.equal(w.__hrcInjected, 0);
        t.done();
      }
    },
    {
      name: 'turns what an integration reports into numbers before using it',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        pushState(w, t, 'light.kugellampe', { attributes: { rgb_color: ['255"><b>x</b>', 0, 0], min_color_temp_kelvin: '<i>1</i>' } });
        await tick(w);
        const style = t.tile('light.kugellampe').getAttribute('style');
        assert.match(style, /#[0-9a-f]{6};color:#(141414|ffffff)$/);
        assert.equal(t.$$('b, i').length, 0);
        t.done();
      }
    },
    {
      name: 'keeps text on lit tiles readable (contrast at least 4.5:1)',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        const colors = [{}, { color_temp_kelvin: 2000 }, { color_temp_kelvin: 6500 }, { rgb_color: [255, 0, 0] },
          { rgb_color: [0, 0, 255] }, { rgb_color: [128, 0, 255] }, { rgb_color: [0, 255, 0] }, { hs_color: [45, 80] }];
        for (const attributes of colors) {
          pushState(w, t, 'light.regal_spots', { state: 'on', attributes });
          await tick(w);
          const style = t.tile('light.regal_spots').getAttribute('style');
          const [, bg, fg] = style.match(/(#[0-9a-f]{6});color:(#[0-9a-f]{6})$/);
          const ratio = contrast(bg, fg);
          assert.ok(ratio >= 4.5, `contrast ${ratio.toFixed(2)} for ${JSON.stringify(attributes)}`);
        }
        t.done();
      }
    },
    {
      name: 'editor: unticking an entity excludes it, ticking includes it again',
      run: async ({ window: w, assert }) => {
        const mock = w.createMockHass({ dataset: 'sample' });
        const editor = w.document.createElement('custom-hue-card-editor');
        w.document.body.appendChild(editor);
        let last = null;
        editor.addEventListener('config-changed', (ev) => { last = ev.detail.config; editor.setConfig(last); });
        editor.setConfig({ type: 'custom:custom-hue-card', area: 'wohnzimmer' });
        editor.hass = mock.hass();
        await tick(w);
        const box = () => editor.shadowRoot.querySelector('input[data-k="entity"][data-id="light.kugellampe"]');
        box().click();
        assert.deepEqual(last.exclude_entities, ['light.kugellampe']);
        box().click();
        assert.equal(last.exclude_entities, undefined, 'empty list is removed');
        editor.remove();
      }
    },
    {
      name: 'editor: renames an entity with the pencil',
      run: async ({ window: w, assert }) => {
        const mock = w.createMockHass({ dataset: 'sample' });
        const editor = w.document.createElement('custom-hue-card-editor');
        w.document.body.appendChild(editor);
        let last = null;
        editor.addEventListener('config-changed', (ev) => { last = ev.detail.config; editor.setConfig(last); });
        editor.setConfig({ type: 'custom:custom-hue-card', area: 'wohnzimmer' });
        editor.hass = mock.hass();
        await tick(w);
        editor.shadowRoot.querySelector('[data-act="rename-toggle"][data-id="light.leselampe"]').click();
        const input = editor.shadowRoot.querySelector('input[data-k="rename"][data-id="light.leselampe"]');
        assert.ok(input, 'name field opens in the list');
        assert.equal(input.placeholder, 'Leselampe');
        input.value = 'Schreibtisch';
        input.dispatchEvent(new w.Event('change', { bubbles: true }));
        assert.deepEqual(last.names, { 'light.leselampe': 'Schreibtisch' });
        const again = editor.shadowRoot.querySelector('input[data-k="rename"][data-id="light.leselampe"]');
        again.value = '';
        again.dispatchEvent(new w.Event('change', { bubbles: true }));
        assert.equal(last.names, undefined, 'an empty name removes the entry');
        editor.remove();
      }
    },
    {
      name: 'editor: size slider starts at 85 % and keeps the default out of the YAML',
      run: async ({ window: w, assert }) => {
        const mock = w.createMockHass({ dataset: 'sample' });
        const editor = w.document.createElement('custom-hue-card-editor');
        w.document.body.appendChild(editor);
        let last = null;
        editor.addEventListener('config-changed', (ev) => { last = ev.detail.config; editor.setConfig(last); });
        editor.setConfig({ type: 'custom:custom-hue-card', area: 'wohnzimmer' });
        editor.hass = mock.hass();
        await tick(w);
        const range = () => editor.shadowRoot.querySelector('input[data-k="scale"]');
        assert.equal(range().value, '85');
        range().value = '100';
        range().dispatchEvent(new w.Event('change', { bubbles: true }));
        assert.equal(last.scale, 100);
        range().value = '85';
        range().dispatchEvent(new w.Event('change', { bubbles: true }));
        assert.equal(last.scale, undefined);
        editor.remove();
      }
    }
  ];

  // ---- room brightness. In the sample, four dimmable lights are on: ceiling 80, Kugellampe 40,
  // floor lamp 55, lightstrip 70 (average 61); the reading lamp, shelf spots and hallway spot are off.
  const tileValue = (t, id) => Number(t.$(`[data-slider="${id}"]`).getAttribute('aria-valuenow'));
  const byEntity = (calls) => calls
    .map((c) => ({ ids: [].concat(c.data.entity_id).join(','), pct: c.data.brightness_pct }))
    .sort((a, b) => a.ids.localeCompare(b.ids));
  const roomDrag = async (w, t, ...xs) => {
    const room = t.$('[data-slider="__room"]');
    fixRect(room);
    pointer(w, room, 'pointerdown', xs[0]);
    for (const x of xs.slice(1)) pointer(w, room, 'pointermove', x);
    return room;
  };

  cases.push(
    {
      name: 'room brightness: shows the average of the dimmable lights that are on',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        assert.equal(Number(t.$('[data-slider="__room"]').getAttribute('aria-valuenow')), 61);
        t.done();
      }
    },
    {
      name: 'room brightness: moves every light by the same amount, live on the tiles',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        const room = await roomDrag(w, t, 122, 142);
        assert.deepEqual(
          ['light.wohnzimmer_decke', 'light.kugellampe', 'light.stehlampe', 'light.tv_lightstrip'].map((id) => tileValue(t, id)),
          [90, 50, 65, 80], 'preview while dragging');
        pointer(w, room, 'pointerup', 142);
        assert.deepEqual(byEntity(t.calls), [
          { ids: 'light.kugellampe', pct: 50 },
          { ids: 'light.stehlampe', pct: 65 },
          { ids: 'light.tv_lightstrip', pct: 80 },
          { ids: 'light.wohnzimmer_decke', pct: 90 }
        ]);
        t.done();
      }
    },
    {
      name: 'room brightness: stops at 100 %, and dragging back in the same move restores the spread',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        const room = await roomDrag(w, t, 122, 200);
        assert.equal(tileValue(t, 'light.wohnzimmer_decke'), 100);
        assert.equal(tileValue(t, 'light.tv_lightstrip'), 100);
        pointer(w, room, 'pointermove', 122);
        assert.equal(tileValue(t, 'light.wohnzimmer_decke'), 80, 'back to where it started');
        assert.equal(tileValue(t, 'light.tv_lightstrip'), 70);
        pointer(w, room, 'pointermove', 200);
        pointer(w, room, 'pointerup', 200);
        assert.deepEqual(byEntity(t.calls), [
          { ids: 'light.kugellampe', pct: 79 },
          { ids: 'light.stehlampe', pct: 94 },
          { ids: 'light.wohnzimmer_decke,light.tv_lightstrip', pct: 100 }
        ], 'lights at the same value share one call');
        t.done();
      }
    },
    {
      name: 'room brightness: stops at 1 %, so no light turns off',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        const room = await roomDrag(w, t, 122, 2);
        pointer(w, room, 'pointerup', 2);
        const goes = byEntity(t.calls);
        assert.ok(goes.every((c) => c.pct >= 1), 'nothing below 1 %');
        assert.ok(t.calls.every((c) => c.service === 'turn_on'), 'no turn_off');
        assert.deepEqual(goes.find((c) => c.ids.includes('light.kugellampe')).pct, 1);
        t.done();
      }
    },
    {
      name: 'room brightness: the keyboard moves the lights relatively too',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        const room = t.$('[data-slider="__room"]');
        room.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, composed: true }));
        assert.equal(tileValue(t, 'light.kugellampe'), 45);
        await tick(w, 400);
        assert.deepEqual(byEntity(t.calls).map((c) => c.pct), [45, 60, 75, 85]);
        t.done();
      }
    },
    {
      name: 'room brightness: absolute mode gives every light that is on the same value',
      run: async ({ window: w, assert }) => {
        const t = await mount(w, { room_brightness: 'absolute' });
        const room = await roomDrag(w, t, 122, 142);
        assert.equal(tileValue(t, 'light.kugellampe'), 40, 'no preview on the tiles');
        pointer(w, room, 'pointerup', 142);
        assert.equal(t.calls.length, 1);
        assert.equal(t.calls[0].data.brightness_pct, 71);
        assert.deepEqual([].concat(t.calls[0].data.entity_id).sort(),
          ['light.kugellampe', 'light.stehlampe', 'light.tv_lightstrip', 'light.wohnzimmer_decke']);
        t.done();
      }
    },
    {
      name: 'room brightness: with every light off, the slider turns all of them on at that value',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        for (const id of Object.keys(t.card.hass.states).filter((i) => i.startsWith('light.'))) pushState(w, t, id, { state: 'off' });
        await tick(w);
        const room = await roomDrag(w, t, 60);
        pointer(w, room, 'pointerup', 60);
        assert.equal(t.calls.length, 1);
        assert.equal(t.calls[0].data.brightness_pct, 30);
        assert.equal([].concat(t.calls[0].data.entity_id).length, 7);
        t.done();
      }
    },
    {
      name: 'room brightness: the editor offers relative and absolute, relative stays out of the YAML',
      run: async ({ window: w, assert }) => {
        const mock = w.createMockHass({ dataset: 'sample' });
        const editor = w.document.createElement('custom-hue-card-editor');
        w.document.body.appendChild(editor);
        let last = null;
        editor.addEventListener('config-changed', (ev) => { last = ev.detail.config; editor.setConfig(last); });
        editor.setConfig({ type: 'custom:custom-hue-card', area: 'wohnzimmer' });
        editor.hass = mock.hass();
        await tick(w);
        const select = () => editor.shadowRoot.querySelector('select[data-k="room_brightness"]');
        assert.equal(select().value, 'relative');
        select().value = 'absolute';
        select().dispatchEvent(new w.Event('change', { bubbles: true }));
        assert.equal(last.room_brightness, 'absolute');
        select().value = 'relative';
        select().dispatchEvent(new w.Event('change', { bubbles: true }));
        assert.equal(last.room_brightness, undefined);
        editor.remove();
      }
    },
    {
      name: 'room brightness: rejects an unknown mode',
      run: ({ window: w, assert }) => {
        const card = w.document.createElement('custom-hue-card');
        let message = '';
        try { card.setConfig({ type: 'custom:custom-hue-card', area: 'wohnzimmer', room_brightness: 'louder' }); } catch (e) { message = e.message; }
        assert.match(message, /room_brightness must be relative or absolute/);
      }
    }
  );

  // ---- manual order and scene colors in the editor
  async function mountEditor(w, config) {
    const mock = w.createMockHass({ dataset: 'sample' });
    const editor = w.document.createElement('custom-hue-card-editor');
    w.document.body.appendChild(editor);
    const state = { last: null };
    editor.addEventListener('config-changed', (ev) => { state.last = ev.detail.config; editor.setConfig(state.last); });
    editor.setConfig(Object.assign({ type: 'custom:custom-hue-card', area: 'wohnzimmer' }, config));
    editor.hass = mock.hass();
    await tick(w);
    const sr = editor.shadowRoot;
    return { editor, state, $: (sel) => sr.querySelector(sel), $$: (sel) => Array.from(sr.querySelectorAll(sel)), done: () => editor.remove() };
  }

  cases.push(
    {
      name: 'order: placed entities come first, the rest follows in the automatic order',
      run: async ({ window: w, assert }) => {
        const t = await mount(w, { order: ['light.flur_spot', 'light.stehlampe', 'scene.wohnzimmer_nachtlicht', 'light.not_in_this_room'] });
        assert.deepEqual(t.$$('.tile .nm1').map((n) => n.textContent),
          ['Flur Spot', 'Stehlampe', 'Deckenlampe', 'Kugellampe', 'Leselampe', 'Regal-Spots', 'TV Lightstrip']);
        assert.equal(t.$('.scene .nm').textContent, 'Nachtlicht');
        t.done();
      }
    },
    {
      name: 'order: rejects an order that is not a list',
      run: ({ window: w, assert }) => {
        const card = w.document.createElement('custom-hue-card');
        let message = '';
        try { card.setConfig({ type: 'custom:custom-hue-card', area: 'wohnzimmer', order: 'light.x' }); } catch (e) { message = e.message; }
        assert.match(message, /order must be a list/);
      }
    },
    {
      name: 'order: the editor moves entities and writes the shown order of that section',
      run: async ({ window: w, assert }) => {
        const e = await mountEditor(w, {});
        const btn = (dir, id) => e.$(`[data-act="move"][data-k="move-${dir}"][data-id="${id}"]`);
        assert.equal(btn('up', 'light.wohnzimmer_decke').disabled, true, 'the first cannot move up');
        btn('down', 'light.wohnzimmer_decke').click();
        assert.deepEqual(e.state.last.order,
          ['light.kugellampe', 'light.wohnzimmer_decke', 'light.leselampe', 'light.regal_spots', 'light.stehlampe', 'light.tv_lightstrip']);
        btn('up', 'scene.wohnzimmer_sonnenuntergang').click();
        assert.equal(e.state.last.order.length, 12, 'the scenes are added, the lights stay');
        assert.equal(e.state.last.order[6 + 4], 'scene.wohnzimmer_sonnenuntergang');
        e.done();
      }
    },
    {
      name: 'order: "sort automatically" removes the order of that section only',
      run: async ({ window: w, assert }) => {
        const e = await mountEditor(w, { order: ['light.stehlampe', 'scene.wohnzimmer_nachtlicht'] });
        const resets = e.$$('[data-act="order-reset"]');
        assert.equal(resets.length, 2, 'one per placed section');
        e.$('[data-act="order-reset"][data-section="lights"]').click();
        assert.deepEqual(e.state.last.order, ['scene.wohnzimmer_nachtlicht']);
        e.$('[data-act="order-reset"][data-section="scenes"]').click();
        assert.equal(e.state.last.order, undefined, 'an empty order is removed');
        e.done();
      }
    },
    {
      name: 'scene colors: the pencil of a scene opens its colors to change, add and remove',
      run: async ({ window: w, assert }) => {
        const e = await mountEditor(w, {});
        const id = 'scene.wohnzimmer_lesen';
        e.$(`[data-act="rename-toggle"][data-id="${id}"]`).click();
        const inputs = () => e.$$(`input[data-k="scene-color"][data-id="${id}"]`);
        assert.deepEqual(inputs().map((i) => i.value), ['#fff1d6', '#ffe2b8'], 'starts with the guessed colors');
        assert.ok(!e.$(`[data-act="color-reset"][data-id="${id}"]`), 'nothing to reset yet');
        inputs()[0].value = '#ff0000';
        inputs()[0].dispatchEvent(new w.Event('change', { bubbles: true }));
        assert.deepEqual(e.state.last.scene_colors, { [id]: ['#ff0000', '#ffe2b8'] });
        e.$(`[data-act="color-add"][data-id="${id}"]`).click();
        assert.deepEqual(e.state.last.scene_colors[id], ['#ff0000', '#ffe2b8', '#ffe2b8']);
        e.$(`[data-act="color-remove"][data-id="${id}"][data-i="0"]`).click();
        assert.deepEqual(e.state.last.scene_colors[id], ['#ffe2b8', '#ffe2b8']);
        e.$(`[data-act="color-reset"][data-id="${id}"]`).click();
        assert.equal(e.state.last.scene_colors, undefined, 'back to the automatic colors');
        assert.equal(inputs().length, 2, 'the colors stay open after each change');
        e.done();
      }
    },
    {
      name: 'scene colors: at most four, at least one, and no colors for other entities',
      run: async ({ window: w, assert }) => {
        const e = await mountEditor(w, { scene_colors: { 'scene.wohnzimmer_lesen': ['red', 'rgb(0, 0, 255)', '#0f0', '#123456'] } });
        e.$('[data-act="rename-toggle"][data-id="scene.wohnzimmer_lesen"]').click();
        assert.ok(!e.$('[data-act="color-add"][data-id="scene.wohnzimmer_lesen"]'), 'no fifth color');
        const values = e.$$('input[data-k="scene-color"]').map((i) => i.value);
        assert.equal(values[2], '#00ff00', 'short hex is expanded for the color picker');
        assert.equal(values[3], '#123456');
        e.$('[data-act="rename-toggle"][data-id="light.leselampe"]').click();
        assert.equal(e.$$('input[data-k="scene-color"][data-id="light.leselampe"]').length, 0);
        e.done();
      }
    }
  );

  cases.push({
    name: 'shows sensor values once Home Assistant\'s translations arrive, even if no state changed',
    run: async ({ window: w, assert }) => {
      const t = await mount(w);
      const real = t.card.hass;
      // Before its translations load, Home Assistant's formatter returns nothing.
      t.card.hass = Object.assign({}, real, { formatEntityState: () => '' });
      await tick(w);
      assert.equal(t.$('.sensor[data-id="sensor.wohnzimmer_luftfeuchte"] .val').textContent, '');
      // Then it hands over a new formatter; the states are the same objects as before.
      t.card.hass = Object.assign({}, real, { formatEntityState: (st) => real.formatEntityState(st) });
      await tick(w);
      assert.equal(t.$('.sensor[data-id="sensor.wohnzimmer_luftfeuchte"] .val').textContent, '48 %');
      t.done();
    }
  });

  cases.push({
    name: 'a sensor opens Home Assistant\'s more-info dialog, and sends no action',
    run: async ({ window: w, assert }) => {
      const t = await mount(w);
      const opened = [];
      t.card.addEventListener('hass-more-info', (ev) => opened.push(ev.detail.entityId));
      const sensor = t.$('.sensor[data-id="sensor.wohnzimmer_temperatur"]');
      assert.equal(sensor.localName, 'button', 'a real button, for keyboard and screen readers');
      assert.equal(sensor.getAttribute('aria-haspopup'), 'dialog');
      sensor.click();
      assert.deepEqual(opened, ['sensor.wohnzimmer_temperatur']);
      assert.equal(t.calls.length, 0);
      t.done();
    }
  });

  // ---- the room slider card
  async function mountSlider(w, config = {}) {
    const calls = [];
    let card = null;
    const mock = w.createMockHass({
      dataset: 'sample', lang: 'de',
      onCall: (domain, service, data) => calls.push({ domain, service, data }),
      onChange: (hass) => { if (card) card.hass = hass; }
    });
    card = w.document.createElement('custom-hue-slider-card');
    w.document.body.appendChild(card);
    card.setConfig(Object.assign({ type: 'custom:custom-hue-slider-card', area: 'wohnzimmer' }, config));
    card.hass = mock.hass();
    await tick(w);
    const actions = [];
    card.addEventListener('hass-action', (ev) => actions.push(ev.detail));
    const sr = card.shadowRoot;
    const bar = sr.querySelector('[data-slider="__room"]');
    if (bar) fixRect(bar);
    return { card, sr, calls, actions, bar, $: (s) => sr.querySelector(s), $$: (s) => Array.from(sr.querySelectorAll(s)), done: () => card.remove() };
  }

  cases.push(
    {
      name: 'room slider card: one bar with the room, its brightness and the room switch, nothing else',
      run: async ({ window: w, assert }) => {
        const t = await mountSlider(w);
        assert.ok(w.customCards.some((c) => c.type === 'custom-hue-slider-card' && c.preview === true), 'in the card picker');
        assert.equal(t.$('.slim-row .nm1').textContent, 'Wohnzimmer');
        assert.match(t.$('.slim-row .sub').textContent, /4 von 6 Lichtern an · 61 %/);
        assert.ok(t.$('[data-action="room"]'), 'room switch');
        assert.equal(t.$$('.tile, .scene, .sensor, .row').length, 0);
        assert.ok(t.$('ha-card').classList.contains('slim'));
        assert.equal(t.card.getCardSize(), 2);
        assert.equal(t.$('.slim-head').localName, 'div', 'without a tap action the name is no button');
        t.done();
      }
    },
    {
      name: 'room slider card: a dim room is shaded in its lower half only, the text stays readable',
      run: async ({ window: w, assert }) => {
        const t = await mountSlider(w, { area: 'flur' });
        const shades = [];
        for (const bri of [255, 107, 3]) {
          const h = t.card.hass;
          const st = JSON.parse(JSON.stringify(h.states['light.flur_spot']));
          st.state = 'on';
          Object.assign(st.attributes, { brightness: bri, color_mode: 'color_temp', color_temp_kelvin: 2700 });
          st.last_updated = 'b' + bri;
          t.card.hass = Object.assign({}, h, { states: Object.assign({}, h.states, { 'light.flur_spot': st }) });
          await tick(w);
          const style = t.$('.slim-row').getAttribute('style');
          const m = style.match(/^background:linear-gradient\(to top, rgba\(0,0,0,([0-9.]+)\) 0%, rgba\(0,0,0,0\) 55%\), (#[0-9a-f]{6});color:(#[0-9a-f]{6})$/);
          assert.ok(m, `shade from the bottom, up to 55 %: ${style}`);
          shades.push(Number(m[1]));
          assert.ok(contrast(m[2], m[3]) >= 4.5, `text on the lamp color at ${bri}: ${contrast(m[2], m[3]).toFixed(2)}`);
        }
        assert.ok(shades[0] < shades[1] && shades[1] < shades[2], `darker when dimmer: ${shades.join(' < ')}`);
        t.done();
      }
    },
    {
      name: 'room slider card: with a tap action, tapping the name runs it too',
      run: async ({ window: w, assert }) => {
        const t = await mountSlider(w, { tap_action: { action: 'navigate', navigation_path: '/x' } });
        const head = t.$('.slim-head');
        assert.equal(head.localName, 'button');
        head.click();
        assert.deepEqual(t.actions.map((a) => a.action), ['tap']);
        assert.equal(t.calls.length, 0);
        t.done();
      }
    },
    {
      name: 'room slider card: a tap runs the tap action and leaves the lights alone',
      run: async ({ window: w, assert }) => {
        const t = await mountSlider(w, { tap_action: { action: 'navigate', navigation_path: '/dashboard-licht/wohnzimmer' } });
        pointer(w, t.bar, 'pointerdown', 40);
        pointer(w, t.bar, 'pointerup', 41);
        assert.equal(t.actions.length, 1);
        assert.equal(t.actions[0].action, 'tap');
        assert.deepEqual(t.actions[0].config.tap_action, { action: 'navigate', navigation_path: '/dashboard-licht/wohnzimmer' });
        assert.equal(t.calls.length, 0, 'no brightness change');
        t.done();
      }
    },
    {
      name: 'room slider card: a swipe still sets the brightness, relative to the lights',
      run: async ({ window: w, assert }) => {
        const t = await mountSlider(w, { tap_action: { action: 'navigate', navigation_path: '/x' } });
        pointer(w, t.bar, 'pointerdown', 122);
        pointer(w, t.bar, 'pointermove', 132);
        pointer(w, t.bar, 'pointermove', 142);
        pointer(w, t.bar, 'pointerup', 142);
        assert.equal(t.actions.length, 0, 'no tap action after a swipe');
        assert.deepEqual(t.calls.map((c) => c.data.brightness_pct).sort((a, b) => a - b), [50, 65, 80, 90]);
        t.done();
      }
    },
    {
      name: 'room slider card: without a tap action, a tap sets the brightness where it lands',
      run: async ({ window: w, assert }) => {
        const t = await mountSlider(w, { room_brightness: 'absolute' });
        pointer(w, t.bar, 'pointerdown', 60);
        pointer(w, t.bar, 'pointerup', 60);
        assert.equal(t.actions.length, 0);
        assert.equal(t.calls.length, 1);
        assert.equal(t.calls[0].data.brightness_pct, 30);
        t.done();
      }
    },
    {
      name: 'room slider card: a hold runs the hold action, without a tap or a brightness change',
      run: async ({ window: w, assert }) => {
        const t = await mountSlider(w, {
          tap_action: { action: 'navigate', navigation_path: '/x' },
          hold_action: { action: 'more-info' }
        });
        pointer(w, t.bar, 'pointerdown', 40);
        await tick(w, 600);
        pointer(w, t.bar, 'pointerup', 40);
        assert.deepEqual(t.actions.map((a) => a.action), ['hold']);
        assert.equal(t.calls.length, 0);
        t.done();
      }
    },
    {
      name: 'room slider card: Enter runs the tap action, arrow keys still set the brightness',
      run: async ({ window: w, assert }) => {
        const t = await mountSlider(w, { tap_action: { action: 'navigate', navigation_path: '/x' } });
        t.bar.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Enter', bubbles: true, composed: true }));
        assert.deepEqual(t.actions.map((a) => a.action), ['tap']);
        assert.ok(t.bar.getAttribute('aria-description'), 'screen readers hear that it opens something');
        t.bar.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, composed: true }));
        await tick(w, 400);
        assert.ok(t.calls.length > 0, 'arrow key changed the brightness');
        t.done();
      }
    },
    {
      name: 'room slider card: actions get an entity, the configured one, else the room group, else the first light',
      run: async ({ window: w, assert }) => {
        const tap = { action: 'more-info' };
        const tapOn = (t) => { pointer(w, t.bar, 'pointerdown', 40); pointer(w, t.bar, 'pointerup', 41); return t.actions[t.actions.length - 1].config.entity; };
        let t = await mountSlider(w, { tap_action: tap });
        assert.equal(tapOn(t), 'light.wohnzimmer_gruppe', 'the Hue room group');
        t.done();
        t = await mountSlider(w, { area: 'flur', tap_action: tap });
        assert.equal(tapOn(t), 'light.flur_spot', 'no group: the first light');
        t.done();
        t = await mountSlider(w, { entity: 'light.stehlampe', tap_action: tap });
        assert.equal(tapOn(t), 'light.stehlampe', 'the configured entity');
        t.done();
      }
    },
    {
      name: 'effects: only on lights that report them, the running one shows on the closed tile',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        const lamp = 'light.stehlampe';
        const open = async (id) => { t.$(`[data-action="expand"][data-id="${id}"]`).click(); await tick(w); };
        await open('light.kugellampe');
        assert.equal(t.tile('light.kugellampe').querySelector('.fxs, .fxsel'), null, 'no effects reported, none shown');
        await open(lamp);
        const buttons = () => Array.from(t.tile(lamp).querySelectorAll('[data-action="effect"]'));
        assert.deepEqual(buttons().map((b) => b.textContent), ['Aus', 'Kerze', 'Funkeln', 'Glitzern', 'Sonnenaufgang', 'Sonnenuntergang']);
        const pressed = () => buttons().filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.dataset.effect);
        assert.deepEqual(pressed(), ['off']);
        buttons()[0].click();
        assert.equal(t.calls.length, 0, 'off without a running effect sends nothing');
        buttons()[1].click();
        await tick(w);
        assert.deepEqual(t.calls[0], { domain: 'light', service: 'turn_on', data: { entity_id: lamp, effect: 'candle' } });
        assert.deepEqual(pressed(), ['candle']);
        await open(lamp);
        assert.match(t.tile(lamp).querySelector('.row-sub').textContent, /55 %\s*· Kerze/);
        await open(lamp);
        buttons()[0].click();
        await tick(w);
        assert.equal(t.calls[1].data.effect, 'off');
        assert.equal(t.tile(lamp).querySelector('.fxnow'), null);
        t.done();
      }
    },
    {
      name: 'effects: "off" does not turn on a light that is off, an effect does',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        const lamp = 'light.stehlampe';
        t.tile(lamp).querySelector('[data-action="toggle"]').click();
        await tick(w);
        t.$(`[data-action="expand"][data-id="${lamp}"]`).click();
        await tick(w);
        const btn = (e) => t.tile(lamp).querySelector(`[data-effect="${e}"]`);
        assert.ok(btn('off').disabled);
        t.card._setEffect(lamp, 'off');
        assert.equal(t.calls.length, 1, 'only the switching off');
        btn('sunset').click();
        assert.deepEqual(t.calls[1].data, { entity_id: lamp, effect: 'sunset' });
        t.done();
      }
    },
    {
      name: 'effects: a long list is a select, its names are escaped, a dim-only light opens for it',
      run: async ({ window: w, assert }) => {
        const t = await mount(w);
        const lamp = 'light.leselampe';
        const h = t.card.hass;
        const st = JSON.parse(JSON.stringify(h.states[lamp]));
        st.state = 'on';
        st.last_updated = 'fx';
        const list = ['Solid', '<img src=x>'].concat(Array.from({ length: 30 }, (_, i) => `Effect ${i}`));
        Object.assign(st.attributes, { brightness: 128, effect: 'Solid', effect_list: list });
        t.card.hass = Object.assign({}, h, { states: Object.assign({}, h.states, { [lamp]: st }) });
        await tick(w);
        assert.equal(t.tile(lamp).querySelector('.fxnow'), null, 'Solid is no effect worth naming');
        t.$(`[data-action="expand"][data-id="${lamp}"]`).click();
        await tick(w);
        const sel = t.tile(lamp).querySelector('select.fxsel');
        assert.equal(sel.options.length, 32);
        assert.equal(sel.value, 'Solid');
        assert.equal(t.tile(lamp).querySelector('img'), null);
        sel.value = 'Effect 7';
        sel.dispatchEvent(new w.Event('change', { bubbles: true }));
        assert.deepEqual(t.calls[0].data, { entity_id: lamp, effect: 'Effect 7' });
        t.done();
      }
    },
    {
      name: 'effects: show_effects: false hides them, also on the tile',
      run: async ({ window: w, assert }) => {
        const t = await mount(w, { show_effects: false });
        const lamp = 'light.stehlampe';
        t.card._setEffect(lamp, 'candle');
        await tick(w);
        assert.equal(t.tile(lamp).querySelector('.fxnow'), null);
        t.$(`[data-action="expand"][data-id="${lamp}"]`).click();
        await tick(w);
        assert.equal(t.$('.fxs'), null);
        t.done();
      }
    },
    {
      name: 'icon: set on the card, it replaces the room icon in both cards',
      run: async ({ window: w, assert }) => {
        if (!w.customElements.get('ha-icon')) w.customElements.define('ha-icon', class extends w.HTMLElement {});
        let t = await mountSlider(w);
        assert.ok(!t.$('.slim-icon ha-icon') && t.$('.slim-icon svg'), 'no icon set, no area icon: our own room icon');
        t.done();
        t = await mountSlider(w, { area: '', auto_entities: false, include_entities: ['light.stehlampe'], name: 'Vorgarten', icon: 'mdi:tree' });
        assert.equal(t.$('.slim-icon ha-icon').getAttribute('icon'), 'mdi:tree', 'without a room too');
        t.done();
        const r = await mount(w, { icon: 'mdi:sofa' });
        assert.equal(r.sr.querySelector('.ricon ha-icon').getAttribute('icon'), 'mdi:sofa');
        r.card.remove();
      }
    },
    {
      name: 'icon: rejects anything that is no icon name',
      run: ({ window: w, assert }) => {
        for (const tag of ['custom-hue-card', 'custom-hue-slider-card']) {
          const card = w.document.createElement(tag);
          let message = '';
          try { card.setConfig({ type: `custom:${tag}`, area: 'wohnzimmer', icon: '"><img src=x>' }); } catch (e) { message = e.message; }
          assert.match(message, /icon must be an icon name/, tag);
        }
      }
    },
    {
      name: 'icon: the editor sets it and drops it again when emptied',
      run: async ({ window: w, assert }) => {
        if (w.customElements.get('ha-form')) return; // the text field is the fallback without Home Assistant's form
        const editor = w.document.createElement('custom-hue-slider-card-editor');
        w.document.body.appendChild(editor);
        let last = null;
        editor.addEventListener('config-changed', (ev) => { last = ev.detail.config; editor.setConfig(last); });
        editor.setConfig({ type: 'custom:custom-hue-slider-card', area: 'wohnzimmer' });
        editor.hass = w.createMockHass({ dataset: 'sample' }).hass();
        await tick(w);
        const field = () => editor.shadowRoot.querySelector('input[data-k="icon"]');
        field().value = 'mdi:tree';
        field().dispatchEvent(new w.Event('change', { bubbles: true }));
        assert.equal(last.icon, 'mdi:tree');
        field().value = '';
        field().dispatchEvent(new w.Event('change', { bubbles: true }));
        assert.equal(last.icon, undefined);
        editor.remove();
      }
    },
    {
      name: 'popup: a tap on the name opens the room card, configured like this card plus popup options',
      run: async ({ window: w, assert }) => {
        const t = await mountSlider(w, { names: { 'light.leselampe': 'Lesen' }, scale: 90, tap_action: { action: 'navigate', navigation_path: '/x' }, popup: { show_sensors: false } });
        const head = t.$('.slim-head');
        assert.equal(head.dataset.action, 'popup', 'the name opens the popup, not the tap action');
        assert.equal(head.getAttribute('aria-haspopup'), 'dialog');
        head.click();
        await tick(w);
        const dlg = t.$('dialog.pop');
        assert.ok(dlg && dlg.open, 'dialog is open');
        const inner = dlg.querySelector('custom-hue-card');
        assert.deepEqual(JSON.parse(JSON.stringify(inner._config)), {
          auto_entities: true, show_scenes: true, show_lights: true, show_devices: true, show_sensors: false, show_effects: true, columns: 2,
          type: 'custom:custom-hue-card', area: 'wohnzimmer', names: { 'light.leselampe': 'Lesen' }, scale: 90
        });
        assert.equal(t.actions.length, 0, 'no tap action');
        assert.ok(inner.shadowRoot.querySelector('.tile'), 'the room card is drawn');
        assert.equal(inner.shadowRoot.querySelectorAll('.sensor').length, 0, 'sensors hidden as set');
        t.done();
      }
    },
    {
      name: 'popup: taps in the room card reach only the room card, the close button closes it',
      run: async ({ window: w, assert }) => {
        const t = await mountSlider(w, { popup: true });
        t.$('.slim-head').click();
        await tick(w);
        const dlg = t.$('dialog.pop');
        const inner = dlg.querySelector('custom-hue-card');
        inner.shadowRoot.querySelector('[data-action="toggle"]').click();
        assert.equal(t.calls.length, 1, 'one service call, not two');
        inner.shadowRoot.querySelector('[data-action="room"]').click();
        assert.equal(t.calls.length, 2);
        t.card.hass = Object.assign({}, t.card.hass);
        assert.equal(inner.hass, t.card.hass, 'the popup gets every hass update');
        dlg.querySelector('.pop-x').click();
        assert.equal(t.$('dialog.pop'), null, 'closed');
        t.done();
      }
    },
    {
      name: 'popup: without it the name stays as before; popup must be true or options',
      run: async ({ window: w, assert }) => {
        const t = await mountSlider(w);
        assert.equal(t.$('.slim-head').localName, 'div');
        t.done();
        const card = w.document.createElement('custom-hue-slider-card');
        let message = '';
        try { card.setConfig({ type: 'custom:custom-hue-slider-card', area: 'wohnzimmer', popup: 'yes' }); } catch (e) { message = e.message; }
        assert.match(message, /popup must be true or options/);
      }
    },
    {
      name: 'popup: the editor turns it on and off and keeps defaults out of the YAML',
      run: async ({ window: w, assert }) => {
        const editor = w.document.createElement('custom-hue-slider-card-editor');
        w.document.body.appendChild(editor);
        let last = null;
        editor.addEventListener('config-changed', (ev) => { last = ev.detail.config; editor.setConfig(last); });
        editor.setConfig({ type: 'custom:custom-hue-slider-card', area: 'wohnzimmer' });
        editor.hass = w.createMockHass({ dataset: 'sample' }).hass();
        await tick(w);
        const $ = (s) => editor.shadowRoot.querySelector(s);
        assert.equal($('[data-k="popup_show_sensors"]'), null, 'options only when on');
        $('[data-k="popup"]').click();
        assert.equal(last.popup, true);
        $('[data-k="popup_show_sensors"]').click();
        assert.deepEqual(last.popup, { show_sensors: false });
        $('[data-k="popup_show_sensors"]').click();
        assert.equal(last.popup, true, 'back to the defaults');
        $('[data-k="popup"]').click();
        assert.equal(last.popup, undefined);
        editor.remove();
      }
    },
    {
      name: 'editor: a change updates the editor in place instead of rebuilding it',
      run: async ({ window: w, assert }) => {
        const editor = w.document.createElement('custom-hue-slider-card-editor');
        w.document.body.appendChild(editor);
        editor.addEventListener('config-changed', (ev) => editor.setConfig(ev.detail.config));
        editor.setConfig({ type: 'custom:custom-hue-slider-card', area: 'wohnzimmer' });
        editor.hass = w.createMockHass({ dataset: 'sample' }).hass();
        await tick(w);
        const $ = (s) => editor.shadowRoot.querySelector(s);
        const name = $('input[data-k="name"]');
        const area = $('select[data-k="area"]');
        $('[data-k="popup"]').click();
        assert.ok($('[data-k="popup_show_sensors"]'), 'popup options appeared');
        const range = $('input[data-k="scale"]');
        range.value = '100';
        range.dispatchEvent(new w.Event('change', { bubbles: true }));
        assert.equal($('input[data-k="name"]'), name, 'same name field');
        assert.equal($('select[data-k="area"]'), area, 'same room select');
        assert.equal($('input[data-k="scale"]'), range, 'same size slider');
        assert.equal(range.value, '100');
        $('[data-k="popup"]').click();
        assert.equal($('[data-k="popup_show_sensors"]'), null, 'popup options gone again');
        assert.equal($('[data-k="popup"]').checked, false);
        editor.remove();
      }
    },
    {
      name: 'room slider card: rejects an entity that is no entity id',
      run: ({ window: w, assert }) => {
        const card = w.document.createElement('custom-hue-slider-card');
        let message = '';
        try { card.setConfig({ type: 'custom:custom-hue-slider-card', area: 'wohnzimmer', entity: 'wohnzimmer' }); } catch (e) { message = e.message; }
        assert.match(message, /entity must be an entity id/);
      }
    },
    {
      name: 'room slider card: rejects an action that is not an object',
      run: ({ window: w, assert }) => {
        const card = w.document.createElement('custom-hue-slider-card');
        let message = '';
        try { card.setConfig({ type: 'custom:custom-hue-slider-card', area: 'wohnzimmer', tap_action: 'navigate' }); } catch (e) { message = e.message; }
        assert.match(message, /tap_action must be an action/);
      }
    },
    {
      name: 'room slider card: its editor shows the lights and the actions, not scenes, order or columns',
      run: async ({ window: w, assert }) => {
        const editor = w.document.createElement('custom-hue-slider-card-editor');
        w.document.body.appendChild(editor);
        editor.setConfig({ type: 'custom:custom-hue-slider-card', area: 'wohnzimmer' });
        editor.hass = w.createMockHass({ dataset: 'sample' }).hass();
        await tick(w);
        const sr = editor.shadowRoot;
        const ids = Array.from(sr.querySelectorAll('input[data-k="entity"]')).map((i) => i.dataset.id);
        assert.ok(ids.length > 0 && ids.every((id) => id.startsWith('light.')), 'only lights');
        assert.ok(!sr.querySelector('details.order'), 'no order');
        assert.ok(!sr.querySelector('[data-k="show_scenes"]'), 'no sections');
        assert.ok(!sr.querySelector('[data-k="columns"]'), 'no columns');
        assert.ok(sr.querySelector('[data-k="scale"]'), 'size is there');
        assert.ok(/tap_action|Tippen|Aktion/.test(sr.textContent), 'actions section');
        editor.remove();
      }
    }
  );

  if (typeof module !== 'undefined' && module.exports) module.exports = cases;
  else root.HRC_TEST_CASES = cases;
})(typeof window !== 'undefined' ? window : this);
