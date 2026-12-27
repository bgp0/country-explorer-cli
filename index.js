#!/usr/bin/env node
'use strict';
const { formatCountry, searchCountries, countriesByRegion } = require('./src/countries');

const HELP = `country-explorer — look up countries from the World Bank API (no key needed)

Usage:
  node index.js search <name> [--offline]    Search countries by name
  node index.js region <region> [--offline]  List countries in a region (Europe, Africa, East Asia)
  node index.js --help                       Show this help

--offline uses the bundled sample dataset instead of the network.`;

async function main(argv) {
  const offline = argv.includes('--offline');
  const args = argv.filter(a => a !== '--offline');
  const [cmd, ...rest] = args;
  if (!cmd || cmd === '--help' || cmd === '-h') { console.log(HELP); return 0; }
  const query = rest.join(' ').trim();
  if (!query) { console.error(`error: "${cmd}" needs an argument\n\n${HELP}`); return 2; }
  try {
    let results;
    if (cmd === 'search') results = await searchCountries(query, { offline });
    else if (cmd === 'region') results = await countriesByRegion(query, { offline });
    else { console.error(`error: unknown command "${cmd}"\n\n${HELP}`); return 2; }
    if (!results.length) { console.log(`No countries found for "${query}".`); return 0; }
    console.log(results.map(formatCountry).join('\n\n'));
    console.log(`\n${results.length} result(s)${offline ? ' (offline sample data)' : ''}`);
    return 0;
  } catch (err) {
    console.error(`error: ${err.message}. Tip: retry with --offline to use the bundled sample data.`);
    return 1;
  }
}

if (require.main === module) main(process.argv.slice(2)).then(code => process.exit(code));
module.exports = { main };
