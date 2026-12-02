// ===================== #101 "what if all the water on Earth vanished for 10 seconds?" — scenes =====================
// chain: the #100 chain (air_hh.js helpers) with this file instead of fg_a.js; 3D module gl3d_wt.js (gl3d_fg.js + the #45 ocean drain on disc.swap).
const WTD = `<linearGradient id="wtSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a76c0"/><stop offset=".6" stop-color="#9cc6ea"/><stop offset="1" stop-color="#ece6d4"/></linearGradient>
<linearGradient id="wtSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8cc4"/><stop offset=".25" stop-color="#14609a"/><stop offset=".7" stop-color="#0a3a6a"/><stop offset="1" stop-color="#05203e"/></linearGradient>
<linearGradient id="wtRiv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a92b8"/><stop offset=".5" stop-color="#3a7096"/><stop offset="1" stop-color="#24506e"/></linearGradient>
<linearGradient id="wtMud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a7656"/><stop offset=".5" stop-color="#6a5a42"/><stop offset="1" stop-color="#4a3e2e"/></linearGradient>
<linearGradient id="wtRock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a6a56"/><stop offset=".35" stop-color="#5a4c3e"/><stop offset="1" stop-color="#2e2620"/></linearGradient>
<linearGradient id="wtSed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b09a76"/><stop offset="1" stop-color="#8a7658"/></linearGradient>
<linearGradient id="wtIce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6fbff"/><stop offset=".12" stop-color="#d8ecf8"/><stop offset=".6" stop-color="#9cc8e4"/><stop offset="1" stop-color="#5a96c4"/></linearGradient>
<linearGradient id="wtPole" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a7ab4"/><stop offset=".55" stop-color="#a8c8e4"/><stop offset="1" stop-color="#eef2f6"/></linearGradient>
<linearGradient id="wtDeep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a86b8"/><stop offset=".35" stop-color="#0e4a7a"/><stop offset="1" stop-color="#021226"/></linearGradient>
<linearGradient id="wtRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfefff" stop-opacity=".38"/><stop offset="1" stop-color="#cfefff" stop-opacity="0"/></linearGradient>
<linearGradient id="wtHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdd8e2" stop-opacity=".85"/><stop offset="1" stop-color="#b8a88c" stop-opacity=".1"/></linearGradient>
<linearGradient id="wtFallS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a80c4"/><stop offset=".5" stop-color="#a8c8e2"/><stop offset=".78" stop-color="#d8cdb4"/><stop offset="1" stop-color="#8a7656"/></linearGradient>
<linearGradient id="wtCon" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8e8a82"/><stop offset=".3" stop-color="#c4c0b6"/><stop offset=".7" stop-color="#b0aca2"/><stop offset="1" stop-color="#7a766e"/></linearGradient>
<linearGradient id="wtConH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d0ccc2"/><stop offset=".5" stop-color="#b4b0a6"/><stop offset="1" stop-color="#8a867c"/></linearGradient>
<linearGradient id="wtBodyW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ad0ff"/><stop offset=".2" stop-color="#2a9ae8"/><stop offset="1" stop-color="#0a4aa8"/></linearGradient>
<linearGradient id="wtGlW" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5aa8d8" stop-opacity=".55"/><stop offset=".5" stop-color="#9ad6f4" stop-opacity=".35"/><stop offset="1" stop-color="#3a88c0" stop-opacity=".6"/></linearGradient>
<linearGradient id="wtWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6a42"/><stop offset="1" stop-color="#5a3a22"/></linearGradient>
<radialGradient id="wtVig" cx=".5" cy=".5" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
<radialGradient id="wtGold" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe08a" stop-opacity=".85"/><stop offset=".45" stop-color="#f4c76b" stop-opacity=".35"/><stop offset="1" stop-color="#f4c76b" stop-opacity="0"/></radialGradient>
<radialGradient id="wtDust" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#c8bca8" stop-opacity=".85"/><stop offset=".6" stop-color="#b8ac98" stop-opacity=".35"/><stop offset="1" stop-color="#a89c88" stop-opacity="0"/></radialGradient>
<radialGradient id="wtSpr" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#eaf6ff" stop-opacity=".9"/><stop offset=".6" stop-color="#cfe8f8" stop-opacity=".3"/><stop offset="1" stop-color="#cfe8f8" stop-opacity="0"/></radialGradient>
<radialGradient id="wtMic" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#6a6a68"/><stop offset=".7" stop-color="#3e3e3c"/><stop offset="1" stop-color="#1e1e1e"/></radialGradient>
<linearGradient id="whTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e252c"/><stop offset=".6" stop-color="#2e3842"/><stop offset="1" stop-color="#3e4a54"/></linearGradient>
<linearGradient id="whFl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d8dee0"/><stop offset=".6" stop-color="#eef2f2"/><stop offset="1" stop-color="#9aa6ac"/></linearGradient>
<linearGradient id="mgSh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".22" stop-color="#fff" stop-opacity=".05"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
<filter id="wtWh" x="0" y="0" width="100%" height="100%"><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"/></filter>
<filter id="wtDof" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="wtB3" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="wtTex" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035 .09" numOctaves="4" seed="9"/><feColorMatrix values="0 0 0 0 .1  0 0 0 0 .08  0 0 0 0 .06  0 0 0 -1.6 1.05"/><feComposite in2="SourceGraphic" operator="in"/></filter>`;
const gfall = (t, t0, dur) => { const u = clamp((t - t0) / dur); return u * u; };
const WTF = () => `${ARF()}${WTD}`;
// the street for #101: new blocks, colours and shops
const WTBLK = [[-14, 160, 330, '#8a6e5e', 1011, 1], [146, 150, 280, '#9aa6b0', 1012, 0], [296, 170, 350, '#b8a07c', 1013, 2], [466, 140, 270, '#6a7a72', 1014, 1], [606, 150, 320, '#a0786a', 1015, 0]];
const WTSHOP = [[-4, 150, 'صيدلية', '#2a5a4a'], [156, 130, 'مخبز', '#7a4a1a'], [306, 150, 'ملابس', '#4a2a5a'], [476, 120, 'مقهى', '#5a3a22'], [616, 130, 'هدايا', '#6a2a3a']];
function streetWT(t, o) { const kb = ARBLK.slice(), ks = ARSHOP.slice(); ARBLK.splice(0, ARBLK.length, ...WTBLK); ARSHOP.splice(0, ARSHOP.length, ...WTSHOP);
  const s = streetAR(t, o); ARBLK.splice(0, ARBLK.length, ...kb); ARSHOP.splice(0, ARSHOP.length, ...ks); return s; }
