// Katalog: filtr, saralash, qidiruv, ko'rinish, ko'proq yuklash
const PAGE = 9;
const state = {
  cat: param('cat') || '', sport: param('sport') || '', q: param('q') || '',
  min: '', max: '', colors: [], sizes: [],
  sale: param('sale') === '1', isNew: param('tag') === 'new', hit: param('tag') === 'hit', fav: param('fav') === '1',
  sort: 'pop', view: store.get('ms_view', 'grid'), shown: PAGE
};
initPage(state.sale ? 'sale' : state.isNew ? 'new' : state.sport ? 'sports' : 'shop');

const FLAGS = [['sale', 'Faqat chegirmadagilar'], ['isNew', 'Yangi kelganlar'], ['hit', 'Xitlar'], ['fav', 'Sevimlilarim']];
const PRESETS = [['', '200000', '200 mingacha'], ['200000', '500000', '200–500 ming'], ['500000', '', '500 mingdan']];
const ALL_COLORS = [...new Set(PRODUCTS.flatMap(p => p.colors))];
const ALL_SIZES = [...SHOE_SIZES, ...WEAR_SIZES];

function filtered() {
  const q = state.q.toLowerCase(), sp = SPORTS.find(s => s.slug === state.sport);
  const list = PRODUCTS.filter(p =>
    (!state.cat || p.cat === state.cat) &&
    (!sp || sp.ids.includes(p.id)) &&
    (!q || (p.name + ' ' + catName(p.cat)).toLowerCase().includes(q)) &&
    (state.min === '' || p.price >= +state.min) &&
    (state.max === '' || p.price <= +state.max) &&
    (!state.colors.length || p.colors.some(c => state.colors.includes(c))) &&
    (!state.sizes.length || (p.sizes || []).some(s => state.sizes.includes(s))) &&
    (!state.sale || p.old) && (!state.isNew || p.tags.includes('new')) &&
    (!state.hit || p.tags.includes('hit')) && (!state.fav || favs.has(p.id)));
  const by = { pop: (a, b) => b.reviews - a.reviews, cheap: (a, b) => a.price - b.price, exp: (a, b) => b.price - a.price, disc: (a, b) => discount(b) - discount(a), rate: (a, b) => b.rating - a.rating };
  return list.sort(by[state.sort]);
}

function listCard(p) {
  return `<article class="group bg-white rounded-[28px] p-3 flex gap-6 items-center hover:shadow-soft transition">
    <div class="relative w-56 shrink-0">
      <a href="product.html?id=${p.id}" class="art block relative aspect-square rounded-[22px] overflow-hidden p-6" style="background:${artBg(p)}">${productImage(p)}${badges(p)}</a>
    </div>
    <div class="flex-1 py-4">
      <div class="text-[13px] text-ink/50 font-semibold">${catName(p.cat)}</div>
      <a href="product.html?id=${p.id}" class="font-display font-bold text-xl leading-snug block mt-1 hover:underline underline-offset-4 decoration-volt-600">${esc(p.name)}</a>
      <div class="flex items-center gap-2 mt-2 text-sm">${stars(p.rating)}<b>${p.rating}</b><span class="text-ink/40">(${p.reviews})</span></div>
      <p class="text-ink/55 mt-3 text-[15px] leading-relaxed max-w-lg line-clamp-2">${esc(p.desc)}</p>
      <div class="flex gap-1.5 mt-3">${p.colors.map(c => `<span class="w-4 h-4 rounded-full border border-ink/10" style="background:${c}"></span>`).join('')}</div>
    </div>
    <div class="pr-6 text-right shrink-0">
      ${p.old ? `<div class="text-sm text-ink/40 line-through">${money(p.old)}</div>` : ''}
      <div class="text-2xl font-extrabold tracking-tight">${money(p.price)}</div>
      <div class="flex gap-2 mt-4 justify-end">
        <button data-fav="${p.id}" class="w-12 h-12 rounded-full border border-ink/10 grid place-items-center" aria-label="Sevimlilarga qo'shish"></button>
        <button data-add="${p.id}" class="h-12 px-6 rounded-full bg-ink text-white font-bold flex items-center gap-2 hover:bg-volt hover:text-ink transition">${icon('bag', 'w-[18px] h-[18px]')} Savatga</button>
      </div>
    </div>
  </article>`;
}

