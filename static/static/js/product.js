// Mahsulot sahifasi: product.html?id=1
initPage('shop');

const P = getProduct(param('id')) || PRODUCTS[0];
document.title = P.name + ' — Master Sport';
const VIEWS = ['none', 'scaleX(-1)', 'scale(1.55) translate(8%, -4%)', 'rotate(-14deg) scale(.92)'];
const sel = { color: P.colors[0], size: null, qty: 1, view: 0 };
const recentBefore = recent.list().filter(id => id !== P.id);
recent.push(P.id);

$('#crumbs').innerHTML = `<a href="index.html" class="hover:text-ink">Bosh sahifa</a> / <a href="shop.html" class="hover:text-ink">Katalog</a> / <a href="shop.html?cat=${P.cat}" class="hover:text-ink">${catName(P.cat)}</a> / <span class="text-ink">${esc(P.name)}</span>`;

const viewImg = (v, c) => `<div class="w-full h-full" style="transform:${VIEWS[v]}">${productImage(P, c)}</div>`;

function drawProduct() {
  const save = P.old ? P.old - P.price : 0;
  const monthly = Math.round(P.price / 6 / 1000) * 1000;
  $('#pd').innerHTML = `
    <div class="lg:sticky lg:top-28 grid grid-cols-[88px_minmax(0,1fr)] gap-4">
      <div class="flex flex-col gap-3">
        ${VIEWS.map((_, i) => `<button data-view="${i}" class="art aspect-square rounded-2xl p-2.5 border-2 overflow-hidden transition ${i === sel.view ? 'border-ink' : 'border-transparent hover:border-ink/20'}" style="background:${artBg(P, sel.color)}" aria-label="Ko'rinish ${i + 1}">${viewImg(i, sel.color)}</button>`).join('')}
        <button data-video class="aspect-square rounded-2xl bg-ink text-volt grid place-items-center" aria-label="360° ko'rinish">${icon('play', 'w-6 h-6', true)}</button>
      </div>
      <div id="zoom" class="zoom-box art relative aspect-square rounded-[36px] p-14 transition-colors duration-500" style="background:${artBg(P, sel.color)}">
        <div class="zoom-in w-full h-full">${viewImg(sel.view, sel.color)}</div>
        ${badges(P)}
        <button data-fav="${P.id}" data-size="w-6 h-6" class="absolute top-5 right-5 w-12 h-12 rounded-full bg-white grid place-items-center shadow-sm" aria-label="Sevimlilarga qo'shish"></button>
        <span class="absolute bottom-5 right-5 whitespace-nowrap bg-white/90 rounded-full h-9 px-4 text-[13px] font-bold flex items-center gap-1.5 pointer-events-none">${icon('search', 'w-4 h-4')} Kattalashtirish</span>
      </div>
    </div>

    <div>
      <div class="flex flex-wrap items-center gap-3 text-sm font-semibold">
        <a href="shop.html?cat=${P.cat}" class="text-ink/50 hover:text-ink">${catName(P.cat)}</a>
        ${P.stock < 15 ? `<span class="text-red-600 bg-red-50 rounded-full px-3 py-1">Faqat ${P.stock} ta qoldi</span>` : `<span class="text-green-700 bg-green-50 rounded-full px-3 py-1">Omborda bor</span>`}
        <span class="text-ink/40">Artikul: MS-${String(P.id).padStart(5, '0')}</span>
      </div>
      <h1 class="font-display font-bold text-[clamp(30px,3.2vw,42px)] leading-[1.08] tracking-tight mt-4">${esc(P.name)}</h1>
      <a href="#reviews" class="inline-flex items-center gap-2 mt-4 text-sm">${stars(P.rating, 'w-4 h-4')}<b>${P.rating}</b><span class="text-ink/45 underline underline-offset-4">${P.reviews} ta sharh</span></a>

      <div class="mt-7 p-6 rounded-[28px] bg-white">
        <div class="flex items-baseline flex-wrap gap-x-4 gap-y-1">
          <span class="text-[42px] font-extrabold tracking-tight leading-none">${money(P.price)}</span>
          ${P.old ? `<span class="text-ink/40 line-through text-lg">${money(P.old)}</span><span class="bg-ink text-volt text-sm font-extrabold rounded-full px-3 py-1">-${discount(P)}%</span>` : ''}
        </div>
        ${save ? `<div class="text-green-700 font-bold mt-2">Siz ${money(save)} tejaysiz</div>` : ''}
        <div class="flex items-center gap-3 mt-4 pt-4 border-t border-ink/5 text-sm">
          <span class="w-10 h-10 rounded-xl bg-volt grid place-items-center shrink-0">${icon('card', 'w-5 h-5')}</span>
          <span class="text-ink/60">Muddatli to'lov: oyiga <b class="text-ink">${money(monthly)}</b> dan · 6 oy · 0% ustama</span>
        </div>
      </div>

      <div class="mt-8">
        <div class="font-bold text-sm">Rang</div>
        <div class="flex gap-2 mt-3">${P.colors.map(c => `<button data-color="${c}" class="w-12 h-12 rounded-full border-2 p-1 ${c === sel.color ? 'border-ink' : 'border-transparent'}" aria-label="Rang" aria-pressed="${c === sel.color}"><span class="block w-full h-full rounded-full border border-ink/10" style="background:${c}"></span></button>`).join('')}</div>
      </div>

      ${P.sizes ? `<div class="mt-7">
        <div class="flex justify-between"><span class="font-bold text-sm">O'lcham ${sel.size ? `<span class="text-ink/50 font-semibold">· ${sel.size}</span>` : ''}</span><button data-size-guide class="text-sm font-semibold underline underline-offset-4 text-ink/60 flex items-center gap-1.5">${icon('ruler', 'w-4 h-4')} O'lcham jadvali</button></div>
        <div class="grid grid-cols-4 sm:grid-cols-7 gap-2 mt-3">${P.sizes.map((s, i) => `<button data-size-pick="${s}" class="h-12 rounded-2xl font-bold border transition relative ${s === sel.size ? 'bg-ink text-white border-ink' : 'border-ink/15 bg-white hover:border-ink'} ${i === P.sizes.length - 1 ? 'text-ink/30 line-through pointer-events-none' : ''}">${s}</button>`).join('')}</div>
        <div id="size-hint" class="text-sm text-red-600 font-semibold mt-2 hidden">Iltimos, o'lchamni tanlang</div>
      </div>` : ''}

      <div class="flex gap-3 mt-8">
        <div class="flex items-center rounded-full bg-white h-14 px-1.5 border border-ink/10">
          <button data-q="-1" class="w-11 h-11 grid place-items-center rounded-full hover:bg-paper" aria-label="Kamaytirish">${icon('minus', 'w-4 h-4')}</button>
          <span class="w-8 text-center font-extrabold">${sel.qty}</span>
          <button data-q="1" class="w-11 h-11 grid place-items-center rounded-full hover:bg-paper" aria-label="Ko'paytirish">${icon('plus', 'w-4 h-4')}</button>
        </div>
        <button id="add" class="flex-1 h-14 rounded-full bg-ink text-white font-extrabold flex items-center justify-center gap-2 hover:bg-ink-700 transition">${icon('bag')} Savatga qo'shish</button>
      </div>
      <button id="buy" class="w-full h-14 rounded-full bg-volt text-ink font-extrabold mt-3 hover:brightness-95 transition">Hozir sotib olish</button>

      <div class="mt-8 bg-white rounded-[28px] divide-y divide-ink/5">
        ${[['truck', 'Ertaga yetkazamiz', `Toshkent bo'ylab. ${money(FREE_SHIPPING)}dan oshsa — bepul`], ['back', '14 kun ichida qaytarish', "O'lcham to'g'ri kelmasa — bepul almashtiramiz"], ['shield', 'Rasmiy kafolat', '12 oygacha ishlab chiqaruvchi kafolati']].map(([i, a, b]) => `
        <div class="flex items-center gap-4 p-5"><span class="w-11 h-11 rounded-2xl bg-paper grid place-items-center shrink-0">${icon(i, 'w-5 h-5')}</span><div><div class="font-bold">${a}</div><div class="text-sm text-ink/50">${b}</div></div></div>`).join('')}
      </div>

      <details class="mt-4 bg-white rounded-[28px] px-6 group/d" open>
        <summary class="flex items-center justify-between py-5 font-bold cursor-pointer list-none">Tavsif <span class="transition group-open/d:rotate-180">${icon('chev', 'w-5 h-5')}</span></summary>
        <p class="pb-6 text-ink/65 leading-relaxed">${esc(P.desc)}</p>
      </details>
    </div>`;
  updateBadges();
  const z = $('#zoom .zoom-in');
  $('#zoom').onmousemove = e => { const r = e.currentTarget.getBoundingClientRect(); z.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; };
  watchSticky();
}

