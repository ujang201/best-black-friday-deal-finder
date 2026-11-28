// DealHound — the app shell: state, search, filters, sorting and routing.
// The deals live in data.js; the HTML lives in views.js; this file wires
// the controls to the page and keeps the list in sync with the URL hash.
import { CATEGORIES, DEALS, CHECKED_AT, CHECKED_NOTE, categoryLabel, discountOf, dealById } from './data.js';
import { dealListHtml, dealPageHtml, notFoundHtml, statsHtml } from './views.js';

const root = document.getElementById('app');
const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
const storeSelect = document.getElementById('store');
const discountSelect = document.getElementById('discount');
const sortSelect = document.getElementById('sort');
const countEl = document.getElementById('count');
const checkedEl = document.getElementById('checked');

const state = { q: '', category: 'all', store: 'all', minDiscount: 0, sort: 'discount' };

function fillSelects() {
  for (const c of CATEGORIES) {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = c.label;
    categorySelect.appendChild(opt);
  }
  const stores = [...new Set(DEALS.map((d) => d.store))].sort();
  for (const s of stores) {
    const opt = document.createElement('option');
    opt.value = s;
    opt.textContent = s;
    storeSelect.appendChild(opt);
  }
}

function applyFilters() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== 'all' && d.category !== state.category) return false;
    if (state.store !== 'all' && d.store !== state.store) return false;
    if (discountOf(d) < state.minDiscount) return false;
    if (q && !(d.name.toLowerCase().includes(q) || d.store.toLowerCase().includes(q))) return false;
    return true;
  });
  const byDiscount = (a, b) => discountOf(b) - discountOf(a) || a.sale - b.sale;
  const bySavings = (a, b) => (b.usual - b.sale) - (a.usual - a.sale);
  const byPriceLow = (a, b) => a.sale - b.sale;
  const byPriceHigh = (a, b) => b.sale - a.sale;
  if (state.sort === 'discount') list = [...list].sort(byDiscount);
  else if (state.sort === 'savings') list = [...list].sort(bySavings);
  else if (state.sort === 'price-low') list = [...list].sort(byPriceLow);
  else if (state.sort === 'price-high') list = [...list].sort(byPriceHigh);
  return list;
}

function renderHome() {
  const list = applyFilters();
  countEl.textContent =
    list.length + ' of ' + DEALS.length + ' deals · sorted by ' + sortSelect.selectedOptions[0].textContent.toLowerCase();
  root.innerHTML = statsHtml(DEALS) + dealListHtml(list);
}

function render() {
  const hash = window.location.hash || '#/';
  if (hash.startsWith('#/deal/')) {
    const id = decodeURIComponent(hash.slice('#/deal/'.length));
    const deal = dealById(id);
    countEl.textContent = deal ? categoryLabel(deal.category) + ' · ' + deal.store : 'Deal not found';
    document.title = deal ? deal.name + ' — DealHound' : 'Deal not found — DealHound';
    root.innerHTML = deal ? dealPageHtml(deal) : notFoundHtml(id);
    window.scrollTo(0, 0);
    return;
  }
  document.title = 'DealHound — Real Black Friday Deals, Checked Today';
  renderHome();
}

function bind() {
  searchInput.addEventListener('input', () => {
    state.q = searchInput.value;
    renderHome();
  });
  categorySelect.addEventListener('change', () => {
    state.category = categorySelect.value;
    renderHome();
  });
  storeSelect.addEventListener('change', () => {
    state.store = storeSelect.value;
    renderHome();
  });
  discountSelect.addEventListener('change', () => {
    state.minDiscount = Number(discountSelect.value);
    renderHome();
  });
  sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    renderHome();
  });
  window.addEventListener('hashchange', render);
}

checkedEl.textContent = CHECKED_NOTE;
document.getElementById('checked-at').textContent = 'Prices checked ' + CHECKED_AT + '.';
fillSelects();
bind();
render();
