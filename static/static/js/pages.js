// Kichik sahifalar: sevimlilar, kirish, kabinet, biz haqimizda, aloqa, jurnal, maqola, 404
const PAGE_NAME = document.body.dataset.page;
initPage({ wishlist: 'wish', login: 'account', account: 'account', blog: 'blog', post: 'blog' }[PAGE_NAME] || '');

const field = (label, attrs = '', type = 'text') => `<label class="block"><span class="text-sm font-bold">${label}</span>
  <input type="${type}" ${attrs} class="mt-2 w-full h-[52px] rounded-2xl bg-paper px-4 text-[16px] outline-none border-2 border-transparent focus:border-ink focus:bg-white transition"></label>`;
const okToast = msg => toast(`<span class="w-9 h-9 rounded-full bg-volt text-ink grid place-items-center">${icon('check', 'w-5 h-5')}</span><span class="text-sm font-semibold">${msg}</span>`);

// ================= SEVIMLILAR =================
function wishlistPage() {
  const draw = () => {
    const list = favs.list().map(getProduct).filter(Boolean);
    $('#head').innerHTML = pageHead([['', 'Sevimlilar']], `Sevimlilar <span class="text-ink/30">${list.length || ''}</span>`, list.length ? "Yoqqan mahsulotlaringiz shu yerda saqlanadi." : '');
    $('#wish').innerHTML = list.length ? `
      <div class="flex justify-end gap-3 mb-6"><button id="wish-all" class="h-12 px-6 rounded-full bg-ink text-white font-bold flex items-center gap-2 hover:bg-volt hover:text-ink transition">${icon('bag', 'w-[18px] h-[18px]')} Hammasini savatga · ${money(list.reduce((s, p) => s + p.price, 0))}</button></div>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-5">${list.map(productCard).join('')}</div>` : `
      <div class="bg-white rounded-[40px] p-16 text-center">
        <div class="w-24 h-24 mx-auto rounded-full bg-paper grid place-items-center text-red-400">${icon('heart', 'w-10 h-10')}</div>
        <p class="font-display font-bold text-3xl mt-6">Hozircha bo'sh</p>
        <p class="text-ink/55 mt-2">Mahsulot kartochkasidagi yurakchani bosing — u shu yerda saqlanadi.</p>
        <a href="shop.html" class="inline-flex mt-8 h-14 px-8 rounded-full bg-ink text-white font-extrabold items-center gap-2">Katalogga o'tish ${icon('arrow')}</a></div>
      <h2 class="font-display font-bold text-[30px] tracking-tight mt-20 mb-8">Ommabop mahsulotlar</h2>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-5">${PRODUCTS.filter(p => p.tags.includes('hit')).slice(0, 4).map(productCard).join('')}</div>`;
    updateBadges();
  };
  document.addEventListener('click', e => {
    if (e.target.closest('[data-fav]')) setTimeout(draw, 0);
    if (e.target.closest('#wish-all')) { favs.list().forEach(id => cart.add(id)); openCart(); }
  });
  draw();
}

