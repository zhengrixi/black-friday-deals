// HTML for each page, built from the deal data. Every value is escaped before it
// goes into the page. DealHound's own layout: a board of cards with a verdict
// badge, a detail page per deal, and a "how we check" note on every page.

import { VERDICTS } from './data.js';

const escape = (s) => String(s).replace(/[&<>\"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number(n) % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';
const verdictOf = (d) => VERDICTS[d.verdict] ?? VERDICTS.good;

export function card(d) {
  const v = verdictOf(d);
  return `<article class="card">
  <a class="card-title" href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a>
  <p class="card-meta">${escape(d.store)} &middot; ${escape(d.category)}</p>
  <p class="card-price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="card-save">You save ${usd(saved(d))}</p>
  <p><span class="badge badge-${escape(d.verdict)}">${escape(v.label)}</span></p>
  <p class="card-checked">Checked ${day(d.checked)}</p>
  <p class="card-actions"><a class="btn" href="#/deal/${encodeURIComponent(d.id)}">Why it's a deal</a> <a class="btn ghost" href="${escape(d.url)}" rel="noopener">Shop at ${escape(d.store)} &nearr;</a></p>
</article>`;
}

export function rows(deals) {
  if (deals.length === 0) return '<li class="empty">No deal matches those filters. Try clearing the search or lowering the minimum discount.</li>';
  return deals.map((d) => `<li>${card(d)}</li>`).join('');
}

export function list(deals, total, filters) {
  const catOptions = filters.categories.map((c) => `<option value="${escape(c)}">${escape(c)}</option>`).join('');
  const storeOptions = filters.stores.map((s) => `<option value="${escape(s)}">${escape(s)}</option>`).join('');
  return `<section class="hero">
  <h1>DealHound</h1>
  <p class="tagline">Real Black Friday &amp; Cyber Monday deals, checked by hand on Nov 28, 2026 — with a verdict on whether each one is actually a deal.</p>
  <p class="stats"><strong>${total} deals</strong> &middot; ${filters.stores.length} stores &middot; ${filters.categories.length} categories &middot; every price read from a deals source today</p>
</section>
<section class="filters" aria-label="Search and filters">
  <label>Search <input id="q" type="search" placeholder="Try &ldquo;AirPods&rdquo;, &ldquo;TV&rdquo;, &ldquo;LEGO&rdquo;&hellip;" autocomplete="off"></label>
  <label>Category <select id="cat"><option value="">All categories</option>${catOptions}</select></label>
  <label>Store <select id="store"><option value="">All stores</option>${storeOptions}</select></label>
  <label>Min. discount <select id="minoff"><option value="0">Any discount</option><option value="20">20% off or more</option><option value="30">30% off or more</option><option value="40">40% off or more</option><option value="50">50% off or more</option></select></label>
  <label>Sort <select id="sort"><option value="off">Biggest discount first</option><option value="save">Biggest saving first</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select></label>
  <label class="check"><input id="newlow" type="checkbox"> New lows only</label>
</section>
<p class="count" id="count" aria-live="polite"></p>
<ul class="deals">${rows(deals)}</ul>
<section class="method">
  <h2>How we check a deal</h2>
  <p>Every price on this board was read from a deals source on <strong>Nov 28, 2026</strong> — Mashable's 163-deal guide, Gizmodo, 9to5Toys, PopSci, Yahoo Shopping and Benzinga — and each deal page names its source and the exact check time. Nothing here is a list price dressed up as a sale.</p>
  <dl class="verdict-key">
    <dt><span class="badge badge-new-low">New low</span></dt><dd>Lowest price seen this season, or 50%+ off.</dd>
    <dt><span class="badge badge-strong">Strong price</span></dt><dd>30%+ off a stable usual price.</dd>
    <dt><span class="badge badge-good">Good deal</span></dt><dd>20–29% off — genuinely cheaper.</dd>
    <dt><span class="badge badge-modest">Modest</span></dt><dd>Under 20% off — buy it only if you wanted it anyway.</dd>
  </dl>
  <p class="fine">Prices move fast during Black Friday week and can sell out; always confirm the price at the store before checkout. DealHound takes no commission and lists no sponsored placement — the order is by discount, not by who pays.</p>
</section>`;
}

export function deal(d) {
  const v = verdictOf(d);
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <h1>${escape(d.title)}</h1>
  <p class="detail-meta">${escape(d.store)} &middot; ${escape(d.category)}</p>
  <p class="detail-price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="detail-save">You save ${usd(saved(d))} (${percentOff(d)}% off the usual price of ${usd(d.was)}).</p>
  <p><span class="badge badge-${escape(d.verdict)}">${escape(v.label)}</span> <span class="verdict-note">${escape(v.note)}</span></p>
  <h2>Why it's a deal</h2>
  <p>${escape(d.evidence)}</p>
  <p>${escape(d.blurb)}</p>
  <h2>Checked</h2>
  <dl>
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
    <dt>Store link</dt><dd><a href="${escape(d.url)}" rel="noopener">Find it at ${escape(d.store)} &nearr;</a></dd>
  </dl>
  <p><a class="btn" href="${escape(d.url)}" rel="noopener">Shop this deal at ${escape(d.store)} &nearr;</a></p>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
