// ===================== #91 "what if the sky rained red rain?" (Kerala 2001, Trentepohlia spores, Saharan dust) =====================
const r1 = v => (+v).toFixed(1);
const r2 = v => (+v).toFixed(2);
const RL = (x, y, tx, a, col = '#fff', fs = 28) => lbl(x, y, tx, a, col, fs);
const RRD = `<radialGradient id="rrSp" cx=".42" cy=".4" r=".66"><stop offset="0" stop-color="#f2a08a" stop-opacity=".9"/><stop offset=".55" stop-color="#cc4a3e" stop-opacity=".9"/><stop offset=".88" stop-color="#9a2224"/><stop offset="1" stop-color="#6a1014"/></radialGradient>
<radialGradient id="rrSpO" cx=".42" cy=".4" r=".66"><stop offset="0" stop-color="#ffd8a0" stop-opacity=".9"/><stop offset=".55" stop-color="#e88a3a" stop-opacity=".9"/><stop offset="1" stop-color="#9a4414"/></radialGradient>
<radialGradient id="rrPud" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#a81a24" stop-opacity=".9"/><stop offset=".7" stop-color="#8a1018" stop-opacity=".75"/><stop offset="1" stop-color="#5a0a10" stop-opacity="0"/></radialGradient>
<radialGradient id="rrMic" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#fbf4ec"/><stop offset=".72" stop-color="#ecdcd0"/><stop offset="1" stop-color="#a89088"/></radialGradient>
<radialGradient id="rrCl" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="#4a3036" stop-opacity=".95"/><stop offset=".6" stop-color="#3a2830" stop-opacity=".7"/><stop offset="1" stop-color="#2a2028" stop-opacity="0"/></radialGradient>
<radialGradient id="rrClL" cx=".5" cy=".4" r=".55"><stop offset="0" stop-color="#8a6a6e" stop-opacity=".9"/><stop offset=".6" stop-color="#6a4e54" stop-opacity=".6"/><stop offset="1" stop-color="#5a4048" stop-opacity="0"/></radialGradient>
<radialGradient id="rrDrop" cx=".38" cy=".36" r=".7"><stop offset="0" stop-color="#ffd8d0" stop-opacity=".55"/><stop offset=".5" stop-color="#e86a6a" stop-opacity=".28"/><stop offset=".9" stop-color="#b8282e" stop-opacity=".5"/><stop offset="1" stop-color="#7a1018" stop-opacity=".8"/></radialGradient>
<radialGradient id="rrMet" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe8"/><stop offset=".25" stop-color="#ffd27a" stop-opacity=".9"/><stop offset=".6" stop-color="#ff7a2a" stop-opacity=".35"/><stop offset="1" stop-color="#ff5a1a" stop-opacity="0"/></radialGradient>
<radialGradient id="rrSpG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff6a5a" stop-opacity=".55"/><stop offset="1" stop-color="#ff6a5a" stop-opacity="0"/></radialGradient>
<linearGradient id="rrWet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a1a20" stop-opacity="0"/><stop offset="1" stop-color="#7a1a20" stop-opacity=".55"/></linearGradient>
<linearGradient id="rrStreak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a1e24" stop-opacity=".0"/><stop offset=".15" stop-color="#9a1e24" stop-opacity=".55"/><stop offset="1" stop-color="#9a1e24" stop-opacity=".15"/></linearGradient>
<linearGradient id="rrBark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a2a1e"/><stop offset=".45" stop-color="#6a523e"/><stop offset="1" stop-color="#2a1e14"/></linearGradient>
<linearGradient id="rrRedW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8343a"/><stop offset="1" stop-color="#6a1218"/></linearGradient>
<linearGradient id="rrBluW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aaee0"/><stop offset="1" stop-color="#1a5a9a"/></linearGradient>
<linearGradient id="rrSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a7480"/><stop offset=".4" stop-color="#c8d0d8"/><stop offset="1" stop-color="#4a525c"/></linearGradient>
<linearGradient id="rrBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2c0" stop-opacity=".55"/><stop offset="1" stop-color="#fff2c0" stop-opacity="0"/></linearGradient>
<linearGradient id="rrHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8683a"/><stop offset=".55" stop-color="#d89a5a"/><stop offset="1" stop-color="#f0c890"/></linearGradient>`;
const RDEFS = () => `${ZDEFS()}${CUDEF}${RRD}`;
// ---------- red rain: slanted streaks (+ optional splashes on a ground band) ----------
function redRain(t, a, n = 160, seed = 1, o = {}) {
  if (a <= 0) return ''; const r = RS(seed), y0 = o.y0 ?? -100, y1 = o.y1 ?? 1290, sl = o.sl ?? .12, col = o.col || '#c42a30'; let s = `<g stroke-linecap="round">`;
  for (let i = 0; i < n; i++) { const x0 = r() * 900 - 40, sp = 1250 + r() * 500, ph = r() * 3000, L = (o.L || 1) * (26 + r() * 34), H = y1 - y0 + 60, y = y0 - 30 + pmod(ph + t * sp, H), x = x0 - (y - y0) * sl, w = (o.w || 1) * (1.4 + r() * 1.4), op = a * (.38 + .45 * r());
    s += `<line x1="${r1(x)}" y1="${r1(y)}" x2="${r1(x - L * sl)}" y2="${r1(y + L)}" stroke="${col}" stroke-width="${r1(w)}" opacity="${r2(op)}"/>`; }
  s += `</g>`;
  if (o.gy0 != null) for (let i = 0; i < n * .35; i++) { const sx = r() * 720, sy = o.gy0 + r() * (o.gy1 - o.gy0), ph = pmod(t * 2.3 + r(), 1);
    s += `<ellipse cx="${r1(sx)}" cy="${r1(sy)}" rx="${r1(3 + 15 * ph)}" ry="${r1(1 + 4 * ph)}" fill="none" stroke="#f07a7a" stroke-width="1.5" opacity="${r2(a * .7 * (1 - ph))}"/>`; }
  return s;
}
// a red puddle with a sky reflection and rings
function puddle(cx, cy, rx, ry, k, t, seed = 1) {
  if (k <= 0) return ''; const r = RS(seed); let s = `<g opacity="${r2(k)}"><ellipse cx="${cx}" cy="${cy}" rx="${r1(rx * (.6 + .4 * k))}" ry="${r1(ry * (.6 + .4 * k))}" fill="url(#rrPud)"/><ellipse cx="${r1(cx - rx * .2)}" cy="${r1(cy - ry * .2)}" rx="${r1(rx * .4)}" ry="${r1(ry * .18)}" fill="#ffb0a8" opacity=".22"/>`;
  for (let i = 0; i < 3; i++) { const ph = pmod(t * 1.6 + r(), 1), x = cx + (r() - .5) * rx, y = cy + (r() - .5) * ry * .6; s += `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(2 + 14 * ph)}" ry="${r1(1 + 3.5 * ph)}" fill="none" stroke="#ffc0b8" stroke-width="1.3" opacity="${r2(.6 * (1 - ph))}"/>`; }
  return s + `</g>`;
}
// dark low storm clouds (drawn in the sky layer)
function stormSky(t, k, seed = 3) {
  const r = RS(seed); let s = '';
  for (let i = 0; i < 16; i++) { const x = pmod(r() * 900 + t * (6 + r() * 8), 1000) - 140, y = 380 + r() * 380, w = 180 + r() * 260, h = 70 + r() * 90;
    s += `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(w)}" ry="${r1(h)}" fill="url(#${i % 3 ? 'rrCl' : 'rrClL'})" opacity="${r2(k * (.55 + .35 * r()))}"/>`; }
  return s;
}
// the house street (streetD) with a stormy red sky: o.k = how far the storm has come
function streetRR(t, o = {}) {
  const N = o.N || 0, id = o.id || 'rr', k = o.k ?? 1;
  const sky = [mix('#3e78bc', '#3a262c', k), mix('#9cc4e6', '#7a4e50', k), mix('#f4e2c4', '#b07a6a', k)];
  let s = `<defs>${DEFN()}${mulF('sf' + id, N * .9)}<linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".6" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient></defs><rect x="-200" y="-200" width="1120" height="1500" fill="url(#sk${id})"/>`;
  s += sun3(120, 600, .7 * (1 - k)) + cumulus(300 + t * 1.5, 470, 250, 21, { a: .7 * (1 - k) }) + stormSky(t, k, o.seed || 3);
  let g = farCity(o.fc || 37, 905, mix(sky[2], '#58607a', .45)) + `<rect x="-20" y="780" width="760" height="125" fill="${sky[2]}" opacity=".3"/>`, e = '';
  g += o.back || '';
  (o.blocks || RRBLK).forEach(([x, w, h, c, sd, kk]) => { const b = blockN(x, PV, w, h, c, sd, kk); g += b.s; e += b.e; });
  const sh = (() => { const keep = SHOPB.slice(); SHOPB.splice(0, SHOPB.length, ...(o.shops || RRSHOP)); const r = shopRowB(PV); SHOPB.splice(0, SHOPB.length, ...keep); return r; })(); g += sh.s; e += sh.e;
  g += o.wall || '';
  g += `<rect x="-20" y="${PV - 20}" width="760" height="20" fill="url(#aoUp)" opacity=".5"/>`;
  g += `<rect x="-200" y="${PV}" width="1120" height="${KB - PV}" fill="#b4aa98"/><rect x="-20" y="${PV}" width="760" height="${KB - PV}" fill="#000" filter="url(#grainR)" opacity=".25"/><rect x="-20" y="${PV}" width="760" height="26" fill="url(#aoDn)" opacity=".7"/>`;
  for (let q = 0; q < 6; q++) for (let r = 0; r < 16; r++) g += `<rect x="${r * 48 - 20 + (q % 2) * 24}" y="${PV + q * 17 + 2}" width="46" height="15" fill="none" stroke="#988c7a" stroke-width="1.2"/>`;
  g += `<rect x="-20" y="${PV}" width="760" height="${KB - PV}" fill="url(#rrWet)" opacity="${r2(.8 * (o.wet ?? k))}"/>`;
  g += `<rect x="-200" y="${KB}" width="1120" height="12" fill="#e2ddd0"/><rect x="-200" y="${KB + 8}" width="1120" height="4" fill="#8a8478"/>`;
  g += `<rect x="-200" y="${KB + 12}" width="1120" height="${1500 - KB}" fill="#3e4046"/><rect x="-20" y="${KB + 12}" width="760" height="${1290 - KB}" fill="#000" filter="url(#grainR)" opacity=".5"/><rect x="-20" y="${KB + 12}" width="760" height="16" fill="url(#aoDn)" opacity=".6"/>` +
    Array.from({ length: 8 }, (_, i) => `<rect x="${i * 120 - 30}" y="1210" width="64" height="7" fill="#e8e4d8" opacity=".8"/>`).join('');
  // wet road: a red sheen and the reflections of the shop row
  const w = o.wet ?? k; g += `<rect x="-20" y="${KB + 12}" width="760" height="${1290 - KB}" fill="#8a1a22" opacity="${r2(.28 * w)}"/>`;
  [[130, 280, 51], [600, 300, 53]].forEach(([px, h, sd]) => { const py = PV + 60; g += `<rect x="${px - 30}" y="${py - 8}" width="60" height="16" fill="#5a5048"/><rect x="${px - 26}" y="${py - 5}" width="52" height="10" fill="#3a2a1e"/>` + treeR(px, py - 2, h, sd, t); });
  g += lampD(300, PV + 80, 250);
  g += o.fg || '';
  s += `<g filter="url(#sf${id})">${g}</g>`;
  if (N > .02) s += `<g opacity="${N.toFixed(2)}">${e}</g>`;
  if (o.top) s += o.top;
  return s;
}
const RRBLK = [[-14, 160, 430, '#b89a82', 931, 1], [146, 150, 500, '#6a7e8e', 932, 2], [296, 160, 400, '#d2c2a2', 933, 0], [456, 140, 470, '#8a6e62', 934, 1], [596, 160, 440, '#7e927e', 935, 2]];
const RRSHOP = [[-4, 140, 'مخبز', '#8a5a2a'], [146, 140, 'مقهى', '#5a3a2a'], [306, 130, 'ملابس', '#7a3a5a'], [456, 130, 'كتب', '#2a4a6a'], [606, 140, 'زهور', '#3a6a3a']];
// a person holding an open umbrella (umbrella drawn behind, so the pole passes behind the head)
function umbH(x, y, o, col = '#2a3a5a') {
  const s = o.s || 1, f = o.face || 1, px = x + 34 * s * f, p = hero(x, y, Object.assign({}, o, { hF: [px, y - 236 * s], bendF: 1 })), H = HP.hand;
  const cx = px, top = y - 376 * s, R = 96 * s;
  const u = `<path d="M${r1(cx)},${r1(H[1] + 22 * s)} L${r1(cx)},${r1(top)}" stroke="#1a1a1e" stroke-width="${r1(3.2 * s + .6)}"/><path d="M${r1(cx)},${r1(H[1] + 22 * s)} q0,${r1(12 * s)} ${r1(-9 * s * f)},${r1(12 * s)}" stroke="#1a1a1e" stroke-width="${r1(3 * s + .6)}" fill="none"/>` +
    `<path d="M${r1(cx - R)},${r1(top + 18 * s)} Q${r1(cx - R)},${r1(top - R * .75)} ${r1(cx)},${r1(top - R * .8)} Q${r1(cx + R)},${r1(top - R * .75)} ${r1(cx + R)},${r1(top + 18 * s)} q${r1(-R / 4)},-${r1(12 * s)} ${r1(-R / 2)},0 q${r1(-R / 4)},-${r1(12 * s)} ${r1(-R / 2)},0 q${r1(-R / 4)},-${r1(12 * s)} ${r1(-R / 2)},0 q${r1(-R / 4)},-${r1(12 * s)} ${r1(-R / 2)},0Z" fill="${col}"/>` +
    `<path d="M${r1(cx)},${r1(top - R * .8)} Q${r1(cx - R * .5)},${r1(top - R * .4)} ${r1(cx - R * .5)},${r1(top + 12 * s)} M${r1(cx)},${r1(top - R * .8)} Q${r1(cx + R * .5)},${r1(top - R * .4)} ${r1(cx + R * .5)},${r1(top + 12 * s)}" stroke="#000" stroke-opacity=".25" stroke-width="2" fill="none"/>` +
    `<path d="M${r1(cx - R * .7)},${r1(top - R * .35)} Q${r1(cx - R * .3)},${r1(top - R * .78)} ${r1(cx)},${r1(top - R * .78)}" stroke="#fff" stroke-opacity=".18" stroke-width="${r1(5 * s)}" fill="none"/>` +
    [-.75, -.25, .25, .75].map((q, i) => `<circle cx="${r1(cx + q * R)}" cy="${r1(top + 22 * s + pmod(x * .01 + i * .37 + (o.t || 0) * 1.3, 1) * 40 * s)}" r="${r1(2.2 * s + .6)}" fill="#c42a30" opacity=".8"/>`).join('') +
    `<ellipse cx="${r1(cx)}" cy="${r1(H[1] + 2 * s)}" rx="${r1(6 * s)}" ry="${r1(8 * s)}" fill="${o.skin || YOU.skin}"/>`;
  return p + u;
}
// red-stained garment overlay: spots and drips inside a clip path
function stains(clipD, id, k, seed, bx, by, bw, bh) {
  if (k <= 0) return ''; const r = RS(seed); let s = `<defs><clipPath id="${id}"><path d="${clipD}"/></clipPath></defs><g clip-path="url(#${id})"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#c83a44" opacity="${r2(.42 * k)}"/>`;
  const n = Math.floor(60 * k); for (let i = 0; i < 60; i++) { const x = bx + r() * bw, y = by + r() * bh, rr = 2 + r() * 7, dl = r() * 30; if (i >= n) continue;
    s += `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(rr)}" fill="#a81e26" opacity=".75"/>` + (dl > 14 ? `<path d="M${r1(x)},${r1(y)} v${r1(dl)}" stroke="#a81e26" stroke-width="${r1(rr * .6)}" stroke-linecap="round" opacity=".6"/>` : ''); }
  return s + `</g>`;
}
// ---------- 0: hook: a city street, the sky turns dark red and red rain falls ----------
function sceneHook(t) {
  const k = .6 + .4 * ease(ramp(t, 0, 1.6)), ra = .55 + .45 * ease(ramp(t, 0, WS(0, 5))), pk = .35 + .65 * ease(ramp(t, .3, 3.6));
  const L = [];
  L.push([1060, umbH(470 - 22 * t, 1060, Object.assign({ s: .8, face: -1, walk: t * 1.8, amp: .42, t }, gp(1)), '#2a3a5a')]);
  L.push([1092, umbH(120 + 24 * t, 1092, Object.assign({ s: .84, face: 1, walk: t * 1.8 + 1.4, amp: .42, t }, gp(4)), '#6a2a3a')]);
  L.push([1040, hero(640, 1040, Object.assign({ s: .76, face: -1, lookUp: .7, aF: [-2.2, -2.6], aB: [.1, .3] }, gp(2)))]);
  let fg = puddle(240, 1060, 70, 12, pk, t, 3) + puddle(560, 1086, 56, 10, pk, t, 5) + puddle(170, 1180, 120, 18, pk, t, 7) + puddle(520, 1240, 140, 20, pk, t, 9) + car(600, 1150, .82, '#c8ccd2', -1);
  let s = `<defs>${RDEFS()}</defs><g transform="translate(360,1060) scale(1.06) translate(-360,-1060)">` + streetRR(t, { id: 'h0', k, wet: pk, fg, top: L.sort((p, q) => p[0] - q[0]).map(p => p[1]).join('') }) + `</g>`;
  s += `<rect x="-20" y="-20" width="760" height="1320" fill="#8a1a22" opacity="${r2(.1 * ra)}"/>` + redRain(t, ra, 120, 12, { w: .7, L: .7, sl: .1, col: '#a8262c' }) + redRain(t, ra, 200, 11, { w: 1.35, gy0: 1010, gy1: 1270 });
  noEarth(); F.ov = ''; return s;
}
// ---------- 1: it happened: Kerala, India, 2001; red rain on and off for about two months ----------
function sceneKerala(t) {
  const st = S0(1) - .2, T = t - st, z = ease(ramp(t, st, WS(1, 7) + .4));
  const G = glE(t, { d: lerp(11.5, 8.6, z), el: .2, lon: lerp(40, 77, z) + T * .4, clouds: .4, lights: .2, tg: [0, .1, 0] });
  const pa = ease(ramp(t, WS(1, 5) - .3, WS(1, 5) + .2)), [px, py] = G.P(10.3, 76.4), pul = .5 + .5 * Math.sin(t * 5);
  let ov = '';
  if (pa > 0) ov += `<g opacity="${r2(pa * clamp((G.vis(10.3, 76.4) - .15) / .2))}"><circle cx="${r1(px)}" cy="${r1(py)}" r="${r1(16 + 10 * pul)}" fill="none" stroke="#ff5a5a" stroke-width="3" opacity="${r2(1 - .6 * pul)}"/><circle cx="${r1(px)}" cy="${r1(py)}" r="7" fill="#e0242c" stroke="#fff" stroke-width="2"/>` +
    `<path d="M${r1(px - 10)},${r1(py - 10)} L${r1(px - 90)},${r1(py - 110)}" stroke="#fff" stroke-width="2.5"/>${panel(px - 260, py - 190, 230, 86)}${RL(px - 145, py - 154, 'كيرالا', 1, '#ff8a7a', 34)}${RL(px - 145, py - 118, 'الهند', 1, '#fff', 24)}</g>`;
  // the calendar: from 25 July to 23 September 2001, red days on and off
  const ca = ease(ramp(t, WS(1, 8) - .3, WS(1, 8) + .2)), dk = ramp(t, WS(1, 11), WS(1, 17) + .3);
  if (ca > 0) { let c = `${panel(60, 940, 600, 280)}${RL(360, 990, 'من ٢٥ يوليو إلى ٢٣ سبتمبر ٢٠٠١', 1, '#f4c76b', 28)}`; const r = RS(17);
    for (let i = 0; i < 60; i++) { const col = i % 12, row = Math.floor(i / 12), x = 100 + col * 44, y = 1016 + row * 38, rain = r() < .55, on = i / 60 < dk;
      c += `<rect x="${x}" y="${y}" width="36" height="30" rx="5" fill="${on && rain ? '#c42a30' : '#2a3242'}"/>` + (on && rain ? `<path d="M${x + 18},${y + 7} q-7,10 0,16 q7,-6 0,-16Z" fill="#ffd0c8"/>` : ''); }
    ov += `<g opacity="${r2(ca)}">${c}</g>`; }
  F.ov = ov; return space(t);
}
// ---------- 2: clothes on the line turn red; people think it is blood ----------
function sceneClothes(t) {
  const st = S0(2) - .2, T = t - st, k = ease(ramp(t, st, WS(2, 2) + .6));
  let s = `<defs>${RDEFS()}<linearGradient id="rcSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a30"/><stop offset=".6" stop-color="#7a5254"/><stop offset="1" stop-color="#a87e70"/></linearGradient><linearGradient id="rcWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4d2b4"/><stop offset="1" stop-color="#c4ac8a"/></linearGradient></defs>`;
  s += `<rect x="-20" y="-20" width="760" height="1320" fill="url(#rcSky)"/>` + stormSky(t, 1, 7);
  s += mountainsR(860, 120, 41, { rock: '#5a5a52' }) + `<rect x="-20" y="800" width="760" height="120" fill="#7a5a58" opacity=".35"/>`;
  s += treeR(80, 980, 420, 61, t) + treeR(250, 960, 300, 63, t);
  // the house on the right: plaster wall, a tiled roof, a window and a door
  s += `<rect x="430" y="640" width="320" height="380" fill="url(#rcWall)"/><rect x="430" y="640" width="320" height="380" fill="#fff" filter="url(#wallI)" opacity=".3"/><rect x="430" y="640" width="320" height="380" fill="url(#rrStreak)" opacity="${r2(.8 * k)}"/>` +
    `<path d="M400,650 L590,520 L780,650Z" fill="#8a3a22"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${400 + i * 21},${650 - i * 14.4} L${780 - i * 21},${650 - i * 14.4}" stroke="#6a2a16" stroke-width="2.5" opacity=".7"/>`).join('') + `<path d="M400,650 L590,520 L780,650" stroke="#5a2412" stroke-width="6" fill="none"/>` +
    `<rect x="470" y="720" width="110" height="120" fill="#2a3440"/><rect x="470" y="720" width="110" height="120" fill="none" stroke="#e8e0d0" stroke-width="8"/><path d="M525,720 v120 M470,780 h110" stroke="#e8e0d0" stroke-width="5"/><rect x="620" y="760" width="90" height="260" fill="#6a4a32"/><circle cx="694" cy="890" r="5" fill="#d8b870"/>`;
  // the yard
  s += `<rect x="-20" y="1000" width="760" height="300" fill="#6a5a3e"/><rect x="-20" y="1000" width="760" height="300" fill="#000" filter="url(#grainR)" opacity=".3"/>` + meadow(990, 1040, t) + `<rect x="-20" y="1000" width="760" height="300" fill="#7a1a20" opacity="${r2(.25 * k)}"/>` +
    puddle(180, 1150, 120, 20, k, t, 21) + puddle(520, 1220, 150, 24, k, t, 23);
  // the clothes line between two poles, with clothes that turn red
  const lineY = x => 640 + 46 * Math.sin(Math.PI * (x - 40) / 600), sw = Math.sin(t * 1.4) * 3;
  s += `<rect x="34" y="620" width="12" height="400" fill="#5a4a3a"/><rect x="634" y="620" width="12" height="400" fill="#5a4a3a"/><path d="M40,640 Q340,${640 + 92} 640,640" stroke="#e8e8e8" stroke-width="2.5" fill="none"/>`;
  const shirt = (x, w, h, c) => { const y = lineY(x + w / 2); return { d: `M${x},${y} L${x + w},${y} L${x + w + 22},${y + 40} L${x + w + 8},${y + 52} L${x + w - 6},${y + 34} L${x + w - 6},${y + h} L${x + 6},${y + h} L${x + 6},${y + 34} L${x - 8},${y + 52} L${x - 22},${y + 40}Z`, y, c }; };
  const towel = (x, w, h, c) => { const y = lineY(x + w / 2); return { d: `M${x},${y} L${x + w},${y} L${x + w + sw},${y + h} L${x + sw},${y + h}Z`, y, c }; };
  const G = [shirt(80, 86, 140, '#f4f4f2'), towel(200, 90, 170, '#f2efe8'), shirt(330, 92, 150, '#eef2f6'), towel(460, 70, 120, '#fbfbf8'), shirt(550, 70, 120, '#f6f0f0')];
  G.forEach((g, i) => { s += `<path d="${g.d}" fill="${g.c}"/><path d="${g.d}" fill="#000" opacity=".06" filter="url(#grainR)"/>` + stains(g.d, 'rcs' + i, k, 31 + i, 40, 600, 640, 300) + `<path d="${g.d}" fill="none" stroke="#8a8078" stroke-width="1.5"/>`; });
  G.forEach(g => { const x = parseFloat(g.d.slice(1)); s += `<rect x="${r1(x + 4)}" y="${r1(g.y - 8)}" width="6" height="14" fill="#c8a060"/><rect x="${r1(x + 50)}" y="${r1(g.y - 8)}" width="6" height="14" fill="#c8a060"/>`; });
  // two neighbours: one with a hand to the mouth, one pointing
  const pa = ease(ramp(t, WS(2, 3) - .3, WS(2, 3) + .2));
  s += hero(250, 1190, Object.assign({ s: 1.05, face: 1, lookUp: .25, hF: [262, 905], bendF: -1 }, gp(3), { top: mix('#d8d4cc', '#c86a70', k * .6) }));
  const h1p = HP.head;
  s += hero(470, 1210, Object.assign({ s: 1.08, face: -1, lookUp: .3, hF: [330, 860], bendF: -1 }, gp(0)));
  if (pa > 0) s += `<g opacity="${r2(pa)}">${panel(h1p[0] - 120, h1p[1] - 200, 150, 84)}<path d="M${r1(h1p[0] - 30)},${r1(h1p[1] - 116)} l20,40 l10,-40Z" fill="#0a0e1c" opacity=".88"/>${RL(h1p[0] - 45, h1p[1] - 142, 'دمٌ؟!', 1, '#ff6a6a', 42)}</g>`;
  s += redRain(t, 1, 150, 13, { gy0: 1040, gy1: 1270 });
  noEarth(); F.ov = ''; return s;
}
// ---------- 3: two researchers said it held cells from space; science explained it ----------
function sceneSpace(t) {
  const st = S0(3) - .2, T = t - st;
  glE(t, { d: 6.2, el: .1, lon: 70 + T * 2, clouds: .45, lights: .3, tg: [0, 1.55, 0] });
  let s = `<defs>${RDEFS()}</defs>` + space(t);
  // a meteor streak and red "cells" falling behind it
  const mk = ease(ramp(t, st, st + 3.2)), mx = lerp(700, 380, mk), my = lerp(640, 840, mk), ux = .82, uy = -.57;
  s += `<path d="M${r1(mx)},${r1(my)} L${r1(mx + ux * 640)},${r1(my + uy * 640)}" stroke="#ff9a5a" stroke-width="22" opacity=".14" stroke-linecap="round"/><path d="M${r1(mx)},${r1(my)} L${r1(mx + ux * 460)},${r1(my + uy * 460)}" stroke="#ffc888" stroke-width="9" opacity=".35" stroke-linecap="round"/><path d="M${r1(mx)},${r1(my)} L${r1(mx + ux * 260)},${r1(my + uy * 260)}" stroke="#fff2d0" stroke-width="4" opacity=".8" stroke-linecap="round"/><circle cx="${r1(mx)}" cy="${r1(my)}" r="60" fill="url(#rrMet)"/><circle cx="${r1(mx)}" cy="${r1(my)}" r="9" fill="#fffbe8"/>`;
  const r = RS(23); for (let i = 0; i < 30; i++) { const q = r(), d = 40 + q * 520, side = (r() - .5) * 90, x = mx + ux * d - uy * side + Math.sin(t * 1.3 + i) * 6, y = my + uy * d + ux * side + Math.cos(t * 1.1 + i) * 6 + 14 * T * (.3 + q), rr = 7 + r() * 8;
    if (x < 20 || x > 700 || y < 400 || y > 900) continue; s += spore(x, y, rr, t, 700 + i, { glow: 1 }); }
  // the claim, then struck out
  const ca = ease(ramp(t, WS(3, 1) - .2, WS(3, 2) + .2)), xa = ease(ramp(t, WS(3, 8) - .1, WS(3, 8) + .4)), sa = ease(ramp(t, WS(3, 9) - .1, WS(3, 10) + .3));
  let ov = '';
  if (ca > 0) ov += `<g opacity="${r2(ca * (1 - .3 * xa))}">${panel(60, 430, 600, 100)}${RL(360, 494, 'باحثان: «خلايا من الفضاء؟»', 1, '#fff', 36)}<path d="M100,482 L${r1(100 + 520 * xa)},482" stroke="#ff3a3a" stroke-width="7" stroke-linecap="round" opacity="${r2(xa)}"/></g>`;
  if (sa > 0) ov += `<g opacity="${r2(sa)}">${panel(150, 550, 420, 84)}${RL(360, 606, 'العلمُ فسّرَه ✓', 1, '#9cf0b0', 38)}</g>`;
  F.ov = ov; return s;
}
// ---------- 4: under the microscope: tiny spores of the alga Trentepohlia with an orange-red pigment ----------
function spore(x, y, R, t, seed, o = {}) {
  const r = RS(seed), rot = r() * 360, ex = 1 + r() * .12; let s = `<g transform="translate(${r1(x)},${r1(y)}) rotate(${r1(rot)})"${o.blur ? ` filter="url(#blur2)" opacity="${o.blur}"` : ''}>`;
  if (o.glow) s += `<circle r="${r1(R * 2.4)}" fill="url(#rrSpG)"/>`;
  s += `<ellipse rx="${r1(R * ex * 1.1)}" ry="${r1(R * 1.1)}" fill="none" stroke="#fff" stroke-width="${r1(Math.max(1, R * .07))}" opacity=".35"/><ellipse rx="${r1(R * ex)}" ry="${r1(R)}" fill="url(#${o.or ? 'rrSpO' : 'rrSp'})"/><ellipse rx="${r1(R * ex * .9)}" ry="${r1(R * .9)}" fill="none" stroke="${o.or ? '#7a3410' : '#6a1014'}" stroke-width="${r1(R * .2)}" opacity=".7"/>`;
  s += `<ellipse cx="${r1(R * (r() - .5) * .5)}" cy="${r1(R * (r() - .5) * .5)}" rx="${r1(R * .34)}" ry="${r1(R * .28)}" fill="${o.or ? '#a84a18' : '#8a1e22'}" opacity=".45"/>`;
  for (let i = 0; i < 12; i++) { const a = r() * 6.28, d = r() * R * .62; s += `<circle cx="${r1(Math.cos(a) * d)}" cy="${r1(Math.sin(a) * d)}" r="${r1(R * (.04 + r() * .07))}" fill="${i % 3 ? '#5a0a10' : '#ffc8b0'}" opacity="${i % 3 ? .4 : .5}"/>`; }
  return s + `<ellipse cx="${r1(-R * .38)}" cy="${r1(-R * .4)}" rx="${r1(R * .2)}" ry="${r1(R * .12)}" fill="#fff" opacity=".6" transform="rotate(-30,${r1(-R * .38)},${r1(-R * .4)})"/></g>`;
}
function micViewR(cx, cy, R, inner, id) { return `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs><circle cx="${cx}" cy="${cy}" r="${R + 14}" fill="#0a0e12"/><g clip-path="url(#${id})"><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#rrMic)"/>${inner}<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="40" filter="url(#blur9)"/></g><circle cx="${cx}" cy="${cy}" r="${R + 6}" fill="none" stroke="#3a4048" stroke-width="10"/>`; }
// a strip of the alga on bark: chains of orange cells
function algaBark(x, y, w, h, t, k = 1) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="url(#rrBark)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#000" filter="url(#grainR)" opacity=".35"/>`;
  for (let i = 0; i < 7; i++) s += `<path d="M${x + 10 + i * w / 7},${y + 6} q${(i % 2 ? 8 : -8)},${h * .5} 0,${h - 12}" stroke="#1e140c" stroke-width="3" fill="none" opacity=".55"/>`;
  const r = RS(51); for (let i = 0; i < 26; i++) { if (i / 26 > k) break; let cx = x + 16 + r() * (w - 32), cy = y + 16 + r() * (h - 32), an = r() * 6.28; for (let j = 0; j < 6; j++) { s += `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="5.2" ry="4" transform="rotate(${r1(an * 57.3)},${r1(cx)},${r1(cy)})" fill="${j % 2 ? '#e8782a' : '#f0943a'}" stroke="#8a3a10" stroke-width="1"/>`; cx += Math.cos(an) * 8; cy += Math.sin(an) * 8; an += (r() - .5) * .9; if (cx < x + 8 || cx > x + w - 8 || cy < y + 8 || cy > y + h - 8) break; } }
  return s;
}
function sceneMicro(t) {
  const st = S0(4) - .2, T = t - st, a = ease(ramp(t, st, st + .5));
  let s = `<defs>${RDEFS()}</defs>` + studio('rrS4', '#2a3040', '#080a12', 9);
  let inner = ''; const r = RS(41);
  for (let i = 0; i < 40; i++) { const x = 360 + (r() - .5) * 560, y = 700 + (r() - .5) * 520; inner += `<path d="M${r1(x)},${r1(y)} l${r1(3 + r() * 8)},${r1((r() - .5) * 6)} l${r1(-r() * 5)},${r1(2 + r() * 5)}Z" fill="#8a7a6a" opacity=".35"/>`; }
  for (let i = 0; i < 12; i++) { const x = 360 + (r() - .5) * 540, y = 700 + (r() - .5) * 500; inner += spore(x + Math.sin(T * .4 + i) * 4, y, 16 + r() * 10, t, 500 + i, { blur: .45 }); }
  for (let i = 0; i < 26; i++) { const x = 360 + (r() - .5) * 540, y = 700 + (r() - .5) * 500, R = 18 + r() * 12; inner += spore(x + Math.sin(T * .6 + i) * 5, y + Math.cos(T * .5 + i * 1.7) * 5, R, t, 300 + i, { or: i % 7 === 3 }); }
  s += `<g opacity="${r2(a)}">${micViewR(360, 700, 260, inner, 'rmv4')}</g>`;
  // the scale bar inside the view
  s += `<g opacity="${r2(a)}"><rect x="436" y="880" width="130" height="58" rx="10" fill="#0a0e1c" opacity=".75"/><rect x="461" y="894" width="80" height="7" fill="#fff"/>${RL(501, 928, '١٠ ميكرومتر', 1, '#fff', 20)}</g>`;
  const la = ease(ramp(t, WS(4, 4) - .2, WS(4, 4) + .3));
  if (la > 0) s += `<g opacity="${r2(la)}"><path d="M250,580 L150,500" stroke="#f4c76b" stroke-width="3"/>${panel(40, 440, 200, 64)}${RL(140, 482, 'أبواغٌ صغيرة', 1, '#f4c76b', 26)}</g>`;
  const aa = ease(ramp(t, WS(4, 6) - .3, WS(4, 6) + .2)), ak = ease(ramp(t, WS(4, 6), WS(4, 9) + .5));
  if (aa > 0) s += `<g opacity="${r2(aa)}">${panel(40, 990, 310, 250)}${algaBark(60, 1010, 270, 170, t, ak)}${RL(195, 1222, 'طحلبُ ترِنتيبوليا', 1, '#f4c76b', 26)}</g>`;
  const pa = ease(ramp(t, WS(4, 10) - .3, WS(4, 10) + .2)), pk = ease(ramp(t, WS(4, 11), WS(4, 13) + .3));
  if (pa > 0) s += `<g opacity="${r2(pa)}">${panel(370, 990, 310, 250)}${RL(525, 1036, 'لونُه الحقيقي: أخضر', 1, '#9cf0b0', 24)}<rect x="400" y="1056" width="250" height="56" rx="10" fill="#3a8a3a"/><rect x="400" y="1056" width="${r1(250 * pk)}" height="56" rx="10" fill="#e8642a"/>${RL(525, 1094, pk > .5 ? 'صبغةٌ برتقالية' : 'كلوروفيل', 1, '#fff', 24)}${RL(525, 1156, 'الكاروتين يغطّي', pk, '#f4c76b', 26)}${RL(525, 1196, 'الأخضر', pk, '#f4c76b', 26)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 5a: elsewhere: Saharan dust colours the rain of Europe ----------
function sceneDust(t) {
  const st = S0(5) - .2, T = t - st, z = ease(ramp(t, st, WS(5, 7)));
  const G = glE(t, { d: lerp(10, 8.9, z), el: lerp(.3, .55, z), lon: lerp(-10, 8, z), clouds: .35, lights: .15, tg: [0, .1, 0] });
  const dk = ease(ramp(t, WS(5, 7) - .2, WS(5, 11) + .2));
  let ov = '';
  const pins = () => pin(G, 23, 8, 'الصحراءُ الكبرى', ease(ramp(t, WS(5, 9) - .3, WS(5, 9) + .2)), '#ffd08a', 30) + pin(G, 50, 12, 'أوروبا', ease(ramp(t, WS(5, 10) - .3, WS(5, 10) + .2)), '#fff', 32);
  const aa = ease(ramp(t, WS(5, 9) - .3, WS(5, 9) + .2));
  if (aa > 0) { const p = gPath(G, [[25, 4], [33, 6], [40, 9], [45, 10]]); if (p.last) { const [ex, ey] = p.last, [bx, by] = G.P(42, 9.6); const an = Math.atan2(ey - by, ex - bx);
      ov += `<g opacity="${r2(aa)}"><path d="${p.d}" stroke="#f4c76b" stroke-width="5" fill="none" stroke-dasharray="14 9" stroke-dashoffset="${r1(-t * 40)}"/><path d="M${r1(ex + Math.cos(an) * 14)},${r1(ey + Math.sin(an) * 14)} L${r1(ex + Math.cos(an + 2.5) * 16)},${r1(ey + Math.sin(an + 2.5) * 16)} L${r1(ex + Math.cos(an - 2.5) * 16)},${r1(ey + Math.sin(an - 2.5) * 16)}Z" fill="#f4c76b"/></g>`; } }
  if (dk > 0) { const C = [[17, 1, 15], [23, 3, 14], [29, 5, 12], [35, 7, 10], [41, 9, 8], [46, 10, 6], [50, 11, 4]], rr = RS(5);
    for (let L = 0; L < 7; L++) { const f = 1.35 - L * .17, n = Math.max(2, Math.round(C.length * clamp(dk * 1.25 - L * .05))), A = [], B = [];
      for (let i = 0; i < n; i++) { const [la, lo, w] = C[i], wl = w * f / Math.cos(la * Math.PI / 180), wob = Math.sin(i * 1.7 + L + t * .4) * 1.5; A.push(G.P(la, lo - wl + wob)); B.push(G.P(la, lo + wl + wob)); }
      const d = 'M' + A.map(p => r1(p[0]) + ',' + r1(p[1])).join(' L') + ' L' + B.reverse().map(p => r1(p[0]) + ',' + r1(p[1])).join(' L') + 'Z';
      ov += `<path d="${d}" fill="${L < 3 ? '#d8903e' : '#eaa85a'}" opacity="${r2(.17 * dk)}" stroke-linejoin="round"/>`; }
    for (let i = 0; i < 60; i++) { const q = rr(), k = Math.min(C.length - 1.001, q * (C.length - 1) * clamp(dk * 1.25)), j = Math.floor(k), fr = k - j, la = lerp(C[j][0], C[j + 1][0], fr), w = lerp(C[j][2], C[j + 1][2], fr), lo = lerp(C[j][1], C[j + 1][1], fr) + (rr() - .5) * 1.6 * w / Math.cos(la * Math.PI / 180), [x, y] = G.P(la, lo);
      ov += `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(3 + rr() * 7)}" fill="#f0b870" opacity="${r2(.18 * dk)}"/>`; } }
  const ga = ease(ramp(t, WS(5, 7) - .3, WS(5, 7) + .2));
  ov += pins();
  if (ga > 0) ov += `<g opacity="${r2(ga)}">${panel(150, 1060, 420, 120)}${RL(360, 1112, 'غبارٌ يحملُه الريح', 1, '#ffd08a', 32)}${RL(360, 1156, 'آلافَ الكيلومترات', 1, '#fff', 24)}</g>`;
  F.ov = ov; return space(t);
}
// ---------- 5b: orange snow and orange rain in Europe ----------
function sceneSnow(t) {
  const st = WS(5, 12) - .35, T = t - st;
  let s = `<defs>${RDEFS()}</defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#rrHaze)"/>` + sun3(560, 640, .55, '#ffd8a0');
  s += mountainsR(820, 230, 77, { snowAt: .55, snow: '#f0d0aa', rock: '#7a6a5a', haze: .4, hazeCol: '#e0a870' });
  s += mountainsR(920, 140, 79, { snowAt: .5, snow: '#f2d4b0', rock: '#6a5a4a', haze: .2, hazeCol: '#e8b080' });
  // the snowy slope in front, orange-tinted
  s += `<path d="M-20,960 Q200,900 380,950 T740,930 L740,1300 L-20,1300Z" fill="#f2dcc4"/><path d="M-20,960 Q200,900 380,950 T740,930 L740,1300 L-20,1300Z" fill="#e0904a" opacity=".38"/><path d="M-20,960 Q200,900 380,950 T740,930 L740,1300 L-20,1300Z" fill="#000" filter="url(#grainR)" opacity=".12"/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M${-20 + i * 140},${1000 + (i % 2) * 40} q70,-26 140,0" stroke="#c87a3a" stroke-width="6" fill="none" opacity=".35"/>`;
  s += pineR(90, 1010, 260, 81, '#2e4a32', { snow: .7 }) + pineR(170, 1000, 200, 82, '#2a4430', { snow: .7 }) + pineR(640, 990, 240, 83, '#2e4a32', { snow: .7 });
  // a chalet and a parked car under dusty snow
  { const X = 400, Y = 1012, W = 190, H = 112; let c = `<ellipse cx="${X + W / 2}" cy="${Y + 4}" rx="${W * .62}" ry="10" fill="#6a3a1a" opacity=".25" filter="url(#blur5)"/><rect x="${X}" y="${Y - H}" width="${W}" height="${H}" fill="#7a4a28"/>`;
    for (let i = 1; i < 9; i++) c += `<path d="M${X},${Y - H + i * H / 9} h${W}" stroke="#4e2c14" stroke-width="2" opacity=".6"/>`;
    c += `<rect x="${X}" y="${Y - H}" width="${W}" height="${H}" fill="#000" filter="url(#grainR)" opacity=".25"/><rect x="${X + W - 34}" y="${Y - H}" width="34" height="${H}" fill="#000" opacity=".18"/>` +
      `<rect x="${X + 26}" y="${Y - 84}" width="44" height="40" fill="#ffd890"/><rect x="${X + 26}" y="${Y - 84}" width="44" height="40" fill="none" stroke="#e8d8c0" stroke-width="5"/><path d="M${X + 48},${Y - 84} v40 M${X + 26},${Y - 64} h44" stroke="#e8d8c0" stroke-width="3"/><rect x="${X + 22}" y="${Y - 46}" width="52" height="7" fill="#f2d6b4"/>` +
      `<rect x="${X + 104}" y="${Y - 90}" width="46" height="90" fill="#4a2a16"/><rect x="${X + 104}" y="${Y - 90}" width="46" height="90" fill="none" stroke="#2e180a" stroke-width="4"/><circle cx="${X + 142}" cy="${Y - 44}" r="3" fill="#d8b870"/>` +
      `<rect x="${X + 140}" y="${Y - H - 72}" width="22" height="50" fill="#6a5a50"/><rect x="${X + 136}" y="${Y - H - 80}" width="30" height="12" rx="4" fill="#f2d4b0"/>` +
      `<path d="M${X - 22},${Y - H + 6} L${X + W / 2},${Y - H - 62} L${X + W + 22},${Y - H + 6} L${X + W + 14},${Y - H + 14} L${X + W / 2},${Y - H - 50} L${X - 14},${Y - H + 14}Z" fill="#5a3418"/>` +
      `<path d="M${X - 24},${Y - H + 2} L${X + W / 2},${Y - H - 68} L${X + W + 24},${Y - H + 2} Q${X + W + 10},${Y - H + 12} ${X + W - 4},${Y - H + 4} Q${X + W / 2 + 30},${Y - H - 30} ${X + W / 2},${Y - H - 40} Q${X + 40},${Y - H - 14} ${X - 4},${Y - H + 10}Z" fill="#f2d4b0"/><path d="M${X + W / 2},${Y - H - 68} L${X + W + 24},${Y - H + 2} L${X + W - 4},${Y - H + 4} Q${X + W / 2 + 30},${Y - H - 30} ${X + W / 2},${Y - H - 40}Z" fill="#c8905a" opacity=".35"/>` +
      `<rect x="${X - 30}" y="${Y - 8}" width="${W + 60}" height="14" rx="7" fill="#f2d6b4"/>`;
    s += c; }
  s += car(300, 1150, .9, '#5a6a7a', 1) + `<path d="M196,1100 Q300,1060 408,1100 L404,1112 L200,1112Z" fill="#f2dcc4"/><path d="M196,1100 Q300,1060 408,1100 L404,1112 L200,1112Z" fill="#e0904a" opacity=".45"/>`;
  for (let i = 0; i < 8; i++) { const fx = 600 - 24 * T + 26 + i * 30; if (fx > 740) break; s += `<ellipse cx="${r1(fx)}" cy="${1202 + (i % 2) * 8}" rx="9" ry="3.5" fill="#a8784a" opacity=".35"/>`; }
  s += hero(600 - 24 * T, 1200, Object.assign({ s: .95, face: -1, walk: T * 1.6, amp: .35, lookUp: .2 }, gp(5), { top: '#2a4a7a' }));
  // orange flakes
  const r = RS(91); for (let i = 0; i < 110; i++) { const x = pmod(r() * 760 + Math.sin(t * .8 + i) * 20 - T * 10, 760), y = pmod(r() * 1300 + t * (60 + r() * 50), 1300), rr = 1.6 + r() * 2.6; s += `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(rr)}" fill="${i % 3 ? '#ffe2c4' : '#f0a060'}" opacity=".8"/>`; }
  const la = ease(ramp(t, st + .2, st + .6));
  s += `<g opacity="${r2(la)}">${panel(140, 420, 440, 116)}${RL(360, 470, 'ثلجٌ برتقالي في أوروبا', 1, '#ffb070', 32)}${RL(360, 514, 'غبارُ الصحراء', 1, '#fff', 24)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 6: what if the whole world rained red for days? ----------
function sceneWorld(t) {
  const st = S0(6) - .2, T = t - st, k = ease(ramp(t, st + .2, WS(6, 6) + .3));
  glE(t, { d: 9.2, el: .25, lon: 100 + T * 14, clouds: .6, lights: .2, tg: [0, .14, 0] }); F.w.disc.redr = k;
  F.ov = ''; return space(t);
}
// ---------- 7a: cars, buildings and clothes stained ----------
function sceneStain(t) {
  const st = S0(7) - .2, T = t - st, k = 1;
  const ca = ease(ramp(t, WS(7, 1) - .2, WS(7, 1) + .2)), ba = ease(ramp(t, WS(7, 2) - .2, WS(7, 2) + .2)), la = ease(ramp(t, WS(7, 3) - .2, WS(7, 3) + .2));
  // red streaks down the facades
  let wall = ''; const r = RS(71); for (let i = 0; i < 40; i++) { const x = r() * 740 - 10, y = 520 + r() * 300, h = 80 + r() * 260; wall += `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(4 + r() * 10)}" height="${r1(h)}" fill="url(#rrStreak)" opacity="${r2(.5 + .5 * r())}"/>`; }
  const carS = (x, y, s, col, f, sd) => { const rr = RS(sd); let g = car(x, y, s, col, f); for (let i = 0; i < 70; i++) { const dx = (rr() - .5) * 220 * s, dy = -(24 + rr() * 76) * s, rd = (1.2 + rr() * 2.6) * s; if (Math.abs(dx) > 100 * s && dy < -60 * s) continue; g += `<circle cx="${r1(x + dx)}" cy="${r1(y + dy)}" r="${r1(rd)}" fill="#a81e26" opacity=".7"/>` + (rr() < .35 ? `<path d="M${r1(x + dx)},${r1(y + dy)} v${r1((6 + rr() * 16) * s)}" stroke="#a81e26" stroke-width="${r1(rd * .8)}" opacity=".5" stroke-linecap="round"/>` : ''); }
    return g + `<path d="M${r1(x - 112 * s)},${r1(y - 24 * s)} L${r1(x + 118 * s)},${r1(y - 24 * s)}" stroke="#8a1a22" stroke-width="${r1(5 * s)}" opacity=".35"/>`; };
  const fg = puddle(240, 1060, 70, 12, 1, t, 3) + puddle(560, 1086, 56, 10, 1, t, 5) + puddle(170, 1240, 120, 18, 1, t, 7) + carS(200, 1160, .85, '#e8e8ea', 1, 81) + carS(560, 1160, .85, '#c8d4e0', -1, 83);
  const L = [[1050, umbH(660 - 20 * T, 1050, Object.assign({ s: .78, face: -1, walk: T * 1.7, amp: .4, t }, gp(2), { top: '#e4c8c8' }), '#3a3a42')],
    [1080, hero(330, 1080, Object.assign({ s: .82, face: 1, lookUp: .05, aF: [.5, 1.6], aB: [-.2, .3] }, gp(1), { top: '#f0d0d0' }))]];
  let s = `<defs>${RDEFS()}</defs><g transform="translate(360,1060) scale(1.06) translate(-360,-1060)">` + streetRR(t, { id: 'h7', k, wet: 1, wall, fg, seed: 9, top: L.sort((p, q) => p[0] - q[0]).map(p => p[1]).join('') + stains(`M${r1(330 - 30)},${r1(1080 - 260 * .82)} h${r1(70)} v${r1(110)} h-70Z`, 'rst7', .8, 77, 250, 800, 160, 200) }) + `</g>`;
  s += redRain(t, .9, 150, 17, { gy0: 1020, gy1: 1270 });
  if (ca > 0) s += `<g opacity="${r2(ca)}">${panel(90, 1170, 220, 52)}${RL(200, 1207, 'السيارات', 1, '#ff9a8a', 28)}</g>`;
  if (ba > 0) s += `<g opacity="${r2(ba)}">${panel(250, 560, 220, 54)}${RL(360, 598, 'المباني', 1, '#ff9a8a', 28)}</g>`;
  if (la > 0) s += `<g opacity="${r2(la)}">${panel(60, 760, 200, 52)}${RL(160, 797, 'الملابس', 1, '#ff9a8a', 28)}<path d="M240,800 L305,860" stroke="#ff9a8a" stroke-width="3"/></g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 7b: water plants work harder to clean drinking water ----------
function sceneWater(t) {
  const st = WS(7, 4) - .3, T = t - st, a = ease(ramp(t, st, st + .5)), fk = ease(ramp(t, WS(7, 8) - .2, WS(7, 10) + .3)), gk = ease(ramp(t, WS(7, 6), WS(7, 7) + .4));
  let s = `<defs>${RDEFS()}</defs>` + studio('rrS7', '#26364a', '#080c16', 27);
  // the plant in cross-section: river intake -> settling tank -> sand filter -> clean tank -> tap
  const lvl = (x, y, w, h, fill, f2 = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>` + Array.from({ length: 4 }, (_, i) => `<path d="M${x},${y + 4 + i * 2} q${w / 8},${(i % 2 ? -4 : 4) + Math.sin(t * 2 + i) * 2} ${w / 4},0 t${w / 4},0 t${w / 4},0 t${w / 4},0" stroke="#fff" stroke-width="1.2" fill="none" opacity="${r2(.16 + f2)}"/>`).join('');
  s += `<g opacity="${r2(a)}">`;
  // tank 1: red water, the red particles sink
  s += `<rect x="50" y="640" width="190" height="300" rx="10" fill="#1a222e" stroke="url(#rrSteel)" stroke-width="10"/>` + lvl(58, 690, 174, 242, 'url(#rrRedW)');
  const r = RS(61); for (let i = 0; i < 40; i++) { const x = 66 + r() * 158, y0 = 700 + r() * 200, y = Math.min(924, y0 + T * 30 * (.5 + r())); s += `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(2 + r() * 3)}" fill="#5a0a10" opacity=".8"/>`; }
  // tank 2: the sand and gravel filter
  s += `<rect x="270" y="640" width="190" height="300" rx="10" fill="#1a222e" stroke="url(#rrSteel)" stroke-width="10"/>` + lvl(278, 690, 174, 80, mix('#b8343a', '#5a9ad0', .5)) +
    `<rect x="278" y="770" width="174" height="80" fill="#d8c08a"/><rect x="278" y="770" width="174" height="80" fill="#000" filter="url(#grainR)" opacity=".45"/><rect x="278" y="850" width="174" height="82" fill="#8a8478"/>` + Array.from({ length: 30 }, (_, i) => `<circle cx="${290 + (i % 10) * 17}" cy="${862 + Math.floor(i / 10) * 24}" r="8" fill="#a8a296" stroke="#6a6458" stroke-width="1.5"/>`).join('') + `<rect x="278" y="770" width="174" height="14" fill="#8a1a22" opacity="${r2(.4 + .4 * fk)}"/>`;
  // tank 3: clean water
  s += `<rect x="490" y="640" width="190" height="300" rx="10" fill="#1a222e" stroke="url(#rrSteel)" stroke-width="10"/>` + lvl(498, 690, 174, 242, 'url(#rrBluW)', .1);
  // pipes with flowing dashes
  const pipe = (d, col) => `<path d="${d}" stroke="#4a525c" stroke-width="20" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="${col}" stroke-width="9" fill="none" stroke-dasharray="16 12" stroke-dashoffset="${r1(-t * 60 * (1 + fk))}" stroke-linejoin="round"/>`;
  s += pipe('M0,600 H140 V680', '#c83a44') + pipe('M240,900 H262 V700 H300', '#b8505a') + pipe('M460,915 H475 V700 H520', '#7ab4e0') + pipe('M680,900 H700 V1010 H600', '#7ab4e0');
  // the tap and a clear glass
  s += `<path d="M600,1000 v40" stroke="#c8d0d8" stroke-width="16"/><path d="M600,1046 q0,${r1(30 + 6 * Math.sin(t * 8))} 0,60" stroke="#9ad4ff" stroke-width="5" opacity=".7"/><path d="M570,1110 L630,1110 L624,1200 L576,1200Z" fill="#cfe6f8" opacity=".35" stroke="#e8f4ff" stroke-width="3"/><rect x="578" y="1140" width="44" height="58" fill="#7ab8e8" opacity=".55"/>`;
  s += panel(160, 450, 400, 76) + RL(360, 500, 'محطّةُ تصفيةِ الماء', 1, '#f4c76b', 32) + RL(145, 980, 'ترسيب', 1, '#fff', 24) + RL(365, 980, 'ترشيح', 1, '#fff', 24) + RL(585, 980, 'ماءٌ نظيف', 1, '#9ad4ff', 24) + RL(90, 580, 'من النهر', 1, '#ff9a8a', 22) + `</g>`;
  // the workload gauge
  const ga = ease(ramp(t, WS(7, 5) - .3, WS(7, 5) + .2)), an = lerp(-2.2, 1.9, gk) + Math.sin(t * 7) * .04 * gk;
  if (ga > 0) s += `<g opacity="${r2(ga)}" transform="translate(190,1110)"><circle r="100" fill="#0a0e1c" opacity=".88"/><path d="M${r1(Math.sin(-2.2) * 74)},${r1(-Math.cos(-2.2) * 74)} A74,74 0 1 1 ${r1(Math.sin(2.2) * 74)},${r1(-Math.cos(2.2) * 74)}" stroke="#3a4250" stroke-width="12" fill="none"/>` +
    `<path d="M${r1(Math.sin(-2.2) * 74)},${r1(-Math.cos(-2.2) * 74)} A74,74 0 ${an > .94 ? 1 : 0} 1 ${r1(Math.sin(an) * 74)},${r1(-Math.cos(an) * 74)}" stroke="#e8542a" stroke-width="12" fill="none"/><path d="M0,0 L${r1(Math.sin(an) * 60)},${r1(-Math.cos(an) * 60)}" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle r="8" fill="#f4c76b"/>${RL(0, 70, 'جهدٌ أكبر', 1, '#f4c76b', 24)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 8: plants are not poisoned, but the red film on the leaves blocks some light ----------
function sceneLeaf(t) {
  const st = S0(8) - .2, T = t - st, a = ease(ramp(t, st, st + .5)), ok = ease(ramp(t, WS(8, 1) - .2, WS(8, 2) + .2)), fk = ease(ramp(t, WS(8, 4) - .2, WS(8, 7) + .4)), bk = ease(ramp(t, WS(8, 8) - .1, WS(8, 10) + .4));
  let s = `<defs>${RDEFS()}<linearGradient id="rlSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a7aa8"/><stop offset=".6" stop-color="#a8b8c8"/><stop offset="1" stop-color="#d8d0b8"/></linearGradient></defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#rlSky)"/>`;
  s += sun3(150, 470, .95);
  s += forestR(900, 20, 90, 150, 33, '#3a5a32') + meadow(900, 1300, t);
  // sun rays to the leaves: full before, cut by the red film after
  for (let i = 0; i < 5; i++) { const x1 = 250 + i * 100, y1 = 1000 + (i % 2) * 40, full = 1 - bk * (i % 2 ? .75 : .45);
    s += `<path d="M150,470 L${x1 - 16},${y1} L${x1 + 16},${y1}Z" fill="url(#rrBeam)" opacity="${r2(.5 * full)}"/>`; }
  // a plant with big leaves in front, the red film growing on them
  const P = [[360, 1290, 400, -58, 401], [360, 1290, 380, -122, 402], [360, 1250, 330, -18, 403], [360, 1250, 320, -162, 404], [360, 1200, 300, -90, 405]];
  s += `<path d="M360,1300 C356,1220 362,1160 360,1120" stroke="#3a6a2a" stroke-width="18" fill="none"/>`;
  P.forEach(([x, y, L, an, sd]) => { s += leafL(x, y, L, an, sd, { w: .42, bend: .08 });
    const rr = RS(sd + 7); let dots = ''; for (let i = 0; i < 70; i++) { const u = .06 + rr() * .9, v = (rr() - .5) * .4, on = rr() < fk; if (!on) continue; dots += `<ellipse cx="${r1(u * L)}" cy="${r1(v * L)}" rx="${r1(3 + rr() * 10)}" ry="${r1(2 + rr() * 6)}" fill="#a8262c" opacity=".7"/>`; }
    s += `<g transform="translate(${x},${y}) rotate(${an})"><g clip-path="url(#lf${sd})"><rect x="0" y="${-L * .3}" width="${L}" height="${L * .6}" fill="#b8343a" opacity="${r2(.42 * fk)}"/>${dots}</g></g>`; });
  s += redRain(t, .7 * (1 - .4 * ok), 90, 19);
  if (ok > 0) s += `<g opacity="${r2(ok)}">${panel(430, 440, 250, 70)}${RL(555, 486, 'لن تتسمّم ✓', 1, '#9cf0b0', 30)}</g>`;
  if (bk > 0) s += `<g opacity="${r2(bk)}">${panel(40, 560, 260, 130)}${RL(170, 600, 'الضوءُ للأوراق', 1, '#fff', 24)}<rect x="66" y="620" width="208" height="30" rx="8" fill="#3a4250"/><rect x="${r1(274 - 208 * (1 - .4 * bk))}" y="620" width="${r1(208 * (1 - .4 * bk))}" height="30" rx="8" fill="#f4c76b"/>${RL(170, 678, 'أقلّ', bk, '#ff9a8a', 22)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 9a: the twist: this colour is living things ----------
function sceneDrop(t) {
  const st = S0(9) - .2, T = t - st, a = ease(ramp(t, st, st + .5)), la = ease(ramp(t, WS(9, 3) - .3, WS(9, 3) + .2));
  let s = `<defs>${RDEFS()}</defs>` + studio('rrS9', '#2a2a40', '#08080e', 33);
  const cx = 360, cy = 760, R = 270, dd = `M${cx},${cy - R * 1.55} C${cx + R * .25},${cy - R * 1.05} ${cx + R},${cy - R * .45} ${cx + R},${cy + R * .1} A${R},${R} 0 0 1 ${cx - R},${cy + R * .1} C${cx - R},${cy - R * .45} ${cx - R * .25},${cy - R * 1.05} ${cx},${cy - R * 1.55}Z`;
  s += `<g opacity="${r2(a)}"><defs><clipPath id="rdc"><path d="${dd}"/></clipPath></defs><path d="${dd}" fill="#1a0e14"/><g clip-path="url(#rdc)">`;
  const r = RS(93); for (let i = 0; i < 16; i++) { const x = cx + (r() - .5) * R * 1.5 + Math.sin(T * .9 + i) * 10, y = cy + (r() - .4) * R * 1.3 + Math.cos(T * .7 + i) * 10, RR = 20 + r() * 12;
    if (i === 3) { const dv = ease(ramp(t, WS(9, 3), WS(9, 4) + .4)); s += spore(x - dv * 22, y, RR * (1 - .2 * dv), t, 900 + i) + (dv > 0 ? spore(x + dv * 22, y + dv * 4, RR * .8 * dv, t, 950 + i) : ''); }
    else s += spore(x, y, RR, t, 900 + i, { or: i % 4 === 0 }); }
  s += `</g><path d="${dd}" fill="url(#rrDrop)"/><path d="M${cx - R * .55},${cy - R * .3} Q${cx - R * .5},${cy - R * .8} ${cx - R * .15},${cy - R * 1.2}" stroke="#fff" stroke-width="10" fill="none" opacity=".35" stroke-linecap="round"/><path d="${dd}" fill="none" stroke="#ffb8b0" stroke-width="3" opacity=".6"/></g>`;
  if (la > 0) s += `<g opacity="${r2(la)}">${panel(170, 1110, 380, 90)}${RL(360, 1168, 'كائناتٌ حيّة!', 1, '#9cf0b0', 40)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 9b: the rain carries life from one place to another ----------
function sceneCarry(t) {
  const st = WS(9, 5) - .3, T = t - st, ck = ease(ramp(t, st, WS(9, 10) + .3)), gk = ease(ramp(t, WS(9, 9), WS(9, 11) + .6));
  let s = `<defs>${RDEFS()}<linearGradient id="rcSky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a6aa8"/><stop offset=".6" stop-color="#9ab8d8"/><stop offset="1" stop-color="#e8dcc0"/></linearGradient></defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#rcSky2)"/>`;
  s += sun3(600, 470, .7) + mountainsR(860, 170, 95, { snowAt: .55, rock: '#7d8e9e', haze: .55, hazeCol: '#d2dce6' }) + forestR(930, 22, 70, 120, 97, '#3a5a32') + meadow(930, 1300, t);
  // two groves: left (where the spores come from) and right (where they land)
  const trunk = (x, y, h, sd, ok) => { let g = treeR(x, y, h, sd, t); if (ok > 0) { const rr = RS(sd + 40); g += `<g opacity="${r2(ok)}">`; for (let i = 0; i < 16; i++) { const yy = y - h * (.04 + rr() * .4), xx = x + (rr() - .5) * h * .045; g += `<ellipse cx="${r1(xx)}" cy="${r1(yy)}" rx="${r1(h * (.008 + rr() * .012))}" ry="${r1(h * (.015 + rr() * .03))}" fill="${i % 2 ? '#e8782a' : '#d0602a'}" opacity=".8"/>`; } g += `</g>`; } return g; };
  s += trunk(90, 1130, 440, 71, 1) + trunk(190, 1150, 360, 72, 1) + trunk(540, 1150, 400, 73, gk) + trunk(650, 1130, 330, 74, gk);
  // the travelling rain cloud with orange spores, and its rain
  const cx = lerp(170, 550, ck), cy = 560;
  s += cumulus(cx, cy, 300, 111, { a: .95, base: '#6a5a5e' }) + `<ellipse cx="${r1(cx)}" cy="${r1(cy + 6)}" rx="170" ry="44" fill="#5a4a50" opacity=".55" filter="url(#blur9)"/><ellipse cx="${r1(cx)}" cy="${r1(cy + 22)}" rx="130" ry="22" fill="#b8684a" opacity=".35" filter="url(#blur9)"/>`;
  const r = RS(113); for (let i = 0; i < 50; i++) { const x = cx + (r() - .5) * 240, y = cy + 40 + pmod(r() * 500 + t * 600, 520); if (y > 1150) continue; s += `<line x1="${r1(x)}" y1="${r1(y)}" x2="${r1(x - 3)}" y2="${r1(y + 26)}" stroke="#d0583a" stroke-width="2.4" opacity=".7" stroke-linecap="round"/>`; }
  // the route arrow
  s += `<path d="M150,700 Q370,620 590,700" stroke="#f4c76b" stroke-width="5" fill="none" stroke-dasharray="14 10" stroke-dashoffset="${r1(-t * 40)}" opacity="${r2(ease(ramp(t, st, st + .5)))}"/><path d="M590,700 l-22,-18 l-2,24Z" fill="#f4c76b" opacity="${r2(ease(ramp(t, st, st + .5)))}"/>`;
  const la = ease(ramp(t, WS(9, 8) - .3, WS(9, 8) + .2));
  if (la > 0) s += `<g opacity="${r2(la)}">${panel(60, 412, 600, 62)}${RL(360, 454, 'المطرُ ينقلُ الأبواغَ إلى مكانٍ جديد', 1, '#fff', 26)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 10: end ----------
function sceneEarth(t) {
  const q = ease(ramp(t, WS(10, 0) - .2, WS(10, 0) + .6)), b = Math.abs(Math.sin(t * 3)) * 6;
  glE(t, { d: 9.6, el: .3, lon: 70 + (t - S0(10)) * 3, clouds: .45, lights: .4, tg: [0, .64, 0] });
  F.ov = `<g opacity="${q}"><text x="360" y="440" text-anchor="middle" font-family="Amiri" font-weight="700" font-size="190" fill="#f4c76b" style="filter:drop-shadow(0 6px 20px rgba(0,0,0,.7))">؟</text></g>` +
    `<g opacity="${ramp(t, WS(10, 8) - .3, WS(10, 8) + .1)}" transform="translate(360,${1100 - b})"><rect x="-120" y="-34" width="240" height="68" rx="16" fill="#e53935"/><text x="0" y="14" text-anchor="middle" font-family="Noto Naskh Arabic" font-weight="700" font-size="34" fill="#fff">اشترك</text></g>`;
  return space(t);
}
const SCENES = [{ s: 0, f: sceneHook }, { s: S0(1) - .2, f: sceneKerala }, { s: S0(2) - .2, f: sceneClothes }, { s: S0(3) - .2, f: sceneSpace }, { s: S0(4) - .2, f: sceneMicro },
  { s: S0(5) - .2, f: sceneDust }, { s: WS(5, 12) - .35, f: sceneSnow }, { s: S0(6) - .2, f: sceneWorld }, { s: S0(7) - .2, f: sceneStain }, { s: WS(7, 4) - .3, f: sceneWater },
  { s: S0(8) - .2, f: sceneLeaf }, { s: S0(9) - .2, f: sceneDrop }, { s: WS(9, 5) - .3, f: sceneCarry }, { s: S0(10) - .2, f: sceneEarth }];
const NOKB = new Set([sceneKerala, sceneSpace, sceneMicro, sceneDust, sceneWorld, sceneWater, sceneDrop]);
const XF = .5;
const TLI = [['السيارات', WS(7, 1)], ['المباني', WS(7, 2)], ['الملابس', WS(7, 3)]];
const LIST_ON = new Set([sceneStain]);
const CHIPS = [
  ['c0', 'مطرٌ أحمر!', 360, 330, 'red big', WS(0, 6), S0(1) - .3],
  ['c1', 'حدثَ فعلاً: ٢٠٠١', 360, 330, 'big', WS(1, 2), S0(2) - .3],
  ['c2', 'ظنّوه دماً', 360, 330, 'red big', WS(2, 3), S0(3) - .3],
  ['c3', 'فكرةُ الفضاء ✗', 360, 330, 'big', WS(3, 8), S0(4) - .3],
  ['c4', 'أبواغُ طحلب', 360, 330, 'big', WS(4, 6), S0(5) - .3],
  ['c5', 'غبارُ الصحراء', 360, 330, 'big', WS(5, 8), S0(6) - .3],
  ['c6', 'العالمُ كلُّه أحمر', 360, 330, 'red big', WS(6, 4), S0(7) - .3],
  ['c7', 'تصفيةٌ أكثر', 360, 330, 'big', WS(7, 8), S0(8) - .3],
  ['c8', 'ضوءٌ أقلّ للنبات', 360, 330, 'big', WS(8, 10), S0(9) - .3],
  ['c9', 'المطرُ ينقلُ الحياة', 360, 330, 'red big', WS(9, 6), S0(10) - .3],
  ['c10', '@MadhaLawLab', 360, 1200, 'dark', WS(10, 8) - .3, 999]];
$('ui').innerHTML = `<div class="list" id="tl" style="height:210px"><div class="hd">تلطّخ</div><div class="rail"></div><div class="fill" id="tlf"></div>` +
  TLI.map((x, i) => { const y = 64 + i * 46; return `<div class="it" id="tli${i}" style="top:${y}px">${x[0]}</div><div class="dot" id="tld${i}" style="top:${y}px"></div>`; }).join('') + `</div>` +
  CHIPS.map(c => `<div class="chip ${c[4]}" id="${c[0]}" style="${c[1][0] === '@' ? 'direction:ltr;' : ''}left:${c[2]}px;top:${c[3]}px">${c[1]}</div>`).join('');
function renderUI(t) {
  let i = 0; SCENES.forEach((sc, j) => { if (t >= sc.s) i = j; });
  const on = j => SCENES[j] && LIST_ON.has(SCENES[j].f), nx = SCENES[i + 1] ? SCENES[i + 1].s : TOTAL;
  $('tl').style.opacity = on(i) ? ease(ramp(t, SCENES[i].s + .2, SCENES[i].s + .6)) * (on(i + 1) ? 1 : 1 - ease(ramp(t, nx - .35, nx))) : 0;
  let act = 0; TLI.forEach((x, k) => { if (t >= x[1]) act = k; });
  $('tlf').style.height = (act * 46) + 'px';
  TLI.forEach((x, k) => { const o = t >= x[1], cur = k === act && o; $('tli' + k).style.color = cur ? '#fff' : o ? 'rgba(244,199,107,.9)' : 'rgba(255,255,255,.45)'; $('tld' + k).style.background = o ? '#f4c76b' : 'rgba(255,255,255,.35)'; });
  CHIPS.forEach(c => { $(c[0]).style.opacity = ease(ramp(t, c[5], c[5] + .3)) * (1 - ease(ramp(t, c[6] - .3, c[6]))); });
  $('note').style.opacity = 0;
}
