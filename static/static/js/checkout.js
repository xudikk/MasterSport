// Buyurtmani rasmiylashtirish: 3 bosqich
initPage('');

const STORES = [
  ['chilonzor', 'Chilonzor filiali', "Toshkent, namuna manzil 1", '10:00–21:00'],
  ['yunusobod', 'Yunusobod filiali', "Toshkent, namuna manzil 2", '10:00–21:00'],
  ['sergeli', 'Sergeli filiali', "Toshkent, namuna manzil 3", '10:00–20:00']
];
const REGIONS = ["Toshkent shahri", "Toshkent viloyati", "Samarqand", "Buxoro", "Andijon", "Farg'ona", "Namangan", "Qashqadaryo", "Surxondaryo", "Xorazm", "Navoiy", "Jizzax", "Sirdaryo", "Qoraqalpog'iston"];
const SLOTS = ['10:00–13:00', '13:00–16:00', '16:00–19:00', '19:00–22:00'];
const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.getDate() + '-' + MONTHS[d.getMonth()]; };

const st = { step: 1, name: '', phone: '', email: '', ship: 'courier', region: REGIONS[0], address: '', date: 1, slot: SLOTS[1], store: STORES[0][0], pay: 'cash', months: 6, note: '' };

const input = (k, label, attrs = '') => `<label class="block"><span class="text-sm font-bold">${label}</span>
  <input data-k="${k}" value="${esc(st[k])}" ${attrs} class="mt-2 w-full h-[52px] rounded-2xl bg-paper px-4 text-[16px] outline-none border-2 border-transparent focus:border-ink focus:bg-white transition"></label>`;
const card = (group, val, a, b, extra = '') => `<label class="cursor-pointer block"><input type="radio" name="${group}" data-k="${group}" value="${val}" class="peer sr-only" ${st[group] === val ? 'checked' : ''}>
  <span class="flex items-start gap-3 rounded-2xl border-2 border-ink/10 p-5 peer-checked:border-ink peer-checked:bg-volt-50 peer-focus-visible:ring-2 ring-volt-600 transition h-full">
    <span class="w-5 h-5 rounded-full border-2 border-ink/25 mt-0.5 shrink-0 grid place-items-center">${st[group] === val ? '<span class="w-2.5 h-2.5 rounded-full bg-ink"></span>' : ''}</span>
    <span class="flex-1"><span class="flex justify-between gap-3 font-bold">${a}${extra}</span><span class="block text-sm text-ink/55 mt-0.5">${b}</span></span></span></label>`;

const STEPS = [['Aloqa', 'user'], ['Yetkazish', 'truck'], ["To'lov", 'card']];