// ---------- Afzalliklar bloki ----------
const FEATURES = {
  shoe: [['Yengil', "Har bir qadamda kam kuch sarflaysiz"], ['Amortizatsiya', "Ko'pik taglik zarbani yutadi"], ['Nafas oladi', "To'r ustki qism oyoqni quruq saqlaydi"]],
  default: [['Chidamli', "Kundalik intensiv foydalanishga mo'ljallangan"], ['Qulay', "Ergonomik shakl va sifatli materiallar"], ['Kafolat', "Rasmiy kafolat va oson qaytarish"]]
};
{
  const f = FEATURES[P.art] || FEATURES.default;
  $('#features').innerHTML = `<div class="bg-ink text-white rounded-[40px] overflow-hidden grid lg:grid-cols-2">
    <div class="relative min-h-[420px] p-10"><div class="glow absolute inset-0"></div>
      <div class="absolute inset-0 grid place-items-center font-display font-extrabold text-[160px] text-white/[.05] select-none" aria-hidden="true">PRO</div>
      <div class="art relative w-full h-full -rotate-6">${productImage(P, P.colors.find(c => c !== INK) || P.colors[0])}</div></div>
    <div class="p-10 xl:p-14 flex flex-col justify-center">
      <h2 class="font-display font-bold text-[34px] leading-tight">Nima uchun aynan shu model?</h2>
      <div class="mt-8 grid gap-6">${f.map(([a, b]) => `<div class="flex gap-5"><span class="w-12 h-12 rounded-2xl bg-volt text-ink grid place-items-center shrink-0">${icon('check', 'w-6 h-6')}</span><div><div class="font-bold text-lg">${a}</div><div class="text-white/55 mt-0.5">${b}</div></div></div>`).join('')}</div>
    </div></div>`;
  $('#specs').innerHTML = Object.entries({ ...P.specs, Kafolat: '12 oy', 'Ishlab chiqarilgan': 'Namuna ma’lumot' }).map(([k, v]) => `<div class="flex justify-between gap-6 py-5 border-b border-ink/5 last:border-0"><dt class="text-ink/55">${esc(k)}</dt><dd class="font-bold text-right">${esc(v)}</dd></div>`).join('');
}

