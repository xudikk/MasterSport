// =============================================================
//  Master Sport — umumiy kod: header, footer, savat, sevimlilar,
//  mahsulot kartochkasi, tez ko'rish oynasi, xabarnoma (toast).
//  Django'da header/footer base.html shabloniga ko'chiriladi.
// =============================================================

const FREE_SHIPPING = 500000;   // shu summadan oshsa yetkazish bepul
const SHIPPING_PRICE = 30000;

// ---------- Yordamchi funksiyalar ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + " so'm";
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const getProduct = id => PRODUCTS.find(p => p.id === Number(id));
const catName = slug => (CATEGORIES.find(c => c.slug === slug) || {}).name || '';
const discount = p => p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
const param = k => new URLSearchParams(location.search).get(k);

// ---------- localStorage (xatoga chidamli) ----------
const memory = {};
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return k in memory ? memory[k] : d; } },
  set(k, v) { memory[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
};

// ---------- Ikonkalar ----------
const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  truck: '<path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  back: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  arrow: '<path d="M5 12h14M13 5l7 7-7 7"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  pin: '<path d="M12 22s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>'
};
const icon = (n, cls = 'w-5 h-5', fill = false) =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="${fill ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

const LOGO_MARK = (cls = 'h-8') => `<svg class="${cls}" viewBox="0 0 62 50" aria-hidden="true"><defs><linearGradient id="lg-v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e4ff4a"/><stop offset="1" stop-color="#8fe01a"/></linearGradient></defs><path d="M0 46 17 4h11l6 16L51 4l-6.5 16L43 24 31 36h-6l-5-14-9 24Z" fill="currentColor"/><path d="M51 4h11L45 46H34Z" fill="url(#lg-v)"/></svg>`;

// ---------- Savat va sevimlilar ----------
const cart = {
  items() { return store.get('ms_cart', []); },
  save(list) { store.set('ms_cart', list); updateBadges(); },
  count() { return this.items().reduce((s, i) => s + i.qty, 0); },
  subtotal() { return this.items().reduce((s, i) => s + (getProduct(i.id)?.price || 0) * i.qty, 0); },
  add(id, qty = 1, size, color) {
    const p = getProduct(id); if (!p) return;
    size = size || (p.sizes ? p.sizes[Math.floor(p.sizes.length / 2)] : null);
    color = color || p.colors[0];
    const list = this.items();
    const ex = list.find(i => i.id === p.id && i.size === size && i.color === color);
    if (ex) ex.qty += qty; else list.push({ id: p.id, qty, size, color });
    this.save(list);
  },
  setQty(idx, qty) { const list = this.items(); if (!list[idx]) return; list[idx].qty = Math.max(1, Math.min(99, qty)); this.save(list); },
  remove(idx) { const list = this.items(); list.splice(idx, 1); this.save(list); },
  clear() { this.save([]); }
};
const favs = {
  list() { return store.get('ms_fav', []); },
  has(id) { return this.list().includes(Number(id)); },
  toggle(id) {
    id = Number(id); const l = this.list();
    const on = !l.includes(id);
    store.set('ms_fav', on ? [...l, id] : l.filter(x => x !== id));
    updateBadges(); return on;
  }
};

function updateBadges() {
  const c = cart.count(), f = favs.list().length;
  $$('[data-cart-count]').forEach(el => { el.textContent = c; el.classList.toggle('hidden', !c); });
  $$('[data-cart-total]').forEach(el => { el.textContent = c ? money(cart.subtotal()).replace(" so'm", '') : 'Savat'; });
  $$('[data-fav-count]').forEach(el => { el.textContent = f; el.classList.toggle('hidden', !f); });
  $$('[data-fav]').forEach(b => {
    const on = favs.has(b.dataset.fav);
    b.classList.toggle('text-red-500', on);
    b.innerHTML = icon('heart', b.dataset.size || 'w-5 h-5', on);
    b.setAttribute('aria-pressed', on);
  });
}

// ---------- Qo'shimcha ikonkalar ----------
Object.assign(ICONS, {
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  chevr: '<path d="m9 6 6 6-6 6"/>',
  chevl: '<path d="m15 6-6 6 6 6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>',
  sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  ruler: '<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  play: '<path d="m7 4 13 8-13 8z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  gift: '<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M7.5 8a2.5 2.5 0 1 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 1 1 0 5"/>'
});

const NAV = [
  ['shop.html', 'Katalog', 'shop', 'catalog'],
  ['shop.html', 'Sport turlari', 'sports', 'sports'],
  ['shop.html?sale=1', 'Aksiyalar', 'sale'],
  ['shop.html?tag=new', 'Yangiliklar', 'new'],
  ['blog.html', 'Jurnal', 'blog']
];
const ANNOUNCE = [
  `${money(FREE_SHIPPING)}dan ortiq xaridlarga bepul yetkazib berish`,
  "Birinchi buyurtmaga −10%: MASTER10 promo-kodi",
  "6 oygacha 0% ustamasiz muddatli to'lov"
];

const artTile = (art, color, cls = '') => `<div class="art ${cls}" style="background:${color === INK || isLight(color) ? '#ecede8' : tint(color, .84)}"><svg viewBox="0 0 400 400">${ART[art](color)}</svg></div>`;

