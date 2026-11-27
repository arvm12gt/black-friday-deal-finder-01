// filters.js — how Deal Lantern narrows and orders the deals.
//
// One clear job: take the deal list and a filter state, return the deals to
// show, in order. Nothing here touches the page; views.js does the drawing.

import { discountPct } from './deals.js';

export const VERDICT_RANK = { 'new-low': 0, strong: 1, good: 2 };

export function defaultFilters() {
  return { query: '', category: 'all', store: 'all', minDiscount: 0, sort: 'verdict' };
}

export function applyFilters(deals, f) {
  const q = f.query.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (f.category !== 'all' && d.category !== f.category) return false;
    if (f.store !== 'all' && d.store !== f.store) return false;
    if (discountPct(d) < f.minDiscount) return false;
    if (q && !(d.name.toLowerCase().includes(q) || d.store.toLowerCase().includes(q))) return false;
    return true;
  });
  const by = {
    verdict: (a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountPct(b) - discountPct(a),
    discount: (a, b) => discountPct(b) - discountPct(a) || b.was - a.was,
    saving: (a, b) => (b.was - b.sale) - (a.was - a.sale),
    priceLow: (a, b) => a.sale - b.sale,
    priceHigh: (a, b) => b.sale - a.sale,
  }[f.sort] || ((a, b) => 0);
  return out.slice().sort(by);
}

export function countByCategory(deals) {
  const counts = { all: deals.length };
  for (const d of deals) counts[d.category] = (counts[d.category] || 0) + 1;
  return counts;
}

export function storeList(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}