// ---------- Birga xarid qilinadi ----------
{
  const pool = PRODUCTS.filter(p => p.id !== P.id && p.cat !== P.cat).sort((a, b) => b.reviews - a.reviews).slice(0, 2);
  const set = [P, ...pool];
  const chosen = new Set(set.map(p => p.id));
  const draw = () => {
    const pick = set.filter(p => chosen.has(p.id)), sum = pick.reduce((s, p) => s + p.price, 0);
    $('#fbt').innerHTML = `<h2 class="font-display font-bold text-[34px] tracking-tight mb-8">Ko'pincha birga olishadi</h2>
    <div class="bg-white rounded-[36px] p-8 grid lg:grid-cols-[minmax(0,1fr)_300px] gap-8 items-center">
      <div class="flex flex-wrap items-center gap-4">${set.map((p, i) => `${i ? `<span class="text-ink/25">${icon('plus', 'w-7 h-7')}</span>` : ''}
        <label class="relative w-48 cursor-pointer ${chosen.has(p.id) ? '' : 'opacity-40'} transition">
          <input type="checkbox" data-fbt="${p.id}" ${chosen.has(p.id) ? 'checked' : ''} ${i ? '' : 'disabled'} class="absolute top-3 left-3 w-5 h-5 accent-ink z-10">
          <span class="art block aspect-square rounded-[22px] p-5" style="background:${artBg(p)}">${productImage(p)}</span>
          <span class="block font-bold text-sm mt-3 leading-snug line-clamp-2">${esc(p.name)}</span>
          <span class="block font-extrabold mt-1">${money(p.price)}</span></label>`).join('')}</div>
      <div class="rounded-[28px] bg-paper p-7">
        <div class="text-sm text-ink/55">${pick.length} ta mahsulot uchun jami</div>
        <div class="text-[32px] font-extrabold tracking-tight mt-1">${money(sum)}</div>
        <button id="fbt-add" class="w-full h-14 mt-5 rounded-full bg-ink text-white font-extrabold flex items-center justify-center gap-2 hover:bg-volt hover:text-ink transition">${icon('bag')} Tanlanganlarni savatga</button>
      </div></div>`;
  };
  $('#fbt').addEventListener('change', e => { const c = e.target.closest('[data-fbt]'); if (c) { c.checked ? chosen.add(+c.dataset.fbt) : chosen.delete(+c.dataset.fbt); draw(); } });
  $('#fbt').addEventListener('click', e => { if (e.target.closest('#fbt-add')) { set.filter(p => chosen.has(p.id)).forEach(p => p.id === P.id ? cart.add(P.id, 1, sel.size, sel.color) : cart.add(p.id)); openCart(); } });
  draw();
}