function wtWalkers(t, T, list, s = .7) { return list.map(([x0, y, f, pi, sp, ph]) => hero(x0 + f * sp * T, y, Object.assign({ s, face: f, walk: t * 2.4 + ph, amp: .42, shade: 1 }, gp(pi)))).join(''); }
const wtLbl = (x, y, tx, a, col = '#f4c76b', fs = 28) => a <= 0 ? '' : QL(x, y, tx, a, col, fs);
// a humpback whale (from #85 meg_a.js), drawn at (x, y), sc scale, f facing
function wtWhale(x, y, sc, f, t, o = {}) {
  const fl = Math.sin(t * 1.6 + (o.ph || 0)) * 9;
  const B = `M505,6 C492,-30 440,-62 350,-80 C210,-100 50,-104 -110,-84 C-230,-66 -330,-38 -404,-14 L-404,14 C-330,32 -210,70 -60,92 C110,112 300,104 420,66 C470,50 500,30 505,6 Z`;
  let s = `<g transform="translate(${q1(x)},${q1(y)}) rotate(${q1(o.rot || 0)}) scale(${(f * sc).toFixed(4)},${sc.toFixed(4)})">`;
  s += `<g transform="rotate(${q1(fl)},-404,0)"><path d="M-400,-10 C-440,-30 -500,-92 -566,-128 C-574,-110 -560,-70 -548,-46 C-560,-30 -566,-10 -540,2 C-570,18 -580,44 -566,70 C-504,52 -440,26 -400,12 Z" fill="url(#whTop)"/></g>`;
  s += `<path d="M-120,-84 C-150,-112 -174,-116 -192,-108 C-182,-94 -170,-84 -160,-78 Z" fill="url(#whTop)"/>`;
  s += `<path d="${B}" fill="url(#whTop)"/><path d="M505,6 C490,30 470,50 420,66 C300,104 110,112 -60,92 C-150,80 -230,62 -300,40 C-200,48 -60,58 60,54 C200,50 330,40 420,26 C470,18 495,12 505,6Z" fill="#c8ccc8" opacity=".85"/><path d="${B}" fill="#000" filter="url(#grainR)" opacity=".22"/><path d="${B}" fill="url(#mgSh)"/>`;
  s += Array.from({ length: 7 }, (_, i) => `<path d="M${470 - i * 6},${30 + i * 6} C380,${58 + i * 6} 220,${78 + i * 4} 40,${74 + i * 3}" stroke="#5a6066" stroke-width="2" fill="none" opacity=".45"/>`).join('') +
    Array.from({ length: 9 }, (_, i) => `<circle cx="${480 - i * 22}" cy="${q1(-26 - i * 5.2)}" r="5" fill="#3a444c"/>`).join('') +
    `<path d="M505,10 C470,22 400,26 300,26" stroke="#0e1216" stroke-width="4" fill="none" opacity=".7"/><ellipse cx="290" cy="22" rx="7" ry="6" fill="#0a0c0e"/><circle cx="292" cy="20" r="2" fill="#fff" opacity=".6"/>`;
  const fa = Math.sin(t * 1.2 + (o.ph || 0)) * 5 + (o.flip || 0);
  s += `<g transform="rotate(${q1(fa)},250,60)"><path d="M262,50 C210,140 90,250 -70,330 C-62,316 -40,300 -20,286 C-30,282 -16,270 0,262 C-8,256 6,246 22,240 C14,232 32,222 50,214 C120,170 180,120 220,72 Z" fill="url(#whFl)"/></g>`;
  if (o.haze) s += `<path d="${B}" fill="${o.hc || '#1a6a92'}" opacity="${q2(o.haze)}"/>`;
  return s + `</g>`;
}
// a small fish (side view)
const wtFish = (x, y, s, f, col = '#8aa8b8', rot = 0) => `<g transform="translate(${q1(x)},${q1(y)}) rotate(${q1(rot)}) scale(${q2(s * f)},${q2(s)})"><path d="M-22,0 C-10,-11 12,-11 22,0 C12,11 -10,11 -22,0Z" fill="${col}"/><path d="M-20,0 L-32,-9 L-30,0 L-32,9Z" fill="${col}"/><path d="M-14,-2 C0,-8 12,-7 20,-1" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/><circle cx="13" cy="-2" r="2" fill="#111"/></g>`;
// a wavy water top edge from x0 to x1 at y
const wavy = (x0, x1, y, t, amp = 5, len = 46) => { let d = `M${x0},${q1(y)}`; for (let x = x0; x < x1; x += len) d += ` q${len / 4},${q1(-amp * (1 + .3 * Math.sin(t * 2 + x)))} ${len / 2},0 t${len / 2},0`; return d; };
// soft noise vanish: k 0→1 removes the shape in patches (mask with turbulence threshold)
const wtVan = (id, k, seed = 3) => `<mask id="${id}" maskUnits="userSpaceOnUse" x="-40" y="-40" width="800" height="1360"><rect x="-40" y="-40" width="800" height="1360" fill="#fff"/><rect x="-40" y="-40" width="800" height="1360" fill="#000" filter="url(#${id}f)"/></mask><filter id="${id}f" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="${seed}"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -14 ${q2(14 * (-.05 + 1.15 * k))}"/></filter>`;
// sparkles where water vanishes
function sparkS(x0, y0, w, h, k, seed, n = 18) { if (k <= 0 || k >= 1) return ''; const r = RS(seed); let s = '';
  for (let i = 0; i < n; i++) { const x = x0 + r() * w, y = y0 + r() * h, ph = clamp(k * 1.6 - r() * .6), a = Math.sin(ph * Math.PI); if (a <= 0) continue;
    s += `<circle cx="${q1(x)}" cy="${q1(y - ph * 30)}" r="${q1(10 * a)}" fill="url(#wtSpr)" opacity="${q2(a)}"/><circle cx="${q1(x)}" cy="${q1(y - ph * 30)}" r="${q1(2 * a)}" fill="#fff" opacity="${q2(a)}"/>`; }
  return s; }