// ================= KIRISH =================
function loginPage() {
  let tab = location.hash === '#register' ? 'register' : 'login';
  const draw = () => {
    $('#auth').innerHTML = `
    <div class="relative bg-ink text-white rounded-[40px] overflow-hidden p-12 flex flex-col min-h-[420px]">
      <div class="glow absolute inset-0"></div>
      <div class="relative">${logo(true)}</div>
      <div class="art absolute inset-x-10 top-24 bottom-56 -rotate-[10deg]">${productImage(getProduct(1))}</div>
      <div class="relative mt-auto">
        <h1 class="font-display font-bold text-[36px] leading-tight">Hisobingiz bilan xarid qulayroq.</h1>
        <div class="grid gap-3 mt-6 text-white/70">${[['box', 'Buyurtmalar holatini kuzating'], ['gift', "Har xariddan bonus to'plang"], ['heart', 'Sevimlilar barcha qurilmalarda']].map(([i, t]) => `<div class="flex items-center gap-3"><span class="w-9 h-9 rounded-xl bg-white/10 text-volt grid place-items-center">${icon(i, 'w-[18px] h-[18px]')}</span>${t}</div>`).join('')}</div>
      </div>
    </div>
    <div class="bg-white rounded-[40px] p-10 lg:p-16 flex flex-col justify-center">
      <div class="flex gap-1 bg-paper rounded-full p-1.5 w-max">${[['login', 'Kirish'], ['register', "Ro'yxatdan o'tish"]].map(([k, t]) => `<button data-tab="${k}" class="h-11 px-6 rounded-full font-bold transition ${tab === k ? 'bg-ink text-white' : ''}">${t}</button>`).join('')}</div>
      <h2 class="font-display font-bold text-[30px] mt-8">${tab === 'login' ? 'Xush kelibsiz!' : 'Yangi hisob yaratish'}</h2>
      <p class="text-ink/55 mt-2">${tab === 'login' ? "Telefon raqamingiz va parolingizni kiriting." : "Bir daqiqada ro'yxatdan o'ting va birinchi xaridga 10% chegirma oling."}</p>
      <form id="auth-form" class="grid gap-4 mt-8 max-w-md">
        ${tab === 'register' ? field('Ism va familiya', 'required autocomplete="name"') : ''}
        ${field('Telefon raqam', 'required autocomplete="tel" placeholder="+998 __ ___ __ __"', 'tel')}
        <label class="block"><span class="flex justify-between text-sm font-bold">Parol ${tab === 'login' ? '<a href="#" class="font-semibold text-ink/50 underline underline-offset-4">Unutdingizmi?</a>' : ''}</span>
          <span class="relative block mt-2"><input id="pw" type="password" required autocomplete="${tab === 'login' ? 'current-password' : 'new-password'}" class="w-full h-[52px] rounded-2xl bg-paper pl-4 pr-14 text-[16px] outline-none border-2 border-transparent focus:border-ink focus:bg-white transition">
          <button type="button" data-pw class="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 grid place-items-center text-ink/45" aria-label="Parolni ko'rsatish">${icon('eye', 'w-5 h-5')}</button></span></label>
        ${tab === 'register' ? `<label class="flex items-start gap-3 text-sm text-ink/60"><input required type="checkbox" class="w-5 h-5 accent-ink mt-0.5"> Foydalanish shartlariga roziman</label>` : `<label class="flex items-center gap-3 text-sm text-ink/60"><input type="checkbox" class="w-5 h-5 accent-ink"> Meni eslab qol</label>`}
        <button class="h-14 rounded-full bg-ink text-white font-extrabold mt-2 hover:bg-volt hover:text-ink transition">${tab === 'login' ? 'Kirish' : "Ro'yxatdan o'tish"}</button>
      </form>
      <p class="text-[13px] text-ink/40 mt-6">Shablon: forma ma'lumotlarni hech qayerga yubormaydi.</p>
    </div>`;
  };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-tab]'); if (t) { tab = t.dataset.tab; draw(); }
    if (e.target.closest('[data-pw]')) { const p = $('#pw'); p.type = p.type === 'password' ? 'text' : 'password'; }
  });
  document.addEventListener('submit', e => { if (e.target.id === 'auth-form') { e.preventDefault(); location.href = 'account.html'; } });
  draw();
}

