// views.js — how Deal Lantern draws itself.
//
// One clear job: turn deals and state into HTML strings. Nothing here reads
// the filters or touches the network; app.js owns state and wiring.

import { CATEGORIES, CHECKED_ON, discountPct, money, savedAmount } from './deals.js';

const VERDICT_LABEL = { 'new-low': 'NEW LOW', strong: 'STRONG DEAL', good: 'GOOD DEAL' };

const CATEGORY_GLYPH = {
  audio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="2.5" y="13" width="4.5" height="7" rx="2"/><rect x="17" y="13" width="4.5" height="7" rx="2"/></svg>',
  apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v10M8.5 10.5h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  tv: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 21h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  laptop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4.5" width="16" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2.5 18.5h19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 11.5 12 4l8.5 7.5V20a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  gaming: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8h10a5 5 0 0 1 4.5 7.2l-.8 1.6a2.4 2.4 0 0 1-4 0l-.5-.9H7.8l-.5.9a2.4 2.4 0 0 1-4 0l-.8-1.6A5 5 0 0 1 7 8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 11v3M6.5 12.5h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
};

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function categoryLabel(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.label : id;
}

export function dealCard(d) {
  const pct = discountPct(d);
  const saved = savedAmount(d);
  const per = d.per === 'month' ? '/mo' : '';
  const also = (d.alsoAt || [])
    .map((a) => `<span class="also">Also at ${esc(a.store)}: <b>${money(a.price)}</b> (${esc(a.date)})</span>`)
    .join('');
  return `<article class="card" data-id="${esc(d.id)}">
    <div class="card-top">
      <span class="glyph" title="${esc(categoryLabel(d.category))}">${CATEGORY_GLYPH[d.category] || ''}</span>
      <span class="store">${esc(d.store)}</span>
      <span class="verdict verdict-${esc(d.verdict)}">${VERDICT_LABEL[d.verdict]}</span>
    </div>
    <h3><a href="#/deal/${esc(d.id)}">${esc(d.name)}</a></h3>
    <p class="prices"><span class="sale">${money(d.sale)}${per}</span>
      <span class="was">${money(d.was)}${per}</span>
      <span class="off">−${pct}% · save ${money(saved)}${per === '/mo' ? '/mo' : ''}</span></p>
    <p class="note">${esc(d.verdictNote)}</p>
    ${also}
    <p class="meta">Checked ${esc(CHECKED_ON)} · Source: ${esc(d.source)}, ${esc(d.sourceDate)}</p>
    <p class="actions"><a class="buy" href="${esc(d.link)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
    <a class="detail" href="#/deal/${esc(d.id)}">Why this deal →</a></p>
  </article>`;
}

export function dealDetail(d, all) {
  const pct = discountPct(d);
  const saved = savedAmount(d);
  const per = d.per === 'month' ? '/mo' : '';
  const rows = (d.alsoAt || [])
    .map((a) => `<tr><td>${esc(a.store)}</td><td>${money(a.price)}</td><td>${esc(a.date)}</td><td>${a.price > d.sale ? money(a.price - d.sale) + ' more' : a.price < d.sale ? money(d.sale - a.price) + ' less' : 'Same price'}</td></tr>`)
    .join('');
  const compare = rows
    ? `<h3>Same product, other stores</h3>
       <table class="compare"><thead><tr><th>Store</th><th>Price</th><th>Checked</th><th>Difference</th></tr></thead>
       <tbody><tr class="best"><td>${esc(d.store)} ★ best here</td><td>${money(d.sale)}</td><td>${esc(CHECKED_ON)}</td><td>—</td></tr>${rows}</tbody></table>`
    : `<p class="note">No other store tracked this product at a lower price this week.</p>`;
  const siblings = all.filter((x) => x.category === d.category && x.id !== d.id).slice(0, 4);
  const more = siblings.length
    ? `<h3>More in ${esc(categoryLabel(d.category))}</h3><div class="grid">${siblings.map(dealCard).join('')}</div>`
    : '';
  return `<div class="detail">
    <p class="back"><a href="#/">← All deals</a></p>
    <div class="card detail-card">
      <div class="card-top">
        <span class="glyph">${CATEGORY_GLYPH[d.category] || ''}</span>
        <span class="store">${esc(d.store)}</span>
        <span class="verdict verdict-${esc(d.verdict)}">${VERDICT_LABEL[d.verdict]}</span>
      </div>
      <h2>${esc(d.name)}</h2>
      <p class="prices big"><span class="sale">${money(d.sale)}${per}</span>
        <span class="was">${money(d.was)}${per}</span>
        <span class="off">−${pct}% · save ${money(saved)}${per === '/mo' ? '/mo' : ''}</span></p>
      <p class="note">${esc(d.verdictNote)}</p>
      <p class="meta">Checked ${esc(CHECKED_ON)} · Source: ${esc(d.source)}, ${esc(d.sourceDate)}</p>
      <p class="actions"><a class="buy" href="${esc(d.link)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a></p>
    </div>
    ${compare}
    <h3>How we checked it</h3>
    <p class="note">The price above was read from ${esc(d.source)} (${esc(d.sourceDate)}) on ${esc(CHECKED_ON)}. The discount is computed from the sale price and the usual price the source states — never typed in by hand. Prices change and stock runs out: always check the store listing before you buy.</p>
    ${more}
  </div>`;
}

export function emptyState() {
  return `<div class="empty"><h3>No deals match those filters</h3>
  <p>Try clearing the search, picking another category, or lowering the minimum discount.</p>
  <p><a href="#/">Show all deals →</a></p></div>`;
}
