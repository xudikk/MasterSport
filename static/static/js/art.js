// =============================================================
//  Mahsulot rasmlari (SVG illyustratsiyalar).
//  Haqiqiy foto qo'shilganda: product.image bo'lsa <img> ko'rsatiladi,
//  bo'lmasa shu chizmalar ishlatiladi (productImage funksiyasiga qarang).
// =============================================================

function mix(hex, to, t) {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const a = p(hex), b = p(to);
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
const shade = (c, t) => mix(c, '#000000', t);
const tint = (c, t) => mix(c, '#ffffff', t);
const isLight = c => { const v = parseInt(c.slice(1), 16); return ((v >> 16) * .3 + ((v >> 8) & 255) * .59 + (v & 255) * .11) > 170; };

const INK = '#0c0f0d';
let _uid = 0; // har bir SVG uchun noyob clipPath id
const VOLT = '#c4f82a';

function pentagon(cx, cy, r, rot) {
  return Array.from({ length: 5 }, (_, i) => {
    const a = rot + i * Math.PI * 2 / 5;
    return (cx + r * Math.sin(a)).toFixed(1) + ',' + (cy - r * Math.cos(a)).toFixed(1);
  }).join(' ');
}

const ART = {
  shoe(c) {
    const acc = isLight(c) ? INK : (c === VOLT ? INK : VOLT);
    return `
    <ellipse cx="205" cy="318" rx="165" ry="14" fill="#000" opacity=".1"/>
    <path d="M52 266c-6-44 16-76 54-84l50-12c14-24 40-28 62-14l28 18c22 28 50 42 92 50 32 6 46 26 46 46z" fill="${c}"/>
    <path d="M300 224c32 7 46 26 46 42h40c0-22-16-42-48-48z" fill="#000" opacity=".12"/>
    <path d="M106 182c22 8 48 4 56-18" fill="none" stroke="${shade(c, .35)}" stroke-width="7" stroke-linecap="round"/>
    <path d="M140 252l40-48 24 28 52-48" fill="none" stroke="${acc}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
    <g stroke="${isLight(c) ? INK : '#fff'}" stroke-width="7" stroke-linecap="round"><path d="M182 182l28-10M200 198l28-10M218 214l28-10"/></g>
    <path d="M42 266h344c5 0 7 4 6 9l-4 18c-3 11-11 17-22 17H70c-17 0-28-11-28-28z" fill="#fff"/>
    <path d="M44 292h340" stroke="${INK}" stroke-width="6"/>
    <path d="M42 266h344" stroke="${INK}" stroke-width="3" opacity=".25"/>`;
  },
  football(c) {
    const id = 'fb' + (++_uid);
    const pts = [0, 1, 2, 3, 4].map(i => { const a = i * Math.PI * 2 / 5; return [200 + 118 * Math.sin(a), 205 - 118 * Math.cos(a)]; });
    return `
    <ellipse cx="200" cy="335" rx="110" ry="12" fill="#000" opacity=".1"/>
    <clipPath id="${id}"><circle cx="200" cy="200" r="124"/></clipPath>
    <circle cx="200" cy="200" r="124" fill="#fff"/>
    <g clip-path="url(#${id})">
      <polygon points="${pentagon(200, 205, 44, 0)}" fill="${c}"/>
      ${pts.map(([x, y], i) => `<polygon points="${pentagon(x, y, 40, Math.PI / 5 + i * Math.PI * 2 / 5)}" fill="${c}"/>`).join('')}
      ${[0, 1, 2, 3, 4].map(i => { const a = i * Math.PI * 2 / 5; return `<path d="M${200 + 44 * Math.sin(a)} ${205 - 44 * Math.cos(a)}L${200 + 80 * Math.sin(a)} ${205 - 80 * Math.cos(a)}" stroke="${INK}" stroke-width="4" opacity=".55"/>`; }).join('')}
      <circle cx="150" cy="150" r="140" fill="#fff" opacity=".0"/>
      <path d="M76 200a124 124 0 0 0 248 0" fill="#000" opacity=".08"/>
    </g>
    <circle cx="200" cy="200" r="124" fill="none" stroke="${INK}" stroke-width="4" opacity=".25"/>
    <path d="M140 120a90 90 0 0 1 60-24" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`;
  },
  basketball(c) {
    return `
    <ellipse cx="200" cy="335" rx="110" ry="12" fill="#000" opacity=".1"/>
    <circle cx="200" cy="200" r="124" fill="${c}"/>
    <path d="M76 200a124 124 0 0 0 248 0" fill="#000" opacity=".1"/>
    <g fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round">
      <path d="M200 76v248M76 200h248M118 108c44 42 44 142 0 184M282 108c-44 42-44 142 0 184"/>
    </g>
    <path d="M128 132a96 96 0 0 1 52-40" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".45"/>`;
  },
  dumbbell(c) {
    const p = c, d = shade(c, .3);
    return `
    <ellipse cx="200" cy="300" rx="170" ry="12" fill="#000" opacity=".1"/>
    <rect x="96" y="191" width="208" height="18" rx="9" fill="#9aa19c"/>
    <rect x="96" y="191" width="208" height="6" rx="3" fill="#fff" opacity=".5"/>
    ${[0, 1].map(s => {
      const m = s ? (x => 400 - x) : (x => x);
      const r = (x, y, w, h, f) => `<rect x="${s ? m(x) - w : x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${f}"/>`;
      return r(64, 116, 44, 168, p) + r(38, 140, 28, 120, d) + r(108, 168, 16, 64, '#6b726d') + r(70, 124, 8, 152, '#fff').replace('fill="#fff"', 'fill="#fff" opacity=".18"');
    }).join('')}
    <rect x="178" y="186" width="44" height="28" rx="6" fill="${VOLT === c ? INK : VOLT}"/>`;
  },
  kettlebell(c) {
    return `
    <ellipse cx="200" cy="330" rx="120" ry="12" fill="#000" opacity=".1"/>
    <path d="M136 186c-6-80 134-80 128 0" fill="none" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <circle cx="200" cy="238" r="92" fill="${c}"/>
    <rect x="132" y="306" width="136" height="20" rx="8" fill="${shade(c, .3)}"/>
    <path d="M128 230a72 72 0 0 1 40-60" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".25"/>
    <rect x="164" y="214" width="72" height="44" rx="10" fill="${VOLT}"/>
    <text x="200" y="245" text-anchor="middle" font-family="Unbounded,Manrope,sans-serif" font-weight="800" font-size="26" fill="${INK}">16</text>`;
  },
  tshirt(c) {
    const acc = c === VOLT ? INK : VOLT;
    return `
    <ellipse cx="200" cy="350" rx="120" ry="10" fill="#000" opacity=".08"/>
    <path d="M140 78 64 120l32 70 38-18v164h132V172l38 18 32-70-76-42c-8 24-32 38-60 38s-52-14-60-38z" fill="${c}"/>
    <path d="M140 78c8 24 32 38 60 38s52-14 60-38" fill="none" stroke="${shade(c, .25)}" stroke-width="10"/>
    <path d="M64 120l32 70M336 120l-32 70" stroke="${acc}" stroke-width="10"/>
    <path d="M134 172v164h132V172" fill="none" stroke="#000" stroke-width="2" opacity=".08"/>
    <g transform="translate(176 150) scale(.75)"><path d="M0 46 17 4h11l6 16L51 4l-6.5 16L43 24 31 36h-6l-5-14-9 24Z" fill="${isLight(c) ? INK : '#fff'}"/><path d="M51 4h11L45 46H34Z" fill="${acc === INK && isLight(c) ? INK : VOLT}"/></g>`;
  },
  mat(c) {
    const d = shade(c, .25);
    return `
    <ellipse cx="200" cy="300" rx="170" ry="12" fill="#000" opacity=".1"/>
    <rect x="80" y="150" width="240" height="140" rx="0" fill="${c}"/>
    <ellipse cx="80" cy="220" rx="34" ry="70" fill="${d}"/>
    <ellipse cx="320" cy="220" rx="34" ry="70" fill="${tint(c, .15)}"/>
    <g fill="none" stroke="${d}" stroke-width="5"><ellipse cx="320" cy="220" rx="24" ry="52"/><ellipse cx="320" cy="220" rx="14" ry="32"/><ellipse cx="320" cy="220" rx="5" ry="12"/></g>
    <rect x="80" y="150" width="240" height="20" fill="#fff" opacity=".18"/>
    <rect x="150" y="146" width="22" height="148" fill="${INK}"/>
    <rect x="232" y="146" width="22" height="148" fill="${INK}"/>`;
  },
  gloves(c) {
    const d = shade(c, .25);
    return `
    <ellipse cx="205" cy="345" rx="110" ry="12" fill="#000" opacity=".1"/>
    <path d="M124 128c0-44 42-66 94-66s96 26 96 84v74c0 32-22 54-54 54H178c-32 0-54-22-54-54z" fill="${c}"/>
    <path d="M128 176c-34-2-48 32-26 56 16 16 36 12 46 0" fill="${d}"/>
    <path d="M170 96c30-14 76-12 104 6" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".3"/>
    <rect x="162" y="268" width="134" height="70" rx="14" fill="#f4f4f2"/>
    <rect x="162" y="286" width="134" height="24" fill="${VOLT}"/>
    <path d="M150 246c40 12 100 12 150 0" fill="none" stroke="${d}" stroke-width="6"/>`;
  },
  racket(c) {
    const ring = c === VOLT ? INK : c, id = 'rk' + (++_uid);
    let strings = '';
    for (let x = 135; x <= 265; x += 16) strings += `<path d="M${x} 40V260"/>`;
    for (let y = 60; y <= 250; y += 16) strings += `<path d="M110 ${y}H290"/>`;
    return `
    <ellipse cx="200" cy="370" rx="80" ry="10" fill="#000" opacity=".1"/>
    <clipPath id="${id}"><ellipse cx="200" cy="150" rx="78" ry="98"/></clipPath>
    <g clip-path="url(#${id})" stroke="#9aa19c" stroke-width="2.5">${strings}</g>
    <ellipse cx="200" cy="150" rx="86" ry="106" fill="none" stroke="${ring}" stroke-width="16"/>
    <path d="M168 248 200 290 232 248" fill="none" stroke="${ring}" stroke-width="14" stroke-linejoin="round"/>
    <rect x="188" y="286" width="24" height="82" rx="8" fill="${INK}"/>
    <g stroke="${VOLT}" stroke-width="4"><path d="M188 300l24 10M188 318l24 10M188 336l24 10"/></g>`;
  },
  rope(c) {
    return `
    <ellipse cx="200" cy="340" rx="150" ry="10" fill="#000" opacity=".1"/>
    <path d="M118 262C70 30 330 30 282 262" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>
    <path d="M118 262C140 330 260 330 282 262" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round" opacity=".5"/>
    <g transform="rotate(-14 118 290)"><rect x="104" y="250" width="28" height="90" rx="14" fill="${INK}"/><rect x="108" y="256" width="20" height="10" rx="4" fill="${VOLT}"/></g>
    <g transform="rotate(14 282 290)"><rect x="268" y="250" width="28" height="90" rx="14" fill="${INK}"/><rect x="272" y="256" width="20" height="10" rx="4" fill="${VOLT}"/></g>`;
  },
  bag(c) {
    const d = shade(c, .3);
    return `
    <ellipse cx="200" cy="320" rx="160" ry="12" fill="#000" opacity=".1"/>
    <path d="M148 172c0-58 104-58 104 0" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
    <rect x="64" y="164" width="272" height="144" rx="60" fill="${c}"/>
    <ellipse cx="88" cy="236" rx="30" ry="56" fill="${d}"/>
    <ellipse cx="312" cy="236" rx="30" ry="56" fill="${d}"/>
    <path d="M112 182h176" stroke="${tint(c, .5)}" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round"/>
    <rect x="120" y="234" width="160" height="22" fill="${VOLT === c ? INK : VOLT}"/>
    <rect x="186" y="270" width="28" height="12" rx="3" fill="${INK}" opacity=".6"/>`;
  },
  bottle(c) {
    const lab = c === VOLT ? INK : VOLT;
    return `
    <ellipse cx="200" cy="345" rx="80" ry="10" fill="#000" opacity=".1"/>
    <rect x="150" y="118" width="100" height="222" rx="34" fill="${c}"/>
    <rect x="160" y="128" width="16" height="190" rx="8" fill="#fff" opacity=".28"/>
    <rect x="166" y="74" width="68" height="50" rx="12" fill="${INK}"/>
    <path d="M220 86c34 0 34 34 0 34" fill="none" stroke="${INK}" stroke-width="10"/>
    <rect x="150" y="214" width="100" height="44" fill="${lab}"/>
    <g transform="translate(184 222) scale(.5)"><path d="M0 46 17 4h11l6 16L51 4l-6.5 16L43 24 31 36h-6l-5-14-9 24Z" fill="${lab === INK ? '#fff' : INK}"/><path d="M51 4h11L45 46H34Z" fill="${lab === INK ? VOLT : INK}"/></g>`;
  },
  cap(c) {
    const d = shade(c, .3);
    return `
    <ellipse cx="220" cy="300" rx="160" ry="12" fill="#000" opacity=".1"/>
    <path d="M82 246c0-90 58-140 124-140s120 50 120 140z" fill="${c}"/>
    <path d="M206 246h168c12 0 14 22-2 28-56 18-128 12-176-4z" fill="${d}"/>
    <path d="M206 108c-24 30-30 90-24 138M206 108c40 24 64 80 64 138" fill="none" stroke="${d}" stroke-width="4"/>
    <circle cx="206" cy="106" r="9" fill="${d}"/>
    <path d="M108 200a110 110 0 0 1 44-66" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".22"/>
    <g transform="translate(128 182) scale(.62)"><path d="M0 46 17 4h11l6 16L51 4l-6.5 16L43 24 31 36h-6l-5-14-9 24Z" fill="${isLight(c) ? INK : '#fff'}"/><path d="M51 4h11L45 46H34Z" fill="${c === VOLT ? INK : VOLT}"/></g>`;
  },
  band(c) {
    return `
    <ellipse cx="200" cy="350" rx="70" ry="10" fill="#000" opacity=".1"/>
    <rect x="168" y="50" width="64" height="296" rx="32" fill="${c}"/>
    <g fill="${shade(c, .3)}"><circle cx="200" cy="292" r="5"/><circle cx="200" cy="316" r="5"/></g>
    <rect x="148" y="134" width="104" height="128" rx="28" fill="${INK}"/>
    <rect x="158" y="144" width="84" height="108" rx="20" fill="#161a17"/>
    <text x="200" y="190" text-anchor="middle" font-family="Unbounded,Manrope,sans-serif" font-weight="700" font-size="22" fill="#fff">8 240</text>
    <text x="200" y="208" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="700" font-size="11" fill="#9aa19c">qadam</text>
    <path d="M168 232h14l6-12 8 22 8-16 6 6h22" fill="none" stroke="${VOLT}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
};

// Mahsulot rasmi: haqiqiy rasm (image) bo'lsa — <img>, bo'lmasa SVG chizma.
function productImage(p, color) {
  if (p.image) return `<img src="${p.image}" alt="" class="w-full h-full object-contain">`;
  const c = color || p.colors[0];
  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${p.name.replace(/"/g, '')}">${ART[p.art](c)}</svg>`;
}

function artBg(p, color) {
  const c = color || p.colors[0];
  if (c === INK || isLight(c)) return '#ecede8';
  return tint(c, .84);
}
