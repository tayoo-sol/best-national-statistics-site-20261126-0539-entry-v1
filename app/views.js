// views.js — one render function per hash route. Each view is a full page:
// headline figures, a chart, a sourced table, and a "what this means" note.

import { COUNTRY, HEADLINE, POPULATION_SERIES, POPULATION_FACTS, GDP_SERIES, ECONOMY_FACTS,
  SECTORS, HEALTH_FACTS, EDUCATION_FACTS, PROVINCES, COMPARE, SOURCES } from './data.js';
import { lineChart, barChart, donut } from './charts.js';

function kpiCards(items) {
  return '<section class="kpis" aria-label="Key figures">' + items.map((k) =>
    `<div class="kpi"><div class="kpi-label">${k.label}</div><div class="kpi-value">${k.value}</div>`
    + `<div class="kpi-sub">${k.sub}</div><div class="kpi-detail">${k.detail || ''}</div></div>`).join('') + '</section>';
}

function factTable(rows, head) {
  return '<table class="facts"><thead><tr><th>' + head[0] + '</th><th>' + head[1] + '</th><th>' + head[2] + '</th></tr></thead><tbody>'
    + rows.map((r) => `<tr><td>${r.label}</td><td class="num">${r.value}</td><td class="src">${r.source}</td></tr>`).join('')
    + '</tbody></table>';
}

function note(text) {
  return `<p class="note">${text}</p>`;
}

function pageHead(title, intro) {
  return `<h1>${title}</h1><p class="intro">${intro}</p>`;
}

export function viewOverview() {
  return pageHead(COUNTRY.name + ' in Numbers', COUNTRY.tagline)
    + kpiCards(HEADLINE)
    + '<section class="grid2">'
    + '<div class="card"><h2>Population, 2015–2024</h2>'
    + lineChart(POPULATION_SERIES.map((p) => ({ x: String(p.year), y: p.pop })), { title: 'Population of Indonesia 2015 to 2024', unit: 'm', min: 240 })
    + '<p class="src">Source: World Bank, World Development Indicators (SP.POP.TOTL), millions.</p></div>'
    + '<div class="card"><h2>GDP, 2015–2024</h2>'
    + lineChart(GDP_SERIES.map((p) => ({ x: String(p.year), y: p.gdp })), { title: 'GDP of Indonesia 2015 to 2024', unit: '$tn' })
    + '<p class="src">Source: World Bank, World Development Indicators (NY.GDP.MKTP.CD), US$ trillions.</p></div>'
    + '</section>'
    + '<section class="grid3">'
    + '<div class="card"><h2>Where people live</h2>' + donut(0.586, 'urban', '#0b6e5d')
    + '<p>58.6% of Indonesians live in towns and cities (World Bank 2024). Java alone holds about 56% of the population on 7% of the land.</p></div>'
    + '<div class="card"><h2>At a glance — health</h2><p class="big">72.0 <span>years</span></p><p>Life expectancy at birth, 2023 (World Bank). Infant mortality fell from 27 per 1,000 in 2000 to 15.3 in 2023.</p><p><a href="#/health">See all health figures →</a></p></div>'
    + '<div class="card"><h2>At a glance — education</h2><p class="big">96.0<span>%</span></p><p>Adult literacy, 2023 (BPS). Mean schooling is 9.0 years; tertiary enrolment reached 36.4% in 2022.</p><p><a href="#/education">See all education figures →</a></p></div>'
    + '</section>'
    + note('How to use this site: every page names its source and year under each figure. Compare Indonesia with its neighbours on the <a href="#/compare">Compare</a> page, or browse the 15 largest provinces on the <a href="#/provinces">Provinces</a> page. ' + COUNTRY.updated);
}

export function viewPopulation() {
  return pageHead('Population', 'Who lives in Indonesia, how the population has grown, and where it is heading.')
    + kpiCards([
      { label: 'Population 2024', value: '283.5m', sub: 'World Bank', detail: '4th largest in the world' },
      { label: 'Growth 2023–2024', value: '+2.2%', sub: 'World Bank', detail: 'Revised estimates; trend ~0.9%/yr' },
      { label: 'Median age', value: '30.1 yrs', sub: 'UN 2024', detail: 'A young, working-age country' },
      { label: 'Urban share', value: '58.6%', sub: 'World Bank 2024', detail: 'Up from 53% in 2015' }
    ])
    + '<div class="card"><h2>Population 2015–2024 (millions)</h2>'
    + lineChart(POPULATION_SERIES.map((p) => ({ x: String(p.year), y: p.pop })), { title: 'Population 2015 to 2024', unit: 'm', min: 240 })
    + '<p class="src">Source: World Bank WDI (SP.POP.TOTL). The 2024 figure uses BPS revised mid-year estimates carried by the World Bank series.</p></div>'
    + '<div class="card"><h2>Population in detail</h2>' + factTable(POPULATION_FACTS, ['Measure', 'Value', 'Source']) + '</div>'
    + note('What this means: Indonesia adds roughly 2.5 million people a year. Two in three Indonesians are of working age (15–64), a demographic dividend that lasts until about 2040 — if jobs keep pace. Java remains by far the densest island: 56% of people on 7% of the land.');
}