function title() {
  const sp = SPORTS.find(s => s.slug === state.sport);
  return state.fav ? 'Sevimlilar' : state.cat ? catName(state.cat) : sp ? sp.name : state.sale ? 'Aksiyalar' : state.isNew ? 'Yangi kelganlar' : state.q ? `“${esc(state.q)}” bo'yicha` : 'Katalog';
}

function drawFilters() {
  const tt = title();
  $('#head').innerHTML = pageHead(tt === 'Katalog' ? [['', 'Katalog']] : [['shop.html', 'Katalog'], ['', tt]], tt);
  $('#sport-chips').innerHTML = SPORTS.map(s => `<button data-sport="${s.slug}" class="h-10 pl-1.5 pr-4 rounded-full font-bold text-sm flex items-center gap-2 transition ${state.sport === s.slug ? 'bg-ink text-white' : 'bg-white hover:bg-ink/[.06]'}">${artTile(s.art, s.color, 'w-7 h-7 rounded-full p-0.5')}${s.name}</button>`).join('');
  const all = [['', 'Barcha mahsulotlar', PRODUCTS.length], ...CATEGORIES.map(c => [c.slug, c.name, PRODUCTS.filter(p => p.cat === c.slug).length])];
  $('#f-cats').innerHTML = all.map(([s, n, k]) => `<button data-cat="${s}" class="w-full flex justify-between items-center h-10 px-3 rounded-xl text-[15px] font-semibold transition ${state.cat === s ? 'bg-ink text-white' : 'hover:bg-paper'}"><span>${n}</span><span class="${state.cat === s ? 'text-volt' : 'text-ink/35'} text-sm">${k}</span></button>`).join('');
  $('#f-presets').innerHTML = PRESETS.map(([a, b, t]) => `<button data-preset="${a}|${b}" class="h-8 px-3 rounded-full text-[13px] font-bold border ${state.min === a && state.max === b ? 'bg-volt border-volt' : 'border-ink/10 hover:border-ink/40'}">${t}</button>`).join('');
  $('#f-colors').innerHTML = ALL_COLORS.map(c => `<button data-color-f="${c}" class="w-9 h-9 rounded-full p-0.5 border-2 ${state.colors.includes(c) ? 'border-ink' : 'border-transparent'}" aria-label="Rang" aria-pressed="${state.colors.includes(c)}"><span class="block w-full h-full rounded-full border border-ink/10" style="background:${c}"></span></button>`).join('');
  $('#f-sizes').innerHTML = ALL_SIZES.map(s => `<button data-size-f="${s}" class="h-9 min-w-[42px] px-2.5 rounded-lg text-[13px] font-bold border ${state.sizes.includes(s) ? 'bg-ink text-white border-ink' : 'border-ink/10 hover:border-ink'}">${s}</button>`).join('');
  $('#f-flags').innerHTML = FLAGS.map(([k, t]) => `<label class="flex items-center gap-3 cursor-pointer select-none font-semibold text-[15px]"><input type="checkbox" data-flag="${k}" ${state[k] ? 'checked' : ''} class="w-5 h-5 rounded accent-ink"> ${t}</label>`).join('');
  $('#view').innerHTML = [['grid', 'grid'], ['list', 'list']].map(([v, i]) => `<button data-view="${v}" class="w-9 h-9 rounded-full grid place-items-center ${state.view === v ? 'bg-ink text-white' : 'text-ink/50'}" aria-label="${v === 'grid' ? 'Panjara' : "Ro'yxat"}">${icon(i, 'w-[18px] h-[18px]')}</button>`).join('');
  $('#f-q').value = state.q; $('#f-min').value = state.min; $('#f-max').value = state.max; $('#sort').value = state.sort;
}