function megaCatalog() {
  const deal = getProduct(3);
  return `<div class="max-w-7xl mx-auto px-6 py-10 grid grid-cols-[minmax(0,1fr)_300px] gap-10">
    <div class="grid grid-cols-3 gap-x-10 gap-y-8">
      ${CATEGORIES.map(c => `<div>
        <a href="shop.html?cat=${c.slug}" class="flex items-center gap-3 font-bold text-[15px] hover:text-volt-600">${artTile(c.art, c.color, 'w-11 h-11 rounded-xl p-1.5 shrink-0')}${c.name}</a>
        <ul class="mt-3 space-y-2 pl-14 text-[14px] text-ink/55">${SUBCATS[c.slug].map(s => `<li><a href="shop.html?cat=${c.slug}" class="hover:text-ink">${s}</a></li>`).join('')}</ul>
      </div>`).join('')}
    </div>
    <a href="product.html?id=${deal.id}" class="group relative bg-ink text-white rounded-[28px] p-6 overflow-hidden flex flex-col">
      <div class="glow absolute inset-0"></div>
      <span class="relative w-max bg-volt text-ink text-[12px] font-extrabold rounded-full px-3 py-1">Kun taklifi · -${discount(deal)}%</span>
      <div class="art relative flex-1 my-2 -rotate-6">${productImage(deal)}</div>
      <div class="relative font-bold leading-snug">${esc(deal.name)}</div>
      <div class="relative flex flex-wrap items-baseline gap-x-2 mt-1"><span class="text-xl font-extrabold whitespace-nowrap">${money(deal.price)}</span><span class="text-white/40 text-sm line-through">${money(deal.old)}</span></div>
    </a>
  </div>`;
}
function megaSports() {
  return `<div class="max-w-7xl mx-auto px-6 py-10 grid grid-cols-6 gap-4">
    ${SPORTS.map(s => `<a href="shop.html?sport=${s.slug}" class="group/s block">
      ${artTile(s.art, s.color, 'aspect-square rounded-[22px] p-5 transition group-hover/s:-translate-y-1')}
      <div class="font-bold mt-3 flex items-center justify-between">${s.name}<span class="text-ink/30 group-hover/s:text-ink">${icon('arrow', 'w-4 h-4')}</span></div>
      <div class="text-[13px] text-ink/45">${s.ids.length} ta mahsulot</div></a>`).join('')}
  </div>`;
}

const logo = (dark = false) => `
  <a href="index.html" class="flex items-center gap-3 shrink-0 ${dark ? 'text-white' : 'text-ink'}" aria-label="Master Sport — bosh sahifa">
    ${LOGO_MARK('h-9 w-auto')}
    <span class="leading-none"><span class="block font-display font-extrabold text-[19px] tracking-tight">MASTER</span><span class="block text-[10px] font-extrabold tracking-[.42em] ${dark ? 'text-volt' : 'text-volt-600'} mt-1">SPORT</span></span>
  </a>`;

