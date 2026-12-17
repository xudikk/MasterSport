// =============================================================
//  Mahsulotlar va kategoriyalar (NAMUNA ma'lumotlar).
//  Django ulanganda bu fayl o'rniga ma'lumotlar bazadan keladi:
//  masalan /api/products/ dan JSON yoki shablon (template) orqali.
// =============================================================

const CATEGORIES = [
  { slug: 'shoes',       name: "Poyabzal",     art: 'shoe',      color: '#c4f82a' },
  { slug: 'apparel',     name: "Kiyim",        art: 'tshirt',    color: '#0c0f0d' },
  { slug: 'fitness',     name: "Fitnes jihozlari", art: 'dumbbell', color: '#232825' },
  { slug: 'balls',       name: "To'plar",      art: 'basketball', color: '#f97316' },
  { slug: 'combat',      name: "Yakkakurash",  art: 'gloves',    color: '#dc2626' },
  { slug: 'accessories', name: "Aksessuarlar", art: 'bottle',    color: '#2563eb' }
];

const SHOE_SIZES = ['39', '40', '41', '42', '43', '44', '45'];
const WEAR_SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

const PRODUCTS = [
  { id: 1, name: "Velocity Run 2 yugurish krossovkasi", cat: 'shoes', art: 'shoe', colors: ['#c4f82a', '#0c0f0d', '#f4f4f2'],
    price: 899000, old: 1199000, rating: 4.9, reviews: 214, tags: ['hit', 'sale'], sizes: SHOE_SIZES, stock: 12,
    desc: "Har kuni yugurish uchun yengil va javobgar krossovka. Ko'pik taglik zarbani yutadi, to'r ustki qism oyoqni nafas oldiradi.",
    specs: { "Og'irligi": '265 g', "Taglik": "EVA ko'pik", "Ustki qism": "Nafas oluvchi to'r", "Maqsad": "Asfalt, stadion" } },
  { id: 2, name: "Street Pro kundalik krossovka", cat: 'shoes', art: 'shoe', colors: ['#0c0f0d', '#2563eb', '#f4f4f2'],
    price: 749000, rating: 4.7, reviews: 96, tags: ['new'], sizes: SHOE_SIZES, stock: 30,
    desc: "Shahar va zal uchun universal krossovka. Mustahkam rezina taglik va qulay yumshoq ichlik.",
    specs: { "Og'irligi": '310 g', "Taglik": 'Rezina', "Ustki qism": 'Sintetik teri', "Maqsad": 'Kundalik, zal' } },
  { id: 3, name: "Trail Grip tog' krossovkasi", cat: 'shoes', art: 'shoe', colors: ['#f97316', '#0c0f0d'],
    price: 1049000, old: 1290000, rating: 4.8, reviews: 61, tags: ['sale'], sizes: SHOE_SIZES, stock: 8,
    desc: "Notekis yo'llar va tog' sayohatlari uchun chuqur protektorli, suv o'tkazmaydigan krossovka.",
    specs: { "Og'irligi": '340 g', "Taglik": 'Chuqur protektor', "Himoya": "Suv o'tkazmaydi", "Maqsad": "Tog', o'rmon" } },
  { id: 4, name: "Match Ball Pro futbol to'pi", cat: 'balls', art: 'football', colors: ['#0c0f0d', '#2563eb'],
    price: 329000, rating: 4.9, reviews: 178, tags: ['hit'], stock: 40,
    desc: "Rasmiy o'lcham (5) va og'irlikdagi musobaqa to'pi. Termo-payvandlangan panellar aniq zarba beradi.",
    specs: { "O'lcham": '5', "Og'irligi": '430 g', "Panellar": 'Termo-payvand', "Maydon": "Tabiiy va sun'iy" } },
  { id: 5, name: "Court X basketbol to'pi", cat: 'balls', art: 'basketball', colors: ['#f97316'],
    price: 289000, old: 349000, rating: 4.6, reviews: 83, tags: ['sale'], stock: 25,
    desc: "Yopiq va ochiq maydonlar uchun kompozit teri qoplamali, qo'lda yaxshi ushlanadigan to'p.",
    specs: { "O'lcham": '7', "Qoplama": 'Kompozit teri', "Maydon": 'Yopiq / ochiq' } },
  { id: 6, name: "Dry-Fit mashg'ulot futbolkasi", cat: 'apparel', art: 'tshirt', colors: ['#0c0f0d', '#f4f4f2', '#c4f82a'],
    price: 189000, rating: 4.8, reviews: 152, tags: ['new', 'hit'], sizes: WEAR_SIZES, stock: 60,
    desc: "Terni tez bug'lantiradigan yengil mato. Mashg'ulot davomida quruq va salqin his qilasiz.",
    specs: { "Tarkibi": '88% poliester, 12% elastan', "Turi": "Erkin bichim", "Yuvish": '30°C' } },
  { id: 7, name: "Compression sport futbolkasi", cat: 'apparel', art: 'tshirt', colors: ['#2563eb', '#0c0f0d'],
    price: 229000, rating: 4.5, reviews: 47, tags: [], sizes: WEAR_SIZES, stock: 22,
    desc: "Mushaklarni qo'llab-quvvatlovchi kompression futbolka. Og'ir mashg'ulotlar uchun.",
    specs: { "Tarkibi": '80% neylon, 20% elastan', "Turi": 'Kompression', "Yuvish": '30°C' } },
  { id: 8, name: "Rezinali gantel to'plami 2 × 10 kg", cat: 'fitness', art: 'dumbbell', colors: ['#232825', '#c4f82a'],
    price: 459000, rating: 4.9, reviews: 129, tags: ['hit'], stock: 15,
    desc: "Rezina qoplamali disklar polni shikastlamaydi. Uyda mashq qilish uchun eng yaxshi boshlang'ich to'plam.",
    specs: { "Og'irligi": '2 × 10 kg', "Qoplama": 'Rezina', "Dasta": 'Xromlangan po’lat' } },
  { id: 9, name: "Girya 16 kg", cat: 'fitness', art: 'kettlebell', colors: ['#232825', '#f97316'],
    price: 379000, rating: 4.7, reviews: 58, tags: [], stock: 18,
    desc: "Quyma cho'yan girya, kukun bo'yoq qoplamali. Funksional va kuch mashg'ulotlari uchun.",
    specs: { "Og'irligi": '16 kg', "Material": "Quyma cho'yan", "Qoplama": "Kukun bo'yoq" } },
  { id: 10, name: "Yoga gilami Pro 6 mm", cat: 'fitness', art: 'mat', colors: ['#14b8a6', '#8b5cf6', '#0c0f0d'],
    price: 199000, old: 259000, rating: 4.8, reviews: 203, tags: ['sale', 'hit'], stock: 35,
    desc: "Sirpanmaydigan ikki tomonlama yuza, 6 mm qalinlik bo'g'imlarni himoya qiladi. Ko'tarish tasmasi bilan.",
    specs: { "Qalinligi": '6 mm', "O'lchami": '183 × 61 sm', "Material": 'TPE' } },
  { id: 11, name: "Boks qo'lqoplari 12 oz", cat: 'combat', art: 'gloves', colors: ['#dc2626', '#0c0f0d', '#2563eb'],
    price: 349000, rating: 4.7, reviews: 74, tags: ['new'], stock: 20,
    desc: "Ko'p qatlamli ko'pik to'ldirgich va mustahkam bilak mahkamlagichi. Mashg'ulot va sparring uchun.",
    specs: { "Og'irligi": '12 oz', "Material": 'PU teri', "Mahkamlash": 'Lipuchka' } },
  { id: 12, name: "Ace tennis raketkasi", cat: 'accessories', art: 'racket', colors: ['#0c0f0d', '#c4f82a'],
    price: 689000, old: 790000, rating: 4.6, reviews: 39, tags: ['sale'], stock: 9,
    desc: "Grafit kompozit ramka: yengil, ammo kuchli. Boshlovchi va havaskor o'yinchilar uchun.",
    specs: { "Og'irligi": '285 g', "Bosh o'lchami": '100 kv. dyuym', "Ramka": 'Grafit' } },
  { id: 13, name: "Speed sakrash arqoni", cat: 'fitness', art: 'rope', colors: ['#c4f82a', '#dc2626'],
    price: 89000, rating: 4.5, reviews: 112, tags: [], stock: 80,
    desc: "Podshipnikli dastalar tez va silliq aylanadi. Uzunligi sozlanadi.",
    specs: { "Uzunligi": '3 m (sozlanadi)', "Dasta": 'Podshipnikli' } },
  { id: 14, name: "Sport sumka 40 L", cat: 'accessories', art: 'bag', colors: ['#0c0f0d', '#2563eb'],
    price: 399000, rating: 4.8, reviews: 88, tags: ['hit'], stock: 14,
    desc: "Poyabzal uchun alohida bo'lim, suv o'tkazmaydigan tag va yelka tasmasi.",
    specs: { "Hajmi": '40 L', "Material": 'Poliester 600D', "Bo'limlar": '3 ta' } },
  { id: 15, name: "Termo butilka 750 ml", cat: 'accessories', art: 'bottle', colors: ['#c4f82a', '#0c0f0d', '#f4f4f2'],
    price: 119000, rating: 4.9, reviews: 167, tags: ['new'], stock: 50,
    desc: "Ikki devorli zanglamas po'lat: sovuqni 24 soat, issiqni 12 soat saqlaydi.",
    specs: { "Hajmi": '750 ml', "Material": "Zanglamas po'lat", "Saqlaydi": '24 / 12 soat' } },
  { id: 16, name: "Sport kepka", cat: 'apparel', art: 'cap', colors: ['#0c0f0d', '#c4f82a', '#f4f4f2'],
    price: 99000, old: 129000, rating: 4.6, reviews: 54, tags: ['sale'], stock: 45,
    desc: "Yengil, nafas oluvchi mato va sozlanadigan orqa tasma. Yugurish va ochiq havo uchun.",
    specs: { "Material": 'Poliester', "O'lchami": 'Sozlanadi' } },
  { id: 17, name: "Pulse fitnes bilaguzugi", cat: 'accessories', art: 'band', colors: ['#0c0f0d', '#c4f82a', '#2563eb'],
    price: 549000, rating: 4.7, reviews: 91, tags: ['new'], stock: 17,
    desc: "Qadamlar, puls va uyquni kuzatadi. Bir quvvatlashda 14 kungacha ishlaydi, suvga chidamli.",
    specs: { "Batareya": '14 kun', "Himoya": 'Suvga chidamli (5 ATM)', "Ekran": 'AMOLED' } }
];

