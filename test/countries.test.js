'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { formatCountry, loadSample, searchIn, filterRegion, searchCountries } = require('../src/countries');

test('sample data loads', () => assert.ok(loadSample().length >= 5));
test('searchIn finds Egypt by partial name', () => {
  const r = searchIn(loadSample(), 'egy');
  assert.equal(r.length, 1); assert.equal(r[0].id, 'EGY');
});
test('searchIn finds by ISO3 code', () => assert.equal(searchIn(loadSample(), 'jpn')[0].name, 'Japan'));
test('filterRegion matches substring case-insensitively', () => {
  const r = filterRegion(loadSample(), 'europe');
  assert.ok(r.length >= 1); assert.ok(r.every(c => c.region.value.includes('Europe')));
});
test('formatCountry includes capital and income level', () => {
  const out = formatCountry(loadSample()[0]);
  assert.match(out, /Cairo/); assert.match(out, /Lower middle income/);
});
test('searchCountries offline mode uses sample data', async () => {
  const r = await searchCountries('kenya', { offline: true });
  assert.equal(r[0].capitalCity, 'Nairobi');
});
test('searchCountries parses World Bank response shape', async () => {
  const fakeFetch = async () => ({ ok: true, json: async () => [{ page: 1 }, loadSample()] });
  const r = await searchCountries('brazil', { fetchImpl: fakeFetch });
  assert.equal(r[0].id, 'BRA');
});
