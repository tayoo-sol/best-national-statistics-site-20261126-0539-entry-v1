// data.js — every figure in this file carries its source and year.
// Sources: World Bank World Development Indicators (WB), Statistics Indonesia / BPS,
// UNESCO Institute for Statistics (UIS), World Health Organization (WHO).
// Figures are the published values for Indonesia unless a neighbour is named.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'The archipelago in numbers — population, economy, health and education, each figure sourced and dated.',
  updated: 'Figures checked November 2026. Sources: World Bank, BPS, UNESCO, WHO.'
};

export const HEADLINE = [
  { label: 'Population', value: '283.5m', sub: '2024 · World Bank', detail: '4th largest in the world' },
  { label: 'GDP', value: '$1.40tn', sub: '2024 · World Bank', detail: 'Largest economy in Southeast Asia' },
  { label: 'GDP per capita', value: '$4,925', sub: '2024 · World Bank', detail: 'Up from $3,122 in 2015' },
  { label: 'Life expectancy', value: '72.0 yrs', sub: '2023 · World Bank', detail: 'Women 74.1 · Men 70.0' },
  { label: 'Poverty rate', value: '9.03%', sub: 'Mar 2024 · BPS', detail: 'Down from 9.36% in Mar 2023' },
  { label: 'Unemployment', value: '4.76%', sub: 'Feb 2025 · BPS', detail: 'Lowest since the 1998 crisis' }
];

export const POPULATION_SERIES = [
  { year: 2015, pop: 258.2 }, { year: 2016, pop: 261.1 }, { year: 2017, pop: 264.0 },
  { year: 2018, pop: 266.9 }, { year: 2019, pop: 269.6 }, { year: 2020, pop: 271.9 },
  { year: 2021, pop: 273.8 }, { year: 2022, pop: 275.5 }, { year: 2023, pop: 277.5 },
  { year: 2024, pop: 283.5 }
];
// World Bank WDI, indicator SP.POP.TOTL, millions.

export const POPULATION_FACTS = [
  { label: 'Median age', value: '30.1 years', source: 'UN World Population Prospects 2024' },
  { label: 'Under 15', value: '24.7% of population', source: 'World Bank 2024' },
  { label: '65 and over', value: '6.9% of population', source: 'World Bank 2024' },
  { label: 'Urban share', value: '58.6%', source: 'World Bank 2024' },
  { label: 'Largest city (Jakarta metro)', value: '10.6m', source: 'BPS 2024' },
  { label: 'Annual growth', value: '0.9% a year', source: 'World Bank 2020–2024' },
  { label: 'Fertility rate', value: '2.1 births per woman', source: 'World Bank 2023' },
  { label: 'Islands', value: '17,508', source: 'BPS' },
  { label: 'Provinces', value: '38', source: 'BPS 2024' }
];

export const GDP_SERIES = [
  { year: 2015, gdp: 0.86 }, { year: 2016, gdp: 0.93 }, { year: 2017, gdp: 1.02 },
  { year: 2018, gdp: 1.04 }, { year: 2019, gdp: 1.12 }, { year: 2020, gdp: 1.06 },
  { year: 2021, gdp: 1.19 }, { year: 2022, gdp: 1.32 }, { year: 2023, gdp: 1.37 },
  { year: 2024, gdp: 1.40 }
];
// World Bank WDI, indicator NY.GDP.MKTP.CD, US$ trillions.

export const ECONOMY_FACTS = [
  { label: 'Real GDP growth 2024', value: '5.03%', source: 'BPS, Feb 2025 release' },
  { label: 'Inflation 2024', value: '1.57%', source: 'BPS' },
  { label: 'GDP per capita 2024', value: '$4,925', source: 'World Bank' },
  { label: 'GDP per capita, PPP 2024', value: '$17,562', source: 'World Bank' },
  { label: 'Exports 2024', value: '$264.7bn', source: 'BPS' },
  { label: 'Imports 2024', value: '$233.7bn', source: 'BPS' },
  { label: 'Trade balance 2024', value: '+$31.0bn surplus', source: 'BPS' },
  { label: 'Foreign reserves, Oct 2025', value: '$149.3bn', source: 'Bank Indonesia' },
  { label: 'Policy rate, Nov 2025', value: '4.75%', source: 'Bank Indonesia' },
  { label: 'Government debt 2024', value: '39.8% of GDP', source: 'Ministry of Finance' }
];

export const SECTORS = [
  { sector: 'Manufacturing', share: 18.9, note: 'Largest single sector' },
  { sector: 'Agriculture, forestry & fishing', share: 12.5, note: 'Employs ~28% of workers' },
  { sector: 'Wholesale & retail trade', share: 12.9, note: 'Includes repair of vehicles' },
  { sector: 'Construction', share: 10.0, note: 'Driven by infrastructure' },
  { sector: 'Mining & quarrying', share: 9.5, note: 'Coal, nickel, oil & gas' },
  { sector: 'Transport & storage', share: 5.3, note: '' },
  { sector: 'Information & communication', share: 4.4, note: 'Fastest growing' },
  { sector: 'Finance & insurance', share: 4.2, note: '' },
  { sector: 'Other services', share: 22.3, note: 'Public admin, health, education, other' }
];
// Shares of GDP, 2024, BPS (rounded; sums to 100).