function stepBody(n) {
  if (n === 1) return `<div class="grid md:grid-cols-2 gap-5">
      ${input('name', 'Ism va familiya', 'autocomplete="name" placeholder="Ismingiz"')}
      ${input('phone', 'Telefon raqam', 'type="tel" autocomplete="tel" placeholder="+998 __ ___ __ __"')}
      <div class="md:col-span-2">${input('email', "Elektron pochta (ixtiyoriy)", 'type="email" autocomplete="email" placeholder="chek va holat uchun"')}</div>
    </div>
    <p class="text-sm text-ink/50 mt-4">Hisobingiz bormi? <a href="login.html" class="font-bold text-ink underline underline-offset-4">Kirish</a> — ma'lumotlar avtomatik to'ldiriladi.</p>`;
  if (n === 2) return `<div class="grid md:grid-cols-2 gap-3">
      ${card('ship', 'courier', 'Kuryer orqali', 'Ertaga, siz tanlagan vaqtda', `<span class="text-sm">${totals('courier').ship ? money(SHIPPING_PRICE) : '<span class="text-green-700">Bepul</span>'}</span>`)}
      ${card('ship', 'pickup', "Do'kondan olib ketish", 'Bugundan tayyor bo’ladi', '<span class="text-sm text-green-700">Bepul</span>')}
    </div>
    ${st.ship === 'courier' ? `<div class="grid md:grid-cols-2 gap-5 mt-6">
      <label class="block"><span class="text-sm font-bold">Viloyat</span><select data-k="region" class="mt-2 w-full h-[52px] rounded-2xl bg-paper px-4 text-[16px] outline-none border-2 border-transparent focus:border-ink">${REGIONS.map(r => `<option ${r === st.region ? 'selected' : ''}>${r}</option>`).join('')}</select></label>
      ${input('address', "Manzil", 'autocomplete="street-address" placeholder="Ko\'cha, uy, xonadon"')}
    </div>
    <div class="mt-6 text-sm font-bold">Yetkazish kuni</div>
    <div class="grid grid-cols-3 gap-2 mt-3">${[1, 2, 3].map(d => `<button type="button" data-date="${d}" class="rounded-2xl border-2 p-3 text-center transition ${st.date === d ? 'border-ink bg-volt-50' : 'border-ink/10 hover:border-ink/30'}"><span class="block text-[13px] text-ink/50">${d === 1 ? 'Ertaga' : d === 2 ? 'Indinga' : '3 kundan keyin'}</span><span class="block font-bold">${day(d)}</span></button>`).join('')}</div>
    <div class="mt-5 text-sm font-bold">Vaqt oralig'i</div>
    <div class="flex flex-wrap gap-2 mt-3">${SLOTS.map(s => `<button type="button" data-slot="${s}" class="h-11 px-4 rounded-full border-2 font-bold text-sm transition ${st.slot === s ? 'border-ink bg-ink text-white' : 'border-ink/10 hover:border-ink/30'}">${s}</button>`).join('')}</div>`
    : `<div class="grid gap-3 mt-6">${STORES.map(([v, a, b, h]) => card('store', v, a, `${b} · ${h}`, '<span class="text-sm text-ink/50">Namuna</span>')).join('')}</div>`}`;
  return `<div class="grid md:grid-cols-3 gap-3">
      ${card('pay', 'cash', 'Naqd pul', 'Qabul qilganda')}
      ${card('pay', 'card', 'Plastik karta', 'Kuryer terminali orqali')}
      ${card('pay', 'split', "Muddatli to'lov", '0% ustama')}
    </div>
    ${st.pay === 'split' ? `<div class="mt-5 rounded-2xl bg-paper p-5"><div class="text-sm font-bold">Muddat</div>
      <div class="flex gap-2 mt-3">${[3, 6].map(m => `<button type="button" data-months="${m}" class="h-11 px-5 rounded-full font-bold text-sm ${st.months === m ? 'bg-ink text-white' : 'bg-white'}">${m} oy</button>`).join('')}</div>
      <div class="mt-3 text-ink/60">Oyiga <b class="text-ink text-lg">${money(Math.ceil(totals(st.ship).total / st.months / 1000) * 1000)}</b></div></div>` : ''}
    <label class="block mt-6"><span class="text-sm font-bold">Izoh (ixtiyoriy)</span>
      <textarea data-k="note" rows="3" class="mt-2 w-full rounded-2xl bg-paper p-4 text-[16px] outline-none border-2 border-transparent focus:border-ink focus:bg-white" placeholder="Kuryer uchun izoh">${esc(st.note)}</textarea></label>
    <label class="flex items-start gap-3 mt-5 text-sm text-ink/60 cursor-pointer"><input id="agree" type="checkbox" class="w-5 h-5 accent-ink mt-0.5"> Ommaviy oferta shartlari va maxfiylik siyosatiga roziman</label>`;
}

function stepSummary(n) {
  if (n === 1) return `${esc(st.name)} · ${esc(st.phone)}`;
  if (n === 2) return st.ship === 'pickup' ? `Olib ketish: ${STORES.find(s => s[0] === st.store)[1]}` : `Kuryer · ${esc(st.region)}, ${esc(st.address)} · ${day(st.date)}, ${st.slot}`;
  return '';
}

function validate(n) {
  if (n === 1) return st.name.trim() && st.phone.replace(/\D/g, '').length >= 9 ? '' : "Ism va to'g'ri telefon raqamni kiriting";
  if (n === 2) return st.ship === 'pickup' || st.address.trim() ? '' : 'Yetkazish manzilini kiriting';
  if (n === 3) return $('#agree')?.checked ? '' : 'Shartlarga rozilik bildiring';
  return '';
}

