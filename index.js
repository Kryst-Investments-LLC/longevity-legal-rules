'use strict';

const fs = require('node:fs');
const path = require('node:path');
const YAML = require('yaml');

const RULES_DIR = path.join(__dirname, 'rules');
const SCHEMA_PATH = path.join(__dirname, 'schemas', 'legal-rule.schema.json');

const SUPPORTED_JURISDICTIONS = ['au', 'br', 'ca', 'eu', 'in', 'uk', 'us'];

function _normalize(j) {
  if (typeof j !== 'string') {
    throw new TypeError('jurisdiction must be a string');
  }
  return j.trim().toLowerCase();
}

function listJurisdictions() {
  return SUPPORTED_JURISDICTIONS.slice();
}

function loadJurisdiction(jurisdiction) {
  const j = _normalize(jurisdiction);
  if (!SUPPORTED_JURISDICTIONS.includes(j)) {
    throw new Error(
      `Unsupported jurisdiction "${jurisdiction}". Supported: ${SUPPORTED_JURISDICTIONS.join(', ')}`,
    );
  }
  const file = path.join(RULES_DIR, `${j}.yml`);
  return YAML.parse(fs.readFileSync(file, 'utf8'));
}

function loadAll() {
  const out = {};
  for (const j of SUPPORTED_JURISDICTIONS) {
    out[j] = loadJurisdiction(j);
  }
  return out;
}

function getSchema() {
  return JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
}

module.exports = {
  SUPPORTED_JURISDICTIONS,
  listJurisdictions,
  loadJurisdiction,
  loadAll,
  getSchema,
};
