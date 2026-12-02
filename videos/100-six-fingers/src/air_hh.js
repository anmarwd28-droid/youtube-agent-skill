// ===================== #99 "what if the Earth's air suddenly doubled?" — scenes =====================
// chain: the #98 chain without ms_a.js scenes: air_h.js (the #98 helpers) + this file; 3D module gl3d_air.js (= gl3d_mrs.js + disc.atmA (brighter rim) / disc.atmT (thicker shell)).
const ARD = `<linearGradient id="arCol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a7ae0" stop-opacity="0"/><stop offset=".35" stop-color="#3a80e8" stop-opacity=".4"/><stop offset="1" stop-color="#2a6ad8" stop-opacity=".62"/></linearGradient>
<linearGradient id="arColR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a7a" stop-opacity="0"/><stop offset=".35" stop-color="#ff8a6a" stop-opacity=".26"/><stop offset="1" stop-color="#ff5a3a" stop-opacity=".5"/></linearGradient>
<radialGradient id="arRing" cx=".5" cy=".5" r=".5"><stop offset=".84" stop-color="#7ab8ff" stop-opacity="0"/><stop offset=".93" stop-color="#8ac8ff" stop-opacity=".3"/><stop offset="1" stop-color="#7ab8ff" stop-opacity="0"/></radialGradient>
<linearGradient id="arFl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe0"/><stop offset=".25" stop-color="#ffd25a"/><stop offset=".6" stop-color="#ff7a1a"/><stop offset="1" stop-color="#c8300a" stop-opacity="0"/></linearGradient>
<radialGradient id="arFG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb050" stop-opacity=".55"/><stop offset=".5" stop-color="#ff7a20" stop-opacity=".2"/><stop offset="1" stop-color="#ff5010" stop-opacity="0"/></radialGradient>
<radialGradient id="arSm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#241c1c" stop-opacity=".8"/><stop offset=".6" stop-color="#2e2626" stop-opacity=".4"/><stop offset="1" stop-color="#3a3030" stop-opacity="0"/></radialGradient>
<radialGradient id="arStm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff" stop-opacity="1"/><stop offset=".55" stop-color="#f4f6fa" stop-opacity=".55"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
<linearGradient id="arPot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a626c"/><stop offset=".22" stop-color="#d8dee4"/><stop offset=".4" stop-color="#9aa2ac"/><stop offset=".75" stop-color="#6a727c"/><stop offset="1" stop-color="#3a4048"/></linearGradient>
<linearGradient id="arSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a9ac8"/><stop offset=".3" stop-color="#1a5a8a"/><stop offset="1" stop-color="#04122a"/></linearGradient>
<linearGradient id="arSet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a3a"/><stop offset=".4" stop-color="#8a2a2a"/><stop offset=".72" stop-color="#e8501a"/><stop offset="1" stop-color="#ffb04a"/></linearGradient>
<radialGradient id="arSetG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe0a0" stop-opacity=".95"/><stop offset=".2" stop-color="#ff8a3a" stop-opacity=".55"/><stop offset="1" stop-color="#ff3a10" stop-opacity="0"/></radialGradient>
<linearGradient id="arHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e88a4a" stop-opacity="0"/><stop offset="1" stop-color="#e86a2a" stop-opacity=".55"/></linearGradient>
<radialGradient id="arGas" cx=".5" cy=".6" r=".5"><stop offset="0" stop-color="#cfe8ff" stop-opacity=".95"/><stop offset=".45" stop-color="#4a8aff" stop-opacity=".8"/><stop offset="1" stop-color="#1a3aa8" stop-opacity="0"/></radialGradient>`;
const ARMK = `<linearGradient id="arMkG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".3" stop-color="#fff" stop-opacity="1"/><stop offset=".7" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="arMk" maskUnits="userSpaceOnUse" x="0" y="0" width="720" height="1280"><rect x="240" y="0" width="240" height="1280" fill="url(#arMkG)"/></mask>`;
// trees bending in the wind: streetMR draws its trees with treeR; WB (degrees) skews them about their base
let WB = 0; const treeR0 = treeR; treeR = function (x, y, h, seed, t) { const s = treeR0(x, y, h, seed, t); return WB ? `<g transform="translate(${q1(x)},${q1(y)}) skewX(${q1(WB)}) translate(${q1(-x)},${q1(-y)})">${s}</g>` : s; };
const ARF = () => `${MSF()}${ARD}`;
// the street for #99: new blocks, colours and shops
const ARBLK = [[-14, 160, 320, '#6a7a8a', 991, 0], [146, 150, 270, '#b49a7a', 992, 1], [296, 170, 340, '#8a6a5a', 993, 2], [466, 140, 260, '#9aa48a', 994, 0], [606, 150, 310, '#7a5a6a', 995, 1]];
const ARSHOP = [[-4, 150, 'عطور', '#4a2a5a'], [156, 130, 'أحذية', '#5a3a1a'], [306, 150, 'هواتف', '#1a3a5a'], [476, 120, 'فطائر', '#7a4a1a'], [616, 130, 'نظارات', '#2a4a3a']];
function streetAR(t, o) { const kb = MSBLK.slice(), ks = MSSHOP.slice(); MSBLK.splice(0, MSBLK.length, ...ARBLK); MSSHOP.splice(0, MSSHOP.length, ...ARSHOP);
  const s = streetMS(t, o); MSBLK.splice(0, MSBLK.length, ...kb); MSSHOP.splice(0, MSSHOP.length, ...ks); return s; }