function renderHeader(active = '') {
  $('#site-header').innerHTML = `
  <div class="bg-ink text-white text-[13px]">
    <div class="max-w-7xl mx-auto px-6 h-10 flex items-center justify-between gap-6">
      <div class="flex items-center gap-3 min-w-0">
        <button data-ann="-1" class="hidden sm:grid w-6 h-6 place-items-center text-white/50 hover:text-white" aria-label="Oldingi">${icon('chevl', 'w-4 h-4')}</button>
        <span id="announce" class="truncate transition-opacity duration-300"><span class="text-volt">✦</span> ${ANNOUNCE[0]}</span>
        <button data-ann="1" class="hidden sm:grid w-6 h-6 place-items-center text-white/50 hover:text-white" aria-label="Keyingi">${icon('chevr', 'w-4 h-4')}</button>
      </div>
      <div class="hidden md:flex items-center gap-6 text-white/65 shrink-0">
        <a href="about.html#stores" class="hover:text-white flex items-center gap-1.5">${icon('pin', 'w-3.5 h-3.5')} Do'konlar</a>
        <a href="contact.html" class="hover:text-white">Yordam</a>
        <span class="flex items-center gap-1.5">${icon('phone', 'w-3.5 h-3.5')} +998 (71) 000-00-00</span>
      </div>
    </div>
  </div>
  <header id="main-header" class="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-ink/5 transition-shadow">
    <div class="max-w-7xl mx-auto px-6 h-20 flex items-center gap-6">
      <button data-mobile-open class="lg:hidden w-11 h-11 -ml-2 grid place-items-center rounded-full hover:bg-paper" aria-label="Menyu">${icon('menu', 'w-6 h-6')}</button>
      ${logo()}
      <nav class="hidden lg:flex items-center text-[15px] font-semibold ml-2" aria-label="Asosiy menyu">
        ${NAV.map(([h, t, k, mega]) => mega ? `
          <div class="group/mega">
            <a href="${h}" class="px-3.5 h-20 flex items-center gap-1 whitespace-nowrap transition ${active === k ? 'text-ink' : 'text-ink/75 hover:text-ink'}">${t} <span class="transition group-hover/mega:rotate-180">${icon('chev', 'w-4 h-4')}</span>
              ${active === k ? '<span class="absolute"></span>' : ''}</a>
            <div class="absolute left-0 right-0 top-full bg-white border-t border-ink/5 shadow-[0_30px_60px_-30px_rgba(12,15,13,.35)] invisible opacity-0 -translate-y-2 transition duration-200 group-hover/mega:visible group-hover/mega:opacity-100 group-hover/mega:translate-y-0 group-focus-within/mega:visible group-focus-within/mega:opacity-100 group-focus-within/mega:translate-y-0">
              ${mega === 'catalog' ? megaCatalog() : megaSports()}
            </div>
          </div>` : `
          <a href="${h}" class="px-3.5 h-20 flex items-center gap-1.5 whitespace-nowrap relative transition ${active === k ? 'text-ink' : 'text-ink/75 hover:text-ink'}">${t}${k === 'sale' ? '<span class="text-[11px] font-extrabold bg-volt text-ink rounded-full px-1.5 py-0.5">-30%</span>' : ''}${active === k ? '<span class="absolute left-4 right-4 bottom-5 h-0.5 bg-ink rounded-full"></span>' : ''}</a>`).join('')}
      </nav>
      <div class="flex items-center gap-1 ml-auto">
        <button data-search-open class="hidden xl:flex items-center gap-3 h-11 pl-4 pr-3 rounded-full bg-paper text-ink/45 text-[14px] font-semibold w-56 hover:bg-ink/[.07] transition" aria-label="Qidirish">
          ${icon('search', 'w-[18px] h-[18px]')} Mahsulot qidirish <kbd class="ml-auto text-[11px] font-bold bg-white rounded-md px-1.5 py-0.5 text-ink/40">/</kbd>
        </button>
        <button data-search-open class="xl:hidden w-11 h-11 grid place-items-center rounded-full hover:bg-paper" aria-label="Qidirish">${icon('search')}</button>
        <a href="login.html" class="w-11 h-11 grid place-items-center rounded-full hover:bg-paper transition ${active === 'account' ? 'bg-paper' : ''}" aria-label="Kabinet">${icon('user')}</a>
        <a href="wishlist.html" class="relative w-11 h-11 grid place-items-center rounded-full hover:bg-paper transition ${active === 'wish' ? 'bg-paper' : ''}" aria-label="Sevimlilar">
          ${icon('heart')}<span data-fav-count class="hidden absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-ink text-white text-[11px] font-bold grid place-items-center">0</span>
        </a>
        <button data-open-cart class="relative h-11 pl-3 pr-4 ml-1 flex items-center gap-2 rounded-full bg-ink text-white hover:bg-ink-700 transition" aria-label="Savat">
          ${icon('bag', 'w-[18px] h-[18px]')}<span class="text-sm font-bold whitespace-nowrap hidden sm:inline" data-cart-total>0</span>
          <span data-cart-count class="hidden absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1 rounded-full bg-volt text-ink text-[11px] font-extrabold grid place-items-center ring-2 ring-white">0</span>
        </button>
      </div>
    </div>
  </header>`;

  // E'lonlar lentasi
  let ai = 0;
  const showAnn = d => { ai = (ai + d + ANNOUNCE.length) % ANNOUNCE.length; const el = $('#announce'); el.style.opacity = 0; setTimeout(() => { el.innerHTML = `<span class="text-volt">✦</span> ${ANNOUNCE[ai]}`; el.style.opacity = 1; }, 250); };
  $$('[data-ann]').forEach(b => b.onclick = () => showAnn(+b.dataset.ann));
  setInterval(() => showAnn(1), 5000);
  const hdr = $('#main-header');
  addEventListener('scroll', () => hdr.classList.toggle('shadow-[0_10px_30px_-20px_rgba(12,15,13,.4)]', scrollY > 60), { passive: true });
}

// ---------- Qidiruv oynasi ----------
function openSearch() {
  let o = $('#search-overlay');
  if (!o) {
    o = document.createElement('div');
    o.id = 'search-overlay';
    o.className = 'fixed inset-0 z-[55]';
    o.innerHTML = `<div data-search-close class="absolute inset-0 bg-ink/50 backdrop-blur-sm"></div>
    <div class="relative bg-white rounded-b-[36px] fade-down">
      <div class="max-w-5xl mx-auto px-6 pt-8 pb-10">
        <form id="search-form" class="flex items-center gap-4 border-b-2 border-ink pb-4" role="search">
          ${icon('search', 'w-7 h-7 shrink-0')}
          <input id="search-input" type="search" autocomplete="off" placeholder="Nima qidiryapsiz?" aria-label="Qidirish" class="flex-1 text-[28px] font-display font-bold outline-none bg-transparent placeholder:text-ink/25">
          <button type="button" data-search-close class="w-11 h-11 grid place-items-center rounded-full bg-paper shrink-0" aria-label="Yopish">${icon('x')}</button>
        </form>
        <div class="flex flex-wrap items-center gap-2 mt-5 text-sm"><span class="text-ink/45 font-semibold mr-1">Ko'p qidiriladi:</span>
          ${['krossovka', 'gantel', "to'p", 'yoga gilami', 'butilka', 'boks'].map(q => `<button data-q-chip="${q}" class="h-9 px-4 rounded-full border border-ink/10 font-semibold hover:bg-ink hover:text-white transition">${q}</button>`).join('')}
        </div>
        <div id="search-results" class="mt-8"></div>
      </div>
    </div>`;
    document.body.appendChild(o);
    const inp = $('#search-input', o);
    const draw = () => {
      const q = inp.value.trim().toLowerCase();
      const list = (q ? PRODUCTS.filter(p => (p.name + ' ' + catName(p.cat)).toLowerCase().includes(q)) : PRODUCTS.filter(p => p.tags.includes('hit'))).slice(0, 6);
      $('#search-results', o).innerHTML = `<div class="flex justify-between items-baseline mb-4"><span class="font-bold">${q ? `Natijalar: ${list.length ? '' : 'topilmadi'}` : 'Ommabop mahsulotlar'}</span>${q ? `<a href="shop.html?q=${encodeURIComponent(q)}" class="text-sm font-bold underline underline-offset-4">Barchasini ko'rish</a>` : ''}</div>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-3">${list.map(p => `<a href="product.html?id=${p.id}" class="flex items-center gap-4 p-2.5 rounded-2xl hover:bg-paper transition">
          <span class="art w-16 h-16 rounded-xl p-1.5 shrink-0" style="background:${artBg(p)}">${productImage(p)}</span>
          <span class="min-w-0"><span class="block font-bold text-[14px] leading-snug line-clamp-2">${esc(p.name)}</span><span class="block text-[14px] font-extrabold mt-0.5">${money(p.price)}</span></span></a>`).join('')}</div>`;
    };
    inp.addEventListener('input', draw);
    $('#search-form', o).addEventListener('submit', e => { e.preventDefault(); location.href = 'shop.html?q=' + encodeURIComponent(inp.value.trim()); });
    o.addEventListener('click', e => {
      if (e.target.closest('[data-search-close]')) closeSearch();
      const c = e.target.closest('[data-q-chip]'); if (c) { inp.value = c.dataset.qChip; draw(); inp.focus(); }
    });
    draw();
  }
  o.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  setTimeout(() => $('#search-input').focus(), 50);
}
function closeSearch() { const o = $('#search-overlay'); if (o) { o.classList.add('hidden'); document.body.style.overflow = ''; } }