function draw() {
  const items = cart.items();
  $('#head').innerHTML = pageHead([['cart.html', 'Savat'], ['', 'Rasmiylashtirish']], 'Buyurtmani rasmiylashtirish');
  if (!items.length) {
    $('#checkout').innerHTML = `<div class="lg:col-span-2 bg-white rounded-[40px] p-16 text-center"><p class="font-display font-bold text-3xl">Savat bo'sh</p><p class="text-ink/55 mt-2">Rasmiylashtirish uchun avval mahsulot qo'shing.</p><a href="shop.html" class="inline-flex mt-8 h-14 px-8 rounded-full bg-ink text-white font-extrabold items-center">Katalogga o'tish</a></div>`;
    return;
  }
  const t = totals(st.ship);
  $('#checkout').innerHTML = `
  <div class="space-y-4">
    ${STEPS.map(([name, ic], i) => { const n = i + 1, done = n < st.step, cur = n === st.step; return `
    <section class="bg-white rounded-[28px] ${cur ? 'p-8' : 'px-8 py-6'} transition">
      <div class="flex items-center gap-4">
        <span class="w-11 h-11 rounded-full grid place-items-center shrink-0 ${done ? 'bg-volt' : cur ? 'bg-ink text-white' : 'bg-paper text-ink/35'}">${done ? icon('check', 'w-5 h-5') : icon(ic, 'w-5 h-5')}</span>
        <div class="flex-1 min-w-0"><div class="font-display font-bold text-xl ${!done && !cur ? 'text-ink/35' : ''}">${name}</div>${done ? `<div class="text-sm text-ink/55 truncate">${stepSummary(n)}</div>` : ''}</div>
        ${done ? `<button data-goto="${n}" class="text-sm font-bold underline underline-offset-4">O'zgartirish</button>` : ''}
      </div>
      ${cur ? `<div class="mt-7">${stepBody(n)}</div>
        <div id="err" class="hidden mt-4 text-red-600 font-semibold text-sm"></div>
        <div class="flex justify-between items-center mt-8">
          ${n > 1 ? `<button data-goto="${n - 1}" class="h-12 px-5 rounded-full font-bold text-ink/60 hover:text-ink flex items-center gap-1">${icon('chevl', 'w-4 h-4')} Orqaga</button>` : '<span></span>'}
          <button data-next class="h-14 px-8 rounded-full ${n === 3 ? 'bg-volt text-ink' : 'bg-ink text-white'} font-extrabold flex items-center gap-2 hover:brightness-95 transition">${n === 3 ? `Buyurtma berish · ${money(t.total)}` : 'Davom etish'} ${icon('arrow', 'w-5 h-5')}</button>
        </div>` : ''}
    </section>`; }).join('')}
  </div>

  <aside class="bg-white rounded-[28px] p-8 lg:sticky lg:top-28">
    <div class="flex justify-between items-baseline"><h2 class="font-display font-bold text-xl">Buyurtmangiz</h2><a href="cart.html" class="text-sm font-bold underline underline-offset-4">Tahrirlash</a></div>
    <div class="mt-5 space-y-4 max-h-[300px] overflow-y-auto pr-1">
      ${items.map(i => { const p = getProduct(i.id); return `<div class="flex items-center gap-4">
        <span class="relative art w-16 h-16 rounded-2xl p-1.5 shrink-0" style="background:${artBg(p, i.color)}">${productImage(p, i.color)}<span class="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-ink text-white text-[11px] font-bold grid place-items-center">${i.qty}</span></span>
        <div class="flex-1 min-w-0"><div class="font-bold text-sm leading-snug line-clamp-2">${esc(p.name)}</div><div class="text-[13px] text-ink/45">${i.size ? "O'lcham " + esc(i.size) : catName(p.cat)}</div></div>
        <div class="font-bold text-sm whitespace-nowrap">${money(p.price * i.qty)}</div></div>`; }).join('')}
    </div>
    <dl class="mt-6 pt-6 border-t border-ink/10 space-y-3 text-[15px]">
      <div class="flex justify-between"><dt class="text-ink/60">Mahsulotlar</dt><dd class="font-bold">${money(t.sub)}</dd></div>
      ${t.disc ? `<div class="flex justify-between text-green-700"><dt>Promo-kod ${t.code}</dt><dd class="font-bold">−${money(t.disc)}</dd></div>` : ''}
      <div class="flex justify-between"><dt class="text-ink/60">Yetkazib berish</dt><dd class="font-bold">${t.ship ? money(t.ship) : '<span class="text-green-700">Bepul</span>'}</dd></div>
    </dl>
    <div class="flex justify-between items-baseline border-t border-ink/10 mt-6 pt-6"><span class="font-bold text-lg">Jami</span><span class="text-3xl font-extrabold tracking-tight">${money(t.total)}</span></div>
    <div class="grid grid-cols-3 gap-2 mt-6 text-center text-[12px] font-semibold text-ink/55">
      <div class="rounded-2xl bg-paper py-3">${icon('lock', 'w-5 h-5 mx-auto mb-1')}Xavfsiz</div>
      <div class="rounded-2xl bg-paper py-3">${icon('back', 'w-5 h-5 mx-auto mb-1')}14 kun</div>
      <div class="rounded-2xl bg-paper py-3">${icon('shield', 'w-5 h-5 mx-auto mb-1')}Kafolat</div>
    </div>
  </aside>`;
}

