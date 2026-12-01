// ===================== #92 "what if every human screamed at the same moment?" =====================
const q1 = v => (+v).toFixed(1);
const q2 = v => (+v).toFixed(2);
const QL = (x, y, tx, a, col = '#fff', fs = 28, anc = 'middle') => lbl(x, y, tx, a, col, fs, anc);
const SCQD = `<radialGradient id="scAsh" cx=".4" cy=".34" r=".62"><stop offset="0" stop-color="#9a8e84"/><stop offset=".45" stop-color="#5e5650"/><stop offset=".8" stop-color="#3a3430" stop-opacity=".85"/><stop offset="1" stop-color="#2a2624" stop-opacity="0"/></radialGradient>
<radialGradient id="scAshD" cx=".42" cy=".36" r=".62"><stop offset="0" stop-color="#6a625c"/><stop offset=".5" stop-color="#3e3834"/><stop offset=".85" stop-color="#2a2522" stop-opacity=".8"/><stop offset="1" stop-color="#1e1a18" stop-opacity="0"/></radialGradient>
<radialGradient id="scLava" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff0b0" stop-opacity=".95"/><stop offset=".3" stop-color="#ffa040" stop-opacity=".7"/><stop offset="1" stop-color="#ff4a10" stop-opacity="0"/></radialGradient>
<radialGradient id="scMoon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#eef2ff" stop-opacity=".55"/><stop offset=".35" stop-color="#b8c8ee" stop-opacity=".18"/><stop offset="1" stop-color="#8aa0d8" stop-opacity="0"/></radialGradient>
<radialGradient id="scVig" cx=".5" cy=".5" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
<linearGradient id="scMeter" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3ac46a"/><stop offset=".45" stop-color="#e8d03a"/><stop offset=".75" stop-color="#f08a2a"/><stop offset="1" stop-color="#e02a2a"/></linearGradient>
<linearGradient id="scSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a6a78"/><stop offset=".3" stop-color="#2e4c5c"/><stop offset="1" stop-color="#152a36"/></linearGradient>
<linearGradient id="scPlain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a9a7a"/><stop offset="1" stop-color="#6a6a4a"/></linearGradient>
<linearGradient id="scRoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a847a"/><stop offset="1" stop-color="#5a564e"/></linearGradient>
<linearGradient id="scSaw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a3a"/><stop offset="1" stop-color="#c85a10"/></linearGradient>
<linearGradient id="scBar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8dde4"/><stop offset=".5" stop-color="#9aa2ac"/><stop offset="1" stop-color="#5a626c"/></linearGradient>`;
const QDEFS = () => `${ZDEFS()}${CUDEF}${SCQD}`;
// ---------- the house street (new blocks, shops and seeds for #92); N = night, win = lit windows ----------
const SCBLK = [[-14, 150, 470, '#a88a6e', 941, 2], [136, 170, 410, '#5e7488', 942, 0], [306, 150, 520, '#c8b496', 943, 1], [456, 150, 430, '#7a6a5e', 944, 2], [606, 150, 490, '#8a9a86', 945, 0]];
const SCSHOP = [[-4, 140, 'صيدلية', '#2a6a5a'], [146, 150, 'مطعم', '#8a3a22'], [316, 130, 'هواتف', '#2a3a6a'], [466, 130, 'عطور', '#6a2a5a'], [616, 130, 'حلويات', '#9a6a2a']];
function streetSC(t, o = {}) {
  const N = o.N || 0, id = o.id || 'sc', win = o.win ?? N;
  const sky = o.sky || ['#3e78bc', '#9cc4e6', '#f4e2c4'];
  let s = `<defs>${DEFN()}${mulF('sf' + id, N * .9)}<linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".6" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient></defs><rect x="-200" y="-200" width="1120" height="1500" fill="url(#sk${id})"/>`;
  s += o.skyX != null ? o.skyX : sun3(560, 560, .75) + cumulus(240 + t * 2, 480, 240, 23, { a: .75 }) + cumulus(620 + t * 1.2, 610, 170, 27, { a: .55 });
  let g = farCity(o.fc || 41, 905, mix(sky[2], '#58607a', .45)) + `<rect x="-20" y="780" width="760" height="125" fill="${sky[2]}" opacity=".3"/>`, e = '';
  g += o.back || '';
  SCBLK.forEach(([x, w, h, c, sd, kk]) => { const b = blockN(x, PV, w, h, c, sd, kk); g += b.s; e += b.e; });
  const sh = (() => { const keep = SHOPB.slice(); SHOPB.splice(0, SHOPB.length, ...SCSHOP); const r = shopRowB(PV); SHOPB.splice(0, SHOPB.length, ...keep); return r; })(); g += sh.s; e += sh.e;
  g += `<rect x="-20" y="${PV - 20}" width="760" height="20" fill="url(#aoUp)" opacity=".5"/>`;
  g += `<rect x="-200" y="${PV}" width="1120" height="${KB - PV}" fill="#bcb2a0"/><rect x="-20" y="${PV}" width="760" height="${KB - PV}" fill="#000" filter="url(#grainR)" opacity=".25"/><rect x="-20" y="${PV}" width="760" height="26" fill="url(#aoDn)" opacity=".7"/>`;
  for (let q = 0; q < 6; q++) for (let r = 0; r < 16; r++) g += `<rect x="${r * 48 - 20 + (q % 2) * 24}" y="${PV + q * 17 + 2}" width="46" height="15" fill="none" stroke="#a0947f" stroke-width="1.2"/>`;
  g += `<rect x="-200" y="${KB}" width="1120" height="12" fill="#e2ddd0"/><rect x="-200" y="${KB + 8}" width="1120" height="4" fill="#8a8478"/>`;
  g += `<rect x="-200" y="${KB + 12}" width="1120" height="${1500 - KB}" fill="#44464c"/><rect x="-20" y="${KB + 12}" width="760" height="${1290 - KB}" fill="#000" filter="url(#grainR)" opacity=".5"/><rect x="-20" y="${KB + 12}" width="760" height="16" fill="url(#aoDn)" opacity=".6"/>` +
    Array.from({ length: 8 }, (_, i) => `<rect x="${i * 120 - 30}" y="1210" width="64" height="7" fill="#e8e4d8" opacity=".8"/>`).join('');
  const trees = [[110, 290, 151], [610, 310, 153]].map(([px, h, sd]) => { const py = PV + 60; return `<rect x="${px - 30}" y="${py - 8}" width="60" height="16" fill="#5a5048"/><rect x="${px - 26}" y="${py - 5}" width="52" height="10" fill="#3a2a1e"/>` + treeR(px, py - 2, h, sd, t); }).join('');
  g += trees + lampD(360, PV + 80, 250);
  g += o.fg || '';
  s += `<g filter="url(#sf${id})">${g}</g>`;
  if (win > .02) s += `<g opacity="${q2(win)}">${e}</g><g filter="url(#sf${id})">${trees}</g>`;
  if (o.dim) s += `<rect x="-20" y="-20" width="760" height="1320" fill="#0c1430" opacity="${q2(o.dim)}" style="mix-blend-mode:multiply"/>`;
  if (o.top) s += o.top;
  return s;
}
// ---------- sound arcs: a fan of arcs leaving (x, y) in direction f (1 right, -1 left, 0 = full rings) ----------
function sArcs(x, y, t, k, o = {}) {
  if (k <= .01) return ''; const f = o.f ?? 1, n = o.n || 4, R0 = o.r0 || 10, R1 = o.r1 || 90, sp = o.sp || 1.5, col = o.col || '#fff', w = o.w || 3, ph0 = o.ph || 0, half = (o.ang || 50) * Math.PI / 180;
  let s = '';
  for (let i = 0; i < n; i++) { const ph = pmod(t * sp + i / n + ph0, 1), R = lerp(R0, R1, ph), op = k * (1 - ph) * (o.op || .8);
    if (f === 0) { s += `<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(R)}" fill="none" stroke="${col}" stroke-width="${q1(w * (1 - .5 * ph))}" opacity="${q2(op)}"/>`; continue; }
    const a0 = (f > 0 ? 0 : Math.PI) - half, a1 = (f > 0 ? 0 : Math.PI) + half;
    s += `<path d="M${q1(x + R * Math.cos(a0))},${q1(y + R * Math.sin(a0))} A${q1(R)},${q1(R)} 0 0 1 ${q1(x + R * Math.cos(a1))},${q1(y + R * Math.sin(a1))}" fill="none" stroke="${col}" stroke-width="${q1(w * (1 - .4 * ph))}" stroke-linecap="round" opacity="${q2(op)}"/>`; }
  return s;
}
// ---------- a screaming person (side view): kind 0 = arms tense down, 1 = hands cupped at the mouth, 2 = arms up ----------
function yell(x, y, o, k, t, kind = 0) {
  const s = o.s || 1, f = o.face || 1, kk = clamp(k);
  const arm = kind === 1 ? { hF: [x + f * 30 * s, y - 280 * s], bendF: -1, aB: [.25, .7] } : kind === 2 ? { aF: [lerp(.05, -2.5, kk), lerp(.3, -2.9, kk)], aB: [lerp(-.05, -2.2, kk), lerp(.25, -2.6, kk)] } : { aF: [lerp(.05, .32, kk), lerp(.3, .55, kk)], aB: [lerp(-.05, -.3, kk), lerp(.25, -.05, kk)] };
  const p = hero(x, y, Object.assign({ lookUp: .12 * kk }, o, arm));
  const h = HP.head, mx = h[0] + f * 18 * s, my = h[1] + 12 * s;
  return p + sideMouth(s, f, kk) + (o.noArcs ? '' : sArcs(mx + f * 8 * s, my, t + x * .003, kk, { f, r0: 8 * s, r1: (o.reach || 70) * s, w: Math.max(1.4, 3 * s), op: o.arcOp || .75 }));
}
// ---------- 0: hook: a screaming face, the street behind it, sound rings ----------
function sceneHook(t) {
  const k = ease(ramp(t, WS(0, 2) - .15, WS(0, 2) + .35)), jx = k * 2.4 * Math.sin(t * 61), jy = k * 2 * Math.cos(t * 47);
  const bgP = [[1050, yell(120, 1050, Object.assign({ s: .74, face: 1 }, gp(1)), k, t, 2)], [1070, yell(560, 1070, Object.assign({ s: .76, face: -1 }, gp(3)), k, t, 1)], [1040, yell(650, 1040, Object.assign({ s: .7, face: -1 }, gp(5)), k, t, 0)]];
  let s = `<defs>${QDEFS()}</defs><g filter="url(#blur5)"><g transform="translate(360,900) scale(${q2(1.08 + .03 * t)}) translate(-360,-900)">` + streetSC(t, { id: 'h0', top: bgP.sort((a, b) => a[0] - b[0]).map(p => p[1]).join('') + car(470, 1180, .84, '#b83a2a', -1) }) + `</g></g>`;
  s += `<rect x="-20" y="-20" width="760" height="1320" fill="url(#scVig)"/>`;
  const cy = 735, S = 1.42 + .05 * k, my = cy + 124 * S;
  // rings behind the face, from the mouth
  s += sArcs(360, my, t, k, { f: 0, n: 5, r0: 120, r1: 640, sp: .9, w: 7, op: .55, col: '#fff7e0' });
  s += `<g transform="translate(${q1(jx)},${q1(jy)})">` + faceF('fh0', 360, cy, S, { mood: 'fear', k: .35 + .65 * k, talk: k, top: '#2e4a6e', hair: '#241812' }) + `</g>`;
  noEarth(); F.ov = ''; return s;
}
// world cities (lat, lon): rings of sound on the globe
const SCCITY = [[35.7, 139.7], [28.6, 77.2], [31.2, 121.5], [-23.5, -46.6], [19.4, -99.1], [30.0, 31.2], [19.1, 72.9], [39.9, 116.4], [23.8, 90.4], [34.7, 135.5], [40.7, -74.0], [24.9, 67.0], [-34.6, -58.4], [41.0, 29.0], [22.6, 88.4], [14.6, 121.0], [6.5, 3.4], [-22.9, -43.2], [-4.3, 15.3], [55.8, 37.6], [33.3, 44.4], [24.7, 46.7], [51.5, -0.1], [48.9, 2.4], [-6.2, 106.8], [13.8, 100.5], [37.6, 127.0], [-12.0, -77.0], [4.7, -74.1], [35.7, 51.4], [33.6, 73.0], [21.0, 105.8], [3.1, 101.7], [-33.9, 151.2], [-37.8, 145.0], [34.1, -118.2], [41.9, -87.6], [43.7, -79.4], [25.3, 55.3], [36.8, 3.1], [33.6, -7.6], [9.0, 38.7], [-1.3, 36.8], [-26.2, 28.0], [52.5, 13.4], [40.4, -3.7], [41.9, 12.5], [59.3, 18.1], [15.6, 32.5], [36.2, 37.2], [31.9, 35.9], [-33.4, -70.6], [10.5, -66.9], [29.4, 48.0], [12.9, 77.6], [30.6, 104.1], [23.1, 113.3], [45.5, -73.6], [49.3, -123.1], [-8.8, 13.2]];
function cityRings(G, t, k, o = {}) {
  if (k <= .01) return ''; let s = '';
  SCCITY.forEach(([la, lo], i) => { const v = G.vis(la, lo); if (v < .12) return; const [x, y] = G.P(la, lo), vf = clamp((v - .12) / .25), sc = G.R / 300 * (.4 + .6 * v);
    s += `<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(3.2 * sc + 1)}" fill="#ffd77a" opacity="${q2(vf * (o.dot ?? 1))}"/>`;
    if (o.ring !== 0) for (let j = 0; j < 2; j++) { const ph = pmod(t * (o.sp || .8) + i * .37 + j * .5, 1), R = (4 + (o.big || 30) * ph) * sc;
      s += `<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(R)}" fill="none" stroke="#fff2c8" stroke-width="${q1(2.2 * (1 - ph) + .6)}" opacity="${q2(k * vf * (1 - ph) * .9)}"/>`; } });
  return s;
}
// ---------- 1: eight billion people in every city of the world ----------
function sceneGlobe(t) {
  const st = S0(1) - .2, T = t - st, z = ease(ramp(t, st, S0(2)));
  const G = glE(t, { d: lerp(7.4, 6.6, z), el: .32, lon: 60 - T * 9, clouds: .35, lights: .85, tg: [0, -.2, 0], off: -1.2 });
  const da = ease(ramp(t, st, st + .6)), k = ease(ramp(t, WS(1, 7) - .1, WS(1, 8) + .2));
  let ov = cityRings(G, t, k, { dot: da });
  const ca = ease(ramp(t, WS(1, 1) - .3, WS(1, 1) + .2));
  if (ca > 0) ov += `<g opacity="${q2(ca)}">${panel(150, 1060, 420, 100)}${QL(360, 1124, '٨ ملياراتِ إنسان', 1, '#f4c76b', 40)}</g>`;
  F.ov = ov; return space(t);
}
// ---------- 2: a scream is about 100 dB, like a chainsaw next to you ----------
function chainsaw(x, y, s) {
  let g = `<g transform="translate(${x},${y}) scale(${s})">`;
  g += `<path d="M-10,-26 L190,-22 Q214,-12 190,-2 L-10,2Z" fill="url(#scBar)"/><path d="M-10,-26 L190,-22 Q214,-12 190,-2 L-10,2" fill="none" stroke="#2a2e34" stroke-width="2"/>`;
  for (let i = 0; i < 22; i++) g += `<path d="M${-6 + i * 9},${-27 + i * .2} l4,-5 l4,5Z M${-6 + i * 9},${1 - i * .1} l4,5 l4,-5Z" fill="#3a3e44"/>`;
  g += `<path d="M-120,-60 Q-124,-82 -96,-84 L-20,-84 Q0,-84 4,-62 L6,18 Q4,30 -14,30 L-110,30 Q-126,28 -124,10Z" fill="url(#scSaw)"/><path d="M-120,-60 Q-124,-82 -96,-84 L-20,-84 Q0,-84 4,-62 L6,18 Q4,30 -14,30 L-110,30 Q-126,28 -124,10Z" fill="#000" filter="url(#grainR)" opacity=".15"/>` +
    `<rect x="-104" y="-48" width="70" height="44" rx="6" fill="#2a2a2e"/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${-98 + i * 11}" y="-42" width="6" height="32" rx="2" fill="#141416"/>`).join('') +
    `<path d="M-100,-84 Q-60,-132 -10,-84" stroke="#55555c" stroke-width="13" fill="none"/><path d="M-98,-90 Q-60,-126 -16,-90" stroke="#8a8a92" stroke-width="3" fill="none"/><path d="M-124,-10 Q-170,-12 -172,26 Q-170,56 -120,40" stroke="#55555c" stroke-width="13" fill="none"/><path d="M-130,-8 Q-164,-6 -164,24" stroke="#8a8a92" stroke-width="3" fill="none"/>` +
    `<path d="M4,-60 L22,-56 L22,8 L4,12Z" fill="#3a3a40"/><path d="M-120,10 Q-60,26 4,14 L6,18 Q4,30 -14,30 L-110,30 Q-126,28 -124,10Z" fill="#000" opacity=".25"/><path d="M-96,-80 L-20,-80" stroke="#fff" stroke-width="4" opacity=".35"/><ellipse cx="-60" cy="-20" rx="70" ry="14" fill="#fff" opacity=".08"/></g>`;
  return g;
}
function sceneDb(t) {
  const st = S0(2) - .2, T = t - st, k = ease(ramp(t, WS(2, 0) - .2, WS(2, 0) + .3)), lv = ease(ramp(t, WS(2, 2), WS(2, 5) + .2));
  const P = [[1080, yell(200, 1080, Object.assign({ s: 1.1, face: 1 }, gp(0)), k, t, 1)], [1030, hero(330, 1030, Object.assign({ s: .7, face: -1, lookUp: .1, aF: [.3, -1.2], aB: [-.1, .2], hF: [300, 860], bendF: 1 }, gp(2)))]];
  let s = `<defs>${QDEFS()}</defs>` + streetSC(t, { id: 'd2', fc: 47, top: P.sort((a, b) => a[0] - b[0]).map(p => p[1]).join('') + car(540, 1190, .86, '#3a5a7a', -1) });
  // the meter panel: 0..130 dB
  const y0 = 1150, y1 = 520, Y = v => y0 - (y0 - y1) * v / 130, v = 100 * lv + (lv > .98 ? 2 * Math.sin(t * 9) : 0), pa = ease(ramp(t, st + .2, st + .7));
  let m = panel(436, 450, 268, 750) + `<rect x="640" y="${y1}" width="30" height="${y0 - y1}" rx="15" fill="#1a2030"/>${v > 8 ? `<rect x="640" y="${q1(Y(v))}" width="30" height="${q1(y0 - Y(v))}" rx="15" fill="url(#scMeter)"/>` : ''}` +
    QL(572, 494, 'ديسيبل', 1, '#f4c76b', 26);
  [[30, 'همس'], [60, 'كلام'], [100, 'صرخة'], [110, 'منشار'], [120, 'ألم']].forEach(([d, nm], i) => { const y = Y(d), on = v >= d - 1 || (d === 110 && t >= WS(2, 8));
    m += `<path d="M626,${q1(y)} h12" stroke="#fff" stroke-width="2" opacity=".7"/>` + QL(620, y + 9, `${nm} ${AR(d)}`, on ? 1 : .55, d === 100 ? '#ff8a6a' : d === 110 && on ? '#ffb070' : '#fff', d === 100 ? 28 : 24, 'start'); });
  s += `<g opacity="${q2(pa)}">${m}</g>`;
  // the chainsaw beside the scale
  const ca = ease(ramp(t, WS(2, 8) - .25, WS(2, 8) + .2)), vib = Math.sin(t * 70) * 1.5 * ca;
  if (ca > 0) s += `<g opacity="${q2(ca)}">${panel(40, 440, 380, 220)}<g transform="translate(0,${q1(vib)})">${chainsaw(220, 560, .95)}</g>${sArcs(330, 545, t, ca, { f: 1, r0: 10, r1: 60, w: 2.5 })}${QL(220, 640, '≈ ١٠٠–١١٠ ديسيبل', 1, '#fff', 24)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 3: near screams first, far ones later: sound takes about 3 s per km ----------
function sceneDelay(t) {
  const st = S0(3) - .2, T = t - st;
  let s = `<defs>${QDEFS()}<linearGradient id="dl3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a6aa8"/><stop offset=".55" stop-color="#9ab8d8"/><stop offset="1" stop-color="#f0d8b0"/></linearGradient></defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#dl3)"/>`;
  s += sun3(150, 620, .7) + cumulus(520 + T * 2, 520, 220, 31, { a: .6 });
  // three city layers with haze: far, middle, near
  s += farCity(61, 790, '#8a9ab0', {}) + `<rect x="-20" y="700" width="760" height="100" fill="#d8e0e8" opacity=".35"/>` + farCity(63, 860, '#6a7a8e', {}) + `<rect x="-20" y="760" width="760" height="100" fill="#d0d8e0" opacity=".25"/>`;
  SCBLK.forEach(([x, w, h, c, sd, kk], i) => { const b = blockN(x * .9 + 30, 990, w * .9, h * .62, mix(c, '#7a8aa0', .3), sd + 20, kk); s += b.s; });
  s += `<rect x="-20" y="985" width="760" height="20" fill="#5a6070"/>`;
  // rooftop with the listener
  s += `<rect x="-20" y="1000" width="760" height="300" fill="url(#scRoof)"/><rect x="-20" y="1000" width="760" height="300" fill="#000" filter="url(#grainR)" opacity=".3"/><rect x="-20" y="996" width="760" height="14" fill="#a8a296"/><rect x="-20" y="1008" width="760" height="10" fill="url(#aoDn)" opacity=".6"/>`;
  s += `<rect x="520" y="1030" width="120" height="70" fill="#7a7470"/><rect x="520" y="1030" width="120" height="10" fill="#9a948c"/>` + Array.from({ length: 5 }, (_, i) => `<rect x="${528 + i * 22}" y="1046" width="14" height="46" fill="#4a4644"/>`).join('');
  s += hero(160, 1110, Object.assign({ s: 1.0, face: 1, lookUp: .08, aF: [.2, .4], aB: [-.1, .2] }, { top: '#e85a2a', pants: '#2a2a34', skin: '#c89070', hair: '#2a1e18' }));
  // arcs: near (start at "تسمع"), middle ("يصل"), far ("البعيدين")
  const kN = ease(ramp(t, WS(3, 2) - .3, WS(3, 2) + .2)), kM = ease(ramp(t, WS(3, 8) - .2, WS(3, 8) + .3)), kF = ease(ramp(t, WS(3, 10) - .2, WS(3, 10) + .3));
  s += yell(360, 1085, Object.assign({ s: .72, face: -1, reach: 110 }, gp(3)), kN, t, 2) + yell(470, 1100, Object.assign({ s: .76, face: -1, reach: 110 }, gp(6)), kN, t + .3, 1);
  [[280, 905], [560, 870], [680, 905]].forEach(([x, y], i) => { s += sArcs(x, y, t + i * .3, kM, { f: 0, n: 3, r0: 6, r1: 80, sp: .8, w: 2.2, op: .55 }); });
  [[60, 800], [250, 795], [520, 790], [680, 800]].forEach(([x, y], i) => { s += sArcs(x, y, t + i * .21, kF, { f: 0, n: 3, r0: 4, r1: 50, sp: .6, w: 1.6, op: .5 }); });
  const la = ease(ramp(t, WS(3, 3) - .2, WS(3, 3) + .2)), lb = ease(ramp(t, WS(3, 9) - .2, WS(3, 9) + .2));
  if (la > 0) s += `<g opacity="${q2(la * (1 - .4 * lb))}">${panel(300, 740, 220, 52)}${QL(410, 777, 'القريبون: فوراً', 1, '#fff', 24)}</g>`;
  if (lb > 0) s += `<g opacity="${q2(lb)}">${panel(180, 560, 360, 52)}${QL(360, 597, 'البعيدون: بعدَ ثوانٍ', 1, '#f4c76b', 26)}</g>`;
  // the 1 km run: the wavefront takes about 2.9 s (343 m/s)
  const r0 = WS(3, 12) - .1, ra = ease(ramp(t, r0 - .3, r0)), u = clamp((t - r0) / 2.92);
  if (ra > 0) { const xa = 640, xb = 120, xp = lerp(xb, xa, u);
    let g = panel(60, 1130, 600, 130) + `<path d="M${xb},1205 H${xa}" stroke="#fff" stroke-width="4" opacity=".5"/><circle cx="${xa}" cy="1205" r="10" fill="#e85a2a" stroke="#fff" stroke-width="3"/><circle cx="${xb}" cy="1205" r="8" fill="#fff"/>` +
      QL(xa, 1180, 'أنت', 1, '#fff', 22) + QL(xb, 1180, '١ كم', 1, '#fff', 22) + `<path d="M${q1(xb)},1205 H${q1(xp)}" stroke="#f4c76b" stroke-width="6"/>` + sArcs(xp, 1205, t, u < 1 ? 1 : 0, { f: 1, n: 2, r0: 6, r1: 26, sp: 2, w: 3, col: '#f4c76b' }) +
      QL(360, 1248, `${AR((u * 2.9).toFixed(1)).replace('.', '٫')} ثانية`, 1, u >= 1 ? '#9cf0b0' : '#f4c76b', 28);
    s += `<g opacity="${q2(ra)}">${g}</g>`; }
  noEarth(); F.ov = ''; return s;
}
// ---------- 4: the scream becomes a long roar like thunder ----------
function wavePath(x0, x1, yc, amp, t, seed, env) {
  const r = RS(seed); let d = ''; const n = Math.floor((x1 - x0) / 3);
  for (let i = 0; i <= n; i++) { const x = x0 + i * 3, u = i / n, a = amp * env(u) * (.35 + .65 * Math.abs(Math.sin(i * 1.7 + seed + t * 9) * Math.cos(i * .37 + r()))); d += `M${q1(x)},${q1(yc - a)} V${q1(yc + a)} `; }
  return d;
}
function sceneThunder(t) {
  const st = S0(4) - .2, T = t - st, k = 1;
  const P = [[1040, 90, .7, 1, 1, 2], [1075, 230, .76, 1, 4, 0], [1050, 330, .72, -1, 6, 1], [1090, 470, .8, 1, 3, 2], [1045, 590, .7, -1, 7, 0], [1070, 680, .74, -1, 2, 1]];
  const L = P.map(([y, x, sc, f, pi, kind]) => [y, yell(x, y, Object.assign({ s: sc, face: f, reach: 90 }, gp(pi)), k, t + pi * .13, kind)]);
  let s = `<defs>${QDEFS()}</defs><g transform="translate(360,1060) scale(${q2(1.02 + .012 * T)}) translate(-360,-1060)">` + streetSC(t, { id: 't4', fc: 53, sky: ['#4a6a9a', '#a8b8cc', '#e8d8c0'], top: L.sort((a, b) => a[0] - b[0]).map(p => p[1]).join('') + car(160, 1190, .86, '#d8d8dc', 1) }) + `</g>`;
  // the waveform panel: one scream vs the whole city
  const pa = ease(ramp(t, st + .2, st + .6)), gr = ease(ramp(t, WS(4, 3) - .4, WS(4, 6) + .3));
  if (pa > 0) { let g = panel(40, 420, 640, 250) + QL(650, 470, 'صرخةٌ واحدة', 1, '#fff', 24, 'start') + QL(650, 580, 'كلُّ المدينة', 1, '#f4c76b', 24, 'start');
    g += `<path d="${wavePath(80, 470, 470, 26, t, 3, u => u < .12 ? u / .12 : Math.exp(-(u - .12) * 6))}" stroke="#fff" stroke-width="2" opacity=".85"/>`;
    g += `<path d="${wavePath(80, lerp(120, 470, gr), 600, 34, t, 5, u => Math.min(1, u * 5) * (.75 + .25 * Math.sin(u * 9)))}" stroke="#f4c76b" stroke-width="2.4"/>`;
    s += `<g opacity="${q2(pa)}">${g}</g>`; }
  noEarth(); F.ov = ''; return s;
}
// ---------- 5: someone screams near your ear: ringing for hours ----------
function sceneEar(t) {
  const st = S0(5) - .2, T = t - st, k = ease(ramp(t, WS(5, 1) - .2, WS(5, 1) + .2)), w = ease(ramp(t, WS(5, 1), WS(5, 1) + .4));
  let s = `<defs>${QDEFS()}</defs><g filter="url(#blur2)">` + streetSC(t, { id: 'e5', fc: 57, sky: ['#5a86c0', '#a8c8e6', '#f0e0c8'] }) + `</g><rect x="-20" y="-20" width="760" height="1320" fill="url(#scVig)" opacity=".7"/>`;
  const ys = 1200, sc = 1.22;
  // the listener faces right; the near ear is on the left of the head
  const lx = 430, ly = ys, ear = [lx + (6 - 14) * sc, ly - 296 * sc + 2];
  s += yell(285, ys, Object.assign({ s: sc, face: 1, lean: 8 * k, reach: 55, arcOp: .9 }, gp(1)), k, t, 1);
  s += hero(lx, ly, Object.assign({ s: sc, face: 1, closed: w > .3 ? 1 : 0, lean: -6 * w, hF: w > .05 ? [lerp(lx + 40, ear[0] - 6, w), lerp(ly - 150 * sc, ear[1] + 4, w)] : null, bendF: -1, aB: [.2, .5] }, gp(4)));
  // ringing: wavy lines from the ear, fading slowly
  const ra = ease(ramp(t, WS(5, 6) - .3, WS(5, 7) + .2));
  if (ra > 0) { let g = ''; for (let i = 0; i < 3; i++) { const an = -1.25 + i * .42, ph = t * 9 + i, ux = Math.cos(an), uy = Math.sin(an), nx = -uy, ny = ux, bx = ear[0] + 70 + ux * 20, by = ear[1] - 20 + uy * 20;
      let d = ''; for (let j = 0; j <= 14; j++) { const l = j * 4.5, wv = 6 * Math.sin(ph + j * 1.5); d += `${j ? ' L' : 'M'}${q1(bx + ux * l + nx * wv)},${q1(by + uy * l + ny * wv)}`; } g += `<path d="${d}" stroke="#ffe08a" stroke-width="3" fill="none" opacity="${q2(.85 - i * .2)}"/>`; }
    s += `<g opacity="${q2(ra)}">${g}${panel(500, 560, 190, 56)}${QL(595, 598, 'طنين…', 1, '#ffe08a', 30)}</g>`; }
  const ca = ease(ramp(t, WS(5, 8) - .3, WS(5, 8) + .2));
  if (ca > 0) s += `<g opacity="${q2(ca)}">${panel(40, 440, 200, 86)}${clockW(100, 483, 30, 2 + T * 1.5, pmod(T * 90, 60))}${QL(180, 494, 'ساعات', 1, '#fff', 26)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 6a: half the world is in the night ----------
function sceneNightG(t) {
  const st = S0(6) - .2, T = t - st;
  const G = glE(t, { d: 7.0, el: .2, lon: 20 + T * 6, clouds: .35, lights: .95, tg: [0, -.2, 0], az: .3, off: -1.57 });
  const a = ease(ramp(t, st + .3, st + .7));
  F.ov = `<g opacity="${q2(a)}">${panel(70, 1080, 170, 64)}${QL(155, 1124, 'نهار', 1, '#ffe08a', 32)}${panel(480, 1080, 170, 64)}${QL(565, 1124, 'ليل', 1, '#bcd0ff', 32)}</g>` + cityRings(G, t, 0, { dot: 0, ring: 0 });
  return space(t);
}
// ---------- 6b: a night street wakes: windows light up, birds fly off, dogs bark ----------
function sceneNightS(t) {
  const st = WS(6, 4) - .35, T = t - st, wk = ease(ramp(t, WS(6, 4) - .1, WS(6, 7) + .3)), ba = ramp(t, WS(6, 8) - .2, WS(6, 8) + 3), dk = ease(ramp(t, WS(6, 12) - .2, WS(6, 12) + .2));
  const moon = `<circle cx="150" cy="500" r="150" fill="url(#scMoon)"/><circle cx="150" cy="500" r="26" fill="#eef0f6"/><circle cx="142" cy="494" r="6" fill="#c8ccd8" opacity=".6"/><circle cx="158" cy="508" r="4" fill="#c8ccd8" opacity=".5"/>` +
    Array.from({ length: 40 }, (_, i) => { const r = RS(900 + i); return `<circle cx="${q1(r() * 720)}" cy="${q1(400 + r() * 380)}" r="${q1(.8 + r() * 1.2)}" fill="#fff" opacity="${q2(.3 + .5 * r())}"/>`; }).join('');
  // a woken person and a barking dog on the pavement (drawn on top with a night tint)
  const top = `<g filter="url(#sfn6)">` + hero(250, 1070, Object.assign({ s: .8, face: 1, lookUp: .3 * wk, aF: [lerp(.05, -.9, wk), lerp(.3, -1.4, wk)], aB: [-.05, .25] }, { top: '#6a7a9a', pants: '#4a5470', skin: '#b07a55', hair: '#1d1612' })) +
    quad(520, 1085, .9, { kind: 'dog', face: -1, phase: 0 }) + `</g>` + sArcs(440, 1020, t, dk, { f: -1, r0: 8, r1: 60, sp: 2.2, w: 3, col: '#fff' });
  let s = `<defs>${QDEFS()}${mulF('sfn6', .85)}</defs>` + streetSC(t, { id: 'n6', N: .9, win: .12 + .88 * wk, dim: .28, sky: ['#0a1228', '#1a2a4a', '#3a4a6a'], skyX: moon, fc: 59, top });
  // birds lift off the trees
  if (ba > 0) { const r = RS(77); for (let i = 0; i < 14; i++) { const sx = i < 7 ? 110 : 610, sy = 880 + r() * 60, vx = (r() - .5) * 260 + (i < 7 ? 60 : -60), vy = -(260 + r() * 200), u = ba * (2.4 + r()), x = sx + vx * u * .6 + (r() - .5) * 60, y = sy + vy * u * .6 + 40 * u * u;
      if (y < 400) continue; s += bird(q1(x), q1(y), q2(.9 + r() * .5), t * 18 + i, q1(vx * .03)).replace('#2a2a30', '#0e1018'); } }
  noEarth(); F.ov = ''; return s;
}
// ---------- 7a: the sound does not reach space ----------
function sceneSpaceQ(t) {
  const st = S0(7) - .2, T = t - st;
  const G = glE(t, { d: 11.5, el: .25, lon: -10 + T * 5, clouds: .4, lights: .6, tg: [0, .2, 0] });
  const [cx, cy] = G.c0, R = G.R, aR = R * 1.045, a = ease(ramp(t, st + .3, st + .8));
  let ov = cityRings(G, t, 1, { big: 26 });
  // waves leaving the limb stop at the thin air layer
  const la = ease(ramp(t, WS(7, 5) - .3, WS(7, 5) + .2));
  ov += `<circle cx="${q1(cx)}" cy="${q1(cy)}" r="${q1(aR)}" fill="none" stroke="#8ac8ff" stroke-width="2.5" stroke-dasharray="10 8" opacity="${q2(.8 * a)}"/>`;
  [-2.4, -1.6, -.8, -.1, 3.6].forEach((an, i) => { for (let j = 0; j < 3; j++) { const ph = pmod(t * .7 + j / 3 + i * .27, 1), rr = R * (1 + .045 * ph * 1.4), op = a * (1 - ph) * (ph < .7 ? 1 : 0) * .9;
      const a0 = an - .12, a1 = an + .12; ov += `<path d="M${q1(cx + rr * Math.cos(a0))},${q1(cy + rr * Math.sin(a0))} A${q1(rr)},${q1(rr)} 0 0 1 ${q1(cx + rr * Math.cos(a1))},${q1(cy + rr * Math.sin(a1))}" stroke="#fff2c8" stroke-width="3" fill="none" opacity="${q2(op)}"/>`; } });
  if (la > 0) ov += `<g opacity="${q2(la)}">${panel(70, 1080, 300, 60)}${QL(220, 1120, 'الغلافُ الجوي', 1, '#8ac8ff', 28)}<path d="M220,1080 L${q1(cx - aR * .5)},${q1(cy + aR * .866)}" stroke="#8ac8ff" stroke-width="2"/>${panel(400, 1080, 260, 60)}${QL(530, 1120, 'فراغ: لا صوت', 1, '#fff', 28)}</g>`;
  F.ov = ov; return space(t);
}
// ---------- 7b: after about a minute, quiet again ----------
function sceneCalm(t) {
  const st = WS(7, 13) - .3, T = t - st;
  const L = [[1050, hero(560 - 23 * T, 1050, Object.assign({ s: .8, face: -1, walk: T * 1.8, amp: .42 }, gp(5)))], [1085, hero(90 + 24 * T, 1085, Object.assign({ s: .84, face: 1, walk: T * 1.8 + 1.4, amp: .42 }, gp(2)))]];
  let s = `<defs>${QDEFS()}</defs><g transform="translate(360,1060) scale(${q2(1.04 + .01 * T)}) translate(-360,-1060)">` + streetSC(t, { id: 'c7', fc: 67, top: L.sort((a, b) => a[0] - b[0]).map(p => p[1]).join('') + car(lerp(-120, 820, clamp(T / 3.6)), 1210, .82, '#c8ccd2', 1) }) + `</g>`;
  const r = RS(71); for (let i = 0; i < 4; i++) s += bird(q1(pmod(100 + i * 160 + T * 70, 900) - 90), q1(560 + r() * 90), .8, t * 12 + i, 0);
  const ca = ease(ramp(t, WS(7, 14) - .3, WS(7, 14) + .2));
  if (ca > 0) s += `<g opacity="${q2(ca)}">${panel(230, 440, 260, 70)}${clockW(280, 475, 22, 0, pmod(T * 12, 60))}${QL(400, 487, '≈ دقيقة', 1, '#fff', 28)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 8a: all 8 billion in one place ----------
function sceneCrowd(t) {
  const st = S0(8) - .2, T = t - st, k = ease(ramp(t, WS(8, 7) - .3, WS(8, 7) + .2));
  let s = `<defs>${QDEFS()}<linearGradient id="cr8" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a7ab8"/><stop offset=".7" stop-color="#b0c8e0"/><stop offset="1" stop-color="#eadcc4"/></linearGradient></defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#cr8)"/>`;
  s += sun3(140, 520, .6) + cumulus(480 + T * 3, 500, 260, 81, { a: .7 }) + mountainsR(770, 120, 83, { rock: '#7a8a9a', haze: .6, hazeCol: '#c8d4e0' }) + `<rect x="-20" y="740" width="760" height="560" fill="url(#scPlain)"/><rect x="-20" y="740" width="760" height="40" fill="#d8dcd8" opacity=".5"/>`;
  // rows of people (seen from behind), from the horizon to the front
  const hz = 760, cam = 5.5; let g = ''; const r = RS(85);
  for (let j = 0; j < 44; j++) { const y = hz + 5 + 525 * Math.pow(j / 43, 1.7), h = 1.75 * (y - hz) / cam, n = Math.ceil(780 / Math.max(2.4, h * .36)), off = r() * h * .3;
    for (let i = 0; i < n; i++) { const x = -20 + i * (760 / n) + off + (r() - .5) * h * .15, P = PALS[Math.floor(r() * PALS.length)], up = r() < .55, hh = h * (.9 + r() * .2), yy = y + (r() - .5) * 3;
      if (h < 6) { g += `<rect x="${q1(x)}" y="${q1(yy - hh)}" width="${q1(hh * .3)}" height="${q1(hh)}" fill="${mix(P.top, '#a8b0b8', .35)}"/>`; continue; }
      const sw = hh * .26, hr = hh * .1, ty = yy - hh * .62, raise = up ? lerp(0, 1, k) : 0;
      if (raise > 0) g += `<path d="M${q1(x - sw * .8)},${q1(ty + hh * .05)} L${q1(x - sw * 1.1)},${q1(ty - hh * .32 * raise)} M${q1(x + sw * .8)},${q1(ty + hh * .05)} L${q1(x + sw * 1.1)},${q1(ty - hh * .32 * raise)}" stroke="${P.top}" stroke-width="${q1(hh * .09)}" stroke-linecap="round"/><circle cx="${q1(x - sw * 1.1)}" cy="${q1(ty - hh * .32 * raise)}" r="${q1(hh * .05)}" fill="${P.skin}"/><circle cx="${q1(x + sw * 1.1)}" cy="${q1(ty - hh * .32 * raise)}" r="${q1(hh * .05)}" fill="${P.skin}"/>`;
      g += `<path d="M${q1(x - sw)},${q1(yy)} L${q1(x - sw)},${q1(ty + hh * .08)} Q${q1(x - sw)},${q1(ty)} ${q1(x - sw * .5)},${q1(ty)} L${q1(x + sw * .5)},${q1(ty)} Q${q1(x + sw)},${q1(ty)} ${q1(x + sw)},${q1(ty + hh * .08)} L${q1(x + sw)},${q1(yy)}Z" fill="${P.top}"/>` +
        (hh > 30 ? `<path d="M${q1(x + sw * .2)},${q1(ty + 2)} L${q1(x + sw)},${q1(ty + hh * .08)} L${q1(x + sw)},${q1(yy)} L${q1(x + sw * .3)},${q1(yy)}Z" fill="#000" opacity=".18"/>` : '') +
        `<rect x="${q1(x - hr * .45)}" y="${q1(ty - hr * .6)}" width="${q1(hr * .9)}" height="${q1(hr * .8)}" fill="${P.skin}"/><circle cx="${q1(x)}" cy="${q1(ty - hr * 1.3)}" r="${q1(hr)}" fill="${P.skin}"/><path d="M${q1(x - hr)},${q1(ty - hr * 1.2)} A${q1(hr)},${q1(hr)} 0 0 1 ${q1(x + hr)},${q1(ty - hr * 1.2)} L${q1(x + hr * .8)},${q1(ty - hr * .7)} Q${q1(x)},${q1(ty - hr * .5)} ${q1(x - hr * .8)},${q1(ty - hr * .7)}Z" fill="${P.hair}"/>`; }
  }
  s += g + `<rect x="-20" y="${hz - 10}" width="760" height="50" fill="#d0d8e0" opacity=".35"/>`;
  s += sArcs(360, 760, t, k, { f: 0, n: 4, r0: 80, r1: 520, sp: .7, w: 6, op: .4, col: '#fff7e0' });
  const la = ease(ramp(t, WS(8, 2) - .3, WS(8, 2) + .2));
  if (la > 0) s += `<g opacity="${q2(la)}">${panel(130, 430, 460, 64)}${QL(360, 474, 'كلُّ البشرِ في مكانٍ واحد', 1, '#fff', 30)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 8b: Krakatoa, 1883 ----------
function ashColumn(t, t0, cx, cy, seed) {
  const T = Math.max(0, t - t0), H = 760 * (1 - Math.exp(-T / 1.6)), r = RS(seed), gk = clamp(H / 260); let s = '';
  if (T <= 0) return '';
  for (let i = 0; i < 120; i++) { const q = r(), y = cy - q * H, sp = 20 + q * q * 240 + T * 8 * q, x = cx + (r() - .5) * sp * 1.6 + Math.sin(t * .6 + i) * 6, rr = (24 + q * 70 + r() * 30 + T * 2.5) * (.35 + .65 * gk);
    if (q * 760 > H + 20) continue; s += `<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(rr)}" fill="url(#${i % 3 ? 'scAsh' : 'scAshD'})" opacity="${q2(.85)}"/>`; }
  // the top spreads into an umbrella
  if (H > 500) for (let i = 0; i < 18; i++) { const u = (i / 17 - .5), x = cx + u * (300 + T * 40), y = cy - H + 40 + Math.abs(u) * 80 + r() * 30, rr = 70 + r() * 50; s += `<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(rr)}" fill="url(#scAsh)" opacity="${q2(clamp((H - 500) / 150) * .85)}"/>`; }
  return s;
}
function sceneVolcano(t) {
  const st = WS(8, 8) - .3, T = t - st, tb = WS(8, 9) - .1, B = Math.max(0, t - tb);
  let s = `<defs>${QDEFS()}<filter id="ashF" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="4" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="80" xChannelSelector="R" yChannelSelector="G"/></filter><linearGradient id="vk8" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4256"/><stop offset=".6" stop-color="#8a7a78"/><stop offset="1" stop-color="#d8b898"/></linearGradient></defs><g transform="translate(${q1(B > 0 && B < 1.5 ? Math.sin(t * 50) * 6 * (1 - B / 1.5) : 0)},0)"><rect x="-40" y="-20" width="800" height="1320" fill="url(#vk8)"/>`;
  // the sea
  s += `<rect x="-40" y="900" width="800" height="400" fill="url(#scSea)"/>`;
  for (let i = 0; i < 26; i++) { const y = 906 + Math.pow(i / 25, 1.7) * 380, a = .1 + .25 * i / 25; s += `<path d="M-40,${q1(y)} q30,-${q1(2 + i * .25)} 60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0" transform="translate(${q1(-pmod(t * (10 + i * 2) + i * 17, 60))},0)" stroke="#cfe0e8" stroke-width="${q1(1 + i * .06)}" fill="none" opacity="${q2(a)}"/>`; }
  s += `<rect x="330" y="905" width="90" height="380" fill="#ff8a3a" opacity="${q2(.15 + .1 * Math.sin(t * 7))}" filter="url(#blur9)"/>`;
  // the blast wave across the sea and the sky
  if (B > 0 && B < 3.2) { const R = B * 420, op = (1 - B / 3.2); s += `<ellipse cx="375" cy="905" rx="${q1(R)}" ry="${q1(R * .14)}" fill="none" stroke="#fff" stroke-width="${q1(5 * op + 1)}" opacity="${q2(.7 * op)}"/>`; }
  // far islands and an 1883 sailing ship
  s += litRock('M-40,905 L-40,880 L20,868 L80,880 L120,905Z', 'is1', '#4a5458', '#2a3236', 7, { fx: .03, fy: .02 }) + litRock('M560,905 L600,884 L650,878 L700,888 L760,905Z', 'is2', '#4a5458', '#2a3236', 9, { fx: .03, fy: .02 });
  s += `<g transform="translate(${q1(620 - T * 4)},930) scale(.8)"><path d="M-40,0 L40,0 L30,12 L-34,12Z" fill="#2a1e16"/><path d="M-14,0 V-70 M14,0 V-60" stroke="#2a1e16" stroke-width="2.5"/><path d="M-28,-8 L-16,-66 L-4,-8Z M2,-8 L12,-56 L24,-8Z" fill="#e8e0cc" opacity=".9"/></g>`;
  // the volcano island
  const cone = 'M140,906 L230,820 L300,720 Q320,680 336,676 L414,676 Q432,682 450,722 L520,820 L620,906Z';
  s += litRock(cone, 'vk', '#6a5e54', '#2e2824', 12, { fx: .02, fy: .01, sc: 7 });
  s += `<path d="M140,906 L230,820 L300,760 L330,770 L360,800 L420,790 L460,770 L520,820 L620,906Z" fill="#3a5a32" opacity=".55"/>` + forestR(872, 14, 26, 46, 121, '#2e4a2a', { x0: 190, x1: 560, dy: 18 });
  // lava streaks and the crater glow
  const lv = ease(ramp(t, tb, tb + 1.2));
  s += `<g opacity="${q2(lv)}"><path d="M350,680 Q340,740 300,800 M392,680 Q410,760 450,830" stroke="#ff6a1a" stroke-width="6" fill="none" opacity=".85"/><path d="M350,680 Q340,740 300,800 M392,680 Q410,760 450,830" stroke="#ffd080" stroke-width="2" fill="none"/></g><ellipse cx="375" cy="676" rx="${q1(80 + 30 * lv)}" ry="40" fill="url(#scLava)" opacity="${q2(.4 + .6 * lv)}"/>`;
  // the ash column, volcanic lightning
  s += `<g filter="url(#ashF)">${ashColumn(t, tb, 375, 660, 131)}</g>`;
  if (B > .8 && pmod(t * 1.3, 1) < .08) { const r = RS(Math.floor(t * 1.3)); let d = `M${q1(330 + r() * 90)},${q1(380 + r() * 60)}`; for (let i = 0; i < 6; i++) d += ` l${q1((r() - .5) * 40)},${q1(30 + r() * 20)}`; s += `<path d="${d}" stroke="#e8f0ff" stroke-width="3" fill="none"/><path d="${d}" stroke="#a8c8ff" stroke-width="9" fill="none" opacity=".3"/>`; }
  s += `</g>`;
  // the comparison: dB at 160 km
  const ca = ease(ramp(t, WS(8, 17) - .3, WS(8, 17) + .2)), gb = ease(ramp(t, WS(8, 17), WS(8, 20) + .3));
  if (ca > 0) { let g = panel(40, 1030, 640, 230) + QL(360, 1068, 'على بُعدِ ١٦٠ كم', 1, '#fff', 24) +
      `<rect x="80" y="1094" width="${q1(560 * 95 / 172 * gb)}" height="40" rx="10" fill="#6aa8e8"/>` + QL(650, 1124, 'كلُّ البشر ≈ ٩٥ ديسيبل', 1, '#fff', 24, 'start') +
      `<rect x="80" y="1174" width="${q1(560 * gb)}" height="40" rx="10" fill="#e8582a"/>` + QL(650, 1240, 'كراكاتوا ≈ ١٧٢ ديسيبل', 1, '#ffb070', 26, 'start');
    s += `<g opacity="${q2(ca)}">${g}</g>`; }
  noEarth(); F.ov = ''; return s;
}
// ---------- 9: heard about 4,800 km away; the pressure wave went around the Earth ----------
const KRK = [-6.1, 105.4], RDG = [-19.7, 63.4];
function destPt(la, lo, b, d) { const p1 = la * Math.PI / 180, l1 = lo * Math.PI / 180, br = b * Math.PI / 180, p2 = Math.asin(Math.sin(p1) * Math.cos(d) + Math.cos(p1) * Math.sin(d) * Math.cos(br)), l2 = l1 + Math.atan2(Math.sin(br) * Math.sin(d) * Math.cos(p1), Math.cos(d) - Math.sin(p1) * Math.sin(p2)); return [p2 * 180 / Math.PI, ((l2 * 180 / Math.PI + 540) % 360) - 180]; }
function sceneWave(t) {
  const st = S0(9) - .2, T = t - st, t1 = WS(9, 6), t2 = WS(9, 8) - .1;
  const z = ease(ramp(t, t2, t2 + 1.5));
  const th43 = 43.2 * Math.PI / 180;
  let th = t < t1 ? th43 * ease(clamp((t - st - .2) / (t1 - st - .2))) : t < t2 ? th43 : th43 + (t - t2) * .45;
  const G = glE(t, { d: lerp(8.4, 9.2, z), el: lerp(-.05, .05, z), lon: t < t2 ? lerp(95, 62.2, ease(clamp((t - st) / (t2 - st)))) : 105.4 - th * 57.3, clouds: .35, lights: .4, tg: [0, .1, 0] });
  let ov = '';
  const [kx, ky] = G.P(...KRK);
  if (G.vis(...KRK) > .1) ov += `<circle cx="${q1(kx)}" cy="${q1(ky)}" r="9" fill="#ff5a1a" stroke="#fff" stroke-width="2.5"/>`;
  // the wave ring (wraps around the globe)
  const thw = pmod(th, Math.PI * 2), thr = thw > Math.PI ? Math.PI * 2 - thw : thw, pts = [];
  for (let b = 0; b <= 360; b += 5) { const q = destPt(KRK[0], KRK[1], b, Math.max(.01, thr)); if (pts.length) { const pl = pts[pts.length - 1][1]; while (q[1] - pl > 180) q[1] -= 360; while (q[1] - pl < -180) q[1] += 360; } pts.push(q); }
  const P = gPath(G, pts); if (P.d) ov += `<path d="${P.d}" stroke="#ffcf6a" stroke-width="10" fill="none" opacity=".3"/><path d="${P.d}" stroke="#fff2c8" stroke-width="3.5" fill="none"/>`;
  const ra = ease(ramp(t, t1 - .3, t1 + .2));
  if (ra > 0 && G.vis(...RDG) > .15) { const [rx, ry] = G.P(...RDG); ov += `<g opacity="${q2(ra * (1 - ease(ramp(t, t2 - .2, t2 + .3))))}"><circle cx="${q1(rx)}" cy="${q1(ry)}" r="8" fill="#fff" stroke="#1a2a4a" stroke-width="2"/><path d="M${q1(rx)},${q1(ry + 8)} L${q1(rx)},${q1(ry + 70)}" stroke="#fff" stroke-width="2"/>${panel(rx - 150, ry + 70, 300, 92)}${QL(rx, ry + 108, 'جزيرة رودريغيز', 1, '#fff', 26)}${QL(rx, ry + 146, '≈ ٤٨٠٠ كم', 1, '#f4c76b', 28)}</g>`; }
  const ka = ease(ramp(t, st + .2, st + .6));
  if (ka > 0) ov += `<g opacity="${q2(ka * (1 - ease(ramp(t, t2 - .2, t2 + .3))))}">${panel(kx - 85, ky - 92, 170, 52)}${QL(kx, ky - 56, 'كراكاتوا', 1, '#ffb070', 26)}</g>`;
  const wa = ease(ramp(t, t2 + .6, t2 + 1.1));
  if (wa > 0) ov += `<g opacity="${q2(wa)}">${panel(100, 1070, 520, 64)}${QL(360, 1113, 'دارتِ الموجةُ حولَ الأرضِ أكثرَ من ٣ مرّات', 1, '#fff', 26)}</g>`;
  F.ov = ov; return space(t);
}
// ---------- 10: end ----------
function sceneEarth(t) {
  const q = ease(ramp(t, WS(10, 0) - .2, WS(10, 0) + .6)), b = Math.abs(Math.sin(t * 3)) * 6;
  const G = glE(t, { d: 9.6, el: .3, lon: 40 + (t - S0(10)) * 3, clouds: .45, lights: .4, tg: [0, .64, 0] });
  F.ov = `<g opacity="${q}"><text x="360" y="440" text-anchor="middle" font-family="Amiri" font-weight="700" font-size="190" fill="#f4c76b" style="filter:drop-shadow(0 6px 20px rgba(0,0,0,.7))">؟</text></g>` + cityRings(G, t, .5, { dot: .6 }) +
    `<g opacity="${ramp(t, WS(10, 7) - .3, WS(10, 7) + .1)}" transform="translate(360,${1100 - b})"><rect x="-120" y="-34" width="240" height="68" rx="16" fill="#e53935"/><text x="0" y="14" text-anchor="middle" font-family="Noto Naskh Arabic" font-weight="700" font-size="34" fill="#fff">اشترك</text></g>`;
  return space(t);
}
const SCENES = [{ s: 0, f: sceneHook }, { s: S0(1) - .2, f: sceneGlobe }, { s: S0(2) - .2, f: sceneDb }, { s: S0(3) - .2, f: sceneDelay }, { s: S0(4) - .2, f: sceneThunder },
  { s: S0(5) - .2, f: sceneEar }, { s: S0(6) - .2, f: sceneNightG }, { s: WS(6, 4) - .35, f: sceneNightS }, { s: S0(7) - .2, f: sceneSpaceQ }, { s: WS(7, 13) - .3, f: sceneCalm },
  { s: S0(8) - .2, f: sceneCrowd }, { s: WS(8, 8) - .3, f: sceneVolcano }, { s: S0(9) - .2, f: sceneWave }, { s: S0(10) - .2, f: sceneEarth }];
const NOKB = new Set([sceneGlobe, sceneDb, sceneDelay, sceneThunder, sceneNightG, sceneSpaceQ, sceneVolcano, sceneWave]);
const XF = .5;
const TLI = [['النائمون', WS(6, 4)], ['الطيور', WS(6, 8)], ['الكلاب', WS(6, 12)]];
const LIST_ON = new Set([sceneNightS]);
const CHIPS = [
  ['c0', 'كلُّ البشر… معاً!', 360, 330, 'red big', WS(0, 3), S0(1) - .3],
  ['c1', '٨ مليارات صرخة', 360, 330, 'big', WS(1, 8), S0(2) - .3],
  ['c2', '≈ ١٠٠ ديسيبل', 360, 330, 'red big', WS(2, 5), S0(3) - .3],
  ['c3', '١ كم ≈ ٣ ثوانٍ', 360, 330, 'big', WS(3, 14), S0(4) - .3],
  ['c4', 'هديرٌ كالرعد', 360, 330, 'big', WS(4, 3), S0(5) - .3],
  ['c5', 'طنينٌ لساعات', 360, 330, 'red big', WS(5, 7), S0(6) - .3],
  ['c6', 'نصفُ العالمِ نائم', 360, 330, 'big', WS(6, 1), S0(7) - .3],
  ['c7', 'لا صوتَ في الفضاء', 360, 330, 'big', WS(7, 6), WS(7, 13) - .3],
  ['c7b', 'يعودُ الهدوء', 360, 330, 'big', WS(7, 16), S0(8) - .3],
  ['c8', 'كراكاتوا ١٨٨٣', 360, 330, 'red big', WS(8, 11), WS(8, 17) - .2],
  ['c8b', 'أقوى بملايين المرّات', 360, 330, 'red big', WS(8, 19), S0(9) - .3],
  ['c9', 'سُمِعَ على ٤٨٠٠ كم', 360, 330, 'big', WS(9, 7), S0(10) - .3],
  ['c10', '@MadhaLawLab', 360, 1200, 'dark', WS(10, 7) - .3, 999]];
$('ui').innerHTML = `<div class="list" id="tl" style="height:210px"><div class="hd">استيقظ العالم</div><div class="rail"></div><div class="fill" id="tlf"></div>` +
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