// ---------- Mobil menyu ----------
function openMobile() {
  let m = $('#mobile-menu');
  if (!m) {
    m = document.createElement('div');
    m.id = 'mobile-menu';
    m.className = 'fixed inset-0 z-[55]';
    m.innerHTML = `<div data-mobile-close class="absolute inset-0 bg-ink/50"></div>
    <aside class="absolute left-0 top-0 h-full w-[88%] max-w-sm bg-white flex flex-col slide-in">
      <div class="flex items-center justify-between px-6 h-20 border-b border-ink/5">${logo()}<button data-mobile-close class="w-10 h-10 grid place-items-center rounded-full bg-paper" aria-label="Yopish">${icon('x')}</button></div>
      <div class="flex-1 overflow-y-auto px-6 py-4">
        ${CATEGORIES.map(c => `<details class="border-b border-ink/5 group/d"><summary class="flex items-center justify-between py-4 font-bold cursor-pointer list-none">${c.name}<span class="transition group-open/d:rotate-180">${icon('chev', 'w-4 h-4')}</span></summary>
          <div class="pb-4 grid gap-2.5 text-ink/60"><a href="shop.html?cat=${c.slug}" class="font-semibold text-ink">Barchasi</a>${SUBCATS[c.slug].map(s => `<a href="shop.html?cat=${c.slug}">${s}</a>`).join('')}</div></details>`).join('')}
        <div class="grid gap-1 mt-4 font-bold">
          ${[['shop.html?sale=1', 'Aksiyalar'], ['shop.html?tag=new', 'Yangiliklar'], ['blog.html', 'Jurnal'], ['about.html', 'Biz haqimizda'], ['contact.html', 'Aloqa']].map(([h, t]) => `<a href="${h}" class="py-3">${t}</a>`).join('')}
        </div>
      </div>
      <div class="p-6 border-t border-ink/5 grid grid-cols-2 gap-3">
        <a href="login.html" class="h-12 rounded-full bg-ink text-white font-bold grid place-items-center">Kirish</a>
        <a href="wishlist.html" class="h-12 rounded-full border border-ink/15 font-bold grid place-items-center">Sevimlilar</a>
      </div>
    </aside>`;
    document.body.appendChild(m);
    m.addEventListener('click', e => { if (e.target.closest('[data-mobile-close]')) { m.classList.add('hidden'); document.body.style.overflow = ''; } });
  }
  m.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

// ---------- Footer ----------
function renderFooter() {
  const col = (title, links) => `<div><h4 class="font-bold text-white mb-5">${title}</h4><ul class="space-y-3 text-white/55">${links.map(([h, t]) => `<li><a href="${h}" class="hover:text-volt transition">${t}</a></li>`).join('')}</ul></div>`;
  $('#site-footer').innerHTML = `
  <footer class="bg-ink text-white mt-28 overflow-hidden">
    <div class="border-b border-white/10">
      <div class="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <h3 class="font-display font-bold text-[28px] leading-tight">Yangi kolleksiya va yopiq aksiyalar — birinchi bo'lib</h3>
          <p class="text-white/55 mt-2">Obuna bo'ling va birinchi xaridga 10% chegirma oling.</p>
        </div>
        <form data-subscribe class="flex gap-3">
          <label class="sr-only" for="f-mail">Elektron pochta</label>
          <input id="f-mail" required type="email" placeholder="Elektron pochtangiz" class="flex-1 h-14 rounded-full bg-white/[.07] border border-white/10 px-6 text-[16px] outline-none focus:border-volt placeholder:text-white/35">
          <button class="h-14 px-7 rounded-full bg-volt text-ink font-extrabold hover:brightness-95 transition shrink-0">Obuna bo'lish</button>
        </form>
      </div>
    </div>
    <div class="max-w-7xl mx-auto px-6 pt-14 pb-10 grid grid-cols-2 md:grid-cols-6 gap-10 text-[15px]">
      <div class="col-span-2">
        ${logo(true)}
        <p class="text-white/55 mt-5 max-w-xs leading-relaxed">Yugurish, zal, futbol va kurash uchun sport mahsulotlari. Kafolat, tez yetkazish va 14 kun ichida qaytarish.</p>
        <div class="flex gap-2 mt-6">${['Telegram', 'Instagram', 'YouTube'].map(s => `<a href="#" class="h-10 px-4 rounded-full border border-white/15 text-sm font-semibold grid place-items-center hover:bg-white hover:text-ink transition">${s}</a>`).join('')}</div>
      </div>
      ${col('Katalog', CATEGORIES.slice(0, 5).map(c => ['shop.html?cat=' + c.slug, c.name]))}
      ${col('Sport turlari', SPORTS.slice(0, 5).map(s => ['shop.html?sport=' + s.slug, s.name]))}
      ${col('Xaridorlarga', [['contact.html#faq', 'Yetkazib berish'], ['contact.html#faq', "To'lov usullari"], ['contact.html#faq', 'Qaytarish'], ['contact.html#faq', "Ko'p beriladigan savollar"], ['account.html', 'Shaxsiy kabinet']])}
      ${col('Kompaniya', [['about.html', 'Biz haqimizda'], ['about.html#stores', "Do'konlar"], ['blog.html', 'Jurnal'], ['contact.html', 'Aloqa']])}
    </div>
    <div class="max-w-7xl mx-auto px-6">
      <div class="font-display font-extrabold leading-[.8] tracking-tight text-[clamp(64px,15vw,210px)] text-transparent select-none" style="-webkit-text-stroke:1px rgba(255,255,255,.14)" aria-hidden="true">MASTER</div>
    </div>
    <div class="border-t border-white/10">
      <div class="max-w-7xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-[13px] text-white/45">
        <span>© 2026 Master Sport. Barcha huquqlar himoyalangan.</span>
        <div class="flex gap-2">${['Naqd', 'Karta', "Muddatli to'lov"].map(t => `<span class="h-8 px-3 rounded-lg border border-white/10 grid place-items-center text-white/60 font-semibold">${t}</span>`).join('')}</div>
        <span>Shablon: mahsulotlar, narxlar va reytinglar — namuna ma'lumotlar.</span>
      </div>
    </div>
  </footer>`;
}

// ---------- Paydo bo'lish animatsiyasi ----------
const revealIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
function watchReveal(root = document) {
  $$('[data-reveal]:not(.in)', root).forEach(el => revealIO ? revealIO.observe(el) : el.classList.add('in'));
}
const revealMO = new MutationObserver(() => watchReveal());

// ---------- Ko'rilgan mahsulotlar ----------
const recent = {
  list() { return store.get('ms_recent', []); },
  push(id) { store.set('ms_recent', [id, ...this.list().filter(x => x !== id)].slice(0, 8)); }
};

// ---------- Umumiy modal ----------
function modal(html, cls = 'max-w-2xl') {
  const m = document.createElement('div');
  m.className = 'fixed inset-0 z-[56] grid place-items-center p-6';
  m.innerHTML = `<div data-modal-close class="absolute inset-0 bg-ink/50"></div>
    <div class="relative bg-white rounded-[32px] w-full ${cls} max-h-[90vh] overflow-y-auto fade-up" role="dialog" aria-modal="true">
      <button data-modal-close class="absolute top-5 right-5 w-10 h-10 grid place-items-center rounded-full bg-paper z-10" aria-label="Yopish">${icon('x')}</button>${html}</div>`;
  m.addEventListener('click', e => { if (e.target.closest('[data-modal-close]')) m.remove(); });
  document.body.appendChild(m);
  return m;
}

// ---------- Sahifa sarlavhasi (breadcrumbs + nom) ----------
function pageHead(crumbs, title, sub = '') {
  return `<div class="pt-10 pb-8">
    <nav class="text-sm text-ink/45 font-semibold flex flex-wrap gap-1.5" aria-label="Yo'l"><a href="index.html" class="hover:text-ink">Bosh sahifa</a>${crumbs.map(([h, t]) => ` <span>/</span> ${h ? `<a href="${h}" class="hover:text-ink">${t}</a>` : `<span class="text-ink">${t}</span>`}`).join('')}</nav>
    <h1 class="font-display font-bold text-[clamp(32px,4vw,46px)] leading-[1.05] tracking-tight mt-3">${title}</h1>
    ${sub ? `<p class="text-ink/55 mt-3 max-w-2xl text-lg">${sub}</p>` : ''}
  </div>`;
}

// ---------- Yulduzcha reyting ----------
const stars = (r, cls = 'w-3.5 h-3.5') => `<span class="flex text-amber-400">${[1, 2, 3, 4, 5].map(i => `<span class="${i <= Math.round(r) ? '' : 'text-ink/15'}">${icon('star', cls, true)}</span>`).join('')}</span>`;

// ---------- Mahsulot kartochkasi ----------
function badges(p) {
  const out = [];
  if (p.old) out.push(`<span class="bg-ink text-volt">-${discount(p)}%</span>`);
  if (p.tags.includes('new')) out.push(`<span class="bg-white text-ink">Yangi</span>`);
  if (p.tags.includes('hit')) out.push(`<span class="bg-volt text-ink">Xit</span>`);
  return `<div class="absolute top-3 left-3 flex flex-col gap-1.5 items-start [&>span]:text-[11px] [&>span]:font-extrabold [&>span]:px-2.5 [&>span]:py-1 [&>span]:rounded-full">${out.join('')}</div>`;
}

function productCard(p) {
  return `
  <article class="group relative bg-white rounded-[28px] p-3 transition hover:shadow-soft hover:-translate-y-1 duration-300 flex flex-col">
    <div class="relative">
      <a href="product.html?id=${p.id}" class="art block relative aspect-square rounded-[22px] overflow-hidden p-6" style="background:${artBg(p)}">
        ${productImage(p)}
        ${badges(p)}
      </a>
      <button data-fav="${p.id}" class="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 grid place-items-center shadow-sm hover:scale-110 transition" aria-label="Sevimlilarga qo'shish">${icon('heart')}</button>
      <button data-qv="${p.id}" class="absolute left-1/2 -translate-x-1/2 bottom-3 opacity-0 group-hover:opacity-100 focus:opacity-100 transition bg-white/95 text-ink text-[13px] font-bold px-4 h-9 rounded-full shadow-sm flex items-center gap-1.5">${icon('eye', 'w-4 h-4')} Tez ko'rish</button>
    </div>
    <div class="px-1 sm:px-2 pt-4 pb-1 flex-1 flex flex-col">
      <div class="flex items-center justify-between text-[12px] text-ink/50 font-semibold">
        <span class="truncate">${catName(p.cat)}</span>
        <span class="flex items-center gap-1">${icon('star', 'w-3.5 h-3.5 text-amber-400', true)} ${p.rating} <span class="text-ink/35 hidden sm:inline">(${p.reviews})</span></span>
      </div>
      <a href="product.html?id=${p.id}" class="mt-1.5 font-bold text-[14px] sm:text-[16px] leading-snug line-clamp-2 min-h-[2.75rem] hover:underline decoration-volt-600 decoration-2 underline-offset-4">${esc(p.name)}</a>
      <div class="flex items-end justify-between gap-2 mt-auto pt-3">
        <div>
          ${p.old ? `<div class="text-[13px] text-ink/40 line-through">${money(p.old)}</div>` : '<div class="text-[13px] text-transparent">.</div>'}
          <div class="text-[15px] sm:text-[18px] font-extrabold tracking-tight whitespace-nowrap">${money(p.price)}</div>
        </div>
        <button data-add="${p.id}" class="shrink-0 h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-ink text-white hover:bg-volt hover:text-ink transition grid place-items-center" aria-label="Savatga qo'shish" title="Savatga qo'shish">${icon('bag', 'w-[18px] h-[18px]')}</button>
      </div>
    </div>
  </article>`;
}

// ---------- Savat paneli (drawer) ----------
function renderDrawer() {
  let el = $('#cart-drawer');
  if (!el) {
    el = document.createElement('div');
    el.id = 'cart-drawer';
    el.className = 'fixed inset-0 z-50 invisible';
    el.innerHTML = `<div data-close-cart class="absolute inset-0 bg-ink/40 opacity-0 transition duration-300"></div>
      <aside class="absolute right-0 top-0 h-full w-full max-w-[440px] bg-white flex flex-col translate-x-full transition duration-300" aria-label="Savat"></aside>`;
    document.body.appendChild(el);
  }
  const items = cart.items(), sub = cart.subtotal(), left = Math.max(0, FREE_SHIPPING - sub);
  $('aside', el).innerHTML = `
    <div class="flex items-center justify-between px-7 h-20 border-b border-ink/5">
      <h3 class="font-display font-bold text-xl">Savat <span class="text-ink/40">${cart.count()}</span></h3>
      <button data-close-cart class="w-10 h-10 grid place-items-center rounded-full hover:bg-paper" aria-label="Yopish">${icon('x')}</button>
    </div>
    ${items.length ? `
    <div class="px-7 py-4 bg-volt-50 text-[14px]">
      <div class="font-semibold">${left ? `Bepul yetkazishgacha yana <b>${money(left)}</b> qoldi` : `${icon('check', 'w-4 h-4 inline -mt-0.5')} Sizga yetkazib berish <b>bepul!</b>`}</div>
      <div class="h-2 rounded-full bg-white mt-2.5 overflow-hidden"><div class="h-full bg-ink rounded-full transition-all" style="width:${Math.min(100, sub / FREE_SHIPPING * 100)}%"></div></div>
    </div>
    <div class="flex-1 overflow-y-auto px-7 divide-y divide-ink/5">
      ${items.map((i, idx) => { const p = getProduct(i.id); if (!p) return ''; return `
      <div class="flex gap-4 py-5">
        <a href="product.html?id=${p.id}" class="w-20 h-20 rounded-2xl p-2 shrink-0 art" style="background:${artBg(p, i.color)}">${productImage(p, i.color)}</a>
        <div class="flex-1">
          <div class="font-bold text-[15px] leading-snug">${esc(p.name)}</div>
          <div class="text-[13px] text-ink/50 mt-0.5">${i.size ? "O'lcham: " + i.size + ' · ' : ''}<span class="inline-block w-3 h-3 rounded-full align-middle border border-ink/10" style="background:${i.color}"></span></div>
          <div class="flex items-center justify-between mt-2">
            <div class="flex items-center rounded-full bg-paper">
              <button data-qty="${idx}" data-d="-1" class="w-8 h-8 grid place-items-center" aria-label="Kamaytirish">${icon('minus', 'w-4 h-4')}</button>
              <span class="w-6 text-center text-sm font-bold">${i.qty}</span>
              <button data-qty="${idx}" data-d="1" class="w-8 h-8 grid place-items-center" aria-label="Ko'paytirish">${icon('plus', 'w-4 h-4')}</button>
            </div>
            <div class="font-extrabold">${money(p.price * i.qty)}</div>
          </div>
        </div>
        <button data-remove="${idx}" class="self-start text-ink/30 hover:text-red-500" aria-label="O'chirish">${icon('trash', 'w-[18px] h-[18px]')}</button>
      </div>`; }).join('')}
    </div>
    <div class="px-7 py-6 border-t border-ink/5 space-y-3">
      <div class="flex justify-between text-lg"><span class="font-semibold">Jami</span><span class="font-extrabold">${money(sub)}</span></div>
      <a href="checkout.html" class="h-14 rounded-full bg-volt text-ink font-extrabold flex items-center justify-center gap-2 hover:brightness-95 transition">Buyurtmani rasmiylashtirish ${icon('arrow')}</a>
      <a href="cart.html" class="h-12 rounded-full border border-ink/15 font-bold flex items-center justify-center hover:bg-paper transition">Savatni ko'rish</a>
    </div>` : `
    <div class="flex-1 grid place-items-center text-center px-10">
      <div>
        <div class="w-20 h-20 mx-auto rounded-full bg-paper grid place-items-center text-ink/40">${icon('bag', 'w-9 h-9')}</div>
        <p class="font-display font-bold text-xl mt-5">Savat hozircha bo'sh</p>
        <p class="text-ink/55 mt-2">Eng ommabop mahsulotlarimizga ko'z tashlang.</p>
        <a href="shop.html" class="inline-flex mt-6 h-12 px-6 rounded-full bg-ink text-white font-bold items-center gap-2">Katalogga o'tish ${icon('arrow', 'w-4 h-4')}</a>
      </div>
    </div>`}`;
}
function openCart() {
  renderDrawer();
  const el = $('#cart-drawer');
  el.classList.remove('invisible');
  requestAnimationFrame(() => { $('[data-close-cart]', el).classList.add('opacity-100'); $('aside', el).classList.remove('translate-x-full'); });
}
function closeCart() {
  const el = $('#cart-drawer'); if (!el) return;
  $('[data-close-cart]', el).classList.remove('opacity-100');
  $('aside', el).classList.add('translate-x-full');
  setTimeout(() => el.classList.add('invisible'), 300);
}

// ---------- Toast ----------
function toast(html) {
  let t = $('#toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] bg-ink text-white rounded-full pl-3 pr-6 h-14 flex items-center gap-3 shadow-soft transition duration-300 opacity-0 translate-y-4 pointer-events-none';
    t.setAttribute('role', 'status');
    document.body.appendChild(t);
  }
  t.innerHTML = html;
  t.classList.remove('opacity-0', 'translate-y-4');
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.add('opacity-0', 'translate-y-4'), 2600);
}

