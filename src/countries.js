'use strict';
const fs = require('fs');
const path = require('path');

// World Bank API — free, no key required. https://api.worldbank.org/v2
const API = 'https://api.worldbank.org/v2';

function formatCountry(c) {
  return [
    `${c.name} (${c.id})`,
    `  Capital     : ${c.capitalCity || '—'}`,
    `  Region      : ${c.region?.value || '—'}`,
    `  Income level: ${c.incomeLevel?.value || '—'}`,
    `  Coordinates : ${c.latitude && c.longitude ? `${c.latitude}, ${c.longitude}` : '—'}`,
  ].join('\n');
}

function loadSample() {
  return JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'sample-countries.json'), 'utf8'));
}

function isRealCountry(c) { return c.capitalCity && c.region?.value !== 'Aggregates'; }

function searchIn(list, query) {
  const q = query.toLowerCase();
  return list.filter(c => isRealCountry(c) && (c.name.toLowerCase().includes(q) || c.id.toLowerCase() === q));
}

function filterRegion(list, region) {
  const q = region.toLowerCase();
  return list.filter(c => isRealCountry(c) && (c.region?.value || '').toLowerCase().includes(q));
}

async function fetchAllCountries(fetchImpl = fetch) {
  const res = await fetchImpl(`${API}/country?format=json&per_page=400`);
  if (!res.ok) throw new Error(`World Bank API returned HTTP ${res.status}`);
  const data = await res.json();
  return Array.isArray(data) && Array.isArray(data[1]) ? data[1] : [];
}

async function searchCountries(query, { offline = false, fetchImpl } = {}) {
  const list = offline ? loadSample() : await fetchAllCountries(fetchImpl);
  return searchIn(list, query);
}

async function countriesByRegion(region, { offline = false, fetchImpl } = {}) {
  const list = offline ? loadSample() : await fetchAllCountries(fetchImpl);
  return filterRegion(list, region);
}

module.exports = { formatCountry, loadSample, searchIn, filterRegion, fetchAllCountries, searchCountries, countriesByRegion };
