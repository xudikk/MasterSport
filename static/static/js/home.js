// Bosh sahifa
initPage('home');

// ---------- Hero slayder ----------
{
  const SLIDES = [
    { id: 1, word: 'RUN', chip: 'Yugurish kolleksiyasi', title: "Har bir qadam — yangi rekord.", sub: "Velocity Run 2: 265 grammlik yengil krossovka, zarbani yutuvchi ko'pik taglik va nafas oluvchi to'r.", label: 'Yugurish' },
    { id: 11, word: 'FIGHT', chip: 'Boks va yakkakurash', title: "Kuchingizni to'g'ri yo'naltiring.", sub: "Ko'p qatlamli to'ldirgichli qo'lqoplar — qop, lapa va sparring uchun.", label: 'Boks' },
    { id: 4, word: 'PLAY', chip: 'Futbol', title: "Maydonda birinchi bo'ling.", sub: "Rasmiy o'lchamdagi termo-payvandlangan to'p: aniq zarba, barqaror parvoz.", label: 'Futbol' }
  ];
  let cur = 0, timer;
  $('#hero').innerHTML = SLIDES.map((s, i) => {
    const p = getProduct(s.id);
    return `<div class="hero-slide ${i ? '' : 'active'} absolute inset-0 px-6 grid lg:grid-cols-2 items-center gap-6 pb-24">
      <div class="relative z-10">
        <span class="inline-flex items-center gap-2 h-9 pl-1.5 pr-4 rounded-full bg-white/10 border border-white/10 text-sm font-bold"><span class="bg-volt text-ink rounded-full px-2.5 py-1 text-[12px] font-extrabold">2026</span>${s.chip}</span>
        <${i ? 'h2' : 'h1'} class="font-display font-bold text-[clamp(40px,5.6vw,76px)] leading-[1] tracking-tight mt-7 max-w-xl">${s.title}</${i ? 'h2' : 'h1'}>
        <p class="text-white/60 text-lg mt-6 max-w-md leading-relaxed">${s.sub}</p>
        <div class="flex flex-wrap items-center gap-3 mt-9">
          <button data-add="${p.id}" class="h-14 pl-6 pr-7 rounded-full bg-volt text-ink font-extrabold flex items-center gap-2 hover:brightness-95 transition">${icon('bag')} Savatga · ${money(p.price)}</button>
          <a href="product.html?id=${p.id}" class="h-14 px-7 rounded-full border border-white/20 font-bold flex items-center gap-2 hover:bg-white hover:text-ink transition">Batafsil ${icon('arrow', 'w-4 h-4')}</a>
        </div>
      </div>
      <div class="relative h-full hidden lg:block">
        <div class="absolute inset-0 grid place-items-center font-display font-extrabold text-[230px] leading-none text-white/[.07] select-none" aria-hidden="true">${s.word}</div>
        <div class="absolute right-0 top-[18%] w-[118px] h-[118px] rounded-full bg-volt text-ink grid place-items-center text-center rotate-12 z-10">
          <span class="font-display font-extrabold text-[22px] leading-none">${p.old ? '-' + discount(p) + '%' : 'Xit'}<br><span class="font-sans text-[11px] font-bold">${p.old ? 'chegirma' : 'mavsum'}</span></span></div>
        <a href="product.html?id=${p.id}" class="art absolute inset-x-0 top-[10%] bottom-[8%] -rotate-[10deg] drop-shadow-[0_50px_50px_rgba(0,0,0,.5)]">${productImage(p)}</a>
      </div>
    </div>`;
  }).join('');
  const nav = () => $('#hero-nav').innerHTML = SLIDES.map((s, i) => `<button data-slide="${i}" class="text-left group">
      <span class="block h-[3px] rounded-full bg-white/15 overflow-hidden"><span class="block h-full bg-volt ${i === cur ? 'bar-fill' : i < cur ? 'w-full' : 'w-0'}"></span></span>
      <span class="flex justify-between mt-3 text-sm font-bold ${i === cur ? 'text-white' : 'text-white/45 group-hover:text-white/80'}">${s.label}<span class="font-normal text-white/35 hidden sm:inline">${getProduct(s.id).name.split(' ').slice(0, 2).join(' ')}</span></span></button>`).join('');
  const go = i => {
    cur = (i + SLIDES.length) % SLIDES.length;
    $$('.hero-slide').forEach((el, k) => el.classList.toggle('active', k === cur));
    nav(); clearTimeout(timer); timer = setTimeout(() => go(cur + 1), 7000);
  };
  $('#hero-nav').addEventListener('click', e => { const b = e.target.closest('[data-slide]'); if (b) go(+b.dataset.slide); });
  go(0);
}