// ---------- Tez ko'rish oynasi ----------
function quickView(id) {
  const p = getProduct(id); if (!p) return;
  let m = $('#qv');
  if (!m) { m = document.createElement('div'); m.id = 'qv'; m.className = 'fixed inset-0 z-50 grid place-items-center p-6'; document.body.appendChild(m); }
  let size = p.sizes ? p.sizes[Math.floor(p.sizes.length / 2)] : null, color = p.colors[0];
  const draw = () => {
    m.innerHTML = `<div data-qv-close class="absolute inset-0 bg-ink/50"></div>
    <div class="relative bg-white rounded-[32px] w-full max-w-4xl grid md:grid-cols-2 overflow-hidden fade-up" role="dialog" aria-modal="true" aria-label="${esc(p.name)}">
      <div class="art aspect-square p-10 relative" style="background:${artBg(p, color)}">${productImage(p, color)}${badges(p)}</div>
      <div class="p-9 flex flex-col">
        <button data-qv-close class="absolute top-5 right-5 w-10 h-10 grid place-items-center rounded-full bg-paper" aria-label="Yopish">${icon('x')}</button>
        <div class="text-sm text-ink/50 font-semibold">${catName(p.cat)}</div>
        <h3 class="font-display font-bold text-2xl leading-tight mt-1">${esc(p.name)}</h3>
        <div class="flex items-center gap-2 mt-3 text-sm">${stars(p.rating)}<span class="font-bold">${p.rating}</span><span class="text-ink/45">· ${p.reviews} ta sharh</span></div>
        <div class="flex items-baseline gap-3 mt-5"><span class="text-3xl font-extrabold">${money(p.price)}</span>${p.old ? `<span class="line-through text-ink/40">${money(p.old)}</span>` : ''}</div>
        <p class="text-ink/65 mt-4 leading-relaxed">${esc(p.desc)}</p>
        <div class="mt-5 flex gap-2">${p.colors.map(c => `<button data-qv-color="${c}" class="w-9 h-9 rounded-full border-2 ${c === color ? 'border-ink' : 'border-transparent'} p-0.5" aria-label="Rang"><span class="block w-full h-full rounded-full border border-ink/10" style="background:${c}"></span></button>`).join('')}</div>
        ${p.sizes ? `<div class="mt-4 flex flex-wrap gap-2">${p.sizes.map(s => `<button data-qv-size="${s}" class="h-10 min-w-[44px] px-3 rounded-xl text-sm font-bold border ${s === size ? 'bg-ink text-white border-ink' : 'border-ink/15 hover:border-ink'}">${s}</button>`).join('')}</div>` : ''}
        <div class="mt-auto pt-7 flex gap-3">
          <button data-qv-add class="flex-1 h-14 rounded-full bg-ink text-white font-extrabold flex items-center justify-center gap-2 hover:bg-volt hover:text-ink transition">${icon('bag')} Savatga qo'shish</button>
          <a href="product.html?id=${p.id}" class="h-14 px-6 rounded-full border border-ink/15 font-bold grid place-items-center hover:bg-paper">Batafsil</a>
        </div>
      </div>
    </div>`;
  };
  draw();
  m.onclick = e => {
    if (e.target.closest('[data-qv-close]')) { m.remove(); return; }
    const c = e.target.closest('[data-qv-color]'); if (c) { color = c.dataset.qvColor; draw(); return; }
    const s = e.target.closest('[data-qv-size]'); if (s) { size = s.dataset.qvSize; draw(); return; }
    if (e.target.closest('[data-qv-add]')) { cart.add(p.id, 1, size, color); m.remove(); addedToast(p, color); }
  };
}