// an upward flame: a wide soft glow + three uneven tongues (orange → yellow) + a small pale core (no blur filter)
function flameU(x, y, s, t, k = 1, ph = 0) { if (k <= 0) return '';
  const tg = (dx, h, w, o) => { const f = 1 + .16 * Math.sin(t * 19 + ph + o * 3) + .08 * Math.sin(t * 37 + ph * 2 + o), sw = Math.sin(t * 5.5 + ph + o) * 8;
    return `M${q1(dx - w)},0 C${q1(dx - w * 1.3)},${q1(-h * .35 * f)} ${q1(dx - w * .3 + sw * .5)},${q1(-h * .6 * f)} ${q1(dx + sw)},${q1(-h * f)} C${q1(dx + w * .4 + sw * .5)},${q1(-h * .62 * f)} ${q1(dx + w * 1.25)},${q1(-h * .3 * f)} ${q1(dx + w)},0Z`; };
  return `<g transform="translate(${q1(x)},${q1(y)}) scale(${q2(s * k)})" opacity="${q2(Math.min(1, k * 1.3))}"><ellipse cx="0" cy="-60" rx="95" ry="120" fill="url(#arFG)"/>` +
    `<path d="${tg(-14, 120, 22, 1)} ${tg(12, 165, 26, 2)} ${tg(-2, 210, 24, 3)}" fill="#e8521a" opacity=".9"/><path d="${tg(-8, 95, 16, 4)} ${tg(10, 130, 17, 5)}" fill="url(#arFl)"/>` +
    `<path d="${tg(0, 60, 9, 6)}" fill="#fff3c0" opacity=".75"/></g>`; }
// downward chevrons in an air column
const chev = (x, y, w, col, a) => a <= 0 ? '' : `<path d="M${q1(x - w)},${q1(y - w * .55)} L${q1(x)},${q1(y)} L${q1(x + w)},${q1(y - w * .55)}" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${q2(a)}"/>`;
// a thermometer with a 0–130 °C scale
function thermoB(x, y, v, a, hi = 0) {
  if (a <= 0) return ''; const top = y - 360, bot = y, k = clamp(v / 130), lev = bot - 34 - k * (bot - 70 - top), col = mix('#ff8a3a', '#e8302a', hi);
  let s = `<g opacity="${q2(a)}">${panel(x - 96, top - 40, 192, 470)}<rect x="${x - 15}" y="${top}" width="30" height="${bot - top - 10}" rx="15" fill="#e8eef4" opacity=".92"/><circle cx="${x}" cy="${bot - 10}" r="32" fill="${col}"/><rect x="${x - 8}" y="${q1(lev)}" width="16" height="${q1(bot - 10 - lev)}" fill="${col}"/><rect x="${x - 11}" y="${top + 8}" width="5" height="${bot - top - 40}" rx="2" fill="#fff" opacity=".6"/>`;
  [0, 50, 100, 120].forEach(q => { const yy = bot - 34 - q / 130 * (bot - 70 - top); s += `<path d="M${x + 17},${q1(yy)} L${x + 32},${q1(yy)}" stroke="#fff" stroke-width="${q >= 100 ? 3 : 2}"/>` + QL(x + 38, yy + 8, AR(q), q >= 100 ? 1 : .6, q === 120 ? '#ff9a7a' : '#e8eef8', 20, 'end'); });
  return s + QL(x, top - 8, 'درجةُ الحرارة', 1, '#cfd8e8', 18) + `</g>`;
}
const AIRX = .028;   // the doubled shell: atmosphere sphere scale-up
const AIRA = 1.7;    // and its extra brightness