// ================= KABINET =================
function accountPage() {
  const ORDERS = [
    { n: 'MS-482193', d: '12-dekabr, 2026', s: "Yo'lda", c: 'bg-volt text-ink', ids: [1, 15], sum: 1018000 },
    { n: 'MS-377410', d: '28-noyabr, 2026', s: 'Yetkazildi', c: 'bg-green-50 text-green-700', ids: [8, 10, 13], sum: 747000 },
    { n: 'MS-301255', d: '2-noyabr, 2026', s: 'Yetkazildi', c: 'bg-green-50 text-green-700', ids: [4], sum: 359000 }
  ];
  const NAV_A = [['overview', 'Umumiy', 'grid'], ['orders', 'Buyurtmalar', 'box'], ['addresses', 'Manzillar', 'pin'], ['wish', 'Sevimlilar', 'heart'], ['profile', 'Profil', 'user']];
  const orderRow = o => `<article class="bg-white rounded-[28px] p-6">
    <div class="flex flex-wrap items-center gap-4">
      <div class="flex-1 min-w-[180px]"><div class="font-bold">${o.n}</div><div class="text-sm text-ink/45">${o.d}</div></div>
      <span class="h-8 px-3 rounded-full text-[13px] font-extrabold grid place-items-center ${o.c}">${o.s}</span>
      <div class="font-extrabold text-lg w-40 text-right">${money(o.sum)}</div>
    </div>
    <div class="flex items-center gap-3 mt-5 pt-5 border-t border-ink/5">
      ${o.ids.map(id => { const p = getProduct(id); return `<a href="product.html?id=${id}" class="art w-16 h-16 rounded-2xl p-1.5" style="background:${artBg(p)}" title="${esc(p.name)}">${productImage(p)}</a>`; }).join('')}
      <div class="ml-auto flex gap-2"><button data-repeat="${o.ids.join(',')}" class="h-11 px-5 rounded-full border border-ink/15 font-bold text-sm hover:bg-paper">Qayta buyurtma</button><button class="h-11 px-5 rounded-full bg-ink text-white font-bold text-sm">Batafsil</button></div>
    </div></article>`;
  const views = {
    overview: () => `<div class="bg-ink text-white rounded-[32px] p-9 relative overflow-hidden"><div class="glow absolute inset-0"></div>
        <div class="relative"><div class="text-white/55">Xush kelibsiz,</div><div class="font-display font-bold text-[32px] mt-1">Foydalanuvchi</div>
        <div class="flex flex-wrap gap-3 mt-6"><span class="h-10 px-4 rounded-full bg-volt text-ink font-extrabold grid place-items-center text-sm">Silver a'zo</span><span class="h-10 px-4 rounded-full bg-white/10 grid place-items-center text-sm">Gold darajagacha ${money(1240000)}</span></div></div></div>
      <div class="grid sm:grid-cols-3 gap-4 mt-4">${[['box', 'Buyurtmalar', ORDERS.length], ['gift', 'Bonus ballar', '12 400'], ['heart', 'Sevimlilar', favs.list().length]].map(([i, a, b]) => `<div class="bg-white rounded-[28px] p-6"><span class="w-11 h-11 rounded-2xl bg-paper grid place-items-center">${icon(i, 'w-5 h-5')}</span><div class="text-sm text-ink/50 mt-4">${a}</div><div class="font-display font-bold text-[28px]">${b}</div></div>`).join('')}</div>
      <h3 class="font-display font-bold text-xl mt-10 mb-4">Oxirgi buyurtma</h3>${orderRow(ORDERS[0])}
      <h3 class="font-display font-bold text-xl mt-10 mb-4">Siz uchun tanladik</h3>
      <div class="grid grid-cols-2 xl:grid-cols-3 gap-5">${PRODUCTS.filter(p => p.tags.includes('new')).slice(0, 3).map(productCard).join('')}</div>`,
    orders: () => `<div class="flex gap-2 mb-5">${['Hammasi', 'Faol', 'Yetkazilgan'].map((t, i) => `<button class="h-10 px-5 rounded-full font-bold text-sm ${i ? 'bg-white' : 'bg-ink text-white'}">${t}</button>`).join('')}</div><div class="space-y-4">${ORDERS.map(orderRow).join('')}</div>`,
    addresses: () => `<div class="grid md:grid-cols-2 gap-4">
      ${[['Uy', "Toshkent sh., namuna ko'chasi, 12-uy, 45-xonadon", true], ['Ish', "Toshkent sh., namuna ko'chasi, 7-bino", false]].map(([a, b, d]) => `<div class="bg-white rounded-[28px] p-7 ${d ? 'ring-2 ring-ink' : ''}"><div class="flex justify-between items-center"><span class="font-bold text-lg flex items-center gap-2">${icon('pin', 'w-5 h-5')} ${a}</span>${d ? '<span class="text-[12px] font-extrabold bg-volt rounded-full px-2.5 py-1">Asosiy</span>' : ''}</div><p class="text-ink/60 mt-3">${b}</p><div class="flex gap-4 mt-5 text-sm font-bold"><button class="underline underline-offset-4">Tahrirlash</button><button class="text-ink/40">O'chirish</button></div></div>`).join('')}
      <button class="rounded-[28px] border-2 border-dashed border-ink/15 p-7 min-h-[180px] grid place-items-center font-bold text-ink/50 hover:border-ink hover:text-ink transition"><span class="flex items-center gap-2">${icon('plus')} Yangi manzil</span></button></div>`,
    wish: () => { const l = favs.list().map(getProduct).filter(Boolean); return l.length ? `<div class="grid grid-cols-2 xl:grid-cols-3 gap-5">${l.map(productCard).join('')}</div>` : `<div class="bg-white rounded-[28px] p-12 text-center text-ink/55">Sevimlilar ro'yxati bo'sh. <a href="shop.html" class="font-bold text-ink underline">Katalog</a></div>`; },
    profile: () => `<form id="profile" class="bg-white rounded-[28px] p-8 grid md:grid-cols-2 gap-5">
      ${field('Ism', 'value="Foydalanuvchi"')}${field('Familiya', '')}${field('Telefon', 'value="+998 (90) 000-00-00"', 'tel')}${field('Elektron pochta', '', 'email')}
      <label class="block"><span class="text-sm font-bold">Tug'ilgan sana</span><input type="date" class="mt-2 w-full h-[52px] rounded-2xl bg-paper px-4 text-[16px] outline-none"></label>
      <div><span class="text-sm font-bold">Jins</span><div class="flex gap-2 mt-2">${['Erkak', 'Ayol'].map(g => `<label class="flex-1"><input type="radio" name="g" class="peer sr-only"><span class="block h-[52px] rounded-2xl border-2 border-ink/10 grid place-items-center font-bold peer-checked:border-ink cursor-pointer">${g}</span></label>`).join('')}</div></div>
      <div class="md:col-span-2 flex justify-end"><button class="h-14 px-8 rounded-full bg-ink text-white font-extrabold">Saqlash</button></div></form>`
  };
  const draw = () => {
    const cur = views[location.hash.slice(1)] ? location.hash.slice(1) : 'overview';
    $('#head').innerHTML = pageHead([['', 'Shaxsiy kabinet']], NAV_A.find(n => n[0] === cur)[1]);
    $('#account').innerHTML = `<aside class="bg-white rounded-[28px] p-4 lg:sticky lg:top-28">
        <div class="flex items-center gap-3 p-3"><span class="w-12 h-12 rounded-full bg-volt grid place-items-center font-display font-bold">F</span><div><div class="font-bold">Foydalanuvchi</div><div class="text-sm text-ink/45">+998 (90) 000-00-00</div></div></div>
        <nav class="mt-2 grid gap-1">${NAV_A.map(([k, t, i]) => `<a href="#${k}" class="h-12 px-4 rounded-2xl flex items-center gap-3 font-semibold transition ${cur === k ? 'bg-ink text-white' : 'hover:bg-paper'}">${icon(i, 'w-5 h-5')} ${t}</a>`).join('')}
          <a href="login.html" class="h-12 px-4 rounded-2xl flex items-center gap-3 font-semibold text-red-600 hover:bg-red-50">${icon('logout', 'w-5 h-5')} Chiqish</a></nav>
        <p class="text-[12px] text-ink/40 px-4 py-3">Shablon: namuna ma'lumotlar</p>
      </aside><div>${views[cur]()}</div>`;
    updateBadges();
  };
  addEventListener('hashchange', draw);
  document.addEventListener('click', e => { const r = e.target.closest('[data-repeat]'); if (r) { r.dataset.repeat.split(',').forEach(id => cart.add(+id)); openCart(); } });
  document.addEventListener('submit', e => { if (e.target.id === 'profile') { e.preventDefault(); okToast("Ma'lumotlar saqlandi"); } });
  draw();
}

// ================= BIZ HAQIMIZDA =================
const STORE_LIST = [['Chilonzor filiali', 'Toshkent, namuna manzil 1', '10:00–21:00'], ['Yunusobod filiali', 'Toshkent, namuna manzil 2', '10:00–21:00'], ['Sergeli filiali', 'Toshkent, namuna manzil 3', '10:00–20:00']];
const miniMap = (seed = 0) => `<svg viewBox="0 0 400 220" class="w-full h-full" aria-hidden="true"><rect width="400" height="220" fill="#ecede8"/>
  <g stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"><path d="M-10 ${70 + seed * 20}C120 ${40 + seed * 10} 220 ${150 - seed * 10} 420 ${110 + seed * 8}"/><path d="M${120 + seed * 40} -10V230"/><path d="M-10 180H420" stroke-width="8"/><path d="M${290 - seed * 30} -10 ${250 - seed * 20} 230" stroke-width="8"/></g>
  <path d="M0 ${200 - seed * 6}Q90 ${170} 170 220H0z" fill="#d6f0dc"/>
  <g transform="translate(${170 + seed * 30} ${86 + seed * 6})"><circle r="26" fill="#c4f82a" opacity=".35"/><circle r="11" fill="#0c0f0d"/><circle r="4" fill="#c4f82a"/></g></svg>`;

function aboutPage() {
  $('#about').innerHTML = `
  <section class="bg-ink text-white relative overflow-hidden">
    <div class="glow absolute inset-0"></div>
    <div class="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-10 items-center">
      <div>
        <nav class="text-sm text-white/45 font-semibold"><a href="index.html" class="hover:text-white">Bosh sahifa</a> / <span class="text-white">Biz haqimizda</span></nav>
        <h1 class="font-display font-bold text-[clamp(40px,5.4vw,72px)] leading-[1] tracking-tight mt-6">Sport — odat. Biz uni qulay qilamiz.</h1>
        <p class="text-white/60 text-lg mt-6 max-w-lg leading-relaxed">Master Sport — havaskor va professional sportchilar uchun do'kon. Har bir mahsulotni sinab ko'rib tanlaymiz: qulaylik, chidamlilik va narx o'rtasida to'g'ri muvozanat bo'lishi kerak.</p>
      </div>
      <div class="relative h-[420px]">
        <div class="art absolute left-0 top-0 w-[55%] -rotate-6">${productImage(getProduct(1))}</div>
        <div class="art absolute right-0 top-10 w-[42%] rotate-6">${productImage(getProduct(11))}</div>
        <div class="art absolute left-[28%] bottom-0 w-[40%]">${productImage(getProduct(4))}</div>
      </div>
    </div>
  </section>
  <div class="max-w-7xl mx-auto px-6">
    <section class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 -mt-12 relative" data-reveal>
      ${[['1 kun', "Toshkent bo'ylab yetkazish"], ['14 kun', 'bepul qaytarish muddati'], ['12 oy', 'rasmiy kafolat'], ['0%', "muddatli to'lov ustamasi"]].map(([a, b]) => `<div class="bg-white rounded-[28px] p-8 shadow-soft"><div class="font-display font-bold text-[40px] leading-none">${a}</div><div class="text-ink/55 mt-3">${b}</div></div>`).join('')}
    </section>
    <section class="mt-28 grid lg:grid-cols-12 gap-10" data-reveal>
      <h2 class="lg:col-span-5 font-display font-bold text-[clamp(30px,3.6vw,44px)] leading-[1.05] tracking-tight">Bizning qadriyatlarimiz</h2>
      <div class="lg:col-span-7 grid sm:grid-cols-2 gap-5">
        ${[['shield', 'Halollik', "Mahsulot haqida faqat to'g'ri ma'lumot: tarkib, o'lcham va kafolat."], ['zap', 'Tezlik', 'Buyurtmani tez tasdiqlaymiz va o’z vaqtida yetkazamiz.'], ['heart', "G'amxo'rlik", "O'lcham mos kelmasa — almashtirish bepul va oson."], ['check', 'Sifat', "Har bir partiyani sotuvdan oldin tekshiramiz."]].map(([i, a, b]) => `<div class="bg-white rounded-[28px] p-7"><span class="w-12 h-12 rounded-2xl bg-volt grid place-items-center">${icon(i, 'w-6 h-6')}</span><div class="font-bold text-lg mt-5">${a}</div><p class="text-ink/55 mt-1.5 leading-relaxed">${b}</p></div>`).join('')}
      </div>
    </section>
    <section id="stores" class="mt-28 scroll-mt-28" data-reveal>
      <div class="flex flex-wrap items-end justify-between gap-4 mb-8">
        <h2 class="font-display font-bold text-[clamp(30px,3.6vw,44px)] leading-[1.05] tracking-tight">Do'konlarimiz</h2>
        <span class="text-sm text-ink/45 font-semibold">Manzillar — namuna</span>
      </div>
      <div class="grid md:grid-cols-3 gap-5">${STORE_LIST.map(([a, b, h], i) => `<div class="bg-white rounded-[28px] overflow-hidden">
        <div class="h-48">${miniMap(i)}</div>
        <div class="p-7"><div class="font-display font-bold text-xl">${a}</div><div class="text-ink/55 mt-2 flex items-center gap-2">${icon('pin', 'w-4 h-4')} ${b}</div><div class="text-ink/55 mt-1 flex items-center gap-2">${icon('clock', 'w-4 h-4')} Har kuni ${h}</div>
        <a href="contact.html" class="mt-5 h-11 px-5 rounded-full border border-ink/15 font-bold text-sm inline-flex items-center gap-2 hover:bg-paper">Yo'nalish olish ${icon('arrow', 'w-4 h-4')}</a></div></div>`).join('')}</div>
    </section>
    <section class="mt-28 bg-volt rounded-[40px] p-12 lg:p-16 grid lg:grid-cols-[minmax(0,1fr)_auto] gap-8 items-center" data-reveal>
      <h2 class="font-display font-bold text-[clamp(28px,3.4vw,42px)] leading-[1.05] tracking-tight max-w-2xl">Keyingi mashg'ulotingizga kerakli hamma narsa — bir joyda.</h2>
      <a href="shop.html" class="h-16 px-9 rounded-full bg-ink text-white font-extrabold inline-flex items-center gap-2">Katalogga o'tish ${icon('arrow')}</a>
    </section>
  </div>`;
}

// ================= ALOQA =================
function contactPage() {
  const FAQ = [
    ['Yetkazib berish qancha vaqt oladi?', `Toshkent bo'ylab — 1 kun, viloyatlarga — 2–4 kun. ${money(FREE_SHIPPING)}dan ortiq buyurtmalarga yetkazish bepul, aks holda ${money(SHIPPING_PRICE)}.`],
    ["Qanday to'lash mumkin?", "Naqd pul, plastik karta (kuryer terminali orqali) yoki 6 oygacha 0% ustamasiz muddatli to'lov."],
    ["Mahsulotni qaytarsam bo'ladimi?", "Ha. Mahsulot ishlatilmagan va qadog'i saqlangan bo'lsa, 14 kun ichida qaytarish yoki almashtirish mumkin."],
    ["O'lcham to'g'ri kelmasa nima qilaman?", "Bepul almashtiramiz: kuryer yangi o'lchamni olib keladi va eskisini qaytarib oladi."],
    ['Buyurtmani qanday kuzataman?', "Shaxsiy kabinetdagi «Buyurtmalar» bo'limida holatini ko'rasiz, SMS orqali ham xabar beramiz."]
  ];
  $('#head').innerHTML = pageHead([['', 'Aloqa']], "Biz bilan bog'laning", 'Savol, taklif yoki buyurtma bo’yicha — har kuni 09:00 dan 21:00 gacha javob beramiz.');
  $('#contact').innerHTML = `
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      ${[['phone', 'Telefon', '+998 (71) 000-00-00'], ['send', 'Telegram', '@mastersport_namuna'], ['mail', 'Pochta', 'info@mastersport.namuna'], ['clock', 'Ish vaqti', 'Har kuni 09:00–21:00']].map(([i, a, b]) => `<div class="bg-white rounded-[28px] p-7"><span class="w-12 h-12 rounded-2xl bg-volt grid place-items-center">${icon(i, 'w-6 h-6')}</span><div class="text-sm text-ink/50 mt-5">${a}</div><div class="font-bold text-[17px] mt-0.5 break-all">${b}</div></div>`).join('')}
    </div>
    <div class="grid lg:grid-cols-2 gap-6 mt-6">
      <form id="msg" class="bg-white rounded-[32px] p-9 grid gap-4 content-start">
        <h2 class="font-display font-bold text-2xl">Xabar yuborish</h2>
        <div class="grid sm:grid-cols-2 gap-4">${field('Ismingiz', 'required autocomplete="name"')}${field('Telefon', 'required autocomplete="tel"', 'tel')}</div>
        <label class="block"><span class="text-sm font-bold">Mavzu</span><select class="mt-2 w-full h-[52px] rounded-2xl bg-paper px-4 text-[16px] outline-none">${['Buyurtma', 'Qaytarish', 'Hamkorlik', 'Boshqa'].map(o => `<option>${o}</option>`).join('')}</select></label>
        <label class="block"><span class="text-sm font-bold">Xabar</span><textarea required rows="5" class="mt-2 w-full rounded-2xl bg-paper p-4 text-[16px] outline-none border-2 border-transparent focus:border-ink focus:bg-white"></textarea></label>
        <button class="h-14 rounded-full bg-ink text-white font-extrabold hover:bg-volt hover:text-ink transition">Yuborish</button>
      </form>
      <div class="bg-white rounded-[32px] overflow-hidden relative min-h-[420px]">${miniMap(1)}
        <div class="absolute left-6 bottom-6 right-6 bg-white rounded-2xl p-5 shadow-soft flex items-center gap-4"><span class="w-11 h-11 rounded-xl bg-ink text-volt grid place-items-center">${icon('pin', 'w-5 h-5')}</span><div><div class="font-bold">Bosh ofis</div><div class="text-sm text-ink/55">Toshkent sh., namuna manzil · xarita joyi</div></div></div>
      </div>
    </div>
    <section id="faq" class="mt-24 grid lg:grid-cols-12 gap-10 scroll-mt-28" data-reveal>
      <h2 class="lg:col-span-4 font-display font-bold text-[clamp(30px,3.6vw,44px)] leading-[1.05] tracking-tight">Ko'p beriladigan savollar</h2>
      <div class="lg:col-span-8 grid gap-3">${FAQ.map(([q, a], i) => `<details class="bg-white rounded-[24px] px-7 group/d" ${i ? '' : 'open'}><summary class="flex items-center justify-between gap-4 py-6 font-bold text-lg cursor-pointer list-none">${q}<span class="w-9 h-9 rounded-full bg-paper grid place-items-center shrink-0 transition group-open/d:rotate-45">${icon('plus', 'w-4 h-4')}</span></summary><p class="pb-6 -mt-1 text-ink/60 leading-relaxed">${a}</p></details>`).join('')}</div>
    </section>`;
  $('#msg').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); okToast('Xabaringiz qabul qilindi (shablon)'); });
}