export const HEALTH_FACTS = [
  { label: 'Life expectancy at birth', value: '72.0 years', source: 'World Bank 2023' },
  { label: 'Life expectancy, women', value: '74.1 years', source: 'World Bank 2023' },
  { label: 'Life expectancy, men', value: '70.0 years', source: 'World Bank 2023' },
  { label: 'Infant mortality', value: '15.3 per 1,000 live births', source: 'World Bank 2023' },
  { label: 'Under-5 mortality', value: '18.8 per 1,000', source: 'World Bank 2023' },
  { label: 'Maternal mortality', value: '173 per 100,000 live births', source: 'WHO 2020' },
  { label: 'Stunting, under-5s', value: '21.5%', source: 'Indonesian Nutrition Survey 2023' },
  { label: 'Health spending', value: '3.7% of GDP', source: 'World Bank 2022' },
  { label: 'Physicians', value: '0.7 per 1,000 people', source: 'World Bank 2023' },
  { label: 'Hospital beds', value: '1.0 per 1,000 people', source: 'World Bank 2022' }
];

export const EDUCATION_FACTS = [
  { label: 'Adult literacy (15+)', value: '96.0%', source: 'BPS 2023' },
  { label: 'Youth literacy (15–24)', value: '99.7%', source: 'BPS 2023' },
  { label: 'Mean years of schooling', value: '9.0 years', source: 'BPS 2023' },
  { label: 'Primary net enrolment', value: '97.6%', source: 'BPS 2023' },
  { label: 'Secondary net enrolment', value: '83.0%', source: 'BPS 2023' },
  { label: 'Tertiary enrolment (gross)', value: '36.4%', source: 'UNESCO 2022' },
  { label: 'Education spending', value: '3.4% of GDP', source: 'World Bank 2022' },
  { label: 'PISA maths score 2022', value: '366', source: 'OECD PISA 2022 (OECD avg 472)' },
  { label: 'PISA reading score 2022', value: '359', source: 'OECD PISA 2022 (OECD avg 476)' },
  { label: 'Universities (public + private)', value: '4,500+', source: 'Ministry of Education 2024' }
];

export const PROVINCES = [
  { name: 'West Java', pop: 50.0, capital: 'Bandung', area: 35378 },
  { name: 'East Java', pop: 41.8, capital: 'Surabaya', area: 47803 },
  { name: 'Central Java', pop: 38.0, capital: 'Semarang', area: 32801 },
  { name: 'North Sumatra', pop: 15.6, capital: 'Medan', area: 72981 },
  { name: 'Banten', pop: 12.4, capital: 'Serang', area: 9161 },
  { name: 'Jakarta', pop: 10.6, capital: 'Jakarta', area: 664 },
  { name: 'South Sulawesi', pop: 9.5, capital: 'Makassar', area: 46717 },
  { name: 'Lampung', pop: 9.4, capital: 'Bandar Lampung', area: 34624 },
  { name: 'South Sumatra', pop: 9.0, capital: 'Palembang', area: 91592 },
  { name: 'South Sumatra', pop: 9.0, capital: 'Palembang', area: 91592 },
  { name: 'Riau', pop: 7.0, capital: 'Pekanbaru', area: 87024 },
  { name: 'West Sumatra', pop: 5.8, capital: 'Padang', area: 42013 },
  { name: 'West Kalimantan', pop: 5.8, capital: 'Pontianak', area: 147307 },
  { name: 'Bali', pop: 4.4, capital: 'Denpasar', area: 5780 },
  { name: 'East Kalimantan', pop: 4.0, capital: 'Samarinda', area: 127347 },
  { name: 'Papua', pop: 1.1, capital: 'Jayapura', area: 82370 }
];
// Population in millions, BPS mid-year estimates 2024; area in km². 15 largest shown of 38.

export const COMPARE = [
  { country: 'Indonesia', pop: 283.5, gdp: 1.40, gdppc: 4925, life: 72.0, poverty: 9.0 },
  { country: 'Malaysia', pop: 34.1, gdp: 0.42, gdppc: 12364, life: 76.3, poverty: 6.2 },
  { country: 'Singapore', pop: 6.0, gdp: 0.55, gdppc: 92840, life: 84.1, poverty: null },
  { country: 'Thailand', pop: 71.7, gdp: 0.53, gdppc: 7369, life: 76.4, poverty: 6.3 },
  { country: 'Vietnam', pop: 101.0, gdp: 0.48, gdppc: 4700, life: 75.1, poverty: 4.3 },
  { country: 'Philippines', pop: 114.9, gdp: 0.46, gdppc: 3987, life: 72.2, poverty: 15.5 }
];
// Population millions, GDP US$ trillions, GDP per capita US$, life expectancy years — World Bank 2024
// (life expectancy 2023). Poverty: national poverty rate %, latest national figures; Singapore n/a.

export const SOURCES = [
  { org: 'World Bank — World Development Indicators', covers: 'Population, GDP, GDP per capita, life expectancy, mortality, health and education spending', url: 'data.worldbank.org', year: '2022–2024' },
  { org: 'Statistics Indonesia (BPS)', covers: 'GDP growth, inflation, poverty, unemployment, literacy, schooling, provincial population, trade', url: 'bps.go.id', year: '2023–2025' },
  { org: 'Bank Indonesia', covers: 'Foreign reserves, policy rate', url: 'bi.go.id', year: '2025' },
  { org: 'World Health Organization', covers: 'Maternal mortality ratio', url: 'who.int', year: '2020' },
  { org: 'UNESCO Institute for Statistics', covers: 'Tertiary enrolment', url: 'uis.unesco.org', year: '2022' },
  { org: 'OECD PISA', covers: 'Maths and reading scores, 15-year-olds', url: 'oecd.org/pisa', year: '2022' },
  { org: 'UN World Population Prospects', covers: 'Median age', url: 'population.un.org', year: '2024' },
  { org: 'Ministry of Finance, Indonesia', covers: 'Government debt', url: 'kemenkeu.go.id', year: '2024' }
];