// ---------- Ichki kategoriyalar (mega-menyu uchun) ----------
const SUBCATS = {
  shoes: ['Yugurish', 'Kundalik', "Tog' va trail", 'Zal uchun'],
  apparel: ['Futbolkalar', 'Kompression', 'Kepkalar', 'Sport kostyumlar'],
  fitness: ['Gantellar', 'Giryalar', 'Gilamlar', 'Arqonlar'],
  balls: ['Futbol', 'Basketbol', 'Voleybol'],
  combat: ["Qo'lqoplar", 'Bintlar', 'Himoya vositalari'],
  accessories: ['Sumkalar', 'Butilkalar', 'Gadjetlar', 'Raketkalar']
};

// ---------- Sport turlari ----------
const SPORTS = [
  { slug: 'run', name: 'Yugurish', art: 'shoe', color: '#c4f82a', ids: [1, 3, 15, 16, 17] },
  { slug: 'football', name: 'Futbol', art: 'football', color: '#0c0f0d', ids: [4, 2, 6, 14] },
  { slug: 'gym', name: 'Zal va fitnes', art: 'dumbbell', color: '#232825', ids: [8, 9, 10, 13, 7] },
  { slug: 'boxing', name: 'Boks', art: 'gloves', color: '#dc2626', ids: [11, 13, 7] },
  { slug: 'tennis', name: 'Tennis', art: 'racket', color: '#0c0f0d', ids: [12, 16, 15] },
  { slug: 'basket', name: 'Basketbol', art: 'basketball', color: '#f97316', ids: [5, 2, 6] }
];