export function viewEconomy() {
  return pageHead('Economy', 'The largest economy in Southeast Asia: size, growth, trade and the sectors behind it.')
    + kpiCards([
      { label: 'GDP 2024', value: '$1.40tn', sub: 'World Bank', detail: '16th largest economy' },
      { label: 'Real growth 2024', value: '5.03%', sub: 'BPS', detail: '5th straight year near 5%' },
      { label: 'GDP per capita', value: '$4,925', sub: 'World Bank 2024', detail: '$17,562 at PPP' },
      { label: 'Inflation 2024', value: '1.57%', sub: 'BPS', detail: 'Lowest in two decades' }
    ])
    + '<div class="card"><h2>GDP 2015–2024 (US$ trillions)</h2>'
    + lineChart(GDP_SERIES.map((p) => ({ x: String(p.year), y: p.gdp })), { title: 'GDP 2015 to 2024', unit: '$tn' })
    + '<p class="src">Source: World Bank WDI (NY.GDP.MKTP.CD). The 2020 dip is the pandemic recession; growth resumed in 2021.</p></div>'
    + '<div class="card"><h2>What makes up GDP — share by sector, 2024</h2>'
    + barChart(SECTORS.map((s) => ({ label: s.sector, value: s.share, note: s.note })), { title: 'GDP by sector 2024', unit: '%', foot: 'Shares of GDP, 2024, BPS. Rounded; sums to 100%.' })
    + '</div>'
    + '<div class="card"><h2>Economy in detail</h2>' + factTable(ECONOMY_FACTS, ['Measure', 'Value', 'Source']) + '</div>'
    + note('What this means: growth near 5% a year has held since 2022, powered by household spending and coal and nickel exports. The trade surplus of $31.0bn in 2024 was the fifth in a row. The watch item is GDP per capita — $4,925 is still a quarter of Malaysia’s and a nineteenth of Singapore’s.');
}

export function viewHealth() {
  return pageHead('Health', 'How long Indonesians live, how many children survive, and what the health system spends.')
    + kpiCards([
      { label: 'Life expectancy', value: '72.0 yrs', sub: 'World Bank 2023', detail: 'Women 74.1 · Men 70.0' },
      { label: 'Infant mortality', value: '15.3', sub: 'per 1,000 births · 2023', detail: 'Down from 27 in 2000' },
      { label: 'Stunting, under-5s', value: '21.5%', sub: 'Nutrition Survey 2023', detail: 'Target: 14% by 2024' },
      { label: 'Health spending', value: '3.7%', sub: 'of GDP · 2022', detail: 'Below the regional average' }
    ])
    + '<div class="card"><h2>Health in detail</h2>' + factTable(HEALTH_FACTS, ['Measure', 'Value', 'Source']) + '</div>'
    + note('What this means: life expectancy has risen by about 4 years since 2000, and child survival has improved fast. The remaining gaps are maternal deaths (173 per 100,000 births, WHO 2020 — high for the region) and stunting: one in five children under five is too short for their age. Public health insurance (BPJS Kesehatan) now covers over 95% of residents.');
}

export function viewEducation() {
  return pageHead('Education', 'Literacy, schooling and learning outcomes — from primary classrooms to university.')
    + kpiCards([
      { label: 'Adult literacy', value: '96.0%', sub: 'BPS 2023', detail: 'Youth literacy 99.7%' },
      { label: 'Mean schooling', value: '9.0 yrs', sub: 'BPS 2023', detail: 'Compulsory: 9 years' },
      { label: 'Tertiary enrolment', value: '36.4%', sub: 'UNESCO 2022', detail: 'Gross enrolment ratio' },
      { label: 'PISA maths 2022', value: '366', sub: 'OECD', detail: 'OECD average 472' }
    ])
    + '<div class="card"><h2>Education in detail</h2>' + factTable(EDUCATION_FACTS, ['Measure', 'Value', 'Source']) + '</div>'
    + note('What this means: nearly every Indonesian can now read, and nearly every child finishes primary school. The weak spot is learning quality: 15-year-olds score about 100 points below the OECD average in maths and reading, roughly two school years behind. Tertiary enrolment has doubled in a decade but still trails Malaysia (43%) and Thailand (44%).');
}