// ---------- Sharhlar ----------
const REVIEWS = [
  { n: 'A. Karimov', d: '3 kun oldin', r: 5, t: "O'lchami aniq mos keldi, sifati kutganimdan ham yaxshi. Yetkazib berish ertasiga bo'ldi.", size: P.sizes ? P.sizes[3] : null },
  { n: 'D. Yusupova', d: '1 hafta oldin', r: 5, t: "Rangi rasmdagidek. Har kuni foydalanyapman, hozircha hech qanday muammo yo'q.", size: P.sizes ? P.sizes[1] : null },
  { n: 'S. Rahimov', d: '2 hafta oldin', r: 4, t: "Yaxshi mahsulot, narxiga arziydi. Qadoqlash biroz soddaroq edi.", size: P.sizes ? P.sizes[4] : null }
];
function drawReviews() {
  const dist = [5, 4, 3, 2, 1].map(s => [s, s === 5 ? 78 : s === 4 ? 15 : s === 3 ? 5 : s === 2 ? 1 : 1]);
  $('#reviews').innerHTML = `<div class="flex flex-wrap items-end justify-between gap-4 mb-8">
      <h2 class="font-display font-bold text-[34px] tracking-tight">Sharhlar <span class="text-ink/30">${P.reviews}</span></h2>
      <button data-write class="h-12 px-6 rounded-full bg-ink text-white font-bold flex items-center gap-2 hover:bg-volt hover:text-ink transition">${icon('edit', 'w-4 h-4')} Sharh yozish</button>
    </div>
    <div class="grid lg:grid-cols-[340px_minmax(0,1fr)] gap-6 items-start">
      <div class="bg-white rounded-[28px] p-8 lg:sticky lg:top-28">
        <div class="flex items-end gap-3"><span class="font-display font-bold text-[64px] leading-none">${P.rating}</span><span class="text-ink/40 mb-2">/ 5</span></div>
        <div class="mt-3">${stars(P.rating, 'w-5 h-5')}</div>
        <div class="text-sm text-ink/50 mt-2">${P.reviews} ta baho asosida</div>
        <div class="mt-6 space-y-2.5">${dist.map(([s, pct]) => `<div class="flex items-center gap-3 text-sm"><span class="w-3 font-bold">${s}</span>${icon('star', 'w-3.5 h-3.5 text-amber-400', true)}<span class="flex-1 h-2 rounded-full bg-paper overflow-hidden"><span class="block h-full bg-ink rounded-full" style="width:${pct}%"></span></span><span class="w-9 text-right text-ink/50">${pct}%</span></div>`).join('')}</div>
        <div class="mt-6 pt-6 border-t border-ink/5 text-sm"><span class="font-bold">O'lcham:</span> <span class="text-ink/60">ko'pchilik uchun aniq mos keladi</span></div>
      </div>
      <div class="space-y-4">
        <div class="text-[13px] text-ink/45 font-semibold">Shablon uchun namuna sharhlar</div>
        ${REVIEWS.map(r => `<article class="bg-white rounded-[28px] p-7">
          <div class="flex items-center gap-4">
            <span class="w-12 h-12 rounded-full bg-paper grid place-items-center font-display font-bold">${r.n[0]}</span>
            <div class="flex-1"><div class="font-bold flex items-center gap-2">${r.n} <span class="text-[11px] font-bold text-green-700 bg-green-50 rounded-full px-2 py-0.5">Xaridor</span></div><div class="text-sm text-ink/45">${r.d}${r.size ? ` · O'lcham: ${r.size}` : ''}</div></div>
            ${stars(r.r, 'w-4 h-4')}
          </div>
          <p class="mt-4 text-ink/70 leading-relaxed">${r.t}</p>
          <div class="mt-4 flex gap-4 text-sm text-ink/45 font-semibold"><button class="hover:text-ink">Foydali (0)</button><button class="hover:text-ink">Javob berish</button></div>
        </article>`).join('')}
        <button class="w-full h-14 rounded-full border-2 border-ink/10 font-bold hover:border-ink transition">Barcha ${P.reviews} ta sharhni ko'rish</button>
      </div>
    </div>`;
}

