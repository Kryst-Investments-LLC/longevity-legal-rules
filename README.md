# @longevity-standards/legal-rules

Open jurisdictional rule sets for longevity / preventive-health platforms.
Encodes intervention legality, claim-making rules, lab-licensure constraints,
and consent requirements as machine-readable YAML — so that any longevity app
can answer "is this intervention/claim/data-flow legal in this jurisdiction?"
without re-deriving it.

Currently shipped: `au`, `br`, `ca`, `eu`, `in`, `uk`, `us`.

> **Disclaimer:** Not legal advice. Consult counsel in your jurisdiction.
> See `LICENSE` for full terms.

## Install

```bash
npm install @longevity-standards/legal-rules
```

## Usage

```js
const {
  listJurisdictions,
  loadJurisdiction,
  loadAll,
  getSchema,
} = require('@longevity-standards/legal-rules');

listJurisdictions();      // ['au', 'br', 'ca', 'eu', 'in', 'uk', 'us']
const us = loadJurisdiction('us');
const all = loadAll();
const schema = getSchema();
```

## Rule files

Each rule set is a YAML file under `rules/<jurisdiction>.yml`, validated
against `schemas/legal-rule.schema.json`. The schema is published alongside
the package and can be imported directly:

```js
const schema = require('@longevity-standards/legal-rules/schema');
```

## Validation

```bash
pwsh ./tools/validate-legal-rules.ps1
```

(Requires PowerShell 7+ and a YAML toolchain — see `tools/_common.ps1`.)

## Versioning

Semver. Breaking changes to a jurisdiction's schema or the meaning of a rule
key bump the major. Adding new jurisdictions, rules, or non-breaking fields
bumps the minor. Editorial corrections bump the patch.

## Contributing

We accept PRs that:

- Add a new jurisdiction (must include reasoned citations to primary law).
- Add or correct a rule (must include a citation to primary law or a
  binding regulator interpretation).
- Improve the schema with backwards-compatible additions.

Open an issue first for anything material. We do not accept rules that
encode someone's preferred interpretation of unsettled law.

## Provenance

Originally extracted from
[Kryst-Investments-LLC/agedefy-ai](https://github.com/Kryst-Investments-LLC/agedefy-ai)
under the open-source charter at [`CHARTER.md`](./CHARTER.md). Subsequent
edits land here; agedefy-ai consumes this package as the source of truth.

## License

MIT — see [`LICENSE`](./LICENSE).