function addedToast(p, color) {
  toast(`<span class="w-9 h-9 rounded-full p-1 art" style="background:${artBg(p, color)}">${productImage(p, color)}</span><span class="text-sm"><b>Savatga qo'shildi</b> · ${esc(p.name.length > 28 ? p.name.slice(0, 28) + '…' : p.name)}</span><button data-open-cart class="pointer-events-auto text-volt text-sm font-bold ml-2">Ko'rish</button>`);
}

// ---------- Umumiy hodisalar (event delegation) ----------
document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) { e.preventDefault(); const p = getProduct(add.dataset.add); cart.add(p.id); addedToast(p); add.classList.add('scale-95'); setTimeout(() => add.classList.remove('scale-95'), 150); return; }
  const fav = e.target.closest('[data-fav]');
  if (fav) { e.preventDefault(); const on = favs.toggle(fav.dataset.fav); toast(`<span class="w-9 h-9 grid place-items-center text-red-400">${icon('heart', 'w-5 h-5', true)}</span><span class="text-sm font-semibold">${on ? "Sevimlilarga qo'shildi" : "Sevimlilardan olib tashlandi"}</span>`); return; }
  const qv = e.target.closest('[data-qv]');
  if (qv) { e.preventDefault(); quickView(qv.dataset.qv); return; }
  if (e.target.closest('[data-open-cart]')) { e.preventDefault(); openCart(); return; }
  if (e.target.closest('[data-close-cart]')) { closeCart(); return; }
  const q = e.target.closest('[data-qty]');
  if (q) { const i = +q.dataset.qty, it = cart.items()[i]; cart.setQty(i, it.qty + +q.dataset.d); renderDrawer(); document.dispatchEvent(new Event('cart:change')); return; }
  const r = e.target.closest('[data-remove]');
  if (r) { cart.remove(+r.dataset.remove); renderDrawer(); document.dispatchEvent(new Event('cart:change')); return; }
  if (e.target.closest('[data-login]')) { e.preventDefault(); toast(`<span class="w-9 h-9 grid place-items-center text-volt">${icon('user')}</span><span class="text-sm">Kirish sahifasi Django ulangandan keyin ishlaydi</span>`); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); $('#qv')?.remove(); } });