export function viewProvinces() {
  const rows = PROVINCES.map((p) => ({ ...p, density: Math.round((p.pop * 1000000) / p.area) }));
  return pageHead('Provinces', 'The 15 largest of Indonesia’s 38 provinces by population — search, sort, and compare density.')
    + '<div class="card"><div class="controls"><label>Search provinces <input id="prov-search" type="search" placeholder="Type a province or capital…" aria-label="Search provinces"></label>'
    + '<label>Sort by <select id="prov-sort" aria-label="Sort provinces"><option value="pop">Population (largest first)</option><option value="name">Name (A–Z)</option><option value="density">Density (highest first)</option></select></label></div>'
    + '<table class="facts" id="prov-table"><thead><tr><th>Province</th><th>Capital</th><th>Population</th><th>Area (km²)</th><th>Density (/km²)</th></tr></thead><tbody>'
    + rows.map((r) => `<tr data-name="${r.name.toLowerCase()} ${r.capital.toLowerCase()}"><td>${r.name}</td><td>${r.capital}</td><td class="num">${r.pop.toFixed(1)}m</td><td class="num">${r.area.toLocaleString('en-US')}</td><td class="num">${r.density.toLocaleString('en-US')}</td></tr>`).join('')
    + '</tbody></table><p class="src">Source: BPS mid-year population estimates 2024; area from BPS provincial profiles. Jakarta is the densest province by far — about 16,000 people per km² — while Papua is the sparsest, about 13 per km².</p></div>'
    + note('What this means: three provinces on Java — West, East and Central Java — hold 129 million people, 46% of the country. The new capital, Nusantara, is being built in East Kalimantan, a province of just 4.0 million people, to spread growth beyond Java.');
}

export function viewCompare() {
  return pageHead('Compare with neighbours', 'Indonesia next to the five other large economies of Southeast Asia — same measures, same year, same source.')
    + '<div class="card"><div class="controls"><label>Rank by <select id="cmp-sort" aria-label="Rank countries by"><option value="pop">Population</option><option value="gdp">GDP</option><option value="gdppc">GDP per capita</option><option value="life">Life expectancy</option></select></label></div>'
    + '<table class="facts" id="cmp-table"><thead><tr><th>Country</th><th>Population</th><th>GDP</th><th>GDP per capita</th><th>Life expectancy</th><th>Poverty rate</th></tr></thead><tbody>'
    + COMPARE.map((c) => `<tr data-pop="${c.pop}" data-gdp="${c.gdp}" data-gdppc="${c.gdppc}" data-life="${c.life}"><td><strong>${c.country}</strong></td><td class="num">${c.pop}m</td><td class="num">$${c.gdp.toFixed(2)}tn</td><td class="num">$${c.gdppc.toLocaleString('en-US')}</td><td class="num">${c.life} yrs</td><td class="num">${c.poverty === null ? 'n/a' : c.poverty + '%'}</td></tr>`).join('')
    + '</tbody></table><p class="src">Source: World Bank WDI 2024 (life expectancy 2023). Poverty is each country’s national poverty rate, latest figure; Singapore does not publish a national poverty line.</p></div>'
    + '<div class="card"><h2>GDP per capita (US$, 2024)</h2>'
    + barChart(COMPARE.map((c) => ({ label: c.country, value: c.gdppc, note: '' })), { title: 'GDP per capita by country 2024', unit: '', foot: 'World Bank 2024. Singapore’s $92,840 is off the scale of its neighbours — the bar is drawn to scale.' })
    + '</div>'
    + note('What this means: Indonesia is the region’s biggest economy and its biggest population, but its income per person ($4,925) sits in the middle of the pack — ahead of Vietnam and the Philippines, behind Thailand and Malaysia, and far behind Singapore. Life expectancy follows the same order almost exactly.');
}

export function viewSources() {
  return pageHead('Sources & method', 'Where every number on this site comes from, and how to check it.')
    + '<div class="card"><table class="facts"><thead><tr><th>Publisher</th><th>What it covers here</th><th>Years</th></tr></thead><tbody>'
    + SOURCES.map((s) => `<tr><td><strong>${s.org}</strong><br><span class="src">${s.url}</span></td><td>${s.covers}</td><td class="num">${s.year}</td></tr>`).join('')
    + '</tbody></table></div>'
    + '<div class="card"><h2>Method</h2><ul class="method">'
    + '<li>Figures are shown exactly as published; nothing is estimated by this site except the density column on the Provinces page, which divides BPS population by BPS area.</li>'
    + '<li>Where two publishers disagree, the page says which one is used — for example, population uses the World Bank series, which carries BPS revised estimates.</li>'
    + '<li>Years are the reference year of the figure, not the year it was published.</li>'
    + '<li>This site stores no data about visitors and makes no network request: every figure is in its own files.</li>'
    + '</ul></div>'
    + note('Found a figure that looks wrong? Every page names its source and year, so any number can be checked against the publisher’s own release. Corrections are welcome — the site is updated when a publisher revises a series.');
}

export const VIEWS = {
  '': viewOverview, overview: viewOverview, population: viewPopulation, economy: viewEconomy,
  health: viewHealth, education: viewEducation, provinces: viewProvinces, compare: viewCompare,
  sources: viewSources
};