function success() {
  const order = 'MS-' + Math.floor(100000 + Math.random() * 900000), t = totals(st.ship);
  const steps = [['Qabul qilindi', 'Hozir', true], ['Tasdiqlash', "15 daqiqa ichida qo'ng'iroq"], [st.ship === 'pickup' ? 'Tayyor' : "Yo'lda", st.ship === 'pickup' ? "Do'konda" : day(st.date)], [st.ship === 'pickup' ? 'Olib ketildi' : 'Yetkazildi', st.ship === 'pickup' ? '' : st.slot]];
  cart.clear(); promo.set('');
  $('#head').innerHTML = '';
  $('#checkout').innerHTML = `<div class="lg:col-span-2 bg-ink text-white rounded-[40px] overflow-hidden relative mt-10">
    <div class="glow absolute inset-0"></div>
    <div class="relative p-12 lg:p-16 text-center max-w-2xl mx-auto">
      <div class="w-24 h-24 mx-auto rounded-full bg-volt text-ink grid place-items-center fade-up">${icon('check', 'w-12 h-12')}</div>
      <h1 class="font-display font-bold text-[40px] leading-tight mt-8">Rahmat, ${esc(st.name.split(' ')[0])}!</h1>
      <p class="text-white/60 text-lg mt-3">Buyurtmangiz qabul qilindi. Raqami: <b class="text-volt">${order}</b> · ${money(t.total)}</p>
      <div class="grid grid-cols-4 gap-2 mt-12 text-left">${steps.map(([a, b, on], i) => `<div><div class="h-1 rounded-full ${on ? 'bg-volt' : 'bg-white/15'}"></div><div class="font-bold mt-3 text-sm ${on ? '' : 'text-white/60'}">${a}</div><div class="text-[13px] text-white/40">${b}</div></div>`).join('')}</div>
      <div class="flex flex-wrap justify-center gap-3 mt-12">
        <a href="account.html#orders" class="h-14 px-7 rounded-full bg-volt text-ink font-extrabold grid place-items-center">Buyurtmalarim</a>
        <a href="shop.html" class="h-14 px-7 rounded-full border border-white/20 font-bold grid place-items-center hover:bg-white hover:text-ink transition">Xaridni davom ettirish</a>
      </div>
      <p class="text-[13px] text-white/35 mt-8">Shablon: ma'lumotlar hech qayerga yuborilmadi.</p>
    </div></div>`;
  updateBadges(); scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('input', e => { const k = e.target.dataset.k; if (k && e.target.type !== 'radio') st[k] = e.target.value; });
document.addEventListener('change', e => { const k = e.target.dataset.k; if (k && e.target.type === 'radio') { st[k] = e.target.value; draw(); } if (k === 'region') st.region = e.target.value; });
document.addEventListener('click', e => {
  const t = e.target;
  const g = t.closest('[data-goto]'); if (g) { st.step = +g.dataset.goto; draw(); return; }
  const d = t.closest('[data-date]'); if (d) { st.date = +d.dataset.date; draw(); return; }
  const s = t.closest('[data-slot]'); if (s) { st.slot = s.dataset.slot; draw(); return; }
  const m = t.closest('[data-months]'); if (m) { st.months = +m.dataset.months; draw(); return; }
  if (t.closest('[data-next]')) {
    const err = validate(st.step);
    if (err) { const el = $('#err'); el.textContent = err; el.classList.remove('hidden'); return; }
    if (st.step === 3) success(); else { st.step++; draw(); }
  }
});
draw();