// Umumiy tugmalar: qidiruv, mobil menyu, obuna
document.addEventListener('click', e => {
  if (e.target.closest('[data-search-open]')) { e.preventDefault(); openSearch(); }
  if (e.target.closest('[data-mobile-open]')) { e.preventDefault(); openMobile(); }
});
document.addEventListener('submit', e => {
  if (e.target.matches('[data-subscribe]')) {
    e.preventDefault(); e.target.reset();
    toast(`<span class="w-9 h-9 rounded-full bg-volt text-ink grid place-items-center">${icon('gift', 'w-5 h-5')}</span><span class="text-sm">Rahmat! Promo-kodingiz: <b class="text-volt">MASTER10</b></span>`);
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeSearch(); $$('[data-modal-close]').forEach(b => b.closest('.fixed')?.remove()); const mm = $('#mobile-menu'); if (mm) { mm.classList.add('hidden'); document.body.style.overflow = ''; } }
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
});

// Har bir sahifa chaqiradi: initPage('home')
function initPage(active) {
  renderHeader(active);
  renderFooter();
  updateBadges();
  watchReveal();
  revealMO.observe(document.body, { childList: true, subtree: true });
}

// ---------- Maqola kartochkasi ----------
function postCard(p, big = false) {
  return `<a href="post.html?id=${p.id}" class="group block">
    ${artTile(p.art, p.color, `${big ? 'aspect-[16/10]' : 'aspect-[4/3]'} rounded-[28px] p-10 overflow-hidden`)}
    <div class="flex items-center gap-3 mt-5 text-[13px] font-semibold text-ink/50"><span class="bg-white rounded-full px-3 py-1 text-ink">${p.cat}</span>${p.date} · ${p.read}</div>
    <h3 class="font-display font-bold ${big ? 'text-[30px]' : 'text-[21px]'} leading-tight mt-3 group-hover:underline decoration-volt-600 decoration-[3px] underline-offset-4">${esc(p.title)}</h3>
    <p class="text-ink/55 mt-2 leading-relaxed">${esc(p.excerpt)}</p>
  </a>`;
}

// ---------- Hisob-kitob (savat va checkout uchun umumiy) ----------
const PROMOS = { MASTER10: 0.10 };
const promo = { get() { return store.get('ms_promo', ''); }, set(v) { store.set('ms_promo', v); } };
function totals(shipping = 'courier') {
  const sub = cart.subtotal(), code = promo.get();
  const disc = PROMOS[code] ? Math.round(sub * PROMOS[code]) : 0;
  const ship = shipping === 'pickup' || sub === 0 || sub >= FREE_SHIPPING ? 0 : SHIPPING_PRICE;
  const saved = cart.items().reduce((s, i) => { const p = getProduct(i.id); return s + (p && p.old ? (p.old - p.price) * i.qty : 0); }, 0);
  return { sub, disc, ship, saved, code, total: sub - disc + ship };
}