// ---------- 0: hook: the globe; the oceans drain in a second, the clouds vanish ----------
function sceneHook(t) {
  const k = ease(ramp(t, WS(0, 3) - .15, WS(0, 6) + .2)), kc = ease(ramp(t, WS(0, 3) - .15, WS(0, 5)));
  glE(t, { d: 9.3 - .22 * t, el: .22, lon: -22 + t * 4, clouds: .5 * (1 - kc), swap: k, lights: .3, tg: [0, .6, 0] });
  F.ov = ''; return space(t);
}
// ---------- 1: assume your body keeps its water: 60% of your weight ----------
function sceneBody(t) {
  const st = S0(1) - .2, T = t - st;
  const top = wtWalkers(t, T, [[60, 1062, 1, 1, 36, 0], [690, 1070, -1, 5, 34, 1]]);
  let s = `<defs>${WTF()}</defs><g filter="url(#wtDof)">` + streetWT(t, { id: 'b1', N: 0, win: 0, sky: ['#3a74bc', '#98c2e6', '#f0e6d2'], fc: 121, top }) + `</g><rect x="-20" y="-20" width="760" height="1320" fill="url(#wtVig)"/><rect x="-20" y="-20" width="760" height="1320" fill="#0a0e1c" opacity=".22"/>`;
  const S = 1.72, hx = 270, hy = 1102, H = 330 * S;
  const body = hero(hx, hy, Object.assign({ s: S, face: 1, shade: 1, aF: [.12, .4], aB: [-.12, .32] }, gp(0)));
  s += `<ellipse cx="${hx + 10}" cy="${hy + 4}" rx="150" ry="16" fill="#000" opacity=".35" filter="url(#blur5)"/>` + body;
  const lv = .6 * ease(ramp(t, WS(1, 2) - .2, WS(1, 4) + .3)), wa = ease(ramp(t, WS(1, 1), WS(1, 2))), wy = hy - H * lv;
  if (wa > 0) { s += `<defs><mask id="wtBm" maskUnits="userSpaceOnUse" x="-20" y="-20" width="760" height="1320"><g filter="url(#wtWh)">${body}</g></mask></defs>`;
    let bub = ''; const r = RS(1017); for (let i = 0; i < 26; i++) { const bx = hx - 120 + r() * 260, ph = pmod(T * (.25 + r() * .3) + r(), 1), by = hy - ph * (hy - wy); bub += `<circle cx="${q1(bx + Math.sin(T * 3 + i) * 4)}" cy="${q1(by)}" r="${q1(2 + r() * 4)}" fill="#dff4ff" opacity="${q2(.5 * Math.sin(ph * Math.PI))}"/>`; }
    s += `<g mask="url(#wtBm)" opacity="${q2(wa)}"><rect x="-20" y="-20" width="760" height="1320" fill="#0a1838" opacity=".3"/><path d="${wavy(-20, 760, wy, t, 6, 40)} V1300 H-20Z" fill="url(#wtBodyW)" opacity=".7"/><path d="${wavy(-20, 760, wy, t, 6, 40)}" stroke="#e8f8ff" stroke-width="4" fill="none" opacity=".8"/>${bub}</g>`; }
  // the bracket and the label
  const la = ease(ramp(t, WS(1, 6) - .2, WS(1, 7)));
  if (la > 0) { const bx = 452; s += `<g opacity="${q2(la)}"><path d="M${bx},${q1(hy - 6)} h18 V${q1(wy)} h-18" stroke="#f4c76b" stroke-width="5" fill="none"/>${panel(bx + 30, q1((hy + wy) / 2 - 62), 168, 112)}${QL(bx + 114, (hy + wy) / 2 - 6, '٦٠٪', 1, '#f4c76b', 50)}${QL(bx + 114, (hy + wy) / 2 + 34, 'ماء', 1, '#e8eef8', 28)}</g>`; }
  const ka = ease(ramp(t, WS(1, 3), WS(1, 4)));
  if (ka > 0) s += `<g opacity="${q2(ka)}">${panel(446, 430, 230, 92)}<circle cx="484" cy="476" r="22" fill="#3aa86a"/><path d="M473,476 l8,9 l15,-17" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>${QL(584, 488, 'ماءُ جسمِك باقٍ', 1, '#e8eef8', 23)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 2: the clouds vanish, your glass empties, the rivers drain under the bridges ----------
function riverCity(t, T, kc, kr, seed = 1) {
  const HZ = 760;
  let s = `<rect x="-20" y="-20" width="760" height="${HZ + 40}" fill="url(#wtSky)"/>` + sun3(590, 560, .8);
  const cl = cumulus(300 + T * 6, 470, 260, 211, { a: .85 }) + cumulus(620 + T * 4, 600, 200, 213, { a: .75 }) + cumulus(90 + T * 5, 640, 170, 217, { a: .7 });
  s += `<g opacity="${q2(1 - kc)}">${cl}</g>` + sparkS(0, 420, 720, 260, kc, 221, 22);
  s += farCity(131, HZ + 10, '#9aa6b4', { hk: .95 }) + `<rect x="-20" y="${HZ - 260}" width="760" height="270" fill="#dfe6ec" opacity=".28"/><rect x="-20" y="${HZ - 50}" width="760" height="70" fill="#e8e2d2" opacity=".4" filter="url(#blur9)"/>`;
  // embankments
  s += `<path d="M-20,${HZ + 10} L740,${HZ + 10} L740,${HZ + 44} L-20,${HZ + 44}Z" fill="#9a8e7a"/><path d="M-20,${HZ + 10} L740,${HZ + 10} L740,${HZ + 44} L-20,${HZ + 44}Z" fill="#000" filter="url(#grainR)" opacity=".3"/>` +
    forestR(HZ + 14, 20, 24, 50, 13, '#4a6a3a', { haze: .25, hazeCol: '#c8d4c0' });
  // the river bed (seen when it drains): mud, stones, a stranded boat
  let bed = `<rect x="-20" y="${HZ + 44}" width="760" height="${1300 - HZ - 44}" fill="url(#wtMud)"/><rect x="-20" y="${HZ + 44}" width="760" height="${1300 - HZ - 44}" fill="#000" filter="url(#wtTex)" opacity=".55"/>`;
  { const r = RS(231); for (let i = 0; i < 46; i++) { const z = r(), y = HZ + 60 + z * z * 460, x = r() * 760 - 20, w = 6 + z * 26; bed += `<ellipse cx="${q1(x)}" cy="${q1(y)}" rx="${q1(w)}" ry="${q1(w * .45)}" fill="${['#6a604e', '#7e725e', '#5a5040'][i % 3]}"/><ellipse cx="${q1(x - w * .2)}" cy="${q1(y - w * .15)}" rx="${q1(w * .5)}" ry="${q1(w * .18)}" fill="#fff" opacity=".18"/>`; } }
  bed += `<g transform="translate(470,1150) rotate(-9)"><path d="M-120,-30 L120,-30 L96,10 L-100,10Z" fill="#c8482e"/><path d="M-120,-30 L120,-30 L116,-22 L-118,-22Z" fill="#f0e6d0"/><path d="M-100,10 L96,10 L90,18 L-94,18Z" fill="#000" opacity=".3"/><rect x="-40" y="-62" width="60" height="32" fill="#e8e2d2"/><rect x="-32" y="-56" width="14" height="12" fill="#2a3a4a"/><rect x="-10" y="-56" width="14" height="12" fill="#2a3a4a"/></g><ellipse cx="470" cy="1176" rx="140" ry="12" fill="#000" opacity=".3" filter="url(#blur5)"/>`;
  [[180, 1210, 1, 12], [260, 1196, -1, 40], [600, 1236, 1, -20]].forEach(([x, y, f, ro]) => bed += wtFish(x, y + Math.abs(Math.sin(t * 6 + x)) * -6 * (kr > .9 ? 1 : 0), 1.2, f, '#9ab0bc', ro));
  s += bed;
  // the river water on top, vanishing in patches
  let wat = `<rect x="-20" y="${HZ + 44}" width="760" height="${1300 - HZ - 44}" fill="url(#wtRiv)"/>` + `<g transform="translate(0,${2 * (HZ + 44)}) scale(1,-1)" opacity=".18">${farCity(131, HZ + 10, '#8a96a6', { hk: 1.2 })}</g>`;
  { const r = RS(241); for (let i = 0; i < 60; i++) { const z = r(), y = HZ + 52 + z * z * 440, w = 10 + z * 60, x = pmod(r() * 760 + T * (10 + z * 30), 780) - 30; wat += `<path d="M${q1(x)},${q1(y)} q${q1(w / 2)},-4 ${q1(w)},0" stroke="#e0f0fa" stroke-width="${q1(1.2 + z * 2)}" fill="none" opacity=".35"/>`; } }
  wat += `<path d="M560,${HZ + 44} L620,${HZ + 44} L700,1300 L470,1300Z" fill="#fff4d0" opacity=".12"/>`;
  if (kr < 1) s += `<defs>${wtVan('wtRv' + seed, kr, 7)}</defs><g mask="url(#wtRv${seed})">${wat}</g>`;
  s += sparkS(0, HZ + 60, 720, 420, kr, 251, 26);
  // the stone bridge, deck at y 870, three arches
  const DY = 872; let br = `<rect x="-20" y="${DY - 26}" width="760" height="62" fill="#a89a84"/><rect x="-20" y="${DY - 26}" width="760" height="62" fill="#000" filter="url(#grainR)" opacity=".3"/><rect x="-20" y="${DY - 30}" width="760" height="8" fill="#d8ccb4"/>`;
  for (let x = -20; x < 760; x += 26) br += `<rect x="${x}" y="${DY - 58}" width="7" height="28" fill="#b8ac96"/>`; br += `<rect x="-20" y="${DY - 62}" width="760" height="7" fill="#c8bca6"/>`;
  [100, 360, 620].forEach(px => { br += `<path d="M${px - 40},${DY + 36} L${px - 40},1040 L${px + 40},1040 L${px + 40},${DY + 36}Z" fill="#9a8c76"/><path d="M${px - 40},${DY + 36} L${px - 40},1040 L${px + 40},1040 L${px + 40},${DY + 36}Z" fill="#000" filter="url(#grainR)" opacity=".3"/><path d="M${px + 26},${DY + 36} V1040" stroke="#000" stroke-width="12" opacity=".15"/>`;
    for (let y = DY + 52; y < 1040; y += 22) br += `<path d="M${px - 40},${y} H${px + 40}" stroke="#7a6e5c" stroke-width="1.5" opacity=".6"/>`; });
  [[100, 360], [360, 620], [-160, 100], [620, 880]].forEach(([a, b]) => { const c = (a + b) / 2, w = (b - a) / 2 - 40; br += `<path d="M${c - w},1040 L${c - w},${DY + 120} Q${c},${DY + 40} ${c + w},${DY + 120} L${c + w},1040Z" fill="#1e2a34" opacity=".0"/><path d="M${c - w},${DY + 124} Q${c},${DY + 44} ${c + w},${DY + 124}" stroke="#7a6e5c" stroke-width="10" fill="none"/>`; });
  const arch = [[100, 360], [360, 620], [-160, 100], [620, 880]].map(([a, b]) => { const c = (a + b) / 2, w = (b - a) / 2 - 40; return `M${c - w},1040 L${c - w},${DY + 124} Q${c},${DY + 44} ${c + w},${DY + 124} L${c + w},1040Z`; }).join(' ');
  s += `<path d="M-20,${DY + 36} H740 V1040 H-20Z ${arch}" fill="#a2947e" fill-rule="evenodd"/><path d="M-20,${DY + 36} H740 V1040 H-20Z ${arch}" fill="#000" filter="url(#grainR)" opacity=".28" fill-rule="evenodd"/>` + br;
  // stains of the old water line on the piers when dry
  if (kr > .5) [100, 360, 620].forEach(px => s += `<rect x="${px - 40}" y="1000" width="80" height="40" fill="#5a4e3e" opacity="${q2((kr - .5) * .8)}"/>`);
  return s;
}
function glassInset(cx, cy, R, kg, t) {
  let s = `<defs><clipPath id="wtGc"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs><circle cx="${cx}" cy="${cy}" r="${R + 6}" fill="#f4c76b"/><g clip-path="url(#wtGc)"><rect x="${cx - R}" y="${cy - R}" width="${2 * R}" height="${2 * R}" fill="#e8dcc6"/><rect x="${cx - R}" y="${cy - R}" width="${2 * R}" height="${2 * R}" fill="#000" filter="url(#grainR)" opacity=".2"/>` +
    `<rect x="${cx - R}" y="${cy + 30}" width="${2 * R}" height="${R}" fill="url(#wtWood)"/><rect x="${cx - R}" y="${cy + 30}" width="${2 * R}" height="6" fill="#fff" opacity=".2"/>`;
  const gx = cx, gb = cy + 46, gh = 120, tw = 44, bw = 34, lv = .72 * (1 - kg), wl = gb - 8 - (gh - 14) * lv;
  s += `<ellipse cx="${gx + 18}" cy="${gb + 2}" rx="56" ry="8" fill="#000" opacity=".25" filter="url(#blur5)"/>`;
  if (lv > .01) { const wt = bw + (tw - bw) * ((gb - wl) / gh); s += `<path d="M${q1(gx - wt + 3)},${q1(wl)} L${q1(gx + wt - 3)},${q1(wl)} L${gx + bw - 3},${gb - 8} L${gx - bw + 3},${gb - 8}Z" fill="url(#wtGlW)"/><ellipse cx="${gx}" cy="${q1(wl)}" rx="${q1(wt - 3)}" ry="5" fill="#cfeeff" opacity=".7"/>`; }
  s += `<path d="M${gx - tw},${gb - gh} L${gx + tw},${gb - gh} L${gx + bw},${gb} L${gx - bw},${gb}Z" fill="#eef8ff" opacity=".14"/><path d="M${gx - tw},${gb - gh} L${gx - bw},${gb} M${gx + tw},${gb - gh} L${gx + bw},${gb}" stroke="#fff" stroke-width="3" opacity=".8"/><ellipse cx="${gx}" cy="${gb - gh}" rx="${tw}" ry="6" fill="none" stroke="#fff" stroke-width="2.5" opacity=".75"/><path d="M${gx - bw},${gb} L${gx + bw},${gb}" stroke="#fff" stroke-width="5" opacity=".6"/><path d="M${gx - 28},${gb - gh + 14} L${gx - 22},${gb - 14}" stroke="#fff" stroke-width="5" opacity=".4"/>`;
  s += sparkS(gx - 40, gb - 100, 80, 90, kg, 261, 10) + `</g>`;
  return s;
}
function sceneCity(t) {
  const st = S0(2) - .2, T = t - st, kc = ease(ramp(t, WS(2, 2), WS(2, 3) + .3)), kg = ease(ramp(t, WS(2, 4) + .1, WS(2, 5) + .1)), kr = ramp(t, WS(2, 6), WS(2, 8) + .2);
  const DY = 872;
  const ppl = wtWalkers(t, T, [[90, DY - 30, 1, 2, 22, 0], [520, DY - 30, -1, 4, 20, 1.3], [300, DY - 30, 1, 6, 21, 2.2]], .42);
  let s = `<defs>${WTF()}</defs><g transform="translate(360,900) scale(${q2(1 + .006 * T)}) translate(-360,-900)">` + riverCity(t, T, kc, kr) + ppl + `</g>`;
  const ia = ease(ramp(t, WS(2, 3) + .1, WS(2, 4) - .1)) * (1 - ease(ramp(t, WS(2, 6) + .2, WS(2, 7))));
  if (ia > 0) s += `<g opacity="${q2(ia)}">${glassInset(170, 560, 118, kg, t)}${QL(170, 718, 'كأسُك', 1, '#f4c76b', 26)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 3: the oceans vanish: a floor about 4 km deep (cross-section) ----------
const SEAB = (() => { const p = [[-20, 700], [60, 700], [130, 712], [175, 738], [300, 760], [360, 800], [410, 960], [450, 1110], [500, 1176], [560, 1186], [600, 1170], [630, 1140], [660, 1150], [700, 1184], [740, 1190]]; return p; })();
function seabedPath() { let d = `M${SEAB[0][0]},${SEAB[0][1]}`; for (let i = 1; i < SEAB.length; i++) { const [x, y] = SEAB[i], [px, py] = SEAB[i - 1]; d += ` Q${px + (x - px) * .5},${py + (y - py) * .1 + (i % 2 ? 6 : -4)} ${x},${y}`; } return d + ' L740,1300 L-20,1300Z'; }
function sceneBasin(t) {
  const st = S0(3) - .2, T = t - st, SL = 720, kv = ramp(t, WS(3, 0) + .05, WS(3, 1) + .1), ru = ease(ramp(t, WS(3, 5) - .3, WS(3, 7)));
  let s = `<defs>${WTF()}${wtVan('wtBs', kv, 11)}<clipPath id="wtSb"><path d="${seabedPath()}"/></clipPath></defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#wtSky)"/>` + sun3(560, 520, .75) +
    cumulus(250 + T * 5, 520, 220, 301, { a: .55 }) + cumulus(600 + T * 4, 640, 160, 303, { a: .45 });
  // the far side of the empty basin (seen once the water is gone): hazy floor and ridges far below
  s += `<rect x="150" y="${SL}" width="600" height="${1300 - SL}" fill="#b8aa8e"/><g transform="translate(0,150)">${mountainsR(SL + 120, 50, 307, {})}</g><rect x="150" y="${SL + 260}" width="600" height="600" fill="#8e7c5e"/><rect x="150" y="${SL + 260}" width="600" height="600" fill="#000" filter="url(#wtTex)" opacity=".45"/><rect x="150" y="${SL}" width="600" height="420" fill="url(#wtHaze)"/>`;
  s += `<g mask="url(#wtBs)"><rect x="-20" y="${SL}" width="760" height="${1300 - SL}" fill="url(#wtSea)"/><path d="${wavy(150, 760, SL, t, 3, 30)} V${SL + 6} H150Z" fill="#5aa8d8"/>`;
  { const r = RS(311); for (let i = 0; i < 40; i++) { const x = 160 + r() * 580, y = SL + 6 + r() * 40, w = 10 + r() * 30; s += `<path d="M${q1(x)},${q1(y)} h${q1(w)}" stroke="#cfeaff" stroke-width="1.6" opacity=".35"/>`; } }
  // light rays and fish in the water
  for (let i = 0; i < 5; i++) s += `<path d="M${200 + i * 110},${SL} L${160 + i * 110},1200 L${230 + i * 110},1200 L${240 + i * 110},${SL}Z" fill="url(#wtRay)" opacity=".5"/>`;
  s += `</g>`;
  const fall = kv > 0 ? gfall(t, WS(3, 0) + .1, 2.2) : 0;
  { const r = RS(321); let f = ''; for (let i = 0; i < 26; i++) { const x0 = 300 + r() * 330, y0 = SL + 60 + r() * 240, fx = x0 + Math.sin(T * 1.5 + i) * 10 + (kv > 0 ? 0 : T * 12), fy = y0 + fall * 420; if (fy > 1170) continue; f += wtFish(fx, fy, .45, i % 2 ? 1 : -1, '#c8d8e0', kv > 0 ? 30 * fall * (i % 2 ? 1 : -1) : 0); } s += `<g opacity="${q2(1 - kv * .1)}">${f}</g>`; }
  // the sea floor: rock, sediment, strata
  const sb = seabedPath();
  s += `<path d="${sb}" fill="url(#wtRock)"/><path d="${sb}" fill="#000" filter="url(#wtTex)" opacity=".6"/><g clip-path="url(#wtSb)">`;
  for (let i = 0; i < 9; i++) s += `<path d="M-20,${760 + i * 60} Q200,${730 + i * 62} 420,${820 + i * 50} T760,${1190 + i * 20}" stroke="#2a221c" stroke-width="${2 + (i % 3)}" fill="none" opacity=".35"/>`;
  s += `<path d="${SEAB.map((p, i) => (i ? 'L' : 'M') + p[0] + ',' + (p[1] + 2)).join(' ')}" stroke="url(#wtSed)" stroke-width="22" fill="none" opacity=".9"/></g>`;
  s += `<path d="${SEAB.map((p, i) => (i ? 'L' : 'M') + p[0] + ',' + p[1]).join(' ')}" stroke="#c8b48e" stroke-width="3" fill="none" opacity=".8"/>`;
  // the coast city on the left cliff
  s += `<g transform="translate(-10,0)">${[[0, 70, 120, '#c8b8a0'], [30, 40, 160, '#9aa8b4'], [64, 52, 110, '#b89a7a'], [104, 46, 140, '#8a9a8a'], [140, 30, 90, '#d0c0a8']].map(([x, w, h, c]) => `<rect x="${x}" y="${700 - h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x}" y="${700 - h}" width="${w}" height="${h}" fill="#000" filter="url(#grainR)" opacity=".25"/>` + Array.from({ length: Math.floor(h / 22) }, (_, j) => `<rect x="${x + 6}" y="${700 - h + 8 + j * 22}" width="${w - 12}" height="8" fill="#2a3a4a" opacity=".55"/>`).join('')).join('')}</g>`;
  // the ship on the surface, falling when the water goes
  const sf = kv > 0 ? gfall(t, WS(3, 0) + .1, 3.4) : 0, sy = SL - 2 + sf * 430 + (kv > 0 ? 0 : Math.sin(t * 1.7) * 2);
  if (sy < 1180) s += `<g transform="translate(${q1(470 + T * 3)},${q1(sy)}) rotate(${q1(sf * 14)}) scale(.36)">${cargoShip(1, 9)}</g>`;
  s += sparkS(160, SL, 580, 460, kv, 331, 30);
  // depth ruler on the right: 0 to about 4 km
  if (ru > 0) { const x = 664, y0 = SL, y1 = 1180, yy = y0 + (y1 - y0) * ru; s += `<g opacity="${q2(Math.min(1, ru * 3))}"><path d="M${x},${y0} V${q1(yy)}" stroke="#f4c76b" stroke-width="6"/><path d="M${x - 16},${y0} h32 M${x - 16},${q1(yy)} h32" stroke="#f4c76b" stroke-width="6"/>`;
    for (let i = 1; i < 4; i++) { const ty = y0 + (y1 - y0) * i / 4; if (ty < yy) s += `<path d="M${x - 9},${q1(ty)} h18" stroke="#f4c76b" stroke-width="4"/>${QL(x - 18, ty + 8, AR(i) + ' كم', .9, '#f6e8c8', 20, 'end')}`; }
    s += (ru > .9 ? `${panel(500, 1196, 200, 64)}${QL(600, 1240, '≈ ٤ كم', 1, '#f4c76b', 34)}` : '') + `</g>`; }
  s += `<path d="M150,${SL} H740" stroke="#e8f4ff" stroke-width="3" stroke-dasharray="14 10" opacity="${q2(.75 * kv)}"/>` + (kv > .6 ? QL(290, SL + 34, 'سطحُ البحرِ السابق', kv, '#e8f4ff', 22) : '');
  noEarth(); F.ov = ''; return s;
}
// ---------- 4: ships and whales fall; 490 m in 10 seconds ----------
function fallView(t, T, tau, o = {}) {
  // camera falls with the ship: the basin floor (far below) grows, streaks move up
  const dep = 4.9 * tau * tau, k = clamp(dep / 490);
  let s = `<rect x="-20" y="-20" width="760" height="1320" fill="url(#wtFallS)"/>`;
  // the far side of the basin: hazy slopes; the old sea level as a dashed line that moves up as we fall
  const sl = Math.max(450, 640 - k * 260);
  s += `<path d="M-20,${q1(sl)} H740" stroke="#eef6ff" stroke-width="3" stroke-dasharray="16 12" opacity=".6"/>` + QL(160, sl - 12, 'مستوى البحرِ السابق', .8, '#eef6ff', 20);
  s += `<g transform="translate(0,${q1(-k * 180)})">${mountainsR(1020, 70, 341, {})}<rect x="-20" y="1018" width="760" height="500" fill="#8a7a5e"/><rect x="-20" y="1018" width="760" height="500" fill="#000" filter="url(#wtTex)" opacity=".5"/></g><rect x="-20" y="${q1(820 - k * 180)}" width="760" height="300" fill="url(#wtHaze)" opacity=".75"/>`;
  // speed streaks moving up
  { const r = RS(351), v = 200 + 1400 * clamp(tau / 10); for (let i = 0; i < 34; i++) { const x = r() * 760 - 20, L = 40 + r() * 120 * clamp(tau / 4 + .2), y = pmod(r() * 1400 - T * v * (.6 + r() * .6), 1400) - 60; s += `<path d="M${q1(x)},${q1(y)} v${q1(L)}" stroke="#fff" stroke-width="${q1(1 + r() * 2)}" opacity="${q2(.18 + .2 * clamp(tau / 5))}" stroke-linecap="round"/>`; } }
  // a whale and fish falling (left, behind), the ship in front
  s += wtWhale(190 + Math.sin(T * .8) * 6, 1030 - Math.min(80, tau * 6), .2, 1, t, { rot: 14 + Math.sin(T) * 3, flip: 20, haze: .25, hc: '#b8c4cc' });
  { const r = RS(361); for (let i = 0; i < 14; i++) { const x = 60 + r() * 620, y = 820 + r() * 340 + Math.sin(T * 2 + i) * 10; s += wtFish(x, y, .5 + r() * .3, i % 2 ? 1 : -1, '#b8c8d0', 40 + r() * 60); } }
  if (!o.noShip) { const wob = Math.sin(T * 1.3) * 2; s += `<g transform="translate(${q1(360 + Math.sin(T * .7) * 8)},${q1(760 + Math.sin(T * .9) * 6)}) rotate(${q1(-7 + wob)}) scale(1.2)">${cargoShip(1, 7)}</g>`; }
  return s;
}
function depthPanel(tau, a, x = 500, y = 420) {
  if (a <= 0) return ''; const dep = Math.min(490, Math.round(4.9 * tau * tau / 10) * 10);
  return `<g opacity="${q2(a)}">${panel(x, y, 196, 210)}${QL(x + 98, y + 40, 'الزمن', 1, '#cfd8e8', 20)}${QL(x + 98, y + 86, AR(Math.min(10, Math.floor(tau))) + ' ث', 1, '#fff', 38)}${QL(x + 98, y + 128, 'السقوط', 1, '#cfd8e8', 20)}${QL(x + 98, y + 178, AR(dep) + ' م', 1, '#f4c76b', 42)}</g>`;
}
function sceneFall(t) {
  const st = S0(4) - .2, T = t - st, t0 = WS(4, 3) - .1, t1 = WS(4, 10) + .2, tau = 10 * clamp((t - t0) / (t1 - t0));
  let s = `<defs>${WTF()}</defs>` + fallView(t, T, tau);
  s += depthPanel(tau, ease(ramp(t, t0 - .4, t0)), 500, 420);
  noEarth(); F.ov = ''; return s;
}
// ---------- 5: the air rushes into the empty basin: winds stronger than hurricanes ----------
function sceneWind(t) {
  const st = S0(5) - .2, T = t - st, kw = ease(ramp(t, st, WS(5, 1))), ks = ease(ramp(t, WS(5, 7) - .3, WS(5, 9)));
  const EX = 410, GY = 1060;
  let s = `<defs>${WTF()}<clipPath id="wtWc"><rect x="${EX}" y="-20" width="400" height="1340"/></clipPath></defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#wtSky)"/>` + sun3(600, 470, .6);
  // clouds dragged right and down into the basin
  [[120, 520, 220, 401], [380, 610, 180, 403], [620, 700, 160, 405]].forEach(([x, y, w, sd], i) => { const dx = T * (50 + 40 * ks) + i * 20, dy = x + dx > EX ? (x + dx - EX) * .35 : 0; s += `<g transform="translate(${q1(x + dx)},${q1(y + dy)}) scale(${q2(1 + .25 * ks)},${q2(1 - .2 * ks)})">${cumulus(0, 0, w, sd, { a: .7 })}</g>`; });
  // the empty basin on the right: the far floor in haze below the old sea level
  let bs = `<rect x="${EX}" y="760" width="400" height="560" fill="#b4a68a"/>` + mountainsR(900, 50, 411, {}) + `<rect x="${EX}" y="896" width="400" height="420" fill="#9a8664"/><rect x="${EX}" y="896" width="400" height="420" fill="#000" filter="url(#wtTex)" opacity=".5"/><rect x="${EX}" y="760" width="400" height="300" fill="url(#wtHaze)"/>`;
  { const r = RS(415); for (let i = 0; i < 30; i++) { const z = r(), y = 920 + z * z * 380, x = EX + r() * 340, w = 3 + z * 16; bs += `<ellipse cx="${q1(x)}" cy="${q1(y)}" rx="${q1(w)}" ry="${q1(w * .4)}" fill="#5a4e3c" opacity=".7"/>`; } }
  bs += `<g transform="translate(600,1190) rotate(8) scale(.3)">${cargoShip(-1, 11)}</g><g transform="translate(520,1240) rotate(-5) scale(.22)">${cargoShip(1, 13)}</g>`;
  s += `<g clip-path="url(#wtWc)">${bs}</g><path d="M${EX},760 H740" stroke="#eef6ff" stroke-width="3" stroke-dasharray="16 12" opacity=".7"/>` + QL(600, 750, 'مستوى البحرِ السابق', .85, '#eef6ff', 20);
  // the sea wall: a cliff of concrete and rock dropping away
  s += `<path d="M${EX - 6},${GY - 60} L${EX + 26},${GY - 60} L${EX + 44},1300 L${EX - 6},1300Z" fill="#8a8274"/><path d="M${EX - 6},${GY - 60} L${EX + 26},${GY - 60} L${EX + 44},1300 L${EX - 6},1300Z" fill="#000" filter="url(#grainR)" opacity=".35"/><path d="M${EX + 26},${GY - 60} L${EX + 44},1300" stroke="#5a5448" stroke-width="4"/><rect x="${EX - 6}" y="${GY + 40}" width="50" height="60" fill="#4a5a4a" opacity=".45"/>`;
  // the land: a seaside promenade (buildings, trees bending, lamps), cut at the sea wall
  WB = 14 * kw + 4 * Math.sin(T * 5) * kw;
  let ld = '';
  [[-14, 170, 380, '#9a7e6a', 1031, 1], [156, 150, 300, '#a8b2b8', 1032, 0], [306, 110, 340, '#c4a884', 1033, 2]].forEach(([x, w, h, c, sd, kd]) => { const b = blockN(x, 1000, w, h, c, sd, kd); ld += b.s; });
  ld += `<rect x="-20" y="1000" width="${EX + 20}" height="300" fill="#c8bca8"/><rect x="-20" y="1000" width="${EX + 20}" height="300" fill="#000" filter="url(#grainR)" opacity=".25"/><rect x="-20" y="1000" width="${EX + 20}" height="22" fill="url(#aoDn)" opacity=".6"/>`;
  for (let q = 0; q < 9; q++) ld += `<path d="M-20,${1030 + q * 30 + q * q * 2} H${EX}" stroke="#a89c88" stroke-width="1.5"/>`;
  for (let r = 0; r < 9; r++) ld += `<path d="M${r * 52 - 20},1000 L${r * 66 - 60},1300" stroke="#a89c88" stroke-width="1.5"/>`;
  [[90, 290, 1041], [300, 260, 1043]].forEach(([px, h, sd]) => { ld += `<rect x="${px - 32}" y="1032" width="64" height="18" fill="#6a5e52"/><rect x="${px - 28}" y="1035" width="56" height="10" fill="#3a2a1e"/>` + treeR(px, 1036, h, sd, t); });
  ld += lampD(200, 1060, 240);
  ld += hero(150, 1190, Object.assign({ s: .8, face: -1, lean: 16 * kw, hF: [118, 962], hB: [132, 975], shade: 1 }, gp(3))) + hero(330, 1230, Object.assign({ s: .84, face: -1, lean: 20 * kw, hF: [296, 996], aB: [-.5, .1], shade: 1 }, gp(5)));
  s += `<defs><clipPath id="wtLc"><rect x="-20" y="-20" width="${EX + 2}" height="1340"/></clipPath></defs><g clip-path="url(#wtLc)">${ld}</g>`;
  WB = 0;
  // railing at the edge
  { const ys = [1008, 1040, 1080, 1130, 1190, 1260, 1340]; const tp = ys.map(y => [EX - 4 + (y - 1000) * .02, y - (34 + (y - 1000) * .3)]);
    s += ys.map((y, i) => `<path d="M${q1(tp[i][0])},${q1(y)} V${q1(tp[i][1])}" stroke="#c4c8cc" stroke-width="${q1(3 + (y - 1000) * .012)}"/>`).join('') + `<path d="${tp.map((p, i) => (i ? 'L' : 'M') + q1(p[0]) + ',' + q1(p[1])).join(' ')}" stroke="#e0e4e8" stroke-width="5" fill="none"/><path d="${tp.map((p, i) => (i ? 'L' : 'M') + q1(p[0]) + ',' + q1((p[1] + ys[i]) / 2)).join(' ')}" stroke="#c4c8cc" stroke-width="3" fill="none"/>`; }
  // wind streaks and arrows: from the land over the edge and down into the basin
  { const r = RS(421); for (let i = 0; i < 40; i++) { const y0 = 480 + r() * 700, ph = pmod(T * (1.1 + r() * .6) + r(), 1), x = -40 + ph * 820, dy = x > EX ? (x - EX) * (.5 + r() * .4) : 0, L = 60 + r() * 90;
    s += `<path d="M${q1(x - L)},${q1(y0 + (x - L > EX ? (x - L - EX) * .6 : 0))} Q${q1(x - L / 2)},${q1(y0 + dy * .4)} ${q1(x)},${q1(y0 + dy)}" stroke="#fff" stroke-width="${q1(1.5 + r() * 2.5)}" fill="none" opacity="${q2(.55 * Math.sin(ph * Math.PI) * kw)}" stroke-linecap="round"/>`; } }
  { const r = RS(431); for (let i = 0; i < 16; i++) { const ph = pmod(T * 1.3 + r(), 1), x = 60 + ph * 640, y = 900 + r() * 260 + (x > EX ? (x - EX) * .9 : 0) - Math.sin(ph * 9 + i) * 20; s += `<path d="M${q1(x)},${q1(y)} l7,-3 l3,6 l-8,2Z" fill="${['#6a8a3a', '#a87a3a', '#c8b89a'][i % 3]}" opacity="${q2(kw * .9)}" transform="rotate(${q1(T * 300 + i * 40)},${q1(x)},${q1(y)})"/>`; } }
  s += arrM(40, 800, 360, 830, '#f4c76b', 10, ks) + arrM(440, 860, 620, 1080, '#f4c76b', 10, ks);
  noEarth(); F.ov = ''; return s;
}
// ---------- 6: the polar ice is gone: about 2 km thick in Antarctica ----------
function penguin(x, y, s, f, t, ph = 0) {
  const w = Math.sin(t * 6 + ph) * 4;
  return `<g transform="translate(${q1(x)},${q1(y)}) scale(${q2(s * f)},${q2(s)}) rotate(${q1(w)})"><ellipse cx="0" cy="-30" rx="15" ry="30" fill="#1a1e24"/><ellipse cx="4" cy="-26" rx="10" ry="24" fill="#f4f2ea"/><circle cx="2" cy="-62" r="11" fill="#1a1e24"/><path d="M10,-63 l10,3 l-10,2Z" fill="#e8a030"/><circle cx="6" cy="-65" r="1.6" fill="#fff"/><path d="M-6,-56 q8,4 12,10" stroke="#f0b838" stroke-width="3" fill="none" opacity=".8"/><path d="M-13,-40 q-8,16 -4,28" stroke="#1a1e24" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-4,0 l-6,4 M6,0 l6,4" stroke="#e8a030" stroke-width="3"/></g>`;
}
function sceneIce(t) {
  const st = S0(6) - .2, T = t - st, ki = ramp(t, WS(6, 1) - .1, WS(6, 2) + .3), fl = ki > 0 ? gfall(t, WS(6, 1) + .1, 2.6) : 0, ru = ease(ramp(t, WS(6, 3), WS(6, 9)));
  const IT = 700, IB = 1080;
  let s = `<defs>${WTF()}${wtVan('wtIv', ki, 17)}</defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#wtPole)"/>` + sun3(560, 600, .55, '#fff8e8');
  s += `<rect x="-20" y="${IT - 140}" width="760" height="150" fill="url(#wtHaze)" opacity=".35"/>`;
  // bedrock under the ice: mountains and valleys
  const rock = `M-20,${IB + 40} L40,${IB - 40} L110,${IB + 10} L170,${IB - 110} L240,${IB - 20} L300,${IB + 30} L380,${IB - 60} L450,${IB + 20} L520,${IB - 130} L600,${IB - 10} L660,${IB + 40} L740,${IB - 50} L740,1300 L-20,1300Z`;
  s += `<path d="${rock}" fill="url(#wtRock)"/><path d="${rock}" fill="#000" filter="url(#wtTex)" opacity=".6"/><path d="M170,${IB - 110} l20,30 l-30,10 Z M520,${IB - 130} l25,40 l-35,6Z" fill="#a89a86" opacity=".5"/>`;
  // the ice sheet: layers, crevasses, blue depth; vanishes in patches
  let ice = `<path d="M-20,${IT} Q180,${IT - 14} 360,${IT - 6} T740,${IT + 4} L740,1300 L-20,1300Z" fill="url(#wtIce)"/>`;
  for (let i = 1; i < 9; i++) ice += `<path d="M-20,${IT + i * 46} Q200,${IT + i * 46 - 8} 380,${IT + i * 46 + 4} T740,${IT + i * 46}" stroke="#ffffff" stroke-width="${1.5 + (i % 3)}" fill="none" opacity=".35"/>`;
  [[150, 70], [330, 110], [560, 90]].forEach(([x, d]) => ice += `<path d="M${x - 8},${IT - 4} L${x + 3},${IT + d} L${x + 10},${IT - 4}Z" fill="#3a7ab0" opacity=".55"/>`);
  ice += `<rect x="-20" y="${IT - 4}" width="760" height="10" fill="#fff" opacity=".7"/>`;
  { const r = RS(441); for (let i = 0; i < 30; i++) { const x = r() * 760 - 20, y = IT - 10 + r() * 8; ice += `<path d="M${q1(x)},${q1(y)} q20,-6 40,0" stroke="#eaf4fb" stroke-width="3" fill="none" opacity=".7"/>`; } }
  if (ki < 1) s += `<g mask="url(#wtIv)">${ice}</g>`;
  s += sparkS(0, IT, 720, IB - IT, ki, 451, 30);
  // the research station and penguins on top: they fall when the ice goes
  const fy = Math.min(fl * 520, IB - IT - 120);
  s += `<g transform="translate(470,${q1(IT - 4 + fy)}) rotate(${q1(fl * 10)})"><rect x="-80" y="-60" width="160" height="56" fill="#c8302a"/><rect x="-80" y="-60" width="160" height="56" fill="#000" filter="url(#grainR)" opacity=".25"/><rect x="-80" y="-64" width="160" height="8" fill="#e8e8e8"/>${[-60, -30, 0, 30].map(x => `<rect x="${x}" y="-46" width="20" height="16" fill="#2a3a4a"/>`).join('')}<rect x="-80" y="-4" width="160" height="8" fill="#5a5a5a"/><path d="M-70,4 v18 M70,4 v18 M-20,4 v18 M20,4 v18" stroke="#5a5a5a" stroke-width="6"/><path d="M60,-64 v-50" stroke="#888" stroke-width="4"/><circle cx="60" cy="-116" r="6" fill="#f4c76b"/></g>`;
  [[150, 0, 1], [190, 1, -1], [230, 2, 1], [280, 3, 1], [350, 4, -1], [390, 5, 1]].forEach(([x, i, f]) => s += penguin(x + Math.sin(T + i) * 3, IT - 2 + Math.min(fl * 560, IB - IT - 40) * (1 + i * .03), .9, f, t, i));
  // ruler on the left: ~2 km
  if (ru > 0) { const x = 62, yy = IT + (IB - IT) * ru; s += `<g opacity="${q2(Math.min(1, ru * 3))}"><path d="M${x},${IT} V${q1(yy)}" stroke="#f4c76b" stroke-width="6"/><path d="M${x - 16},${IT} h32 M${x - 16},${q1(yy)} h32" stroke="#f4c76b" stroke-width="6"/>${ru > .85 ? panel(90, (IT + IB) / 2 - 40, 150, 72) + QL(165, (IT + IB) / 2 + 10, '≈ ٢ كم', 1, '#f4c76b', 34) : ''}</g>`; }
  noEarth(); F.ov = ''; return s;
}
// ---------- 7: twist: concrete holds water in its crystals; without it, bridges and buildings may crack ----------
function micro(cx, cy, R, kw, kc, t) {
  let s = `<defs><clipPath id="wtMc"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs><circle cx="${cx}" cy="${cy}" r="${R + 8}" fill="#f4c76b"/><circle cx="${cx}" cy="${cy}" r="${R + 3}" fill="#1a1a1a"/><g clip-path="url(#wtMc)"><rect x="${cx - R}" y="${cy - R}" width="${2 * R}" height="${2 * R}" fill="url(#wtMic)"/><rect x="${cx - R}" y="${cy - R}" width="${2 * R}" height="${2 * R}" fill="#000" filter="url(#wtTex)" opacity=".5"/>`;
  const r = RS(461), sep = 6 * kc;
  // crystals: needles and hexagonal plates, slightly apart when the water goes
  for (let i = 0; i < 26; i++) { const x = cx - R + r() * 2 * R, y = cy - R + r() * 2 * R, a = r() * 180, L = 40 + r() * 70, dx = (x - cx) / R * sep, dy = (y - cy) / R * sep;
    s += `<g transform="translate(${q1(x + dx)},${q1(y + dy)}) rotate(${q1(a)})"><path d="M${-L / 2},-4 L${L / 2 - 6},-4 L${L / 2},0 L${L / 2 - 6},4 L${-L / 2},4Z" fill="#d8d4c8"/><path d="M${-L / 2},-4 L${L / 2 - 6},-4" stroke="#fff" stroke-width="1.5" opacity=".6"/><path d="M${-L / 2},4 L${L / 2 - 6},4" stroke="#000" stroke-width="1.5" opacity=".4"/></g>`; }
  for (let i = 0; i < 7; i++) { const x = cx - R * .8 + r() * 1.6 * R, y = cy - R * .8 + r() * 1.6 * R, w = 22 + r() * 16, dx = (x - cx) / R * sep, dy = (y - cy) / R * sep;
    s += `<path d="${Array.from({ length: 6 }, (_, k) => (k ? 'L' : 'M') + q1(x + dx + Math.cos(k * Math.PI / 3) * w) + ',' + q1(y + dy + Math.sin(k * Math.PI / 3) * w * .55)).join(' ')}Z" fill="#b8b4a8" stroke="#e8e4d8" stroke-width="2"/>`; }
  // water molecules (O red, H white) between the crystals: they vanish
  if (kw < 1) for (let i = 0; i < 30; i++) { const x = cx - R + r() * 2 * R, y = cy - R + r() * 2 * R, a = r() * 6.28 + Math.sin(t * 3 + i) * .3, k = clamp((1 - kw) * 1.4 - r() * .4);
    if (k <= 0) continue; const hx = Math.cos(a) * 10, hy = Math.sin(a) * 10, hx2 = Math.cos(a + 1.82) * 10, hy2 = Math.sin(a + 1.82) * 10;
    s += `<g opacity="${q2(k)}"><circle cx="${q1(x + hx)}" cy="${q1(y + hy)}" r="5" fill="#f4f6f8"/><circle cx="${q1(x + hx2)}" cy="${q1(y + hy2)}" r="5" fill="#f4f6f8"/><circle cx="${q1(x)}" cy="${q1(y)}" r="8" fill="#d8402e"/><circle cx="${q1(x - 2)}" cy="${q1(y - 2)}" r="3" fill="#fff" opacity=".5"/></g>`; }
  s += sparkS(cx - R, cy - R, 2 * R, 2 * R, kw, 471, 16);
  // cracks through the paste
  if (kc > 0) { const cr = (x0, y0, segs, sd) => { const rr = RS(sd); let d = `M${x0},${y0}`, x = x0, y = y0; for (let i = 0; i < segs * kc; i++) { x += 18 + rr() * 16; y += (rr() - .5) * 30; d += ` L${q1(x)},${q1(y)}`; } return d; };
    s += `<path d="${cr(cx - R, cy - 30, 18, 481)} ${cr(cx - R, cy + 60, 18, 483)}" stroke="#0a0a0a" stroke-width="${q1(2 + 3 * kc)}" fill="none"/>`; }
  return s + `</g>`;
}
function viaduct(t, kc, T) {
  const DY = 900; let s = '';
  // the deck
  s += `<rect x="-20" y="${DY - 40}" width="760" height="56" fill="url(#wtConH)"/><rect x="-20" y="${DY - 40}" width="760" height="56" fill="#000" filter="url(#grainR)" opacity=".25"/><rect x="-20" y="${DY - 50}" width="760" height="12" fill="#d8d4ca"/><rect x="-20" y="${DY + 16}" width="760" height="10" fill="#000" opacity=".25"/>`;
  for (let x = -20; x < 760; x += 24) s += `<rect x="${x}" y="${DY - 76}" width="5" height="26" fill="#9a968c"/>`; s += `<rect x="-20" y="${DY - 80}" width="760" height="6" fill="#b0aca2"/>`;
  [140, 380, 620].forEach((px, i) => { s += `<rect x="${px - 34}" y="${DY + 16}" width="68" height="${1180 - DY - 16}" fill="url(#wtCon)"/><rect x="${px - 34}" y="${DY + 16}" width="68" height="${1180 - DY - 16}" fill="#000" filter="url(#grainR)" opacity=".25"/><rect x="${px - 50}" y="${DY + 10}" width="100" height="22" fill="#b4b0a6"/>`;
    if (kc > 0) { const r = RS(491 + i); let d = `M${px - 30 + r() * 20},${DY + 40}`, x = px - 20 + r() * 20, y = DY + 40; for (let k = 0; k < 14 * kc; k++) { x += (r() - .5) * 26; y += 16 + r() * 8; x = clamp(x, px - 30, px + 30); d += ` L${q1(x)},${q1(y)}`; }
      s += `<path d="${d}" stroke="#1a1a18" stroke-width="${q1(2 + 3 * kc)}" fill="none"/><path d="${d}" stroke="#fff" stroke-width="1" fill="none" opacity=".3" transform="translate(2,1)"/>`; } });
  // falling chips and dust
  if (kc > .3) { const r = RS(501); for (let i = 0; i < 18; i++) { const px = [140, 380, 620][i % 3] + (r() - .5) * 60, t0 = r() * 1.6, u = pmod(T * .8 + t0, 1.6), y = DY + 30 + 4.9 * 60 * u * u; if (y > 1180) continue; s += `<rect x="${q1(px)}" y="${q1(y)}" width="${q1(4 + r() * 6)}" height="${q1(4 + r() * 5)}" fill="#a8a49a" opacity="${q2(clamp((kc - .3) * 2))}" transform="rotate(${q1(u * 300)},${q1(px)},${q1(y)})"/>`; }
    [140, 380, 620].forEach((px, i) => s += `<circle cx="${px}" cy="1170" r="${q1(40 + 50 * kc)}" fill="url(#wtDust)" opacity="${q2((kc - .3) * .9)}"/>`); }
  return s;
}
function sceneConcrete(t) {
  const st = S0(7) - .2, T = t - st, ma = ease(ramp(t, WS(7, 1) - .2, WS(7, 2) + .2)), kw = ramp(t, WS(7, 7), WS(7, 8) + .2), kc = ease(ramp(t, WS(7, 9) - .1, WS(7, 11) + .5));
  const sh = kc > 0 && kc < 1 ? Math.sin(t * 40) * 2 * (1 - kc) : 0;
  let s = `<defs>${WTF()}</defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#wtSky)"/>` + sun3(600, 520, .7) + cumulus(200 + T * 4, 560, 220, 511, { a: .6 });
  s += farCity(151, 980, '#8a96a6', { hk: 1.6 }) + `<rect x="-20" y="930" width="760" height="70" fill="#e8e2d2" opacity=".3" filter="url(#blur9)"/>`;
  // concrete buildings behind with cracks
  [[20, 150, 420, '#bab4a8', 521], [520, 190, 470, '#c4beb2', 523]].forEach(([x, w, h, c, sd]) => { const b = blockN(x, 1180, w, h, c, sd, 1); s += b.s;
    if (kc > 0) { const r = RS(sd); let d = `M${x + w * .3},${1180 - h + 20}`, xx = x + w * .3, yy = 1180 - h + 20; for (let k = 0; k < 20 * kc; k++) { xx += (r() - .45) * 30; yy += 18; d += ` L${q1(xx)},${q1(yy)}`; } s += `<path d="${d}" stroke="#1a1816" stroke-width="${q1(2 + 3 * kc)}" fill="none"/>`; } });
  s += `<rect x="-20" y="1180" width="760" height="120" fill="#a8a294"/><rect x="-20" y="1180" width="760" height="120" fill="#000" filter="url(#grainR)" opacity=".3"/><rect x="-20" y="1180" width="760" height="16" fill="url(#aoDn)" opacity=".6"/>`;
  s += `<g transform="translate(${q1(sh)},0)">${viaduct(t, kc, T)}</g>`;
  s += wtWalkers(t, T, [[40, 1250, 1, 1, 34, 0], [690, 1256, -1, 6, 32, 1.4]], .62);
  if (ma > 0) s += `<g opacity="${q2(ma * (1 - .0 * kc))}">${micro(360, 600, 170, kw, clamp((kc) * 1.3), t)}${QL(360, 812, 'ماءٌ داخلَ البلّورات', 1, '#f4c76b', 28)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 8: after 10 s the water returns: the ships are now half a kilometre under the sea ----------
function sceneReturn(t) {
  const st = S0(8) - .2, T = t - st, kr = ease(ramp(t, WS(8, 3), WS(8, 4) + .1)), ka = ease(ramp(t, WS(8, 7) - .2, WS(8, 9)));
  let s = `<defs>${WTF()}</defs>`;
  if (kr < 1) s += `<g opacity="${q2(1 - kr)}">${fallView(t, T + 6, 9.4 + T * .3, { noShip: 1 })}${depthPanel(10, 1, 500, 420)}</g>`;
  if (kr > 0) { let u = `<rect x="-20" y="-20" width="760" height="1320" fill="url(#wtDeep)"/>`;
    for (let i = 0; i < 5; i++) u += `<path d="M${300 + i * 40 + Math.sin(T + i) * 14},-20 L${-80 + i * 210},1300 L${30 + i * 210},1300 L${330 + i * 40 + Math.sin(T + i) * 14},-20Z" fill="url(#wtRay)" opacity=".3" filter="url(#wtB3)"/>`;
    { const r = RS(531); for (let i = 0; i < 60; i++) { const x = r() * 760, z = r(), y = pmod(r() * 1400 - T * (60 + 100 * z), 1400) - 50; u += `<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(1 + z * 2)}" fill="#cfeaff" opacity="${q2(.2 + .3 * z)}"/>`; } }
    u += wtWhale(220 - T * 8, 1050, .2, 1, t, { rot: -8, haze: .45, hc: '#0e4a7a' });
    s += `<g opacity="${q2(kr)}">${u}</g>`; }
  // the ship: falling, then inside the water, sinking slowly, with bubbles
  const sy = 760 + T * 6, rot = -7 + kr * 4 + Math.sin(T) * 1.5;
  s += `<g transform="translate(${q1(360 + Math.sin(T * .7) * 6)},${q1(sy)}) rotate(${q1(rot)}) scale(1.2)">${cargoShip(1, 7)}</g>` + (kr > 0 ? `<rect x="-20" y="-20" width="760" height="1320" fill="#0e4a7a" opacity="${q2(kr * .22)}"/>` : '');
  if (kr > 0) { const r = RS(541); for (let i = 0; i < 26; i++) { const ph = pmod(T * .7 + r(), 1), x = 200 + r() * 330 + Math.sin(ph * 8 + i) * 8, y = sy - 40 - ph * 500; s += `<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(3 + r() * 7)}" fill="none" stroke="#dff4ff" stroke-width="2" opacity="${q2(kr * .7 * (1 - ph))}"/>`; } }
  if (kr > 0 && kr < 1) s += `<rect x="-20" y="-20" width="760" height="1320" fill="#fff" opacity="${q2(.5 * Math.sin(kr * Math.PI))}"/>`;
  // the depth gauge: the surface above, the ship at about 490 m
  if (ka > 0) { const x = 640, y0 = 430, y1 = 760; s += `<g opacity="${q2(ka)}"><path d="M560,${y0} H700" stroke="#dff4ff" stroke-width="4"/>${QL(630, y0 - 12, 'السطح', 1, '#dff4ff', 22)}<path d="M${x},${y0} V${y1}" stroke="#f4c76b" stroke-width="6" stroke-dasharray="12 8"/><path d="M${x - 14},${y1 - 16} L${x},${y1} L${x + 14},${y1 - 16}" stroke="#f4c76b" stroke-width="6" fill="none"/>${panel(520, y1 + 20, 190, 70)}${QL(615, y1 + 68, '≈ ٥٠٠ م', 1, '#f4c76b', 36)}</g>`; }
  noEarth(); F.ov = ''; return s;
}
// ---------- 9: end ----------
function sceneEarth(t) {
  const q = ease(ramp(t, WS(9, 0) - .2, WS(9, 0) + .6)), b = Math.abs(Math.sin(t * 3)) * 6;
  glE(t, { d: 9.6, el: .3, lon: 40 + (t - S0(9)) * 3, clouds: .45, lights: .4, tg: [0, .64, 0] });
  F.ov = `<g opacity="${q}"><text x="360" y="440" text-anchor="middle" font-family="Amiri" font-weight="700" font-size="190" fill="#f4c76b" style="filter:drop-shadow(0 6px 20px rgba(0,0,0,.7))">؟</text></g>` +
    `<g opacity="${ramp(t, WS(9, 6) - .3, WS(9, 6) + .1)}" transform="translate(360,${1100 - b})"><rect x="-120" y="-34" width="240" height="68" rx="16" fill="#e53935"/><text x="0" y="14" text-anchor="middle" font-family="Noto Naskh Arabic" font-weight="700" font-size="34" fill="#fff">اشترك</text></g>`;
  return space(t);
}
const SCENES = [{ s: 0, f: sceneHook }, { s: S0(1) - .2, f: sceneBody }, { s: S0(2) - .2, f: sceneCity }, { s: S0(3) - .2, f: sceneBasin }, { s: S0(4) - .2, f: sceneFall }, { s: S0(5) - .2, f: sceneWind },
  { s: S0(6) - .2, f: sceneIce }, { s: S0(7) - .2, f: sceneConcrete }, { s: S0(8) - .2, f: sceneReturn }, { s: S0(9) - .2, f: sceneEarth }];
