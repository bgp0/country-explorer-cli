# 🌍 Country Explorer CLI

Look up any country's capital, region, income level and coordinates from your terminal, using the free [World Bank API](https://api.worldbank.org/v2) — no API key, no dependencies. Includes an offline mode with bundled sample data.

## Features

- `search <name>` — find countries by partial name or ISO3 code (`egypt`, `EGY`)
- `region <region>` — list every country in a region (`europe`, `sub-saharan africa`, …)
- Aggregate entries (e.g. "World", income groups) are filtered out automatically
- `--offline` runs against a bundled 5-country sample dataset — handy for demos and tests
- Friendly errors with a hint to retry offline when the network is unavailable

## Tech & design decisions

- Node.js 18+ standard library only — uses the built-in `fetch` and `node:test` runner, so `npm install` is unnecessary
- The World Bank endpoint returns all ~300 entries in one request; filtering locally makes search instant and keeps the code simple
- Network access is injectable (`fetchImpl`), so the test suite runs fully offline with a fake fetch

## Project structure

```
country-explorer-cli/
├── index.js                       # CLI entry point
├── src/countries.js               # API client, filtering, formatting
├── data/sample-countries.json     # offline sample dataset
└── test/countries.test.js         # node:test suite (7 tests)
```

## Usage

```bash
node index.js search egypt
```

Real output:

```
Egypt, Arab Rep. (EGY)
  Capital     : Cairo
  Region      : Middle East, North Africa, Afghanistan & Pakistan
  Income level: Lower middle income
  Coordinates : 30.0982, 31.2461

1 result(s)
```

```bash
node index.js region europe        # 56 results
node index.js search japan --offline
node index.js --help
```

## Tests

```bash
npm test
# tests 7, pass 7, fail 0
```

## Roadmap

- [ ] Population and GDP indicators per country
- [ ] `--json` output for scripting
- [ ] Local cache of the country list

## License

MIT
