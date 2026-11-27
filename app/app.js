// app.js — Deal Lantern's wiring.
//
// One clear job: own the page state (filters, route), listen to the controls,
// and ask views.js to draw. The deal data lives in deals.js, the narrowing
// in filters.js, the drawing in views.js.

import { CATEGORIES, CHECKED_ON, DEALS, discountPct } from './deals.js';
import { applyFilters, countByCategory, defaultFilters, storeList } from './filters.js';
import { categoryLabel, dealCard, dealDetail, emptyState } from './views.js';

const grid = document.getElementById('grid');
const countEl = document.getElementById('count');
const searchEl = document.getElementById('search');
const categoryEl = document.getElementById('category');
const storeEl = document.getElementById('store');
const discountEl = document.getElementById('discount');
const sortEl = document.getElementById('sort');
const detailEl = document.getElementById('detail');
const listEl = document.getElementById('list');
const newLowEl = document.getElementById('stat-newlow');
const biggestEl = document.getElementById('stat-biggest');
const totalEl = document.getElementById('stat-total');

const filters = defaultFilters();

function fillControls() {
  const counts = countByCategory(DEALS);
  categoryEl.innerHTML = `<option value="all">All categories (${counts.all})</option>` +
    CATEGORIES.map((c) => `<option value="${c.id}">${c.label} (${counts[c.id] || 0})</option>`).join('');
  storeEl.innerHTML = '<option value="all">All stores</option>' +
    storeList(DEALS).map((s) => `<option value="${s}">${s}</option>`).join('');
  totalEl.textContent = DEALS.length;
  newLowEl.textContent = DEALS.filter((d) => d.verdict === 'new-low').length;
  biggestEl.textContent = '−' + Math.max(...DEALS.map(discountPct)) + '%';
}

function renderList() {
  const shown = applyFilters(DEALS, filters);
  grid.innerHTML = shown.length ? shown.map(dealCard).join('') : emptyState();
  countEl.textContent = shown.length === DEALS.length
    ? `${shown.length} deals`
    : `${shown.length} of ${DEALS.length} deals`;
  detailEl.hidden = true;
  listEl.hidden = false;
  document.title = 'Deal Lantern — Black Friday 2026, checked live';
}

function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) { renderList(); return; }
  detailEl.innerHTML = dealDetail(deal, DEALS);
  detailEl.hidden = false;
  listEl.hidden = true;
  document.title = `${deal.name} — Deal Lantern`;
  window.scrollTo(0, 0);
}

function route() {
  const deal = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (deal) { renderDetail(deal[1]); return; }
  const cat = location.hash.match(/^#\/category\/([\w-]+)$/);
  if (cat && (cat[1] === 'all' || CATEGORIES.some((c) => c.id === cat[1]))) {
    filters.category = cat[1];
    categoryEl.value = cat[1];
  }
  renderList();
}

searchEl.addEventListener('input', () => { filters.query = searchEl.value; renderList(); });
categoryEl.addEventListener('change', () => { filters.category = categoryEl.value; renderList(); });
storeEl.addEventListener('change', () => { filters.store = storeEl.value; renderList(); });
discountEl.addEventListener('change', () => { filters.minDiscount = Number(discountEl.value); renderList(); });
sortEl.addEventListener('change', () => { filters.sort = sortEl.value; renderList(); });
window.addEventListener('hashchange', route);

document.getElementById('checked-on').textContent = CHECKED_ON;
fillControls();
route();