const NOKB = new Set([sceneHook, sceneBasin, sceneFall, sceneIce, sceneReturn, sceneConcrete]);
const XF = .5;
const TLI = [['الغيوم', S0(2) - .2], ['الأنهار', WS(2, 6) - .3], ['المحيطات', S0(3) - .2], ['الجليد', S0(6) - .2]];
const LIST_ON = new Set([sceneCity, sceneBasin, sceneIce]);
const CHIPS = [
  ['c0', '١٠ ثوانٍ', 360, 330, 'big', WS(0, 7), S0(1) - .3],
  ['c1', '٦٠٪ من وزنِك ماء', 360, 330, 'big', WS(1, 6), S0(2) - .3],
  ['c2', 'جفافٌ في لحظة', 270, 330, 'big', WS(2, 1), S0(3) - .3],
  ['c3', 'قاعٌ بعمق ٤ كم', 270, 330, 'big', WS(3, 4), S0(4) - .3],
  ['c4', '٤٩٠ م في ١٠ ثوانٍ', 360, 330, 'big', WS(4, 7), S0(5) - .3],
  ['c5', 'رياحٌ أعنفُ من الأعاصير', 360, 330, 'big', WS(5, 8), S0(6) - .3],
  ['c6', 'جليدٌ بسُمكِ ٢ كم', 270, 330, 'big', WS(6, 3), S0(7) - .3],
  ['c7', 'المفاجأة!', 360, 330, 'red big', WS(7, 0), S0(8) - .3],
  ['c8', 'تحتَ نصفِ كيلومتر', 360, 330, 'big', WS(8, 8), S0(9) - .3],
  ['c9', '@MadhaLawLab', 360, 1200, 'dark', WS(9, 7) - .3, 999]];
