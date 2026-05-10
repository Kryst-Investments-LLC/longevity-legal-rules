'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const lib = require('../index.js');

test('listJurisdictions returns the supported set', () => {
  const list = lib.listJurisdictions();
  assert.deepEqual(list.sort(), ['au', 'br', 'ca', 'eu', 'in', 'uk', 'us']);
});

test('loadJurisdiction(us) returns a parsed rule set', () => {
  const us = lib.loadJurisdiction('us');
  assert.equal(typeof us, 'object');
  assert.ok(us !== null);
});

test('loadJurisdiction is case-insensitive and trims whitespace', () => {
  const a = lib.loadJurisdiction(' US ');
  const b = lib.loadJurisdiction('us');
  assert.deepEqual(a, b);
});

test('loadJurisdiction rejects unknown codes', () => {
  assert.throws(() => lib.loadJurisdiction('zz'), /Unsupported jurisdiction/);
});

test('loadJurisdiction rejects non-string input', () => {
  assert.throws(() => lib.loadJurisdiction(42), TypeError);
});

test('loadAll returns one entry per jurisdiction', () => {
  const all = lib.loadAll();
  for (const j of lib.SUPPORTED_JURISDICTIONS) {
    assert.ok(all[j], `missing ${j}`);
  }
});

test('getSchema returns a JSON Schema document', () => {
  const schema = lib.getSchema();
  assert.equal(typeof schema, 'object');
  assert.ok(schema !== null);
});
