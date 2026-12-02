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

// ---------- 0: hook: the 3D Earth, its blue shell of air grows thicker ----------
function sceneHook(t) {
  const G = glE(t, { d: 8.6, el: .22, lon: 30 + t * 4, clouds: .5, lights: .3, tg: [0, .4, 0], off: -.7 });
  const k = ease(ramp(t, WS(0, 2) - .1, WS(0, 4) + .2));
  F.w.disc.atmA = AIRA * k; F.w.disc.atmT = AIRX * k;
  const cx = G.c0[0], cy = G.c0[1], R = G.R;
  let ov = `<defs>${ARD}</defs>`;
  if (k > 0) ov += `<circle cx="${q1(cx)}" cy="${q1(cy)}" r="${q1(R * (1.06 + .1 * k))}" fill="url(#arRing)" opacity="${q2(.9 * k)}"/>`;
  const pa = ease(ramp(t, WS(0, 3), WS(0, 3) + .3));
  if (pa > 0) ov += `<g opacity="${q2(pa)}">${panel(200, 1120, 320, 76)}${QL(360, 1170, 'الغلافُ الجوّيّ ×٢', 1, '#9fd0ff', 30)}</g>`;
  F.ov = ov; return space(t);
}
// ---------- 1: 20 tonnes of air press on you… suddenly 40 ----------
function scenePress(t) {
  const st = S0(1) - .2, T = t - st, k2 = ease(ramp(t, WS(1, 9), WS(1, 11) + .2)), hx = 360, hy = 1088, s = .95;
  const ca = ease(ramp(t, WS(1, 1) - .2, WS(1, 2) + .2));
  let col = '';
  if (ca > 0) { col += `<g mask="url(#arMk)"><rect x="240" y="300" width="240" height="440" fill="url(#arCol)" opacity="${q2(ca * (1 - k2))}"/><rect x="240" y="300" width="240" height="440" fill="url(#arColR)" opacity="${q2(ca * k2)}"/></g>`;
    const n = 3 + Math.round(3 * k2), sp = 60 + 60 * k2;
    for (let i = 0; i < n; i++) { const y = 420 + pmod(T * sp + i * 300 / n, 300); col += chev(360, y, 26 + 10 * k2, mix('#9fd0ff', '#ff8a6a', k2), .9 * ca * Math.sin(Math.PI * (y - 420) / 300)); } }
  const top = `<g filter="url(#sfp1)">` + hero(110 + 36 * T, 1068, Object.assign({ s: .7, face: 1, walk: t * 2.4, amp: .42 }, gp(2))) + hero(650 - 34 * T, 1074, Object.assign({ s: .72, face: -1, walk: t * 2.3 + 1, amp: .42 }, gp(4))) +
    hero(hx, hy, Object.assign({ s, face: -1, shade: 1, lookUp: .35 * k2, aF: [lerp(.05, .25, k2), lerp(.3, .9, k2)], aB: [-.05, .25] }, YOU)) + `</g>`;
  let sc = `<defs>${ARF()}${ARMK}${mulF('sfp1', .05)}</defs><g transform="translate(360,900) scale(${q2(1.02 + .008 * T)}) translate(-360,-900)">` + streetAR(t, { id: 'p1', N: 0, win: 0, sky: ['#3c74b8', '#94bee4', '#efe6d2'], fc: 101, top: top + col }) + `</g>`;
  noEarth(); F.ov = ''; return sc;
}
// ---------- 2a: your ears hurt ----------
function sceneEars(t) {
  const st = S0(2) - .2, T = t - st, s = 1, hx = 360, hy = 1088, hd = ease(ramp(t, st + .1, WS(2, 1)));
  const ex = hx + 8 * s, ey = hy - 296 * s;   // the ear (face -1: the back of the head is to the right)

  let pain = '';
  for (let i = 0; i < 3; i++) { const p = pmod(T * 1.3 + i / 3, 1); if (hd > .5) pain += `<path d="M${q1(ex + 26 + 40 * p)},${q1(ey - 30 - 20 * p)} A${q1(34 + 40 * p)},${q1(34 + 40 * p)} 0 0 1 ${q1(ex + 26 + 40 * p)},${q1(ey + 30 + 20 * p)}" stroke="#ff5a4a" stroke-width="${q1(5 * (1 - p) + 1)}" fill="none" opacity="${q2(.8 * (1 - p))}"/>`; }
  const top = `<g filter="url(#sfe2)">` + hero(hx, hy, Object.assign({ s, face: -1, shade: 1, closed: hd > .5 ? 1 : 0, lookUp: -.15 * hd }, YOU)) + `</g>` + pain;
  let sc = `<defs>${ARF()}${mulF('sfe2', .05)}</defs><g transform="translate(360,800) scale(${q2(1.55 + .02 * T)}) translate(-360,-800)">` + streetAR(t, { id: 'e2', N: 0, win: 0, sky: ['#3c74b8', '#94bee4', '#efe6d2'], fc: 101, top }) + `</g>`;
  // the inset: the ear canal, the eardrum bowed inwards by the outside air
  const ia = ease(ramp(t, WS(2, 0) + .2, WS(2, 1) + .2)), bw = 18 * ease(ramp(t, WS(2, 1), WS(2, 2)));
  if (ia > 0) { const X = 70, Y = 420;
    sc += `<g opacity="${q2(ia)}">${panel(X - 30, Y - 30, 440, 300)}<path d="M${X},${Y + 40} Q${X + 60},${Y} ${X + 140},${Y + 20} L${X + 300},${Y + 40} L${X + 300},${Y + 200} L${X + 140},${Y + 220} Q${X + 60},${Y + 240} ${X},${Y + 200}Z" fill="#c89070"/>` +
      `<path d="M${X},${Y + 95} L${X + 250},${Y + 100} L${X + 250},${Y + 140} L${X},${Y + 145}Z" fill="#7a4434"/><path d="M${X},${Y + 95} L${X + 250},${Y + 100}" stroke="#5a2e22" stroke-width="3"/>` +
      `<path d="M${X + 250},${Y + 92} Q${q1(X + 250 + bw)},${Y + 120} ${X + 250},${Y + 148}" stroke="#f0c8b0" stroke-width="6" fill="none"/><rect x="${X + 262}" y="${Y + 70}" width="40" height="100" rx="14" fill="#5a3a30" opacity=".8"/>`;
    for (let i = 0; i < 3; i++) { const p = pmod(T * 1.2 + i / 3, 1), x = X + 30 + 180 * p; sc += arrM(x, Y + 121, x + 40, Y + 121, '#7ac4ff', 5, Math.sin(Math.PI * p)); }
    sc += QL(X + 190, Y + 60, 'طبلةُ الأذن', 1, '#ffe0c8', 22) + QL(X + 110, Y + 250, 'الهواءُ يضغطُها للداخل', 1, '#9fd0ff', 22) + `</g>`; }
  noEarth(); F.ov = ''; return sc;
}
// ---------- 2b: like diving ten metres under water ----------
function sceneDeep(t) {
  const st = WS(2, 2) - .3, T = t - st, u = ease(clamp((t - st) / (S0(3) - .3 - st)));
  let s = `<defs>${UDEFS()}${ARD}</defs>` + uwBg(t, { floor: 1240, rays: .8, snowN: 40 });
  const sx = 300 + 40 * u, sy = 470 + 470 * u;
  s += swimmer(sx, sy, .8, t, { rot: 120, kick: .26, look: .1 }) + bubbles(t, sx, sy - 40, st, st + 9, 30, 9, 70);
  // depth ruler 0 → 10 m
  const rx = 600, y0 = 430, y1 = 1130;
  s += `${panel(rx - 56, y0 - 50, 150, y1 - y0 + 110, .8)}<path d="M${rx},${y0} V${y1}" stroke="#e8f4ff" stroke-width="3" opacity=".8"/>`;
  for (let m = 0; m <= 10; m++) { const y = y0 + (y1 - y0) * m / 10; s += `<path d="M${rx},${q1(y)} h${m % 5 ? 14 : 26}" stroke="#e8f4ff" stroke-width="${m % 5 ? 2 : 3}"/>`; if (m % 5 === 0) s += QL(rx + 70, y + 8, `${AR(m)} م`, 1, '#e8f4ff', 22); }
  const dm = 10 * u, yy = y0 + (y1 - y0) * u;
  s += `<path d="M${rx - 8},${q1(yy)} l-18,-11 v22Z" fill="#f4c76b"/>` + QL(rx - 34, yy + 8, `${AR(Math.round(dm))} م`, 1, '#f4c76b', 24, 'start');
  s += tintU(-20, .18);
  noEarth(); F.ov = ''; return s;
}
// ---------- 3: twice the oxygen in every breath ----------
function sceneO2(t) {
  const st = S0(3) - .2, T = t - st, k2 = ease(ramp(t, WS(3, 0), WS(3, 1) + .3));
  const rx = 60 + 112 * T;
  const top = `<g filter="url(#sfo3)">` + hero(rx, 1086, Object.assign({ s: .9, face: 1, shade: 1, walk: T * 6.5, amp: .78, lean: 7 }, YOU)) +
    hero(640 - 36 * T, 1070, Object.assign({ s: .7, face: -1, walk: t * 2.4, amp: .42 }, gp(1))) + `</g>`;
  let s = `<defs>${ARF()}${UDEFS()}${mulF('sfo3', .05)}</defs><g transform="translate(360,900) scale(${q2(1.02 + .008 * T)}) translate(-360,-900)">` + streetAR(t, { id: 'o3', N: 0, win: 0, sky: ['#3a78c0', '#9ac4e8', '#f2e8d4'], fc: 103, top }) + `</g>`;
  // the inset: lungs breathing, O2 molecules doubling
  const pa = ease(ramp(t, st + .2, st + .6));
  if (pa > 0) { const br = 1 + .06 * Math.sin(T * 3.2);
    s += `<g opacity="${q2(pa)}">${panel(40, 400, 480, 330)}${airLungs(280, 640, .95, br)}`;
    const n = 5 + Math.round(5 * k2);
    for (let i = 0; i < n; i++) { const r = RS(990 + i), a = r() * 6.283, d = .25 + .6 * r(), x = 280 + Math.cos(a + T * .4) * 150 * d, y = 600 + Math.sin(a + T * .4) * 90 * d; s += o2(x, y, i < 5 ? 1 : k2, .85); }
    s += QL(280, 452, 'أكسجينٌ في كلِّ نفَس', 1, '#e8eef8', 24) + QL(470, 700, `×${AR(1 + Math.round(k2))}`, 1, k2 > .5 ? '#f4c76b' : '#cfd8e8', 40) + `</g>`; }
  noEarth(); F.ov = ''; return s;
}
// ---------- 4: fire burns faster; wildfires get worse ----------
function sceneFire(t) {
  const st = S0(4) - .2, T = t - st, sp = ease(ramp(t, WS(4, 2), WS(4, 4))), front = 700 - 120 * ease(ramp(t, st, WS(4, 2))) - 500 * ease(ramp(t, WS(4, 2), S0(5) - .1));
  let s = `<defs>${ARF()}</defs><linearGradient id="fSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2430"/><stop offset=".5" stop-color="#7a4a3a"/><stop offset="1" stop-color="#d88a4a"/></linearGradient><rect x="-20" y="-20" width="760" height="1320" fill="url(#fSky)"/>`;
  s += sun3(150, 600, .5, '#ffc890');
  s += mountainsR(800, 160, 41, { rock: '#5a4e4a' }) + `<rect x="-20" y="770" width="760" height="70" fill="#c87a4a" opacity=".3"/>` + forestR(840, 34, 60, 90, 43, '#2e3a24', { haze: .45, hazeCol: '#9a6a4a' });
  // the burnt zone glows, smoke rises over it
  s += `<rect x="${q1(front - 60)}" y="760" width="${q1(860 - front)}" height="300" fill="url(#arHaze)"/>`;
  for (let i = 0; i < 12; i++) { const r = RS(4100 + i), x = front + 20 + r() * (760 - front), q = pmod(T * .2 + r(), 1); if (x < 780) s += `<ellipse cx="${q1(x + 120 * q)}" cy="${q1(960 - 640 * q)}" rx="${q1(70 + 190 * q)}" ry="${q1(50 + 120 * q)}" fill="url(#arSm)" opacity="${q2(.95 * (1 - q * .8) * Math.min(1, (760 - x) / 100 + .2))}"/>`; }
  s += forestR(1000, 26, 190, 280, 47, '#26381c');
  // burnt part of the near forest: darken it and show charred trunks
  s += `<linearGradient id="brnG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0e08" stop-opacity="0"/><stop offset=".45" stop-color="#1a0e08" stop-opacity=".5"/><stop offset="1" stop-color="#1a0e08" stop-opacity=".7"/></linearGradient><rect x="${q1(front + 140)}" y="680" width="${q1(800 - front)}" height="330" fill="url(#brnG)"/>`;
  for (let i = 0; i < 20; i++) { const r = RS(4300 + i), x = -20 + i * 40 + r() * 20; if (x > front + 140) s += `<path d="M${q1(x)},1004 L${q1(x + 3)},${q1(800 - r() * 80)} L${q1(x + 8)},1004Z" fill="#140c08"/><path d="M${q1(x + 3)},${q1(870 - r() * 40)} l${q1(-14 - 10 * r())},-22" stroke="#140c08" stroke-width="3"/>`; }
  // the flame front: tall clusters on the trees, embers flying
  let fl = '';
  for (let i = 0; i < 30; i++) { const r = RS(4200 + i), x = -30 + i * 27 + r() * 12; if (x > front) { const age = clamp((x - front) / 90), done = clamp((x - front - 260) / 200), k = Math.min(1, age * 1.4 + .15) * (1 - .55 * done);
    fl += flameU(x, 1006 - r() * 30, (.75 + .6 * r()) * (.8 + .3 * sp), t, k, i * 1.7) + (r() > .45 ? flameU(x + 12, 960 - 110 * r(), (.35 + .35 * r()), t, k * .85, i * 2.3) : ''); } }
  for (let i = 0; i < 40; i++) { const r = RS(4400 + i), x = front + r() * (760 - front), q = pmod(T * (.4 + .4 * r()) + r(), 1); fl += `<circle cx="${q1(x + 40 * Math.sin(q * 6 + i))}" cy="${q1(980 - 520 * q)}" r="${q1(1.6 + 2.2 * r())}" fill="#ffc060" opacity="${q2(1 - q)}"/>`; }
  s += fl + meadow(1000, 1300, t, { c0: '#8a6a3a', c1: '#4a3a22' }) + `<rect x="-20" y="1000" width="760" height="300" fill="#ff7a2a" opacity=".12"/>`;
  s += `<rect x="-20" y="-20" width="760" height="1320" fill="#ff7a20" opacity="${q2(.06 + .06 * sp)}" style="mix-blend-mode:overlay"/>`;
  const pa = ease(ramp(t, WS(4, 4) - .2, WS(4, 4) + .3));
  if (pa > 0) s += `<g opacity="${q2(pa)}">${panel(40, 1110, 470, 90)}${QL(275, 1166, 'أكسجينٌ أكثر = نارٌ أسرع', 1, '#ffb07a', 28)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 5: the same wind pushes twice as hard; storms grow fiercer ----------
function sceneWind(t) {
  const st = S0(5) - .2, T = t - st, k = ease(ramp(t, st, WS(5, 2) + .3)), g = .6 + .4 * Math.sin(t * 2.3) * Math.sin(t * .9 + 1);
  let sky = cumulus(520 - T * 60, 560, 300, 71, { a: .9, base: '#5a6270' }) + cumulus(150 - T * 70, 640, 260, 73, { a: .85, base: '#4a525e' }) + cumulus(820 - T * 55, 700, 240, 75, { a: .8, base: '#4a525e' });
  // gust streaks and flying leaves (blowing right to left)
  let gst = '';
  for (let i = 0; i < 14; i++) { const r = RS(5100 + i), y = 560 + r() * 560, L = 120 + 160 * r(), x = 800 - pmod(T * (500 + 300 * r()) + r() * 900, 1100); gst += `<path d="M${q1(x)},${q1(y)} q${q1(-L / 2)},-14 ${q1(-L)},0" stroke="#e8eef4" stroke-width="2.4" fill="none" opacity="${q2(.35 * k)}" stroke-linecap="round"/>`; }
  for (let i = 0; i < 16; i++) { const r = RS(5200 + i), y = 700 + r() * 420 + 30 * Math.sin(t * 3 + i), x = 780 - pmod(T * (300 + 200 * r()) + r() * 900, 900); gst += `<ellipse cx="${q1(x)}" cy="${q1(y)}" rx="7" ry="3.5" fill="${r() > .5 ? '#7a8a3a' : '#a8782a'}" transform="rotate(${q1(t * 400 * (r() - .5))},${q1(x)},${q1(y)})" opacity="${q2(k)}"/>`; }
  const lean = -22 * k;
  const top = `<g filter="url(#sfw5)">` + hero(160 + 18 * T, 1078, Object.assign({ s: .8, face: 1, walk: t * 1.8, amp: .3, lean: -lean, shade: 1 }, gp(3))) + hero(560 + 16 * T, 1090, Object.assign({ s: .82, face: 1, walk: t * 1.7 + 2, amp: .28, lean: -lean * .9, aF: [-.8, -1.9], shade: 1 }, gp(5))) + `</g>` + rain(t * 1.2, .8 * k, 200, 55) + gst;
  WB = (10 + 6 * Math.sin(t * 2.1) * Math.sin(t * .7 + 1)) * k;
  let s = `<defs>${ARF()}${mulF('sfw5', .45)}</defs><g transform="translate(360,900) scale(${q2(1.03 + .008 * T)}) translate(-360,-900)">` + streetAR(t, { id: 'w5', N: .35, win: .2, sky: ['#2e3644', '#5a6474', '#9aa2ac'], skyX: sky, fc: 105, top, dim: .12 }) + `</g>`; WB = 0;
  // the force bars: same wind speed, twice the push
  const ba = ease(ramp(t, WS(5, 1) - .2, WS(5, 1) + .3)), b2 = ease(ramp(t, WS(5, 2), WS(5, 3) + .3));
  if (ba > 0) s += `<g opacity="${q2(ba)}">${panel(40, 1100, 500, 130)}${QL(470, 1148, 'اليوم', 1, '#cfd8e8', 22, 'start')}<rect x="${q1(400 - 150)}" y="1128" width="150" height="26" rx="6" fill="#9fb8d0"/>` +
    `${QL(470, 1202, 'هواءٌ ×٢', 1, '#f4c76b', 22, 'start')}<rect x="${q1(400 - 300 * b2)}" y="1182" width="${q1(300 * b2)}" height="26" rx="6" fill="#f4a04a"/><text x="250" y="1203" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic" font-weight="700" font-size="20" fill="#2a1608" opacity="${b2 > .6 ? 1 : 0}">دفعٌ ×٢</text></g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 6: planes take off slower; birds fly with less effort ----------
function scenePlane(t) {
  const st = S0(6) - .2, T = t - st, HZ = 860;
  let s = `<defs>${ARF()}${TDEFS()}</defs><rect x="-20" y="-20" width="760" height="${HZ + 20}" fill="url(#dSky)"/>` + sun3(560, 470, .8) + cumulus(180 + T * 5, 560, 260, 91, { a: .85 }) + cumulus(560 + T * 4, 650, 200, 93, { a: .7 });
  s += mountainsR(HZ - 60, 80, 67, { rock: '#9aa4b4' }) + `<rect x="-20" y="${HZ - 120}" width="760" height="130" fill="#b8c8d8" opacity=".3"/>` + mountainsR(HZ - 20, 110, 61, { rock: '#7a8494' });
  s += `<rect x="-20" y="${HZ}" width="760" height="${1300 - HZ}" fill="#6a8a4a"/><rect x="-20" y="${HZ}" width="760" height="${1300 - HZ}" fill="#000" filter="url(#grainR)" opacity=".25"/>` + forestR(HZ + 10, 34, 40, 64, 63, '#3a5a2a', { haze: .3, hazeCol: '#9aa8b0' });
  // the runway in perspective
  s += `<path d="M-20,${HZ + 70} L740,${HZ + 50} L740,${HZ + 190} L-20,${HZ + 230}Z" fill="#4a4c52"/><path d="M-20,${HZ + 70} L740,${HZ + 50} L740,${HZ + 190} L-20,${HZ + 230}Z" fill="#000" filter="url(#grainR)" opacity=".35"/>` +
    Array.from({ length: 9 }, (_, i) => `<path d="M${-20 + i * 90},${q1(HZ + 148 - i * 1.6)} h50" stroke="#e8e8e0" stroke-width="5" opacity=".85"/>`).join('') +
    `<path d="M-20,${HZ + 74} L740,${HZ + 54}" stroke="#e8e8e0" stroke-width="3" opacity=".7"/><path d="M-20,${HZ + 226} L740,${HZ + 186}" stroke="#e8e8e0" stroke-width="3" opacity=".7"/>`;
  // two lift-off marks: today (far) vs doubled air (closer)
  const ma = ease(ramp(t, WS(6, 2) - .2, WS(6, 2) + .3));
  if (ma > 0) s += `<g opacity="${q2(ma)}"><path d="M150,${HZ + 60} V${HZ + 232}" stroke="#cfd8e8" stroke-width="3" stroke-dasharray="8 7"/>${QL(150, HZ + 278, 'اليوم', 1, '#e8eef8', 22)}<path d="M420,${HZ + 56} V${HZ + 218}" stroke="#f4c76b" stroke-width="4" stroke-dasharray="8 7"/>${QL(420, HZ + 266, 'هواءٌ ×٢', 1, '#f4c76b', 22)}</g>`;
  // the jet rolls right → left and rotates early (lift ∝ air density × speed²)
  const tl = WS(6, 2) + .2, Tl = tl - st, A = 480 / (Tl * Tl), x = t < tl ? 900 - A * T * T : 420 - 2 * A * Tl * (t - tl), lift = clamp((t - tl) / 1.8), y = HZ + 140 - 300 * lift * lift - 60 * lift, rot = 10 * ease(clamp((t - tl + .2) / .8));
  if (x > -400) s += `<g transform="rotate(${q1(rot)},${q1(x)},${q1(y)})">${jetOnGround(q1(x), q1(y), .8, -1)}</g>`;
  // birds gliding
  const bA = ease(ramp(t, WS(6, 4) - .3, WS(6, 4) + .3));
  if (bA > 0) for (let i = 0; i < 6; i++) { const r = RS(6100 + i), bx = 520 - pmod(T * (30 + 15 * r()) + r() * 420, 500), by = 560 + r() * 160 + 8 * Math.sin(t * 1.4 + i); if (bx > 30) s += `<g opacity="${q2(bA)}">${bird(q1(bx), q1(by), .6 + .25 * r(), .4 + .25 * Math.sin(t * 2 + i), -4)}</g>`; }
  const pa = ease(ramp(t, WS(6, 3) - .2, WS(6, 3) + .3));
  if (pa > 0) s += `<g opacity="${q2(pa)}">${panel(40, 1150, 480, 86)}${QL(280, 1204, 'سرعةُ الإقلاع: ٢٦٠ ← ١٨٥ كم/س', 1, '#f4c76b', 26)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 7: water boils at 120 °C: every kitchen a pressure cooker ----------
function sceneBoil(t) {
  const st = S0(7) - .2, T = t - st, CT = 900, v = 20 + 80 * ease(ramp(t, st, WS(7, 2))) + 20 * ease(ramp(t, WS(7, 3), WS(7, 5) + .3)), bo = ramp(t, WS(7, 0), WS(7, 1) + .3);
  let s = `<defs>${TDEFS()}${ARD}</defs><rect x="-20" y="-20" width="760" height="${CT + 20}" fill="url(#tileW)"/>`;
  for (let r = 0; r < 13; r++) s += `<path d="M-20,${300 + r * 46} H740" stroke="#a8b0a4" stroke-width="2"/>`;
  for (let c = 0; c < 15; c++) for (let r = 0; r < 13; r++) s += `<path d="M${(r % 2 ? 26 : 0) + c * 52},${300 + r * 46} v46" stroke="#a8b0a4" stroke-width="2"/>`;
  s += `<rect x="-20" y="280" width="760" height="${CT - 280}" fill="#fff" filter="url(#wallI)" opacity=".18"/><rect x="-20" y="${CT - 90}" width="760" height="90" fill="url(#aoUp)" opacity=".35"/><rect x="-20" y="280" width="760" height="${CT - 280}" fill="#4a6a62" opacity=".38" style="mix-blend-mode:multiply"/><rect x="-20" y="-20" width="760" height="300" fill="#5a6a6a" opacity=".45" style="mix-blend-mode:multiply"/>`;
  s += `<rect x="40" y="340" width="250" height="220" fill="#e8e4d8"/><rect x="52" y="352" width="226" height="196" fill="url(#dSky)"/><g transform="translate(52,352) scale(.31)">${farCity(95, 600, '#9aa8b4')}</g><path d="M165,352 V548 M52,450 H278" stroke="#e8e4d8" stroke-width="10"/><rect x="34" y="556" width="262" height="14" fill="#d8d2c4"/><path d="M52,352 L140,352 L52,470Z" fill="#fff" opacity=".18"/>`;
  // the hob and the counter
  s += `<rect x="-20" y="${CT}" width="760" height="44" fill="#3a3e44"/><rect x="-20" y="${CT}" width="760" height="6" fill="#fff" opacity=".18"/><rect x="-20" y="${CT + 44}" width="760" height="${1300 - CT - 44}" fill="#e8e2d6"/><rect x="-20" y="${CT + 44}" width="760" height="24" fill="url(#aoDn)" opacity=".7"/>` +
    [0, 1, 2].map(i => `<rect x="${10 + i * 240}" y="${CT + 74}" width="220" height="${1300 - CT - 74}" rx="6" fill="#dcd4c6" stroke="#b8ae9c" stroke-width="3"/><rect x="${90 + i * 240}" y="${CT + 104}" width="60" height="10" rx="5" fill="url(#chrG)"/>`).join('');
  // gas flame under the pot (blue)
  const px = 250, py = CT - 6;
  for (let i = 0; i < 9; i++) { const x = px - 120 + i * 30, h = 26 + 6 * Math.sin(t * 20 + i * 1.7); s += `<path d="M${x - 8},${py + 4} Q${x},${q1(py - h)} ${x + 8},${py + 4}Z" fill="url(#arGas)"/>`; }
  s += `<rect x="${px - 150}" y="${py - 2}" width="300" height="10" rx="3" fill="#1a1c20"/>`;
  // the steel pot with a lid and a valve (a pressure cooker look)
  s += `<ellipse cx="${px}" cy="${py - 6}" rx="150" ry="16" fill="#000" opacity=".35"/><path d="M${px - 140},${py - 210} L${px - 140},${py - 14} Q${px},${py + 4} ${px + 140},${py - 14} L${px + 140},${py - 210}Z" fill="url(#arPot)"/>` +
    `<rect x="${px - 190}" y="${py - 160}" width="52" height="16" rx="8" fill="#2a2c30"/><rect x="${px + 138}" y="${py - 160}" width="52" height="16" rx="8" fill="#2a2c30"/>` +
    `<path d="M${px - 150},${py - 210} Q${px},${py - 262} ${px + 150},${py - 210} Z" fill="url(#arPot)"/><rect x="${px - 150}" y="${py - 214}" width="300" height="10" rx="4" fill="#4a5058"/><rect x="${px - 14}" y="${py - 262}" width="28" height="24" rx="5" fill="#2a2c30"/><rect x="${px - 6}" y="${py - 282}" width="12" height="22" rx="3" fill="#c8382e"/>` +
    `<path d="M${px - 110},${py - 190} L${px - 110},${py - 30}" stroke="#fff" stroke-width="6" opacity=".25"/>`;
  // steam from the valve and the lid
  for (let i = 0; i < 20; i++) { const r = RS(7100 + i), q = pmod(T * (.5 + .3 * r()) + r(), 1); const ex = px + (r() - .5) * 30 + 70 * q * Math.sin(i), ey = py - 286 - 400 * q; s += `<ellipse cx="${q1(ex + 6)}" cy="${q1(ey + 8)}" rx="${q1(14 + 80 * q)}" ry="${q1(12 + 56 * q)}" fill="url(#arSm)" opacity="${q2(.22 * bo * (1 - q))}"/><ellipse cx="${q1(ex)}" cy="${q1(ey)}" rx="${q1(14 + 80 * q)}" ry="${q1(12 + 56 * q)}" fill="url(#arStm)" opacity="${q2(bo * (1 - q))}"/><ellipse cx="${q1(ex - 8)}" cy="${q1(ey - 6)}" rx="${q1(10 + 60 * q)}" ry="${q1(9 + 42 * q)}" fill="url(#arStm)" opacity="${q2(bo * (1 - q))}"/>`; }
  if (bo > 0) s += `<path d="M${px - 5},${py - 284} Q${px},${py - 330} ${px + 4 + 6 * Math.sin(t * 9)},${py - 380} L${px + 10},${py - 380} Q${px + 6},${py - 330} ${px + 5},${py - 284}Z" fill="#fff" opacity="${q2(.55 * bo)}"/>`;
  s += thermoB(560, 1000, v, ease(ramp(t, st + .2, st + .6)), ease(ramp(t, WS(7, 3), WS(7, 5))));
  const pa = ease(ramp(t, WS(7, 6) - .2, WS(7, 6) + .3));
  if (pa > 0) s += `<g opacity="${q2(pa)}">${panel(40, 1130, 400, 100)}${QL(240, 1172, 'يغلي عندَ ١٢٠ درجة', 1, '#ffb07a', 28)}${QL(240, 1210, 'بدلَ ١٠٠ درجة', 1, '#cfd8e8', 22)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 8a: more heat trapped: the Earth warms a few degrees ----------
function sceneWarm(t) {
  const st = S0(8) - .2, T = t - st, k = ease(ramp(t, WS(8, 3), WS(8, 7) + .3));
  const G = glE(t, { d: 8.4, el: .25, lon: 60 + T * 5, clouds: .5, lights: .25, tg: [0, .35, 0], off: -.6, heat: .28 * k });
  F.w.disc.atmA = AIRA; F.w.disc.atmT = AIRX; F.w.disc.lc = [1 + .12 * k, 1 - .03 * k, 1 - .12 * k];
  const cx = G.c0[0], cy = G.c0[1], R = G.R;
  let ov = `<defs>${ARD}</defs><circle cx="${q1(cx)}" cy="${q1(cy)}" r="${q1(R * 1.16)}" fill="url(#arRing)" opacity=".9"/>`;
  // heat rays leave the ground, the thick air sends part of them back
  const ra = ease(ramp(t, WS(8, 0), WS(8, 1) + .3));
  for (let i = 0; i < 5; i++) { const a = -2.55 + i * .48, p = pmod(T * .45 + i * .23, 1), u1 = ease(clamp(p / .45)), u2 = ease(clamp((p - .5) / .45)), b = a + .16;
    const P = (an, f) => [cx + Math.cos(an) * R * f, cy + Math.sin(an) * R * f];
    const [x0, y0] = P(a, .5), [x1, y1] = P(a, .5 + .6 * u1); ov += arrM(x0, y0, x1, y1, '#ffb05a', 7, ra * (p < .5 ? 1 : 1 - u2) * .95);
    if (p > .45) { const [x2, y2] = P(b, 1.12), [x3, y3] = P(b, 1.12 - .55 * u2); ov += arrM(x2, y2, x3, y3, '#ff5a3a', 7, ra * Math.min(1, 4 * (1 - u2) + .0) * .95); } }
  const pa = ease(ramp(t, WS(8, 5) - .2, WS(8, 5) + .3));
  if (pa > 0) ov += `<g opacity="${q2(pa)}">${panel(170, 1130, 380, 80)}${QL(360, 1182, 'أسخنُ ببضعِ درجات', 1, '#ffb07a', 30)}</g>`;
  F.ov = ov; return space(t);
}
// ---------- 8b: redder sunsets ----------
function sceneSunset(t) {
  const st = WS(8, 8) - .3, T = t - st, k = ease(ramp(t, st, st + 1.6));
  const sky = `<rect x="-200" y="-200" width="1120" height="1700" fill="url(#arSet)" opacity="${q2(.5 + .5 * k)}"/><circle cx="470" cy="600" r="380" fill="url(#arSetG)"/>` + sun3(470, 600, 1, '#ffb070') +
    cumulus(200 + T * 4, 600, 280, 81, { a: .75, base: '#7a2a3a' }) + cumulus(600 + T * 3, 520, 220, 83, { a: .6, base: '#6a2a3a' });
  const top = `<g filter="url(#sfs8)">${lookers(t, .45, { x1: 210, x2: 520, g1: 2, g2: 6 })}</g>`;
  let s = `<defs>${ARF()}${mulF('sfs8', .45)}</defs><g transform="translate(360,900) scale(${q2(1.02 + .01 * T)}) translate(-360,-900)">` + streetAR(t, { id: 's8', N: .42, win: .5, sky: ['#3a1a2e', '#b83a22', '#ffa040'], skyX: sky, fc: 107, top }) + `</g>`;
  s += `<rect x="-20" y="-20" width="760" height="1320" fill="#ff5a1a" opacity=".1" style="mix-blend-mode:overlay"/>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 9: the twist: on Venus the air is ~90 times heavier — like 900 m under the sea ----------
function sceneVenus(t) {
  const st = S0(9) - .2, T = t - st, v = ease(ramp(t, WS(9, 2) - .3, WS(9, 3) + .5));
  const G = glE(t, { d: 11, el: .25, lon: 80 + T * 4, clouds: .5 * (1 - v), lights: .25 * (1 - v), tg: [.6 * ease(ramp(t, WS(9, 8), WS(9, 10))), .3, 0], off: -.6 });
  F.w.disc.venus = v; F.w.disc.atmA = AIRA * (1 - v); F.w.disc.atmT = AIRX * (1 - v);
  const cx = G.c0[0], cy = G.c0[1], R = G.R;
  let ov = `<defs>${ARD}</defs>`;
  ov += QL(cx, cy + R + 48, v > .5 ? 'الزهرة' : 'الأرض', Math.abs(v - .5) * 2, v > .5 ? '#f4d08a' : '#9fd0ff', 28);
  const pa = ease(ramp(t, WS(9, 5) - .2, WS(9, 5) + .3)) * (1 - ease(ramp(t, WS(9, 10) - .4, WS(9, 10))));
  if (pa > 0) ov += `<g opacity="${q2(pa)}">${panel(110, 1110, 500, 100)}${QL(360, 1175, 'هواءٌ أثقلُ ×٩٠', 1, '#f4c76b', 40)}</g>`;
  // the depth gauge: the sea to 900 m
  const da = ease(ramp(t, WS(9, 10) - .3, WS(9, 10) + .2)), dd = ease(ramp(t, WS(9, 12), WS(9, 15) + .3));
  if (da > 0) { const x0 = 470, y0 = 430, y1 = 1150;
    ov += `<g opacity="${q2(da)}"><rect x="${x0}" y="${y0}" width="200" height="${y1 - y0}" rx="16" fill="url(#arSea)"/><rect x="${x0}" y="${y0}" width="200" height="${y1 - y0}" rx="16" fill="none" stroke="#e8f4ff" stroke-opacity=".35" stroke-width="2"/>`;
    for (let m = 0; m <= 900; m += 100) { const y = y0 + 20 + (y1 - y0 - 40) * m / 900; ov += `<path d="M${x0 + 200},${q1(y)} h-${m % 300 ? 12 : 22}" stroke="#e8f4ff" stroke-width="2" opacity=".8"/>`; if (m % 300 === 0) ov += QL(x0 + 168, y + 8, `${AR(m)} م`, .95, '#e8f4ff', 20, 'start'); }
    const yy = y0 + 20 + (y1 - y0 - 40) * dd;
    ov += `<g transform="translate(${x0 + 70},${q1(yy)})"><ellipse cx="0" cy="0" rx="46" ry="15" fill="#e8b82a"/><rect x="-10" y="-26" width="22" height="16" rx="4" fill="#d8a81a"/><circle cx="-22" cy="0" r="4" fill="#3a5a7a"/><circle cx="-6" cy="0" r="4" fill="#3a5a7a"/><circle cx="10" cy="0" r="4" fill="#3a5a7a"/><path d="M46,0 l12,-9 v18Z" fill="#8a6a1a"/></g>` +
      QL(x0 + 100, y1 + 46, `${AR(Math.round(900 * dd / 10) * 10)} م`, 1, '#f4c76b', 30) + `</g>`; }
  F.ov = ov; return space(t);
}
// ---------- 10: end ----------
function sceneEarth(t) {
  const q = ease(ramp(t, WS(10, 0) - .2, WS(10, 0) + .6)), b = Math.abs(Math.sin(t * 3)) * 6;
  glE(t, { d: 9.6, el: .3, lon: 40 + (t - S0(10)) * 3, clouds: .45, lights: .4, tg: [0, .64, 0] });
  F.w.disc.atmA = AIRA * .6; F.w.disc.atmT = AIRX * .6;
  F.ov = `<g opacity="${q}"><text x="360" y="440" text-anchor="middle" font-family="Amiri" font-weight="700" font-size="190" fill="#f4c76b" style="filter:drop-shadow(0 6px 20px rgba(0,0,0,.7))">؟</text></g>` +
    `<g opacity="${ramp(t, WS(10, 3) - .3, WS(10, 3) + .1)}" transform="translate(360,${1100 - b})"><rect x="-120" y="-34" width="240" height="68" rx="16" fill="#e53935"/><text x="0" y="14" text-anchor="middle" font-family="Noto Naskh Arabic" font-weight="700" font-size="34" fill="#fff">اشترك</text></g>`;
  return space(t);
}
const SCENES = [{ s: 0, f: sceneHook }, { s: S0(1) - .2, f: scenePress }, { s: S0(2) - .2, f: sceneEars }, { s: WS(2, 2) - .3, f: sceneDeep }, { s: S0(3) - .2, f: sceneO2 }, { s: S0(4) - .2, f: sceneFire },
  { s: S0(5) - .2, f: sceneWind }, { s: S0(6) - .2, f: scenePlane }, { s: S0(7) - .2, f: sceneBoil }, { s: S0(8) - .2, f: sceneWarm }, { s: WS(8, 8) - .3, f: sceneSunset }, { s: S0(9) - .2, f: sceneVenus }, { s: S0(10) - .2, f: sceneEarth }];
const NOKB = new Set([sceneHook, sceneDeep, sceneWarm, sceneVenus, sceneBoil]);
const XF = .5;
const TLI = [['الأكسجين', S0(3) - .2], ['النار', S0(4) - .2], ['الرياح', S0(5) - .2], ['الطيران', S0(6) - .2]];
const LIST_ON = new Set([sceneO2, sceneFire, sceneWind, scenePlane]);
const CHIPS = [
  ['c0', 'هواءٌ ×٢', 360, 330, 'big', WS(0, 3), S0(1) - .3],
  ['c1', '≈ ٢٠ طنّاً عليك', 360, 330, 'big', WS(1, 7), WS(1, 9) - .1],
  ['c1b', '٤٠ طنّاً!', 360, 330, 'red big', WS(1, 11), S0(2) - .3],
  ['c2', 'ضغطٌ ×٢', 360, 330, 'red big', WS(2, 1), S0(3) - .3],
  ['c3', 'أكسجينٌ ×٢', 270, 330, 'big', WS(3, 1), S0(4) - .3],
  ['c4', 'حرائقُ أخطر', 270, 330, 'red big', WS(4, 5), S0(5) - .3],
  ['c5', 'عواصفُ أعنف', 270, 330, 'red big', WS(5, 5), S0(6) - .3],
  ['c6', 'إقلاعٌ أسهل', 270, 330, 'big', WS(6, 2), S0(7) - .3],
  ['c7', 'قِدرُ ضغط', 360, 330, 'big', WS(7, 9), S0(8) - .3],
  ['c8', 'غروبٌ أحمر', 360, 330, 'red big', WS(8, 10), S0(9) - .3],
  ['c9', 'المفاجأة!', 360, 330, 'red big', WS(9, 0), S0(10) - .3],
  ['c10', '@MadhaLawLab', 360, 1200, 'dark', WS(10, 4) - .3, 999]];
$('ui').innerHTML = `<div class="list" id="tl" style="height:260px"><div class="hd">هواءٌ ×٢</div><div class="rail"></div><div class="fill" id="tlf"></div>` +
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