$('ui').innerHTML = `<div class="list" id="tl" style="height:260px"><div class="hd">بلا ماء</div><div class="rail"></div><div class="fill" id="tlf"></div>` +
  TLI.map((x, i) => { const y = 64 + i * 46; return `<div class="it" id="tli${i}" style="top:${y}px">${x[0]}</div><div class="dot" id="tld${i}" style="top:${y}px"></div>`; }).join('') + `</div>` +
  CHIPS.map(c => `<div class="chip ${c[4]}" id="${c[0]}" style="${c[1][0] === '@' ? 'direction:ltr;' : ''}left:${c[2]}px;top:${c[3]}px">${c[1]}</div>`).join('');
function renderUI(t) {
  let i = 0; SCENES.forEach((sc, j) => { if (t >= sc.s) i = j; });
  const on = j => SCENES[j] && LIST_ON.has(SCENES[j].f), nx = SCENES[i + 1] ? SCENES[i + 1].s : TOTAL;
  $('tl').style.opacity = on(i) ? (on(i - 1) ? 1 : ease(ramp(t, SCENES[i].s + .2, SCENES[i].s + .6))) * (on(i + 1) ? 1 : 1 - ease(ramp(t, nx - .35, nx))) : 0;
  let act = 0; TLI.forEach((x, k) => { if (t >= x[1]) act = k; });
  $('tlf').style.height = (act * 46) + 'px';
  TLI.forEach((x, k) => { const o = t >= x[1], cur = k === act && o; $('tli' + k).style.color = cur ? '#fff' : o ? 'rgba(244,199,107,.9)' : 'rgba(255,255,255,.45)'; $('tld' + k).style.background = o ? '#f4c76b' : 'rgba(255,255,255,.35)'; });
  CHIPS.forEach(c => { $(c[0]).style.opacity = ease(ramp(t, c[5], c[5] + .3)) * (1 - ease(ramp(t, c[6] - .3, c[6]))); });
  $('note').style.opacity = 0;
}