// ---------- Jurnal maqolalari (namuna matnlar) ----------
const POSTS = [
  { id: 1, title: "Yugurish krossovkasini qanday tanlash kerak", cat: 'Yugurish', read: '6 daqiqa', date: '10-dekabr, 2026', art: 'shoe', color: '#c4f82a',
    excerpt: "Taglik qalinligi, oyoq kafti shakli va yuguradigan yuzangiz — to'g'ri juftlikni topish uchun uchta asosiy savol.",
    body: ["Krossovka tanlashda birinchi savol — qayerda yugurasiz. Asfalt va stadion uchun yumshoq ko'pik taglik zarbani yutadi, tuproq va tog' yo'llari uchun esa chuqur protektor kerak bo'ladi.",
      "Ikkinchi savol — oyoq kafti shakli. Ho'l oyoq bilan qog'ozga iz qoldiring: iz to'liq bo'lsa, kaft tekisroq va sizga barqarorlik beruvchi model mos keladi. Iz ingichka bo'lsa, neytral yumshoq model qulayroq.",
      "Uchinchisi — o'lcham. Krossovkani kechqurun o'lchang: kun davomida oyoq biroz kattalashadi. Bosh barmoq va krossovka uchi orasida taxminan bir barmoq eni bo'sh joy qolishi kerak.",
      "Va nihoyat, krossovka abadiy emas. Ko'pik taglik odatda 600–800 km dan keyin o'z xususiyatini yo'qotadi. Tizza yoki boldirda notanish og'riq paydo bo'lsa, juftlikni almashtirish vaqti kelgan bo'lishi mumkin."] },
  { id: 2, title: "Uyda 20 daqiqalik kuch mashg'uloti", cat: 'Fitnes', read: '5 daqiqa', date: '4-dekabr, 2026', art: 'dumbbell', color: '#232825',
    excerpt: "Bir juft gantel va gilam bilan butun tanani ishlatadigan oddiy reja — boshlovchilar uchun.",
    body: ["Uyda samarali mashq qilish uchun ko'p jihoz shart emas. Bir juft gantel, gilam va 20 daqiqa vaqt yetarli.",
      "Badanni 3–4 daqiqa qizdiring: joyida yurish, qo'llarni aylantirish, yengil o'tirib-turish. Keyin to'rtta mashqni aylana tarzida bajaring: gantel bilan o'tirib-turish, egilib tortish, yelkadan yuqoriga ko'tarish va planka.",
      "Har bir mashqni 40 soniya bajaring, 20 soniya dam oling. To'rtta mashq bir aylanani tashkil qiladi — shunday uch aylana qiling.",
      "Og'irlikni shunday tanlangki, oxirgi takrorlar qiyin bo'lsin, lekin texnika buzilmasin. Og'riq sezsangiz, to'xtang va mutaxassis bilan maslahatlashing."] },
  { id: 3, title: "Futbol to'pi: o'lcham va qoplama farqlari", cat: 'Futbol', read: '4 daqiqa', date: '27-noyabr, 2026', art: 'football', color: '#0c0f0d',
    excerpt: "3, 4 va 5-o'lcham kimga mos, termo-payvand va tikilgan panellar nimasi bilan farq qiladi.",
    body: ["Futbol to'plari uch asosiy o'lchamda bo'ladi. 3-o'lcham kichik bolalar uchun, 4-o'lcham taxminan 8–12 yoshdagilar uchun, 5-o'lcham esa o'smirlar va kattalar uchun rasmiy o'lcham.",
      "Panellar ikki xil biriktiriladi. Tikilgan to'plar chidamli va arzonroq, mashg'ulotlar uchun yaxshi. Termo-payvandlangan to'plarda choklar deyarli yo'q, shuning uchun ular suvni kam shimadi va parvozi aniqroq bo'ladi.",
      "Sun'iy maydonda o'ynasangiz, qoplamasi qalinroq to'p tanlang: sun'iy o't sirtni tezroq yeyadi.",
      "To'pning bosimini muntazam tekshiring — odatda u to'pning o'zida, ventil yonida yozilgan bo'ladi."] },
  { id: 4, title: "Yoga gilamining qalinligi nimaga ta'sir qiladi", cat: 'Fitnes', read: '3 daqiqa', date: '19-noyabr, 2026', art: 'mat', color: '#14b8a6',
    excerpt: "4, 6 yoki 8 mm — muvozanat va qulaylik o'rtasidagi tanlov.",
    body: ["Yupqa gilam (3–4 mm) poldagi muvozanatni yaxshi his qildiradi va tik turib bajariladigan pozalar uchun qulay. Uni yig'ib olib yurish ham oson.",
      "6 mm — eng ko'p tanlanadigan universal qalinlik. Tizza va tirsaklarni himoya qiladi, ammo muvozanatni ham sezilarli buzmaydi.",
      "8 mm va undan qalin gilamlar pilates, cho'zilish va qattiq polda mashq qilish uchun yaxshi, lekin muvozanat pozalarida beqarorroq bo'ladi.",
      "Qalinlikdan tashqari yuzaga ham e'tibor bering: terlaganda sirpanmasligi kerak."] },
  { id: 5, title: "Boks qo'lqopi og'irligini tanlash", cat: 'Boks', read: '4 daqiqa', date: '12-noyabr, 2026', art: 'gloves', color: '#dc2626',
    excerpt: "10, 12, 14 yoki 16 oz — maqsadingiz va vazningizga qarab qaysi biri mos.",
    body: ["Qo'lqop og'irligi untsiyada (oz) o'lchanadi va asosan ichidagi to'ldirgich miqdorini bildiradi.",
      "Qopga zarba berish va texnika mashg'ulotlari uchun ko'pchilik 12–14 oz tanlaydi. Sparring uchun odatda og'irroq — 14–16 oz qo'lqop ishlatiladi, chunki u sherigingizni ko'proq himoya qiladi.",
      "Vazningiz qancha katta bo'lsa, qo'lqop ham shuncha og'irroq bo'lishi tavsiya etiladi. Aniq talablarni murabbiyingiz yoki zalingiz qoidalaridan so'rang.",
      "Qo'lqop ichiga doim bint o'rang: u bilak va barmoq bo'g'imlarini mustahkamlaydi."] }
];
