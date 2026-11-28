(function () {
  var deals = window.DEALS || [];
  var grid = document.getElementById('grid');
  var countEl = document.getElementById('count');
  var catsEl = document.getElementById('cats');
  var qEl = document.getElementById('q');
  var storeEl = document.getElementById('store');
  var discEl = document.getElementById('disc');
  var sigEl = document.getElementById('sig');
  var sortEl = document.getElementById('sort');
  var state = { q: '', cat: 'All', store: '', disc: 0, sig: '', sort: 'pct' };

  function money(n) {
    return '$' + (Number.isInteger(n) ? n.toLocaleString('en-US') : n.toFixed(2));
  }
  function pct(d) { return Math.round((1 - d.p / d.w) * 100); }
  function sigClass(g) { return g === 'NEW LOW' ? 'newlow' : g.toLowerCase(); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function card(d) {
    var p = pct(d);
    var save = Math.round((d.w - d.p) * 100) / 100;
    return '<article class="card">' +
      '<div class="top"><span class="pct">-' + p + '%</span>' +
      '<span class="sig ' + sigClass(d.g) + '">' + esc(d.g) + '</span></div>' +
      '<h3>' + esc(d.n) + '</h3>' +
      '<p class="store">' + esc(d.s) + ' &middot; ' + esc(d.c) + '</p>' +
      '<p class="prices"><span class="sale">' + money(d.p) + '</span>' +
      '<span class="was">' + money(d.w) + '</span></p>' +
      '<p class="save">You save ' + money(save) + '</p>' +
      '<p class="ev">' + esc(d.e) + '</p>' +
      '<p class="meta">Checked 28 Nov 2026 &middot; Source: ' + esc(d.src) + '</p>' +
      '<a class="btn" href="' + esc(d.u) + '" target="_blank" rel="noopener">View deal at ' +
      esc(d.s) + ' &rarr;</a></article>';
  }
  function apply() {
    var list = deals.filter(function (d) {
      if (state.cat !== 'All' && d.c !== state.cat) return false;
      if (state.store && d.s !== state.store) return false;
      if (state.sig && d.g !== state.sig) return false;
      if (pct(d) < state.disc) return false;
      if (state.q) {
        var hay = (d.n + ' ' + d.s + ' ' + d.c).toLowerCase();
        if (hay.indexOf(state.q.toLowerCase()) === -1) return false;
      }
      return true;
    });
    list.sort(function (a, b) {
      if (state.sort === 'pct') return pct(b) - pct(a);
      if (state.sort === 'save') return (b.w - b.p) - (a.w - a.p);
      if (state.sort === 'low') return a.p - b.p;
      return b.p - a.p;
    });
    grid.innerHTML = list.length
      ? list.map(card).join('')
      : '<p class="empty">No deals match &mdash; try a different search or filter.</p>';
    countEl.textContent = list.length + ' of ' + deals.length + ' deals';
  }
  function stats() {
    var total = deals.length;
    var stores = {};
    var sum = 0;
    var best = 0;
    deals.forEach(function (d) {
      stores[d.s] = 1;
      sum += pct(d);
      if (pct(d) > best) best = pct(d);
    });
    var avg = total ? Math.round(sum / total) : 0;
    document.getElementById('stats').innerHTML =
      '<div class="stat"><strong>' + total + '</strong><span>verified deals</span></div>' +
      '<div class="stat"><strong>' + Object.keys(stores).length + '</strong><span>stores</span></div>' +
      '<div class="stat"><strong>' + avg + '%</strong><span>average discount</span></div>' +
      '<div class="stat"><strong>' + best + '%</strong><span>biggest discount</span></div>';
  }
  function buildCats() {
    var cats = ['All'];
    deals.forEach(function (d) { if (cats.indexOf(d.c) === -1) cats.push(d.c); });
    catsEl.innerHTML = cats.map(function (c) {
      return '<button type="button" data-cat="' + esc(c) + '"' +
        (c === 'All' ? ' class="on"' : '') + '>' + esc(c) + '</button>';
    }).join('');
    catsEl.addEventListener('click', function (ev) {
      var b = ev.target.closest('button');
      if (!b) return;
      state.cat = b.getAttribute('data-cat');
      var btns = catsEl.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('on', btns[i] === b);
      apply();
    });
    var stores = [];
    deals.forEach(function (d) { if (stores.indexOf(d.s) === -1) stores.push(d.s); });
    stores.sort();
    stores.forEach(function (s) {
      var o = document.createElement('option');
      o.value = s;
      o.textContent = s;
      storeEl.appendChild(o);
    });
  }
  qEl.addEventListener('input', function () { state.q = qEl.value.trim(); apply(); });
  storeEl.addEventListener('change', function () { state.store = storeEl.value; apply(); });
  discEl.addEventListener('change', function () { state.disc = parseInt(discEl.value, 10) || 0; apply(); });
  sigEl.addEventListener('change', function () { state.sig = sigEl.value; apply(); });
  sortEl.addEventListener('change', function () { state.sort = sortEl.value; apply(); });
  buildCats();
  stats();
  apply();
})();