// ---------- Lenta ----------
{
  const words = ["Bepul yetkazib berish", "14 kun ichida qaytarish", "Sifat kafolati", "0% muddatli to'lov", "O'lchamni almashtirish bepul", "Har kuni 09:00–21:00 aloqada"];
  const row = words.map(w => `<span class="px-8 flex items-center gap-8">${w}<span class="text-ink/40">✦</span></span>`).join('');
  $('#ticker').innerHTML = row + row;
}

// ---------- Sport turlari (bento) ----------
$('#sports').innerHTML = SPORTS.slice(0, 5).map((s, i) => {
  const big = i === 0;
  const items = s.ids.map(getProduct);
  const from = Math.min(...items.map(p => p.price));
  return `<a href="shop.html?sport=${s.slug}" class="group relative rounded-[32px] overflow-hidden ${big ? 'col-span-2 lg:row-span-2 bg-ink text-white min-h-[420px]' : 'bg-white min-h-[260px]'} p-7 flex flex-col">
    ${big ? '<div class="glow absolute inset-0"></div>' : ''}
    <div class="relative flex justify-between items-start z-10">
      <div><div class="font-display font-bold ${big ? 'text-[34px]' : 'text-[22px]'} leading-tight">${s.name}</div>
      <div class="text-sm mt-1 ${big ? 'text-white/55' : 'text-ink/45'}">${items.length} ta mahsulot · ${money(from)}dan</div></div>
      <span class="w-11 h-11 rounded-full grid place-items-center transition ${big ? 'bg-volt text-ink' : 'bg-paper group-hover:bg-volt'}">${icon('arrow', 'w-5 h-5 -rotate-45 group-hover:rotate-0 transition')}</span>
    </div>
    <div class="art absolute ${big ? 'inset-x-10 bottom-0 top-28 -rotate-[8deg]' : 'right-[-8%] bottom-[-10%] w-[62%] aspect-square'}"><svg viewBox="0 0 400 400">${ART[s.art](s.color === INK && big ? '#f4f4f2' : s.color)}</svg></div>
  </a>`;
}).join('');