// ================= JURNAL =================
function blogPage() {
  let cat = '';
  const cats = [...new Set(POSTS.map(p => p.cat))];
  const draw = () => {
    const list = POSTS.filter(p => !cat || p.cat === cat), [first, ...rest] = list;
    $('#head').innerHTML = pageHead([['', 'Jurnal']], 'Jurnal', "Jihoz tanlash, mashg'ulot va sog'lom odatlar haqida maqolalar.");
    $('#blog').innerHTML = `<div class="flex flex-wrap gap-2 mb-10">${['', ...cats].map(c => `<button data-bcat="${c}" class="h-10 px-5 rounded-full font-bold text-sm transition ${cat === c ? 'bg-ink text-white' : 'bg-white hover:bg-ink/[.06]'}">${c || 'Hammasi'}</button>`).join('')}</div>
      ${first ? `<a href="post.html?id=${first.id}" class="group grid lg:grid-cols-2 gap-10 items-center">
        ${artTile(first.art, first.color, 'aspect-[4/3] rounded-[36px] p-12')}
        <div><div class="flex items-center gap-3 text-[13px] font-semibold text-ink/50"><span class="bg-volt rounded-full px-3 py-1 text-ink">${first.cat}</span>${first.date} · ${first.read}</div>
          <h2 class="font-display font-bold text-[clamp(30px,3.4vw,44px)] leading-[1.05] tracking-tight mt-5 group-hover:underline decoration-volt-600 decoration-[3px] underline-offset-[6px]">${esc(first.title)}</h2>
          <p class="text-ink/60 text-lg mt-4 leading-relaxed">${esc(first.excerpt)}</p>
          <span class="mt-7 h-12 px-6 rounded-full bg-ink text-white font-bold inline-flex items-center gap-2">O'qish ${icon('arrow', 'w-4 h-4')}</span></div></a>` : ''}
      <div class="grid md:grid-cols-3 gap-8 mt-16">${rest.map(p => postCard(p)).join('')}</div>`;
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-bcat]'); if (b) { cat = b.dataset.bcat; draw(); } });
  draw();
}

// ================= MAQOLA =================
function postPage() {
  const p = POSTS.find(x => x.id === +param('id')) || POSTS[0];
  document.title = p.title + ' — Master Sport';
  const prods = PRODUCTS.filter(x => x.art === p.art || SPORTS.some(s => s.art === p.art && s.ids.includes(x.id))).slice(0, 4);
  $('#post').innerHTML = `
  <article class="max-w-7xl mx-auto px-6">
    <header class="max-w-3xl mx-auto text-center pt-12">
      <nav class="text-sm text-ink/45 font-semibold"><a href="index.html" class="hover:text-ink">Bosh sahifa</a> / <a href="blog.html" class="hover:text-ink">Jurnal</a></nav>
      <span class="inline-block mt-8 bg-volt rounded-full px-4 py-1.5 text-sm font-extrabold">${p.cat}</span>
      <h1 class="font-display font-bold text-[clamp(34px,4.6vw,58px)] leading-[1.05] tracking-tight mt-5">${esc(p.title)}</h1>
      <p class="text-ink/55 text-lg mt-5">${esc(p.excerpt)}</p>
      <div class="text-sm text-ink/45 font-semibold mt-5">${p.date} · ${p.read} o'qish</div>
    </header>
    ${artTile(p.art, p.color, 'aspect-[21/9] rounded-[40px] p-10 mt-12')}
    <div class="grid lg:grid-cols-[80px_minmax(0,1fr)_80px] gap-8 max-w-4xl mx-auto mt-14">
      <div class="hidden lg:flex flex-col gap-2 sticky top-28 self-start">
        <button data-share class="w-12 h-12 rounded-full bg-white grid place-items-center" aria-label="Havolani nusxalash">${icon('send', 'w-5 h-5')}</button>
      </div>
      <div class="prose-ms">${p.body.map(t => `<p>${esc(t)}</p>`).join('')}
        <div class="mt-10 p-7 rounded-[28px] bg-white flex items-center gap-5"><span class="w-12 h-12 rounded-2xl bg-volt grid place-items-center shrink-0">${icon('zap', 'w-6 h-6')}</span><div><div class="font-bold">Maslahat kerakmi?</div><div class="text-ink/55 text-[15px]">Mutaxassislarimiz to'g'ri jihoz tanlashga yordam beradi. <a href="contact.html" class="font-bold text-ink underline underline-offset-4">Bog'lanish</a></div></div></div>
      </div>
    </div>
  </article>
  <div class="max-w-7xl mx-auto px-6">
    ${prods.length ? `<section class="mt-24" data-reveal><h2 class="font-display font-bold text-[30px] tracking-tight mb-8">Maqolada tilga olingan</h2><div class="grid grid-cols-2 lg:grid-cols-4 gap-5">${prods.map(productCard).join('')}</div></section>` : ''}
    <section class="mt-24" data-reveal><h2 class="font-display font-bold text-[30px] tracking-tight mb-8">Yana o'qing</h2><div class="grid md:grid-cols-3 gap-8">${POSTS.filter(x => x.id !== p.id).slice(0, 3).map(x => postCard(x)).join('')}</div></section>
  </div>`;
  document.addEventListener('click', e => { if (e.target.closest('[data-share]')) navigator.clipboard?.writeText(location.href).then(() => okToast('Havola nusxalandi'), () => okToast('Havolani manzil satridan nusxalang')); });
  updateBadges();
}

// ================= 404 =================
function notFoundPage() {
  $('#nf').innerHTML = `<div class="bg-ink text-white rounded-[40px] relative overflow-hidden min-h-[600px] grid lg:grid-cols-2 items-center">
    <div class="glow absolute inset-0"></div>
    <div class="relative p-12 lg:p-16">
      <div class="font-display font-extrabold text-[clamp(110px,16vw,200px)] leading-none text-volt">404</div>
      <h1 class="font-display font-bold text-[34px] leading-tight mt-4">To'p darvozadan chiqib ketdi.</h1>
      <p class="text-white/60 text-lg mt-4 max-w-md">Siz qidirgan sahifa topilmadi. Balki u ko'chirilgan yoki manzilda xato bor.</p>
      <div class="flex flex-wrap gap-3 mt-9">
        <a href="index.html" class="h-14 px-7 rounded-full bg-volt text-ink font-extrabold grid place-items-center">Bosh sahifaga</a>
        <button data-search-open class="h-14 px-7 rounded-full border border-white/20 font-bold flex items-center gap-2 hover:bg-white hover:text-ink transition">${icon('search', 'w-5 h-5')} Qidirish</button>
      </div>
    </div>
    <div class="relative h-[460px] hidden lg:block"><div class="art absolute inset-10 rotate-12 drop-shadow-[0_40px_40px_rgba(0,0,0,.5)]">${productImage(getProduct(4))}</div></div>
  </div>
  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">${CATEGORIES.slice(0, 4).map(c => `<a href="shop.html?cat=${c.slug}" class="bg-white rounded-[24px] p-5 flex items-center gap-4 font-bold hover:shadow-soft transition">${artTile(c.art, c.color, 'w-14 h-14 rounded-2xl p-2 shrink-0')}${c.name}</a>`).join('')}</div>`;
}

({ wishlist: wishlistPage, login: loginPage, account: accountPage, about: aboutPage, contact: contactPage, blog: blogPage, post: postPage, '404': notFoundPage }[PAGE_NAME] || (() => { }))();
