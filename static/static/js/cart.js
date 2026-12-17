// Savat sahifasi
initPage('');

function draw() {
  const items = cart.items(), t = totals();
  $('#head').innerHTML = pageHead([['', 'Savat']], `Savat <span class="text-ink/30">${cart.count() || ''}</span>`);
  if (!items.length) {
    $('#cart-page').innerHTML = `<div class="lg:col-span-2 bg-white rounded-[40px] p-16 text-center">
      <div class="w-24 h-24 mx-auto rounded-full bg-paper grid place-items-center text-ink/40">${icon('bag', 'w-10 h-10')}</div>
      <p class="font-display font-bold text-3xl mt-6">Savatingiz bo'sh</p>
      <p class="text-ink/55 mt-2">Katalogdan o'zingizga yoqqan mahsulotlarni qo'shing.</p>
      <a href="shop.html" class="inline-flex mt-8 h-14 px-8 rounded-full bg-ink text-white font-extrabold items-center gap-2 hover:bg-volt hover:text-ink transition">Xaridni boshlash ${icon('arrow')}</a></div>`;
    return;
  }
  const left = Math.max(0, FREE_SHIPPING - t.sub);
  $('#cart-page').innerHTML = `
  <div class="space-y-6">
    <div class="bg-white rounded-[28px] p-6 flex items-center gap-5">
      <div class="w-12 h-12 rounded-2xl ${left ? 'bg-paper' : 'bg-volt'} grid place-items-center shrink-0">${icon('truck', 'w-6 h-6')}</div>
      <div class="flex-1">
        <div class="font-semibold">${left ? `Bepul yetkazib berishgacha yana <b>${money(left)}</b> qoldi` : 'Yetkazib berish <b>bepul</b> — ajoyib tanlov!'}</div>
        <div class="h-2 rounded-full bg-paper mt-2.5 overflow-hidden"><div class="h-full bg-ink rounded-full" style="width:${Math.min(100, t.sub / FREE_SHIPPING * 100)}%"></div></div>
      </div>
    </div>
    <div class="bg-white rounded-[28px] px-7 divide-y divide-ink/5">
      ${items.map((i, idx) => { const p = getProduct(i.id); if (!p) return ''; return `
      <div class="flex flex-wrap sm:flex-nowrap gap-6 py-6 items-center">
        <a href="product.html?id=${p.id}" class="art w-28 h-28 rounded-[20px] p-3 shrink-0" style="background:${artBg(p, i.color)}">${productImage(p, i.color)}</a>
        <div class="flex-1 min-w-[180px]">
          <div class="text-[13px] text-ink/45 font-semibold">${catName(p.cat)}</div>
          <a href="product.html?id=${p.id}" class="font-bold text-[17px] leading-snug hover:underline underline-offset-4">${esc(p.name)}</a>
          <div class="text-sm text-ink/55 mt-1 flex items-center gap-2">${i.size ? `O'lcham: <b class="text-ink">${esc(i.size)}</b> ·` : ''} Rang: <span class="inline-block w-4 h-4 rounded-full border border-ink/10" style="background:${i.color}"></span></div>
          <div class="flex gap-4 mt-2 text-sm font-semibold text-ink/45"><button data-move="${idx}" class="hover:text-ink flex items-center gap-1">${icon('heart', 'w-4 h-4')} Keyinroq olaman</button></div>
        </div>
        <div class="flex items-center rounded-full bg-paper h-12 px-1">
          <button data-qty="${idx}" data-d="-1" class="w-10 h-10 grid place-items-center rounded-full hover:bg-white" aria-label="Kamaytirish">${icon('minus', 'w-4 h-4')}</button>
          <span class="w-8 text-center font-extrabold">${i.qty}</span>
          <button data-qty="${idx}" data-d="1" class="w-10 h-10 grid place-items-center rounded-full hover:bg-white" aria-label="Ko'paytirish">${icon('plus', 'w-4 h-4')}</button>
        </div>
        <div class="w-36 text-right">${p.old ? `<div class="text-sm line-through text-ink/35">${money(p.old * i.qty)}</div>` : ''}<div class="font-extrabold text-lg">${money(p.price * i.qty)}</div></div>
        <button data-remove="${idx}" class="w-10 h-10 grid place-items-center rounded-full text-ink/35 hover:text-red-500 hover:bg-red-50" aria-label="O'chirish">${icon('trash', 'w-5 h-5')}</button>
      </div>`; }).join('')}
    </div>
    <div class="flex flex-wrap justify-between gap-3">
      <a href="shop.html" class="h-12 px-6 rounded-full border border-ink/15 font-bold flex items-center gap-2 hover:bg-white">${icon('chevl', 'w-4 h-4')} Xaridni davom ettirish</a>
      <button id="clear" class="h-12 px-6 rounded-full font-bold text-ink/50 hover:text-red-600">Savatni tozalash</button>
    </div>
  </div>

  <aside class="bg-white rounded-[28px] p-8 lg:sticky lg:top-28">
    <h2 class="font-display font-bold text-xl">Buyurtma xulosasi</h2>
    <dl class="mt-6 space-y-3 text-[15px]">
      <div class="flex justify-between"><dt class="text-ink/60">Mahsulotlar (${cart.count()})</dt><dd class="font-bold">${money(t.sub)}</dd></div>
      ${t.disc ? `<div class="flex justify-between text-green-700"><dt>Promo-kod ${t.code}</dt><dd class="font-bold">−${money(t.disc)}</dd></div>` : ''}
      <div class="flex justify-between"><dt class="text-ink/60">Yetkazib berish</dt><dd class="font-bold">${t.ship ? money(t.ship) : '<span class="text-green-700">Bepul</span>'}</dd></div>
    </dl>
    <form id="promo" class="flex gap-2 mt-6">
      <label for="promo-code" class="sr-only">Promo-kod</label>
      <input id="promo-code" value="${esc(t.code)}" placeholder="Promo-kod" class="flex-1 min-w-0 h-12 rounded-full bg-paper px-5 text-[16px] uppercase outline-none border border-transparent focus:border-ink/25">
      <button class="h-12 px-5 rounded-full border border-ink/15 font-bold hover:bg-paper">Qo'llash</button>
    </form>
    <div id="promo-msg" class="text-sm mt-2 font-semibold ${t.disc ? 'text-green-700' : 'hidden'}">${t.disc ? "Promo-kod qo'llandi: −10%" : ''}</div>
    <div class="flex justify-between items-baseline border-t border-ink/10 mt-6 pt-6">
      <span class="font-bold text-lg">Jami</span><span class="text-3xl font-extrabold tracking-tight">${money(t.total)}</span>
    </div>
    ${t.saved + t.disc ? `<div class="mt-2 text-right text-sm font-bold text-green-700">Umumiy tejash: ${money(t.saved + t.disc)}</div>` : ''}
    <a href="checkout.html" class="w-full h-14 rounded-full bg-volt text-ink font-extrabold mt-6 flex items-center justify-center gap-2 hover:brightness-95 transition">Rasmiylashtirishga o'tish ${icon('arrow')}</a>
    <div class="flex items-center justify-center gap-2 text-[13px] text-ink/45 mt-4">${icon('lock', 'w-4 h-4')} Ma'lumotlaringiz himoyalangan</div>
  </aside>`;
}