// ---------- Xaridorlar tanlovi ----------
{
  const tabs = [['all', 'Hammasi'], ['hit', 'Xitlar'], ['new', 'Yangi'], ['sale', 'Chegirma']];
  let cur = 'all';
  const draw = () => {
    $('#tabs').innerHTML = tabs.map(([k, t]) => `<button role="tab" aria-selected="${k === cur}" data-tab="${k}" class="h-10 px-5 rounded-full text-sm font-bold transition ${k === cur ? 'bg-ink text-white' : 'hover:bg-paper'}">${t}</button>`).join('');
    const list = PRODUCTS.filter(p => cur === 'all' || p.tags.includes(cur)).sort((a, b) => b.reviews - a.reviews).slice(0, 10);
    $('#best').innerHTML = list.map(productCard).join('');
    $('#best').scrollTo({ left: 0 });
    updateBadges();
  };
  $('#tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) { cur = b.dataset.tab; draw(); } });
  $$('[data-row]').forEach(b => b.onclick = () => { const r = $('#best'); r.scrollBy({ left: +b.dataset.row * r.clientWidth * .75, behavior: 'smooth' }); });
  draw();
}

// ---------- Obrazni xarid qiling (hotspotlar) ----------
{
  const LOOK = [
    { id: 6, x: 8, y: 6, w: 50, hx: 34, hy: 30 },
    { id: 16, x: 58, y: 4, w: 34, hx: 72, hy: 18 },
    { id: 15, x: 66, y: 40, w: 30, hx: 82, hy: 58 },
    { id: 1, x: 6, y: 52, w: 60, hx: 34, hy: 78 }
  ];
  const items = LOOK.map(l => getProduct(l.id));
  const total = items.reduce((s, p) => s + p.price, 0);
  $('#look').innerHTML = `
    <div class="lg:col-span-7 relative bg-white rounded-[40px] overflow-hidden aspect-[1/1] lg:aspect-auto lg:min-h-[640px]">
      <div class="absolute inset-0" style="background:radial-gradient(70% 60% at 50% 55%, #f6fde3, #fff 70%)"></div>
      <span class="absolute top-7 left-7 z-10 bg-ink text-white rounded-full px-4 h-9 grid place-items-center text-sm font-bold">Ertalabki yugurish obrazi</span>
      ${LOOK.map((l, i) => `<div class="art absolute" style="left:${l.x}%;top:${l.y}%;width:${l.w}%;aspect-ratio:1">${productImage(items[i], items[i].id === 6 ? '#0c0f0d' : undefined)}</div>`).join('')}
      ${LOOK.map((l, i) => { const p = items[i]; return `<div class="group/h absolute z-20" style="left:${l.hx}%;top:${l.hy}%">
        <button class="relative w-9 h-9 -ml-[18px] -mt-[18px] rounded-full bg-ink text-volt grid place-items-center shadow-soft" aria-label="${esc(p.name)}">
          <span class="absolute inset-0 rounded-full bg-ink/30 animate-ping"></span>${icon('plus', 'w-4 h-4 relative')}</button>
        <div class="absolute left-6 top-0 w-60 bg-white rounded-2xl p-4 shadow-soft invisible opacity-0 translate-y-1 group-hover/h:visible group-hover/h:opacity-100 group-hover/h:translate-y-0 group-focus-within/h:visible group-focus-within/h:opacity-100 transition">
          <a href="product.html?id=${p.id}" class="font-bold text-sm leading-snug block hover:underline">${esc(p.name)}</a>
          <div class="flex items-center justify-between mt-2"><span class="font-extrabold">${money(p.price)}</span><button data-add="${p.id}" class="w-9 h-9 rounded-full bg-ink text-white grid place-items-center hover:bg-volt hover:text-ink" aria-label="Savatga">${icon('bag', 'w-4 h-4')}</button></div>
        </div></div>`; }).join('')}
    </div>
    <div class="lg:col-span-5 flex flex-col">
      <h2 class="font-display font-bold text-[clamp(30px,3.6vw,44px)] leading-[1.05] tracking-tight">Obrazni to'liq xarid qiling</h2>
      <p class="text-ink/55 mt-4 text-lg leading-relaxed">Stilistlarimiz tanlagan to'plam: kiyim, poyabzal va aksessuarlar bir-biriga mos. Nuqtalarni bosib, har bir mahsulotni ko'ring.</p>
      <div class="mt-8 bg-white rounded-[28px] p-3 divide-y divide-ink/5">
        ${items.map(p => `<div class="flex items-center gap-4 p-3">
          <a href="product.html?id=${p.id}" class="art w-16 h-16 rounded-2xl p-1.5 shrink-0" style="background:${artBg(p)}">${productImage(p, p.id === 6 ? '#0c0f0d' : undefined)}</a>
          <div class="flex-1 min-w-0"><a href="product.html?id=${p.id}" class="font-bold text-[15px] leading-snug line-clamp-1 hover:underline">${esc(p.name)}</a><div class="text-sm text-ink/45">${catName(p.cat)}</div></div>
          <div class="font-extrabold text-[15px] whitespace-nowrap">${money(p.price)}</div></div>`).join('')}
      </div>
      <div class="mt-auto pt-8 flex items-center justify-between gap-4">
        <div><div class="text-sm text-ink/50">Obraz narxi</div><div class="text-[28px] font-extrabold tracking-tight">${money(total)}</div></div>
        <button id="look-add" class="h-14 px-7 rounded-full bg-ink text-white font-extrabold flex items-center gap-2 hover:bg-volt hover:text-ink transition">${icon('bag')} Hammasini savatga</button>
      </div>
    </div>`;
  $('#look-add').onclick = () => { LOOK.forEach(l => cart.add(l.id)); openCart(); };
}

// ---------- Kun taklifi + taymer ----------
{
  const p = getProduct(3);
  const left = p.stock, sold = 40 - left;
  $('#deal').innerHTML = `
    <div class="relative min-h-[480px] flex items-center justify-center p-10">
      <div class="glow absolute inset-0"></div>
      <div class="absolute w-[400px] h-[400px] rounded-full border border-white/10"></div>
      <div class="absolute w-[290px] h-[290px] rounded-full border border-white/10"></div>
      <a href="product.html?id=${p.id}" class="art relative w-full max-w-[460px] aspect-square -rotate-6">${productImage(p)}</a>
    </div>
    <div class="p-10 xl:p-14 flex flex-col justify-center">
      <span class="inline-flex w-max items-center gap-2 bg-volt text-ink rounded-full px-4 h-9 text-sm font-extrabold">${icon('zap', 'w-4 h-4', true)} Kun taklifi</span>
      <h2 class="font-display font-bold text-[36px] leading-tight mt-5">${esc(p.name)}</h2>
      <p class="text-white/60 mt-3 max-w-md">${esc(p.desc)}</p>
      <div class="flex items-baseline gap-4 mt-6"><span class="text-4xl font-extrabold">${money(p.price)}</span><span class="text-white/40 line-through">${money(p.old)}</span></div>
      <div class="text-volt font-bold mt-1">Siz ${money(p.old - p.price)} tejaysiz</div>
      <div class="mt-7 text-sm text-white/60">Taklif tugashiga:</div>
      <div id="countdown" class="flex gap-3 mt-2"></div>
      <div class="mt-7 max-w-md">
        <div class="flex justify-between text-sm"><span class="text-white/60">Sotildi: <b class="text-white">${sold}</b></span><span class="text-white/60">Qoldi: <b class="text-volt">${left} ta</b></span></div>
        <div class="h-2 bg-white/10 rounded-full mt-2 overflow-hidden"><div class="h-full bg-volt rounded-full" style="width:${sold / 40 * 100}%"></div></div>
      </div>
      <div class="flex gap-3 mt-8">
        <button data-add="${p.id}" class="h-14 px-8 rounded-full bg-volt text-ink font-extrabold flex items-center gap-2 hover:brightness-95">${icon('bag')} Savatga qo'shish</button>
        <a href="product.html?id=${p.id}" class="h-14 px-7 rounded-full border border-white/20 font-bold grid place-items-center hover:bg-white/10">Batafsil</a>
      </div>
    </div>`;
  const box = (v, l) => `<div class="w-[78px] h-[78px] rounded-2xl bg-white/[.07] border border-white/10 grid place-items-center text-center"><div><div class="font-display font-bold text-2xl">${String(v).padStart(2, '0')}</div><div class="text-[11px] text-white/50">${l}</div></div></div>`;
  const tick = () => {
    const now = new Date(), end = new Date(now); end.setHours(24, 0, 0, 0);
    const s = Math.max(0, Math.floor((end - now) / 1000));
    $('#countdown').innerHTML = box(Math.floor(s / 3600), 'soat') + box(Math.floor(s % 3600 / 60), 'daqiqa') + box(s % 60, 'soniya');
  };
  tick(); setInterval(tick, 1000);
}

// ---------- To'plam ----------
{
  const ids = [8, 9, 10], items = ids.map(getProduct);
  const total = items.reduce((s, p) => s + p.price, 0), price = Math.round(total * .85 / 1000) * 1000;
  $('#bundle').innerHTML = `
    <div class="relative z-10 max-w-[48%]">
      <span class="inline-block bg-ink text-volt rounded-full px-3 py-1 text-sm font-extrabold">-15% to'plamga</span>
      <h3 class="font-display font-bold text-[30px] leading-tight mt-4">Uy zali to'plami</h3>
      <p class="text-ink/70 mt-2 text-[15px]">Gantel, girya va yoga gilami — uyda to'liq mashg'ulot uchun.</p>
      <div class="mt-5"><div class="line-through text-ink/50 text-sm">${money(total)}</div><div class="text-3xl font-extrabold">${money(price)}</div></div>
      <button id="bundle-add" class="mt-6 h-12 px-6 rounded-full bg-ink text-white font-extrabold flex items-center gap-2 hover:bg-white hover:text-ink transition">${icon('bag', 'w-[18px] h-[18px]')} To'plamni olish</button>
    </div>
    <div class="absolute right-0 bottom-0 w-[50%] h-full">
      <div class="art absolute right-4 top-4 w-36">${productImage(items[1])}</div>
      <div class="art absolute right-24 bottom-20 w-48">${productImage(items[0])}</div>
      <div class="art absolute right-2 bottom-2 w-40">${productImage(items[2])}</div>
    </div>`;
  $('#bundle-add').onclick = () => { ids.forEach(id => cart.add(id)); openCart(); };
}

// ---------- Yangi kolleksiya ----------
{
  const p = getProduct(2);
  $('#newcol').innerHTML = `
    <div class="relative z-10 max-w-[50%]">
      <span class="inline-block bg-paper rounded-full px-3 py-1 text-sm font-extrabold">Yangi kelganlar</span>
      <h3 class="font-display font-bold text-[30px] leading-tight mt-4">Street Pro va yana ${PRODUCTS.filter(x => x.tags.includes('new')).length - 1} ta yangilik</h3>
      <p class="text-ink/60 mt-2 text-[15px]">Mavsumning eng so'nggi modellari endi do'konda.</p>
      <span class="mt-6 h-12 px-6 rounded-full bg-ink text-white font-extrabold inline-flex items-center gap-2 group-hover:bg-volt group-hover:text-ink transition">Ko'rish ${icon('arrow', 'w-4 h-4')}</span>
    </div>
    <div class="art absolute -right-6 bottom-0 w-[62%] aspect-square rotate-[-10deg]">${productImage(p, '#2563eb')}</div>`;
}

// ---------- Kategoriyalar ----------
$('#categories').innerHTML = CATEGORIES.map(c => `<a href="shop.html?cat=${c.slug}" class="group bg-white rounded-[28px] p-4 pb-5 hover:shadow-soft hover:-translate-y-1 transition duration-300">
    ${artTile(c.art, c.color, 'aspect-square rounded-[22px] p-5')}
    <div class="flex items-center justify-between mt-4 px-1">
      <div><div class="font-bold">${c.name}</div><div class="text-[13px] text-ink/45">${PRODUCTS.filter(p => p.cat === c.slug).length} ta mahsulot</div></div>
      <span class="w-9 h-9 rounded-full bg-paper grid place-items-center group-hover:bg-volt transition">${icon('arrow', 'w-4 h-4')}</span>
    </div></a>`).join('');

// ---------- Afzalliklar ----------
$('#perks').innerHTML = [
  ['truck', 'Tez yetkazish', "Toshkentda 1 kun, viloyatlarga 2–4 kun ichida."],
  ['shield', 'Sifat kafolati', "Har bir mahsulotga rasmiy kafolat beriladi."],
  ['back', 'Oson qaytarish', "14 kun ichida sababsiz qaytarish yoki almashtirish."],
  ['card', "Qulay to'lov", "Naqd, karta yoki 0% muddatli to'lov."]
].map(([i, t, d]) => `<div class="bg-white rounded-[28px] p-7">
  <div class="w-12 h-12 rounded-2xl bg-volt grid place-items-center">${icon(i, 'w-6 h-6')}</div>
  <div class="font-bold text-lg mt-5">${t}</div><p class="text-ink/55 mt-1.5 text-[15px] leading-relaxed">${d}</p></div>`).join('');

// ---------- Jurnal ----------
$('#posts').innerHTML = POSTS.slice(0, 3).map(p => postCard(p)).join('');