function writeReview() {
  const m = modal(`<form id="rv-form" class="p-10">
    <h3 class="font-display font-bold text-2xl">Sharh yozish</h3>
    <p class="text-ink/55 mt-1">${esc(P.name)}</p>
    <div class="mt-6 font-bold text-sm">Bahoyingiz</div>
    <div id="rv-stars" class="flex gap-1 mt-2 text-ink/15">${[1, 2, 3, 4, 5].map(i => `<button type="button" data-st="${i}" class="w-10 h-10" aria-label="${i} yulduz">${icon('star', 'w-9 h-9', true)}</button>`).join('')}</div>
    <label class="block mt-5"><span class="text-sm font-bold">Ismingiz</span><input required class="mt-2 w-full h-12 rounded-xl bg-paper px-4 text-[16px] outline-none border border-transparent focus:border-ink/25"></label>
    <label class="block mt-4"><span class="text-sm font-bold">Sharh</span><textarea required rows="4" class="mt-2 w-full rounded-xl bg-paper p-4 text-[16px] outline-none border border-transparent focus:border-ink/25" placeholder="Mahsulot haqida fikringiz"></textarea></label>
    <button class="mt-6 w-full h-14 rounded-full bg-ink text-white font-extrabold hover:bg-volt hover:text-ink transition">Yuborish</button>
  </form>`, 'max-w-lg');
  m.addEventListener('click', e => { const s = e.target.closest('[data-st]'); if (s) $$('[data-st]', m).forEach(b => b.classList.toggle('text-amber-400', +b.dataset.st <= +s.dataset.st)); });
  $('#rv-form', m).addEventListener('submit', e => { e.preventDefault(); m.remove(); toast(`<span class="w-9 h-9 rounded-full bg-volt text-ink grid place-items-center">${icon('check', 'w-5 h-5')}</span><span class="text-sm font-semibold">Rahmat! Sharhingiz tekshiruvdan so'ng chiqadi</span>`); });
}