function drawGrid() {
  const list = filtered(), shown = list.slice(0, state.shown);
  const g = $('#grid');
  g.className = state.view === 'list' ? 'grid gap-4' : 'grid grid-cols-2 xl:grid-cols-3 gap-5';
  g.innerHTML = shown.map(state.view === 'list' && innerWidth >= 640 ? listCard : productCard).join('');
  $('#empty').classList.toggle('hidden', list.length > 0);
  $('#count').textContent = list.length + ' ta mahsulot';
  $('#more-wrap').innerHTML = list.length > shown.length ? `
    <div class="text-sm text-ink/50 font-semibold">${list.length} tadan ${shown.length} tasi ko'rsatildi</div>
    <div class="w-56 h-1 bg-ink/10 rounded-full mx-auto mt-3 overflow-hidden"><div class="h-full bg-ink" style="width:${shown.length / list.length * 100}%"></div></div>
    <button id="more" class="mt-6 h-13 h-[52px] px-8 rounded-full border-2 border-ink font-bold hover:bg-ink hover:text-white transition">Yana ko'rsatish</button>` : '';
  const chips = [];
  if (state.q) chips.push(['q', `“${esc(state.q)}”`]);
  if (state.cat) chips.push(['cat', catName(state.cat)]);
  if (state.sport) chips.push(['sport', SPORTS.find(s => s.slug === state.sport)?.name]);
  if (state.min !== '' || state.max !== '') chips.push(['price', `${state.min ? money(state.min) : '0'} – ${state.max ? money(state.max) : '∞'}`]);
  if (state.colors.length) chips.push(['colors', `Rang: ${state.colors.length}`]);
  if (state.sizes.length) chips.push(['sizes', `O'lcham: ${state.sizes.join(', ')}`]);
  FLAGS.forEach(([k, t]) => state[k] && chips.push([k, t]));
  $('#chips').innerHTML = chips.map(([k, t]) => `<button data-chip="${k}" class="h-9 pl-4 pr-3 rounded-full bg-white font-semibold text-sm flex items-center gap-2 hover:bg-ink hover:text-white transition">${t} ${icon('x', 'w-3.5 h-3.5')}</button>`).join('') + (chips.length > 1 ? `<button id="chips-clear" class="h-9 px-3 text-sm font-bold underline underline-offset-4">Hammasini tozalash</button>` : '');
  updateBadges();
}

const redraw = () => { state.shown = PAGE; drawFilters(); drawGrid(); };
const reset = () => { Object.assign(state, { cat: '', sport: '', q: '', min: '', max: '', colors: [], sizes: [], sale: false, isNew: false, hit: false, fav: false }); redraw(); };
const toggleIn = (arr, v) => arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v];
const filtersOpen = on => { $('#filters').classList.toggle('-translate-x-full', !on); $('#f-overlay').classList.toggle('hidden', !on); document.body.style.overflow = on ? 'hidden' : ''; };

document.addEventListener('click', e => {
  const t = e.target;
  const c = t.closest('[data-cat]'); if (c) { state.cat = c.dataset.cat; redraw(); return; }
  const sp = t.closest('[data-sport]'); if (sp) { state.sport = state.sport === sp.dataset.sport ? '' : sp.dataset.sport; redraw(); return; }
  const pr = t.closest('[data-preset]'); if (pr) { [state.min, state.max] = pr.dataset.preset.split('|'); redraw(); return; }
  const co = t.closest('[data-color-f]'); if (co) { state.colors = toggleIn(state.colors, co.dataset.colorF); redraw(); return; }
  const sz = t.closest('[data-size-f]'); if (sz) { state.sizes = toggleIn(state.sizes, sz.dataset.sizeF); redraw(); return; }
  const v = t.closest('[data-view]'); if (v) { state.view = v.dataset.view; store.set('ms_view', state.view); drawFilters(); drawGrid(); return; }
  const ch = t.closest('[data-chip]');
  if (ch) { const k = ch.dataset.chip; if (k === 'price') { state.min = ''; state.max = ''; } else if (['q', 'cat', 'sport'].includes(k)) state[k] = ''; else if (k === 'colors' || k === 'sizes') state[k] = []; else state[k] = false; redraw(); return; }
  if (t.closest('#chips-clear')) { reset(); return; }
  if (t.closest('#more')) { state.shown += PAGE; drawGrid(); return; }
  if (t.closest('[data-filters-open]')) { filtersOpen(true); return; }
  if (t.closest('[data-filters-close]') || t.id === 'f-overlay') { filtersOpen(false); return; }
  if (t.closest('[data-fav]') && state.fav) setTimeout(drawGrid, 0);
});
document.addEventListener('change', e => { const f = e.target.closest('[data-flag]'); if (f) { state[f.dataset.flag] = f.checked; state.shown = PAGE; drawGrid(); } });
$('#f-q').addEventListener('input', e => { state.q = e.target.value.trim(); state.shown = PAGE; drawGrid(); });
$('#f-min').addEventListener('input', e => { state.min = e.target.value; drawGrid(); });
$('#f-max').addEventListener('input', e => { state.max = e.target.value; drawGrid(); });
$('#sort').addEventListener('change', e => { state.sort = e.target.value; drawGrid(); });
$('#f-reset').onclick = reset;
$('#empty-reset').onclick = reset;
redraw();