function drawUpsell() {
  const inCart = cart.items().map(i => i.id);
  $('#upsell').innerHTML = PRODUCTS.filter(p => !inCart.includes(p.id)).sort((a, b) => a.price - b.price).slice(0, 8).map(productCard).join('');
  updateBadges();
}
const refresh = () => { draw(); drawUpsell(); };

document.addEventListener('submit', e => {
  if (e.target.id !== 'promo') return;
  e.preventDefault();
  const code = $('#promo-code').value.trim().toUpperCase();
  if (PROMOS[code]) { promo.set(code); draw(); }
  else { const m = $('#promo-msg'); m.textContent = 'Bunday promo-kod topilmadi'; m.className = 'text-sm mt-2 font-semibold text-red-600'; }
});
document.addEventListener('click', e => {
  const mv = e.target.closest('[data-move]');
  if (mv) { const it = cart.items()[+mv.dataset.move]; if (!favs.has(it.id)) favs.toggle(it.id); cart.remove(+mv.dataset.move); toast(`<span class="w-9 h-9 grid place-items-center text-red-400">${icon('heart', 'w-5 h-5', true)}</span><span class="text-sm font-semibold">Sevimlilarga ko'chirildi</span>`); refresh(); return; }
  if (e.target.closest('#clear')) { cart.clear(); refresh(); return; }
  if (e.target.closest('[data-add],[data-qty],[data-remove]')) setTimeout(refresh, 0);
});
document.addEventListener('cart:change', refresh);
refresh();