function sizeGuide() {
  const shoe = P.cat === 'shoes';
  const rows = shoe ? SHOE_SIZES.map((s, i) => [s, (24.5 + i * .65).toFixed(1) + ' sm', 6 + i]) : WEAR_SIZES.map((s, i) => [s, (88 + i * 8) + '–' + (95 + i * 8) + ' sm', (164 + i * 6) + '–' + (172 + i * 6) + ' sm']);
  modal(`<div class="p-10">
    <h3 class="font-display font-bold text-2xl flex items-center gap-3">${icon('ruler', 'w-7 h-7')} O'lcham jadvali</h3>
    <p class="text-ink/55 mt-2">${shoe ? "Oyoq uzunligini tovondan eng uzun barmoq uchigacha o'lchang." : "Ko'krak aylanasini eng keng joyidan o'lchang."}</p>
    <table class="w-full mt-6 text-left"><thead><tr class="text-sm text-ink/50"><th class="py-3 font-semibold">O'lcham</th><th class="font-semibold">${shoe ? 'Oyoq uzunligi' : "Ko'krak"}</th><th class="font-semibold">${shoe ? 'US' : "Bo'y"}</th></tr></thead>
    <tbody>${rows.map(r => `<tr class="border-t border-ink/5 ${r[0] === sel.size ? 'bg-volt-50' : ''}"><td class="py-3.5 font-extrabold">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>
    <p class="text-[13px] text-ink/40 mt-5">Jadval namuna sifatida berilgan.</p></div>`, 'max-w-lg');
}

// ---------- Pastki qotib turuvchi panel ----------
function drawSticky() {
  $('#sticky-bar').innerHTML = `<div class="max-w-7xl mx-auto px-6 h-20 flex items-center gap-4">
    <span class="art w-12 h-12 rounded-xl p-1 shrink-0" style="background:${artBg(P, sel.color)}">${productImage(P, sel.color)}</span>
    <div class="flex-1 min-w-0"><div class="font-bold truncate">${esc(P.name)}</div><div class="text-sm text-ink/50">${sel.size ? "O'lcham: " + sel.size + ' · ' : ''}${money(P.price)}</div></div>
    <button data-sticky-add class="h-12 px-7 rounded-full bg-volt text-ink font-extrabold flex items-center gap-2 shrink-0">${icon('bag', 'w-[18px] h-[18px]')} Savatga</button></div>`;
}
let stickyIO;
function watchSticky() {
  drawSticky();
  stickyIO?.disconnect();
  stickyIO = new IntersectionObserver(([e]) => $('#sticky-bar').classList.toggle('translate-y-full', e.isIntersecting || e.boundingClientRect.top > 0));
  stickyIO.observe($('#add'));
}

function addToCart() {
  if (P.sizes && !sel.size) { scrollTo({ top: $('#pd').offsetTop - 100, behavior: 'smooth' }); $('#size-hint').classList.remove('hidden'); return false; }
  cart.add(P.id, sel.qty, sel.size, sel.color);
  return true;
}

document.addEventListener('click', e => {
  const t = e.target;
  const v = t.closest('[data-view]'); if (v) { sel.view = +v.dataset.view; drawProduct(); return; }
  const c = t.closest('[data-color]'); if (c) { sel.color = c.dataset.color; drawProduct(); return; }
  const s = t.closest('[data-size-pick]'); if (s) { sel.size = s.dataset.sizePick; drawProduct(); return; }
  const q = t.closest('[data-q]'); if (q) { sel.qty = Math.max(1, Math.min(99, sel.qty + +q.dataset.q)); drawProduct(); return; }
  if (t.closest('[data-size-guide]')) { sizeGuide(); return; }
  if (t.closest('[data-write]')) { writeReview(); return; }
  if (t.closest('[data-video]')) { sel.view = (sel.view + 1) % VIEWS.length; drawProduct(); return; }
  if (t.closest('#add') || t.closest('[data-sticky-add]')) { if (addToCart()) addedToast(P, sel.color); return; }
  if (t.closest('#buy')) { if (addToCart()) location.href = 'checkout.html'; }
});

drawProduct();
drawReviews();
$('#related').innerHTML = PRODUCTS.filter(p => p.id !== P.id).sort((a, b) => (b.cat === P.cat) - (a.cat === P.cat) || b.reviews - a.reviews).slice(0, 8).map(productCard).join('');
if (recentBefore.length) { $('#recent-wrap').classList.remove('hidden'); $('#recent').innerHTML = recentBefore.map(getProduct).filter(Boolean).map(productCard).join(''); }
updateBadges();
