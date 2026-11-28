// DealHound: the board and one page per deal, on hash routes. The deals live in
// data.js, so the site needs no network to show them; each deal links out to
// its store. Filters re-render the list in place; the count line updates too.
//
//   #/            the board, with search + category/store/discount filters
//   #/deal/<id>   one deal, with its verdict and check time
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { CATEGORIES, STORES, deals } from './data.js';
import { deal, list, missing, rows } from './views.js';

const app = document.getElementById('app');
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);

function applyFilters() {
  const q = document.getElementById('q').value.trim().toLowerCase();
  const cat = document.getElementById('cat').value;
  const store = document.getElementById('store').value;
  const minOff = Number(document.getElementById('minoff').value);
  const sort = document.getElementById('sort').value;
  const newLowOnly = document.getElementById('newlow').checked;
  let shown = deals.filter(
    (d) =>
      (q === '' || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) &&
      (cat === '' || d.category === cat) &&
      (store === '' || d.store === store) &&
      percentOff(d) >= minOff &&
      (!newLowOnly || d.verdict === 'new-low'),
  );
  if (sort === 'off') shown = [...shown].sort((a, b) => percentOff(b) - percentOff(a) || a.price - b.price);
  else if (sort === 'save') shown = [...shown].sort((a, b) => b.was - b.price - (a.was - a.price));
  else if (sort === 'price-asc') shown = [...shown].sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') shown = [...shown].sort((a, b) => b.price - a.price);
  const listEl = app.querySelector('.deals');
  if (listEl) listEl.innerHTML = rows(shown);
  const count = document.getElementById('count');
  if (count) count.textContent = `Showing ${shown.length} of ${deals.length} deals.`;
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | DealHound`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = 'DealHound — Real Black Friday deals, checked Nov 28, 2026';
    const sorted = [...deals].sort((a, b) => percentOff(b) - percentOff(a) || a.price - b.price);
    app.innerHTML = list(sorted, deals.length, { categories: CATEGORIES, stores: STORES });
    for (const id of ['q', 'cat', 'store', 'minoff', 'sort', 'newlow']) {
      const el = document.getElementById(id);
      el.addEventListener(id === 'q' ? 'input' : 'change', applyFilters);
    }
    applyFilters();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
