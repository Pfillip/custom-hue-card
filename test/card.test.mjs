// Runs test/cases.js in Node with jsdom: the card and the sample data are loaded into a jsdom
// window, then every case becomes a node:test test. `npm test` runs this file.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { JSDOM, VirtualConsole } from 'jsdom';

const require = createRequire(import.meta.url);
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

// jsdom has no canvas; the card copes without one, so that notice is not an error here.
const virtualConsole = new VirtualConsole();
virtualConsole.on('jsdomError', (err) => {
  if (!/getContext|Not implemented: HTMLCanvasElement/.test(err.message)) console.error(err);
});

const { window } = new JSDOM('<!doctype html><html lang="de"><body></body></html>', {
  runScripts: 'outside-only',
  pretendToBeVisual: true,
  virtualConsole
});
// What browsers have and jsdom lacks.
if (!window.CSS) window.CSS = {};
if (!window.CSS.escape) window.CSS.escape = (s) => String(s).replace(/[^a-zA-Z0-9_-]/g, (c) => `\\${c}`);

window.eval(read('custom-hue-card.js'));
window.eval(read('dev/ha-demo-data.js'));
window.eval(read('dev/mock-hass.js'));

// Objects the card makes belong to the jsdom window, the expected ones to Node. They have the
// same content but different prototypes, which deepStrictEqual counts as a difference. So
// deepEqual compares content, the way the browser runner does.
const plain = (v) => (v === undefined ? v : JSON.parse(JSON.stringify(v)));
const contentAssert = {
  ok: assert.ok,
  equal: assert.equal,
  match: assert.match,
  deepEqual: (actual, expected, message) => assert.deepStrictEqual(plain(actual), plain(expected), message)
};

const cases = require('./cases.js');
for (const c of cases) {
  test(c.name, () => c.run({ window, assert: contentAssert }));
}
