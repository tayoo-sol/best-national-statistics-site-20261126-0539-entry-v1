// main.js — hash router plus the two interactive controls (province search/sort,
// compare ranking). No network, no storage: everything renders from data.js.

import { VIEWS } from './views.js';

const NAV = [
  ['#/overview', 'Overview'], ['#/population', 'Population'], ['#/economy', 'Economy'],
  ['#/health', 'Health'], ['#/education', 'Education'], ['#/provinces', 'Provinces'],
  ['#/compare', 'Compare'], ['#/sources', 'Sources']
];

function render() {
  const route = location.hash.replace(/^#\/?/, '').split('?')[0];
  const view = VIEWS[route] || VIEWS[''];
  document.getElementById('view').innerHTML = view();
  document.querySelectorAll('#nav a').forEach((a) => {
    const key = a.getAttribute('href').replace(/^#\/?/, '');
    a.classList.toggle('active', key === route || (key === 'overview' && route === ''));
    a.setAttribute('aria-current', key === route || (key === 'overview' && route === '') ? 'page' : 'false');
  });
  document.title = 'Indonesia in Numbers — ' + (NAV.find(([h]) => h.replace(/^#\/?/, '') === route)?.[1] || 'Overview');
  window.scrollTo(0, 0);
  wireControls();
}

// Province search + sort: filters rows by name/capital, reorders by the chosen key.
function wireControls() {
  const search = document.getElementById('prov-search');
  const sort = document.getElementById('prov-sort');
  if (search && sort) {
    const table = document.getElementById('prov-table');
    const body = table.querySelector('tbody');
    const rows = [...body.querySelectorAll('tr')];
    const apply = () => {
      const q = search.value.trim().toLowerCase();
      const key = sort.value;
      const shown = rows.filter((r) => !q || r.dataset.name.includes(q));
      shown.sort((a, b) => {
        if (key === 'name') return a.cells[0].textContent.localeCompare(b.cells[0].textContent);
        if (key === 'density') return num(b.cells[4]) - num(a.cells[4]);
        return num(b.cells[2]) - num(a.cells[2]);
      });
      body.replaceChildren(...shown);
      const empty = document.getElementById('prov-empty');
      if (empty) empty.remove();
      if (shown.length === 0) {
        const p = document.createElement('p');
        p.id = 'prov-empty';
        p.className = 'note';
        p.textContent = 'No province matches "' + search.value.trim() + '". Try another name.';
        table.after(p);
      }
    };
    search.addEventListener('input', apply);
    sort.addEventListener('change', apply);
  }
  const cmp = document.getElementById('cmp-sort');
  if (cmp) {
    const body = document.getElementById('cmp-table').querySelector('tbody');
    const rows = [...body.querySelectorAll('tr')];
    cmp.addEventListener('change', () => {
      const key = 'data-' + cmp.value;
      rows.sort((a, b) => Number(b.dataset[key.replace('data-', '')] ?? b.getAttribute(key)) - Number(a.dataset[key.replace('data-', '')] ?? a.getAttribute(key)));
      body.replaceChildren(...rows);
    });
  }
}

function num(cell) {
  return parseFloat(cell.textContent.replace(/[^0-9.]/g, '')) || 0;
}

document.getElementById('nav').innerHTML = NAV.map(([h, label]) => `<a href="${h}">${label}</a>`).join('');
window.addEventListener('hashchange', render);
render();
