// RealPrice Friday v2 — the deal finder.
// Deals live in data.js as window.DEALS: {n, s, c, p, w, u, g, e, src}.
// n = product, s = store, c = category, p = sale price, w = usual price,
// u = store link, g = signal (NEW LOW / STRONG / FAIR / ROUTINE),
// e = short evidence, src = the named source that showed the price.
// No network request is made: everything renders from the local file.
// window.__shotReady flips true once the first render is on screen.

const DEALS = (window.DEALS || []).filter((d) => d && d.n && d.p > 0 && d.w > 0);
const REAL = DEALS.filter((d) => d.c !== 'Fake Deal');
const FAKES = DEALS.filter((d) => d.c === 'Fake Deal');

const $ = (id) => document.getElementById(id);
const money = (v) => '$' + v.toFixed(2).replace(/\.00$/, '');
const pct = (d) => Math.round((1 - d.p / d.w) * 100);
const save = (d) => d.w - d.p;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const badgeClass = (g) => (g === 'NEW LOW' ? 'NEWLOW' : g);

function stats() {
  const lows = REAL.filter((d) => d.g === 'NEW LOW').length;
  const total = REAL.reduce((a, d) => a + save(d), 0);
  const avg = REAL.length ? Math.round(REAL.reduce((a, d) => a + pct(d), 0) / REAL.length) : 0;
  const stores = new Set(REAL.map((d) => d.s)).size;
  $('stats').innerHTML =
    `<div class="stat"><b>${REAL.length}</b><span>verified deals</span></div>` +
    `<div class="stat"><b>${lows}</b><span>all-time lows</span></div>` +
    `<div class="stat"><b>${avg}%</b><span>average discount</span></div>` +
    `<div class="stat"><b>${money(total)}</b><span>total savings</span></div>` +
    `<div class="stat"><b>${stores}</b><span>stores checked</span></div>`;
}

function fillSelects() {
  const cats = [...new Set(REAL.map((d) => d.c))].sort();
  const stores = [...new Set(REAL.map((d) => d.s))].sort();
  $('cat').innerHTML = '<option value="">All categories</option>' +
    cats.map((c) => `<option>${esc(c)}</option>`).join('');
  $('store').innerHTML = '<option value="">All stores</option>' +
    stores.map((s) => `<option>${esc(s)}</option>`).join('');
}

function card(d) {
  return `<article class="card">
    <div class="meta"><span>${esc(d.c)}</span><span>${esc(d.s)}</span></div>
    <h3>${esc(d.n)}</h3>
    <span class="badge ${badgeClass(d.g)}">${esc(d.g)}</span>
    <div class="price"><span class="now">${money(d.p)}</span><span class="was">${money(d.w)}</span>
    <span class="save">${pct(d)}% off &middot; save ${money(save(d))}</span></div>
    <p class="evidence">${esc(d.e)}</p>
    <p class="src">Source: <b>${esc(d.src)}</b> &middot; checked 28 Nov 2026</p>
    <a class="go" href="${esc(d.u)}" target="_blank" rel="noopener">View at ${esc(d.s)} &rarr;</a>
  </article>`;
}

function filtered() {
  const q = $('q').value.trim().toLowerCase();
  const cat = $('cat').value, store = $('store').value;
  const minD = Number($('disc').value), sig = $('sig').value;
  let list = REAL.filter((d) =>
    (!q || (d.n + ' ' + d.s + ' ' + d.c).toLowerCase().includes(q)) &&
    (!cat || d.c === cat) && (!store || d.s === store) &&
    pct(d) >= minD && (!sig || d.g === sig));
  const sort = $('sort').value;
  if (sort === 'pct') list.sort((a, b) => pct(b) - pct(a) || save(b) - save(a));
  else if (sort === 'save') list.sort((a, b) => save(b) - save(a));
  else if (sort === 'low') list.sort((a, b) => a.p - b.p);
  else list.sort((a, b) => b.p - a.p);
  return list;
}

function renderGrid() {
  const list = filtered();
  $('count').textContent = `Showing ${list.length} of ${REAL.length} verified deals` +
    (FAKES.length ? ` · ${FAKES.length} flagged below as MSRP-inflated` : '') + '.';
  $('grid').innerHTML = list.length ? list.map(card).join('') :
    '<p class="empty">No deal matches those filters. Loosen the filters or clear the search.</p>';
}

function renderCompare() {
  const groups = {};
  REAL.forEach((d) => { (groups[d.n] = groups[d.n] || []).push(d); });
  const multi = Object.entries(groups).filter(([, v]) => v.length > 1)
    .sort((a, b) => b[1].length - a[1].length || save(b[1][0]) - save(a[1][0]));
  if (!multi.length) { $('compare').innerHTML = ''; return; }
  $('compare').innerHTML =
    `<h2>Cross-store price checks</h2>
     <p class="lede">The same product at several stores, checked tonight. The cheapest store wins — a deal that costs more elsewhere is not a win.</p>` +
    multi.map(([name, rows]) => {
      const best = Math.min(...rows.map((r) => r.p));
      const sorted = [...rows].sort((a, b) => a.p - b.p);
      return `<h3 style="margin:18px 0 4px;font-size:16px">${esc(name)}</h3>
      <table><thead><tr><th>Store</th><th>Sale price</th><th>Usual</th><th>Off</th><th>Signal</th><th>Source</th></tr></thead><tbody>` +
        sorted.map((r) => `<tr><td>${esc(r.s)}${r.p === best ? ' <span class="best">CHEAPEST</span>' : ''}</td>` +
          `<td class="${r.p === best ? 'cheapest' : ''}">${money(r.p)}</td><td>${money(r.w)}</td>` +
          `<td>${pct(r)}%</td><td>${esc(r.g)}</td><td>${esc(r.src)}</td></tr>`).join('') +
        `</tbody></table>`;
    }).join('');
}

function renderFlagged() {
  if (!FAKES.length) { $('flagged').innerHTML = ''; return; }
  $('flagged').innerHTML =
    `<h2>Flagged: MSRP-inflated, not a real deal</h2>
     <p class="lede">These &ldquo;deals&rdquo; lean on a &ldquo;was&rdquo; price the product does not really sell at. We list them so you do not get fooled — do not buy on the discount alone.</p>
     <div class="grid">` + FAKES.map((d) =>
      `<article class="card">
        <div class="meta"><span>${esc(d.c)}</span><span>${esc(d.s)}</span></div>
        <h3>${esc(d.n)}</h3>
        <span class="badge flag-tag">MSRP INFLATED</span>
        <div class="price"><span class="now">${money(d.p)}</span><span class="was">${money(d.w)}</span></div>
        <p class="evidence">${esc(d.e)}</p>
        <p class="src">Source: <b>${esc(d.src)}</b> &middot; checked 28 Nov 2026</p>
      </article>`).join('') + `</div>`;
}

function render() {
  window.__shotReady = false;
  stats();
  renderCompare();
  renderGrid();
  renderFlagged();
  window.__shotReady = true;
}

['q', 'cat', 'store', 'disc', 'sig', 'sort'].forEach((id) => {
  $(id).addEventListener('input', renderGrid);
  $(id).addEventListener('change', renderGrid);
});

fillSelects();
render();
