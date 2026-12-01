// ===================== #93 "what if Jupiter suddenly disappeared?" =====================
const q1 = v => (+v).toFixed(1);
const q2 = v => (+v).toFixed(2);
const QL = (x, y, tx, a, col = '#fff', fs = 28, anc = 'middle') => lbl(x, y, tx, a, col, fs, anc);
const JPQD = `<radialGradient id="jSh" cx=".36" cy=".33" r=".72"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset=".82" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity=".88"/></radialGradient>
<radialGradient id="jRim" cx=".5" cy=".5" r=".5"><stop offset=".86" stop-color="#fff" stop-opacity="0"/><stop offset=".97" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="jBand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8aa98"/><stop offset=".14" stop-color="#d8c8a8"/><stop offset=".26" stop-color="#a87a58"/><stop offset=".36" stop-color="#eadcc0"/><stop offset=".46" stop-color="#b8865e"/><stop offset=".56" stop-color="#efe4cc"/><stop offset=".68" stop-color="#a8784e"/><stop offset=".8" stop-color="#dccab0"/><stop offset="1" stop-color="#a89a8a"/></linearGradient>
<radialGradient id="jGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff8e0" stop-opacity=".95"/><stop offset=".18" stop-color="#ffe8b0" stop-opacity=".5"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient>
<radialGradient id="jFlash" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" stop-color="#ffe6c0" stop-opacity=".35"/><stop offset="1" stop-color="#ffd0a0" stop-opacity="0"/></radialGradient>
<radialGradient id="jComa" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff" stop-opacity="1"/><stop offset=".25" stop-color="#d8f0ff" stop-opacity=".6"/><stop offset="1" stop-color="#a8d8ff" stop-opacity="0"/></radialGradient>
<radialGradient id="jLava" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff0b0" stop-opacity=".95"/><stop offset=".35" stop-color="#ff8a2a" stop-opacity=".7"/><stop offset="1" stop-color="#ff4a10" stop-opacity="0"/></radialGradient>
<radialGradient id="jMoonG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#eef2ff" stop-opacity=".5"/><stop offset=".35" stop-color="#b8c8ee" stop-opacity=".16"/><stop offset="1" stop-color="#8aa0d8" stop-opacity="0"/></radialGradient>
<radialGradient id="jVig" cx=".5" cy=".5" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
<linearGradient id="jTail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfe8ff" stop-opacity=".75"/><stop offset="1" stop-color="#cfe8ff" stop-opacity="0"/></linearGradient>
<filter id="jPl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>`;
const JDEFS = () => `${ZDEFS()}${CUDEF}${JPQD}`;
const circD = (x, y, r) => `M${q1(x - r)},${q1(y)} a${q1(r)},${q1(r)} 0 1,0 ${q1(2 * r)},0 a${q1(r)},${q1(r)} 0 1,0 ${q1(-2 * r)},0Z`;
// a shaded little world (2D): noise-lit texture clipped to a disc, then sphere shading and a faint rim
function ballS(id, x, y, r, c1, c2, o = {}) {
  if (r < .6) return '';
  if (r < 3) return `<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(r)}" fill="${c1}"/>`;
  const f = o.f ?? .05;
  return `<g opacity="${q2(o.a ?? 1)}">` + litRock(circD(x, y, r), id, c1, c2, o.seed || 5, { fx: f, fy: f * (o.fy ?? 1), sc: o.sc ?? 3, x: x - r, y: y - r, w: 2 * r, h: 2 * r, k1: o.k1 ?? 1.35, az: 225, el: 40 }) + (o.extra ? `<g clip-path="url(#lc${id})">${o.extra}</g>` : '') +
    `<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(r)}" fill="url(#jSh)"/><circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(r * 1.02)}" fill="url(#jRim)"/></g>`;
}
// a small banded Jupiter (2D, for diagrams)
const jupS = (x, y, r, a = 1) => `<g opacity="${q2(a)}"><circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(r)}" fill="url(#jBand)"/>${r > 14 ? `<ellipse cx="${q1(x + r * .3)}" cy="${q1(y + r * .32)}" rx="${q1(r * .16)}" ry="${q1(r * .09)}" fill="#c0603a" opacity=".85"/>` : ''}<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(r)}" fill="url(#jSh)"/></g>`;
// the four big moons (colours) and their orbit radii (thousand km) and speeds (km/s)
const GAL = [['آيو', '#e8d070', '#b8862e', 422, 17.3, 8, 11], ['أوروبا', '#efe8dc', '#b89a80', 671, 13.7, 7, 12], ['غانيميد', '#b8aa98', '#6a5e52', 1070, 10.9, 11, 13], ['كاليستو', '#8a8070', '#3e3830', 1883, 8.2, 10, 14]];
const galBall = (i, x, y, r, a = 1) => ballS('gal' + i + Math.round(r), x, y, r, GAL[i][1], GAL[i][2], { seed: GAL[i][6], f: .12, a });
// the 3D Jupiter of the house module, placed on screen at (x, y) with radius r px
const JWZ = Math.tan(15 * Math.PI / 180) * 10 / 640;
function jup3(x, y, r, a, rot, earth) {
  const cam = { pos: [0, 0, 10], look: [0, 0, 0], fov: 30 }, L = [-.62, .38, .68];
  F.w = { set: 'space', cam, L, disc: null, moon: a > .002 ? { pos: [(x - 360) * JWZ, -(y - 640) * JWZ, 0], r: r * JWZ, L, shC: NOFAR, shR: .001, a, rot, jup: 1, ex: 0 } : null };
  F.earth = null; F.moon = null; F.sun = null;
}
// a comet: bright head, coma and a tail pointing away from (sx, sy)
function comet(x, y, sx, sy, s = 1, a = 1) {
  const an = Math.atan2(y - sy, x - sx) * 180 / Math.PI;
  return `<g opacity="${q2(a)}" transform="translate(${q1(x)},${q1(y)}) rotate(${q1(an)})"><path d="M0,-${q1(7 * s)} L${q1(150 * s)},-${q1(22 * s)} L${q1(150 * s)},${q1(22 * s)} L0,${q1(7 * s)}Z" fill="url(#jTail)" filter="url(#blur2)"/><path d="M0,-${q1(3 * s)} L${q1(110 * s)},-${q1(9 * s)} L${q1(110 * s)},${q1(9 * s)} L0,${q1(3 * s)}Z" fill="url(#jTail)" opacity=".8"/><circle r="${q1(16 * s)}" fill="url(#jComa)"/><circle r="${q1(3 * s)}" fill="#fff"/></g>`;
}
// ---------- the house street (new blocks, shops and seeds for #93) ----------
const JPBLK = [[-14, 150, 330, '#7e8a96', 951, 1], [136, 170, 390, '#b49a7a', 952, 2], [306, 150, 300, '#6e5a4e', 953, 0], [456, 150, 410, '#a8b2a0', 954, 1], [606, 150, 350, '#c2a088', 955, 2]];
const JPSHOP = [[-4, 140, 'مخبز', '#8a5a2a'], [146, 150, 'كتب', '#2a4a6a'], [316, 130, 'نظارات', '#3a3a4a'], [466, 130, 'زهور', '#3a6a3a'], [616, 130, 'قهوة', '#5a3a22']];
function streetJP(t, o = {}) {
  const N = o.N || 0, id = o.id || 'jp', win = o.win ?? N;
  const sky = o.sky || ['#3e78bc', '#9cc4e6', '#f4e2c4'];
  let s = `<defs>${DEFN()}${mulF('sf' + id, N * .9)}<linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".6" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient></defs><rect x="-200" y="-200" width="1120" height="1700" fill="url(#sk${id})"/>`;
  s += o.skyX != null ? o.skyX : sun3(170, 540, .75) + cumulus(420 + t * 2, 470, 240, 33, { a: .75 }) + cumulus(640 + t * 1.2, 600, 170, 37, { a: .55 });
  let g = farCity(o.fc || 47, 905, mix(sky[2], '#58607a', .45)) + `<rect x="-20" y="780" width="760" height="125" fill="${sky[2]}" opacity=".3"/>`, e = '';
  JPBLK.forEach(([x, w, h, c, sd, kk]) => { const b = blockN(x, PV, w, h, c, sd, kk); g += b.s; e += b.e; });
  const sh = (() => { const keep = SHOPB.slice(); SHOPB.splice(0, SHOPB.length, ...JPSHOP); const r = shopRowB(PV); SHOPB.splice(0, SHOPB.length, ...keep); return r; })(); g += sh.s; e += sh.e;
  g += `<rect x="-20" y="${PV - 20}" width="760" height="20" fill="url(#aoUp)" opacity=".5"/>`;
  g += `<rect x="-200" y="${PV}" width="1120" height="${KB - PV}" fill="#b8b0a4"/><rect x="-20" y="${PV}" width="760" height="${KB - PV}" fill="#000" filter="url(#grainR)" opacity=".25"/><rect x="-20" y="${PV}" width="760" height="26" fill="url(#aoDn)" opacity=".7"/>`;
  for (let q = 0; q < 6; q++) for (let r = 0; r < 12; r++) g += `<rect x="${r * 64 - 20 + (q % 2) * 32}" y="${PV + q * 17 + 2}" width="62" height="15" fill="none" stroke="#9c9484" stroke-width="1.2"/>`;
  g += `<rect x="-200" y="${KB}" width="1120" height="12" fill="#e2ddd0"/><rect x="-200" y="${KB + 8}" width="1120" height="4" fill="#8a8478"/>`;
  g += `<rect x="-200" y="${KB + 12}" width="1120" height="${1500 - KB}" fill="#46484e"/><rect x="-20" y="${KB + 12}" width="760" height="${1290 - KB}" fill="#000" filter="url(#grainR)" opacity=".5"/><rect x="-20" y="${KB + 12}" width="760" height="16" fill="url(#aoDn)" opacity=".6"/>` +
    Array.from({ length: 8 }, (_, i) => `<rect x="${i * 120 - 10}" y="1210" width="64" height="7" fill="#e8e4d8" opacity=".8"/>`).join('');
  const trees = [[240, 300, 161], [560, 280, 163]].map(([px, h, sd]) => { const py = PV + 60; return `<rect x="${px - 30}" y="${py - 8}" width="60" height="16" fill="#5a5048"/><rect x="${px - 26}" y="${py - 5}" width="52" height="10" fill="#3a2a1e"/>` + treeR(px, py - 2, h, sd, t); }).join('');
  g += trees + lampD(60, PV + 80, 250) + lampD(690, PV + 80, 250);
  g += o.fg || '';
  s += `<g filter="url(#sf${id})">${g}</g>`;
  if (win > .02) s += `<g opacity="${q2(win)}">${e}</g><g filter="url(#sf${id})">${trees}</g>`;
  if (o.dim) s += `<rect x="-20" y="-20" width="760" height="1320" fill="#0c1430" opacity="${q2(o.dim)}" style="mix-blend-mode:multiply"/>`;
  if (o.top) s += o.top;
  return s;
}
// ---------- 0: hook: the giant planet, then it is gone ----------
function sceneHook(t) {
  const tv = WS(0, 5) + .05, a = 1 - ramp(t, tv, tv + .1), f = ramp(t, tv, tv + 1.1), S = 1 + .03 * t;
  jup3(360, 740, 270 * S, a, 1.75 + t * .05);
  let ov = `<defs>${JPQD}</defs>`;
  // the four big moons beside it
  [[90, 520, 0, 9], [610, 880, 1, 8], [650, 470, 2, 13], [70, 1010, 3, 12]].forEach(([x, y, i, r], k) => { ov += galBall(i, x + (t > tv ? (t - tv) * (k % 2 ? 26 : -26) : 0), y + (t > tv ? (t - tv) * 9 : 0), r); });
  if (f > 0 && f < 1) ov += `<circle cx="360" cy="740" r="${q1(270 * S * (1 + .25 * f))}" fill="url(#jFlash)" opacity="${q2(.85 * (1 - f))}"/>` + ring(360, 740, f, 270 * S, 260, '#ffe0b0');
  if (t > tv) ov += `<circle cx="360" cy="740" r="${q1(270 * S)}" fill="none" stroke="#f4c76b" stroke-width="3" stroke-dasharray="14 12" opacity="${q2(.65 * ease(ramp(t, tv + .3, tv + .7)))}"/>`;
  F.ov = ov; return space(t);
}
// ---------- 1: the biggest planet, 2.5 times all the others together ----------
function sceneSize(t) {
  const st = S0(1) - .2, T = t - st, a = ease(ramp(t, st + .1, st + .7));
  jup3(360, 700, 235, a, 1.62 + T * .05);
  let ov = `<defs>${JPQD}</defs>`;
  const ea = ease(ramp(t, WS(1, 1), WS(1, 1) + .4)), er = 235 / 11.2;
  ov += `<g opacity="${q2(ea)}"><image href="${EICO[0]}" x="${q1(620 - er)}" y="${q1(470 - er)}" width="${q1(2 * er)}" height="${q1(2 * er)}"/>${QL(620, 470 + er + 34, 'الأرض', 1, '#9fd0ff', 26)}</g>`;
  const ba = ease(ramp(t, WS(1, 3) - .3, WS(1, 3) + .2)), g1 = ease(ramp(t, WS(1, 4), WS(1, 6) + .2)), g2 = ease(ramp(t, WS(1, 6), WS(1, 8) + .2)), W = 470;
  if (ba > 0) ov += `<g opacity="${q2(ba)}">${panel(40, 990, 640, 250)}${QL(360, 1030, 'الكتلة (بعددِ الأرَضين)', 1, '#cfd8e8', 24)}` +
    `<rect x="${q1(650 - W * g1)}" y="1056" width="${q1(W * g1)}" height="46" rx="10" fill="#c8955e"/>${jupS(620, 1079, 18)}` + QL(650 - W * g1 - 12, 1090, '٣١٨', g1, '#f4c76b', 32, 'start') +
    `<rect x="${q1(650 - W * 129 / 318 * g2)}" y="1140" width="${q1(W * 129 / 318 * g2)}" height="46" rx="10" fill="#6a8ab8"/>` + QL(650 - W * 129 / 318 * g2 - 12, 1174, '≈ ١٢٩', g2, '#9fd0ff', 32, 'start') +
    QL(650, 1128, 'المشتري', 1, '#f4c76b', 22, 'start') + QL(650, 1212, 'كلُّ الكواكبِ الأخرى معاً', 1, '#9fd0ff', 22, 'start') + `</g>`;
  F.ov = ov; return space(t);
}
// ---------- 2: its light still travels to us for more than half an hour ----------
const JSUN = [360, 760];
const orbP = (rx, an, k = .4) => [JSUN[0] + rx * Math.cos(an), JSUN[1] + rx * k * Math.sin(an)];
function sceneLight(t) {
  const st = S0(2) - .2, T = t - st;
  let s = space(t) + `<defs>${JDEFS()}</defs>`;
  const eA = .35 + T * .02, jA = 2.75, [ex, ey] = orbP(64, eA), [jx, jy] = orbP(330, jA);
  s += `<ellipse cx="${JSUN[0]}" cy="${JSUN[1]}" rx="330" ry="132" fill="none" stroke="#f4c76b" stroke-width="2" stroke-dasharray="8 10" opacity=".45"/><ellipse cx="${JSUN[0]}" cy="${JSUN[1]}" rx="64" ry="25.6" fill="none" stroke="#9fd0ff" stroke-width="2" opacity=".5"/>`;
  s += sun3(JSUN[0], JSUN[1], .95);
  const er = 13; s += `<image href="${EICO[0]}" x="${q1(ex - er)}" y="${q1(ey - er)}" width="${2 * er}" height="${2 * er}"/>` + QL(ex + 10, ey + 52, 'الأرض', 1, '#9fd0ff', 24);
  // the planet is gone (ghost), but its last light is still on the way
  s += `<circle cx="${q1(jx)}" cy="${q1(jy)}" r="20" fill="none" stroke="#f4c76b" stroke-width="2.5" stroke-dasharray="6 6" opacity=".8"/>` + QL(jx + 10, jy - 34, 'كان هنا', 1, '#f4c76b', 22);
  const p0 = WS(2, 5) - .2, p1 = WS(2, 12) + .3, u = clamp((t - p0) / (p1 - p0)), px = lerp(jx, ex, u), py = lerp(jy, ey, u);
  if (t > st + .2) { s += `<path d="M${q1(jx)},${q1(jy)} L${q1(px)},${q1(py)}" stroke="#ffe6a8" stroke-width="3" opacity=".55" stroke-dasharray="4 7"/>`;
    if (u < 1) s += `<circle cx="${q1(px)}" cy="${q1(py)}" r="34" fill="url(#jGlow)"/>${jupS(px, py, 9, .95)}${QL(px, py - 30, 'آخرُ ضوءٍ منه', ease(ramp(t, p0, p0 + .4)), '#ffe6a8', 22)}`; else s += `<circle cx="${q1(ex)}" cy="${q1(ey)}" r="${q1(30 + 30 * ramp(t, p1, p1 + .6))}" fill="url(#jGlow)" opacity="${q2(1 - ramp(t, p1, p1 + .6))}"/>`; }
  // the clock
  const ca = ease(ramp(t, WS(2, 6) - .3, WS(2, 6) + .2)), mn = Math.min(33, Math.floor(u * 33));
  if (ca > 0) s += `<g opacity="${q2(ca)}">${panel(170, 1040, 380, 150)}${clockW(250, 1115, 46, 0, mn)}${QL(430, 1100, 'من ٣٣', 1, '#fff', 30)}${QL(430, 1150, 'إلى ٥٤ دقيقة', 1, '#f4c76b', 30)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 3: one of the brightest points in the night sky goes out ----------
function sceneNightJ(t) {
  const st = S0(3) - .2, T = t - st, off = WS(3, 1) + .15, j = 1 - ramp(t, off, off + .12), lk = ease(ramp(t, st, st + .8)), sp = ease(ramp(t, off + .2, off + .8));
  const jx = 500, jy = 455;
  let sky = `<circle cx="160" cy="420" r="140" fill="url(#jMoonG)"/><path d="M160,396 A24,24 0 1,0 160,444 A19,24 0 1,1 160,396Z" fill="#eef0f6"/>` +
    Array.from({ length: 46 }, (_, i) => { const r = RS(930 + i); return `<circle cx="${q1(r() * 720)}" cy="${q1(330 + r() * 330)}" r="${q1(.7 + r() * 1.1)}" fill="#fff" opacity="${q2(.25 + .45 * r() * (.7 + .3 * Math.sin(t * 3 + i)))}"/>`; }).join('');
  if (j > 0) sky += `<g opacity="${q2(j)}"><circle cx="${jx}" cy="${jy}" r="46" fill="url(#jGlow)"/><circle cx="${jx}" cy="${jy}" r="4.2" fill="#fffbe8"/><path d="M${jx - 18},${jy} L${jx + 18},${jy} M${jx},${jy - 18} L${jx},${jy + 18}" stroke="#fff6d8" stroke-width="1.2" opacity=".5"/></g>`;
  if (t > off) sky += `<circle cx="${jx}" cy="${jy}" r="22" fill="none" stroke="#f4c76b" stroke-width="2" stroke-dasharray="5 5" opacity="${q2(.8 * sp)}"/>`;
  const lab = ease(ramp(t, st + .3, st + .7)) * (1 - ease(ramp(t, off - .1, off + .2)));
  if (lab > 0) sky += `<g opacity="${q2(lab)}"><path d="M${jx - 14},${jy - 8} L${jx - 70},${jy - 40}" stroke="#fff" stroke-width="2"/>${QL(jx - 120, jy - 46, 'المشتري', 1, '#f4c76b', 26)}</g>`;
  const top = `<g filter="url(#sfn3)">` + hero(300, 1070, Object.assign({ s: .8, face: 1, lookUp: lerp(.3, 1.3, lk), aF: [lerp(.1, -2.3, sp), lerp(.3, -2.55, sp)], aB: [-.05, .25] }, gp(2))) +
    hero(420, 1082, Object.assign({ s: .78, face: -1, lookUp: lerp(.2, 1.25, lk), aF: [.1, .3], aB: [-.05, .25] }, gp(4))) + `</g>`;
  let s = `<defs>${JDEFS()}${mulF('sfn3', .85)}</defs><g transform="translate(360,900) scale(${q2(1.02 + .012 * T)}) translate(-360,-900)">` + streetJP(t, { id: 'n3', N: .9, win: .8, dim: .22, sky: ['#070c20', '#14203e', '#2a3a5a'], skyX: sky, fc: 63, top }) + `</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 4: the moons fly off; some may leave the Solar System ----------
function sceneMoons(t) {
  const st = S0(4) - .2, T = t - st, zo = ease(ramp(t, WS(4, 8) - .2, WS(4, 10) + .4)), Z = lerp(1, .55, zo), C = [360, lerp(760, 700, zo)];
  let s = space(t) + `<defs>${JDEFS()}</defs>`;
  const P = (x, y) => [C[0] + x * Z, C[1] + y * .45 * Z];
  const oa = 1 - ease(ramp(t, st + .4, st + 2.2)), R0 = 330 / 1883;
  // fading orbits and the empty place where Jupiter was
  GAL.forEach(g => { const rr = g[3] * R0; s += `<ellipse cx="${q1(C[0])}" cy="${q1(C[1])}" rx="${q1(rr * Z)}" ry="${q1(rr * .45 * Z)}" fill="none" stroke="#9fb8e0" stroke-width="1.6" opacity="${q2(.45 * oa)}"/>`; });
  s += `<circle cx="${q1(C[0])}" cy="${q1(C[1])}" r="${q1(16 * Z)}" fill="none" stroke="#f4c76b" stroke-width="2" stroke-dasharray="4 4" opacity=".8"/>`;
  // many small moons (outer dots), drifting out
  const r = RS(404); for (let i = 0; i < 70; i++) { const an = r() * 6.283, d0 = 330 + r() * 260, v = 6 + r() * 10, d = d0 + v * T, [x, y] = P(d * Math.cos(an), d * Math.sin(an)); s += `<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(1 + r() * 1.3)}" fill="#c8c0b4" opacity="${q2(.55)}"/>`; }
  // the four big moons fly off along the tangent of their old orbits
  const ang = [.4, 2.3, 4.1, 5.6], v = 4.2;
  GAL.forEach((g, i) => { const rr = g[3] * R0, a0 = ang[i], x0 = rr * Math.cos(a0), y0 = rr * Math.sin(a0), tx = -Math.sin(a0), ty = Math.cos(a0), d = g[4] * v * T;
    const [ax, ay] = P(x0, y0), [bx, by] = P(x0 + tx * d, y0 + ty * d);
    s += `<path d="M${q1(ax)},${q1(ay)} L${q1(bx)},${q1(by)}" stroke="${g[1]}" stroke-width="2.4" opacity=".55" stroke-dasharray="7 6"/>` + galBall(i, bx, by, g[5] * lerp(2.4, 1.2, zo));
    const la = ease(ramp(t, st + .3, st + .8)) * (1 - zo); if (la > 0) s += QL(bx, by - g[5] * 2.4 - 14, g[0], la, '#fff', 24); });
  // zoom out: the Sun far away, one path leaves the screen
  if (zo > 0) { s += `<g opacity="${q2(zo)}">${sun3(90, 1180, .7)}${QL(140, 1110, 'الشمس', 1, '#ffe6a8', 22)}</g>`;
    const xa = ease(ramp(t, WS(4, 9), WS(4, 12) + .3)); s += `<g opacity="${q2(xa)}"><path d="M${q1(C[0] + 120)},${q1(C[1] - 90)} Q560,470 700,430" stroke="#f4c76b" stroke-width="4" fill="none" stroke-dasharray="10 8"/><path d="M684,420 L706,428 L690,446" stroke="#f4c76b" stroke-width="4" fill="none"/>${panel(230, 1040, 440, 72)}${QL(450, 1088, 'إلى خارجِ المجموعةِ الشمسيّة', 1, '#f4c76b', 26)}</g>`; }
  noEarth(); F.ov = ''; return s;
}
// ---------- 5: Io's volcanoes calm down ----------
function ioPlume(x, y, an, h, k, t, seed) {
  if (k <= .01) return ''; const r = RS(seed); let s = '';
  const ux = Math.cos(an), uy = Math.sin(an), px = -uy, py = ux, H = h * k;
  // ballistic fountain lines
  for (let i = 0; i < 26; i++) { const sp = (r() - .5) * 2, hh = H * (.75 + .25 * r()), w = H * (.9 + .5 * r()) * sp;
    const cx = x + ux * hh * 1.25 + px * w * .5, cy = y + uy * hh * 1.25 + py * w * .5, ex = x + px * w, ey = y + py * w;
    s += `<path d="M${q1(x)},${q1(y)} Q${q1(cx)},${q1(cy)} ${q1(ex)},${q1(ey)}" stroke="#d8e4ff" stroke-width="1.4" fill="none" opacity="${q2(.22 * k)}"/>`; }
  // the umbrella canopy and a dust haze
  s += `<path d="M${q1(x + px * H)},${q1(y + py * H)} Q${q1(x + ux * H * 1.5)},${q1(y + uy * H * 1.5)} ${q1(x - px * H)},${q1(y - py * H)}" stroke="#c8d8ff" stroke-width="${q1(6 * k + 2)}" fill="none" opacity="${q2(.35 * k)}" filter="url(#jPl)"/>`;
  s += `<ellipse cx="${q1(x + ux * H * .55)}" cy="${q1(y + uy * H * .55)}" rx="${q1(H * .7)}" ry="${q1(H * .45)}" transform="rotate(${q1(an * 57.3 + 90)},${q1(x + ux * H * .55)},${q1(y + uy * H * .55)})" fill="#b8c8f0" opacity="${q2(.16 * k)}" filter="url(#jPl)"/>`;
  s += `<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(10 + 8 * k)}" fill="url(#jLava)" opacity="${q2(.9 * k + .1 * Math.sin(t * 9))}"/>`;
  return s;
}
function sceneIo(t) {
  const st = S0(5) - .2, T = t - st, cx = 310, cy = 800, R = 230, calm = ease(ramp(t, WS(5, 7) - .1, WS(5, 9) + .6)), k = lerp(1, .18, calm);
  let s = space(t) + `<defs>${JDEFS()}</defs>`;
  // spots: dark lava lakes, red rings, white frost
  const r = RS(505); let sp = '';
  for (let i = 0; i < 46; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * R * .93, x = cx + d * Math.cos(a), y = cy + d * Math.sin(a), f = Math.sqrt(1 - (d / R) * (d / R)), rr = (4 + r() * 10) * (.5 + .5 * f), q = r();
    if (q < .45) sp += `<ellipse cx="${q1(x)}" cy="${q1(y)}" rx="${q1(rr)}" ry="${q1(rr * (.5 + .5 * f))}" transform="rotate(${q1(a * 57.3)},${q1(x)},${q1(y)})" fill="#2a1a10" opacity=".75"/>` + (q < .2 ? `<ellipse cx="${q1(x)}" cy="${q1(y)}" rx="${q1(rr * .5)}" ry="${q1(rr * .35)}" fill="#ff7a2a" opacity="${q2(.85 * k)}"/>` : '');
    else if (q < .53) sp += `<ellipse cx="${q1(x)}" cy="${q1(y)}" rx="${q1(rr * 3.2)}" ry="${q1(rr * 3.2 * (.4 + .6 * f))}" transform="rotate(${q1(a * 57.3)},${q1(x)},${q1(y)})" fill="none" stroke="#b8482a" stroke-width="${q1(3 + rr * .4)}" opacity=".42" filter="url(#blur2)"/>`;
    else sp += `<ellipse cx="${q1(x)}" cy="${q1(y)}" rx="${q1(rr * 2.4)}" ry="${q1(rr * 1.6)}" fill="#f4f0e0" opacity=".38" filter="url(#blur2)"/>`; }
  s += ballS('io5', cx, cy, R, '#ecd472', '#c08a32', { seed: 21, f: .018, sc: 4, k1: 1.3, extra: sp });
  // two plumes on the limb (Pele-like and Tvashtar-like)
  s += ioPlume(cx + R * Math.cos(-2.2), cy + R * Math.sin(-2.2), -2.2, 70, k, t, 51) + ioPlume(cx + R * Math.cos(-.55), cy + R * Math.sin(-.55), -.55, 52, k, t, 53);
  // the old squeeze: Jupiter's ghost and the tidal arrows
  const qa = ease(ramp(t, WS(5, 9) - .2, WS(5, 9) + .3));
  if (qa > 0) { const pu = .5 + .5 * Math.sin(t * 5);
    s += `<g opacity="${q2(qa)}"><circle cx="-560" cy="${cy}" r="700" fill="none" stroke="#f4c76b" stroke-width="3" stroke-dasharray="14 12" opacity=".6"/>${QL(70, cy - 330, 'المشتري', 1, '#f4c76b', 24)}` +
      `<ellipse cx="${cx}" cy="${cy}" rx="${q1(R * (1.04 + .03 * pu))}" ry="${q1(R * (.98 - .02 * pu))}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 6" opacity=".7"/>` +
      [[cx - R - 50, cy, 1], [cx + R + 50, cy, -1]].map(([x, y, d]) => `<path d="M${q1(x + d * 40)},${y} L${q1(x)},${y}" stroke="#fff" stroke-width="4"/><path d="M${q1(x + d * 12)},${y - 12} L${q1(x)},${y} L${q1(x + d * 12)},${y + 12}" stroke="#fff" stroke-width="4" fill="none"/>`).join('').replace(/NaN/g, '0') +
      [[cx, cy - R - 30, 1], [cx, cy + R + 30, -1]].map(([x, y, d]) => `<path d="M${x},${q1(y - d * 40)} L${x},${q1(y)}" stroke="#fff" stroke-width="4"/><path d="M${x - 12},${q1(y - d * 12)} L${x},${q1(y)} L${x + 12},${q1(y - d * 12)}" stroke="#fff" stroke-width="4" fill="none"/>`).join('') + `</g>`; }
  const la = ease(ramp(t, WS(5, 1), WS(5, 2) + .2));
  if (la > 0) s += `<g opacity="${q2(la * (1 - qa))}">${panel(200, 1100, 200, 60)}${QL(300, 1141, 'القمر آيو', 1, '#ecd472', 28)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 6: Europa's ocean under the ice starts freezing ----------
function sceneEuropa(t) {
  const st = S0(6) - .2, T = t - st, cx = 300, cy = 800, R = 250, fz = ease(ramp(t, WS(6, 5), S0(7) - .3)), iceIn = lerp(.93, .855, fz);
  let s = space(t) + `<defs>${JDEFS()}</defs>`;
  // lineae: long reddish-brown cracks across the icy face
  const r = RS(606); let ln = '';
  for (let i = 0; i < 26; i++) { const a = r() * 3.14, d = (r() - .5) * 1.8 * R, x0 = cx + d * Math.cos(a + 1.57) - R * Math.cos(a), y0 = cy + d * Math.sin(a + 1.57) - R * Math.sin(a), x1 = x0 + 2 * R * Math.cos(a), y1 = y0 + 2 * R * Math.sin(a), bw = (r() - .5) * 120;
    ln += `<path d="M${q1(x0)},${q1(y0)} Q${q1((x0 + x1) / 2 + bw)},${q1((y0 + y1) / 2 - bw * .5)} ${q1(x1)},${q1(y1)}" stroke="#9a5a3a" stroke-width="${q1(1.4 + r() * 2.6)}" fill="none" opacity="${q2(.25 + r() * .35)}"/>`; }
  ln += `<ellipse cx="${cx - 80}" cy="${cy + 60}" rx="90" ry="60" fill="#a8785a" opacity=".22" filter="url(#blur9)"/>`;
  s += ballS('eu6', cx, cy, R, '#f2ece2', '#c8b4a0', { seed: 31, f: .02, sc: 2, k1: 1.25, extra: ln });
  // a cut into it: ice shell, ocean, rock, metal core (thickness not to scale)
  const ca = ease(ramp(t, st + .3, st + 1)), a0 = -.62, a1 = a0 + 1.15 * ca;
  s += cutaway('eu', cx, cy, R, a0, a1, [[0, '#a87a5a'], [.34, '#8a5e42'], [.35, '#6a5446'], [.8, '#4e4038'], [.805, '#1a4e8a'], [iceIn - .005, '#2a6ab0'], [iceIn, '#d8e6f2'], [1, '#f6f8fc']], [], t);
  const mid = (a0 + a1) / 2, lbA = ease(ramp(t, st + .9, st + 1.3));
  if (lbA > 0) { const pt = f => [cx + R * f * Math.cos(mid), cy + R * f * Math.sin(mid)], [ix, iy] = pt((1 + iceIn) / 2), [ox, oy] = pt((.805 + iceIn) / 2);
    s += tag(ix, iy, 640, 735, 'جليد', lbA, '#eef4ff', 26) + tag(ox, oy, 640, 905, 'محيط', lbA * (1 - .5 * fz), '#7ab8ff', 26); }
  // frost creeping into the ocean
  if (fz > 0) { const rr = RS(607); let fr = ''; for (let i = 0; i < 40; i++) { const an = a0 + rr() * (a1 - a0), f = iceIn - rr() * .02, x = cx + R * f * Math.cos(an), y = cy + R * f * Math.sin(an);
      fr += `<path d="M${q1(x)},${q1(y)} l${q1(-6 * Math.cos(an))},${q1(-6 * Math.sin(an))}" stroke="#eef6ff" stroke-width="2" opacity="${q2(.7 * fz)}"/>`; } s += fr; }
  const la = ease(ramp(t, WS(6, 1), WS(6, 2) + .2));
  if (la > 0) s += `<g opacity="${q2(la)}">${panel(180, 1100, 240, 60)}${QL(300, 1141, 'القمر أوروبا', 1, '#eef4ff', 28)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 7: on Earth: nothing; its pull is at least 80 times weaker than the Moon's ----------
function sceneEarthOK(t) {
  const st = S0(7) - .2, T = t - st;
  const L = [[1050, hero(690 - 32 * T, 1050, Object.assign({ s: .8, face: -1, walk: T * 2.2, amp: .42 }, gp(1)))], [1085, hero(10 + 34 * T, 1085, Object.assign({ s: .84, face: 1, walk: T * 2.2 + 1.3, amp: .42 }, gp(6)))]];
  let s = `<defs>${JDEFS()}</defs><g transform="translate(360,1060) scale(${q2(1.03 + .008 * T)}) translate(-360,-1060)">` + streetJP(t, { id: 'd7', fc: 71, top: L.sort((a, b) => a[0] - b[0]).map(p => p[1]).join('') + car(lerp(820, -140, clamp(T / 5)), 1210, .82, '#2e5a8a', -1) }) + `</g>`;
  const ba = ease(ramp(t, WS(7, 5) - .3, WS(7, 5) + .2)), g = ease(ramp(t, WS(7, 7), WS(7, 10) + .3));
  if (ba > 0) s += `<g opacity="${q2(ba)}">${panel(40, 400, 640, 236)}${QL(360, 440, 'قوّةُ الجذبِ على الأرض', 1, '#cfd8e8', 24)}` +
    `<rect x="${q1(530 - 440 * g)}" y="462" width="${q1(440 * g)}" height="40" rx="10" fill="#c8d0dc"/>${QL(660, 492, 'القمر', 1, '#fff', 26, 'start')}` +
    `<rect x="${q1(530 - 5.5 * g)}" y="524" width="${q1(5.5 * g)}" height="40" rx="2" fill="#c8955e"/>${QL(660, 554, 'المشتري', 1, '#f4c76b', 26, 'start')}${QL(360, 612, 'أضعفُ ٨٠ مرّةً على الأقل', g, '#f4c76b', 26)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 8a: Jupiter swallowed comets or threw them away ----------
function sceneComets(t) {
  const st = S0(8) - .2, T = t - st, c = [360, 760];
  let s = space(t) + `<defs>${JDEFS()}</defs>` + sun3(-40, 1300, .8);
  s += `<circle cx="${c[0]}" cy="${c[1]}" r="140" fill="none" stroke="#f4c76b" stroke-width="1.5" stroke-dasharray="4 8" opacity=".35"/>` + jupS(c[0], c[1], 92);
  // comet A falls in, comet B is flung away
  const ua = clamp((t - st - .2) / (WS(8, 4) + .3 - st)), A0 = [700, 380], ax = lerp(A0[0], c[0] + 62, Math.pow(ua, 1.3)), ay = lerp(A0[1], c[1] - 62, Math.pow(ua, 1.1));
  if (ua < 1) s += `<path d="M${A0[0]},${A0[1]} L${q1(ax)},${q1(ay)}" stroke="#cfe8ff" stroke-width="2" stroke-dasharray="6 8" opacity=".5"/>` + comet(ax, ay, -40, 1300, 1.15);
  const fa = ramp(t, WS(8, 4) + .3, WS(8, 4) + 1.3); if (fa > 0 && fa < 1) s += `<circle cx="${c[0] + 62}" cy="${c[1] - 62}" r="${q1(24 + 70 * fa)}" fill="url(#jFlash)" opacity="${q2(1 - fa)}"/>`;
  const ub = clamp((t - WS(8, 5) + .3) / 2.6), pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, th = lerp(-2.6, 1.9, u), rr = 230 / (1 + .9 * Math.cos(th - (-.35))); pts.push([c[0] + rr * Math.cos(th), c[1] + rr * Math.sin(th)]); }
  if (ub > 0) { const n = Math.max(1, Math.floor(ub * 40)), p = pts[n]; s += `<path d="M${pts.slice(0, n + 1).map(q => q1(q[0]) + ',' + q1(q[1])).join(' L')}" stroke="#cfe8ff" stroke-width="2" stroke-dasharray="6 8" fill="none" opacity=".5"/>` + comet(p[0], p[1], -40, 1300, 1.05); }
  const l1 = ease(ramp(t, WS(8, 3) - .2, WS(8, 3) + .2)), l2 = ease(ramp(t, WS(8, 6) - .2, WS(8, 6) + .2));
  s += `<g opacity="${q2(l1)}">${panel(430, 560, 230, 56)}${QL(545, 598, 'يبتلعُها', 1, '#fff', 26)}</g><g opacity="${q2(l2)}">${panel(60, 1040, 230, 56)}${QL(175, 1078, 'أو يطردُها', 1, '#fff', 26)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 8b: Shoemaker-Levy 9, July 1994 ----------
function sceneSL9(t) {
  const st = WS(8, 7) - .3, T = t - st, cx = 360, cy = 760, R = 300;
  jup3(cx, cy, R, ease(ramp(t, st, st + .4)), .88);
  let ov = `<defs>${JPQD}</defs>`;
  // the train of fragments ("a string of pearls") comes in from the upper right; each one hits further along the southern band
  const n = 8, dx = .82, dy = -.57, spd = 300, HIT = i => [cx + R * (.62 - .11 * i), cy + R * .56 + 3 * Math.sin(i * 1.7)], TH = i => st + .5 + i * .45;
  for (let i = 0; i < n; i++) { const [hx, hy] = HIT(i), d = (TH(i) - t) * spd;
    if (d > 0) { if (d < 900) ov += comet(hx + dx * d, hy + dy * d, hx + dx * 3000, hy + dy * 3000, .5); }
    else { const k = ramp(t, TH(i), TH(i) + 1.1); if (k < 1) ov += `<circle cx="${q1(hx)}" cy="${q1(hy - 10 * k)}" r="${q1(16 + 46 * k)}" fill="url(#jFlash)" opacity="${q2(1 - k)}"/>`; } }
  // dark scars left by each impact (the biggest about the size of the Earth)
  const SZ = [.8, 1.0, .6, .9, .7, 1.0, .55, .75];
  for (let i = 0; i < n; i++) { const a = ease(ramp(t, TH(i) + .2, TH(i) + 1.0)); if (a <= 0) continue; const [hx, hy] = HIT(i), u = (hx - cx) / R, f = Math.sqrt(Math.max(.08, 1 - u * u - .31)), w = 27 * SZ[i];
    ov += `<ellipse cx="${q1(hx)}" cy="${q1(hy)}" rx="${q1(w * f * 1.5)}" ry="${q1(w * .62)}" fill="#3a2418" opacity="${q2(.5 * a)}" filter="url(#blur2)"/><ellipse cx="${q1(hx)}" cy="${q1(hy)}" rx="${q1(w * f * .8)}" ry="${q1(w * .4)}" fill="#160c08" opacity="${q2(.75 * a)}"/>`; }
  const ea = ease(ramp(t, WS(8, 15) - .3, WS(8, 15) + .2)), er = R / 11.2 * 1.0;
  if (ea > 0) { const [bx, by] = HIT(5); ov += `<g opacity="${q2(ea)}"><path d="M${q1(bx)},${q1(by + 20)} L${q1(bx + 60)},${q1(cy + R + 40)}" stroke="#fff" stroke-width="2" stroke-dasharray="5 5"/><image href="${EICO[1]}" x="${q1(bx + 60 - er)}" y="${q1(cy + R + 40)}" width="${q1(2 * er)}" height="${q1(2 * er)}"/>${panel(70, 1150, 580, 64)}${QL(360, 1193, 'أثرُ الاصطدامِ بحجمِ الأرضِ تقريباً', 1, '#fff', 26)}</g>`; }
  F.ov = ov; return space(t);
}
// ---------- 9: over hundreds of thousands of years the ice-age cycles change ----------
function sceneOrbJ(t) {
  const st = S0(9) - .2, T = t - st, c = [360, 700], tug = ease(ramp(t, WS(9, 8) - .2, WS(9, 8) + .3));
  let s = space(t) + `<defs>${JDEFS()}</defs>`;
  const e = .28 + .2 * Math.sin(T * 1.6) * (.4 + .6 * tug), A = 200, B = A * Math.sqrt(1 - e * e), ox = c[0] - A * e;
  s += `<ellipse cx="${q1(ox)}" cy="${c[1]}" rx="${A}" ry="${q1(B)}" fill="none" stroke="#9fd0ff" stroke-width="3" opacity=".7"/>` + sun3(c[0], c[1], .85);
  const th = T * 1.1, ex = ox + A * Math.cos(th), ey = c[1] + B * Math.sin(th), er = 15;
  s += `<image href="${EICO[0]}" x="${q1(ex - er)}" y="${q1(ey - er)}" width="${2 * er}" height="${2 * er}"/>`;
  // Jupiter's ghost far out, pulling
  const jx = 640, jy = 430;
  s += jupS(jx, jy, 26, .55) + `<circle cx="${jx}" cy="${jy}" r="30" fill="none" stroke="#f4c76b" stroke-width="2" stroke-dasharray="5 5"/>`;
  if (tug > 0) s += `<g opacity="${q2(tug)}"><path d="M${q1(ox + A * .9)},${q1(c[1] - B * .5)} L${jx - 40},${jy + 24}" stroke="#f4c76b" stroke-width="4" stroke-dasharray="10 8"/><path d="M${jx - 58},${jy + 22} L${jx - 38},${jy + 25} L${jx - 48},${jy + 42}" stroke="#f4c76b" stroke-width="4" fill="none"/>${QL(500, 400, 'يمطُّ المدار', 1, '#f4c76b', 26)}</g>`;
  s += QL(360, 960, 'الشكلُ مُبالَغٌ فيه للتوضيح', .7, '#cfd8e8', 20);
  // the ice-age curve (last 800,000 years) and a question mark for the future
  const ga = ease(ramp(t, WS(9, 4) - .3, WS(9, 4) + .2)), gd = ease(ramp(t, WS(9, 4), WS(9, 7) + .4));
  if (ga > 0) { let d = ''; for (let i = 0; i <= 160; i++) { const u = i / 160 * gd, x = 70 + u * 470, ph = pmod(u * 8, 1), am = 46 + 18 * Math.sin(u * 23 + 1), y = 1180 - (ph < .88 ? am * (1 - ph / .88) : am * (ph - .88) / .12) - 7 * Math.sin(u * 50) - 4 * Math.sin(u * 131); d += (i ? ' L' : 'M') + q1(x) + ',' + q1(y); }
    s += `<g opacity="${q2(ga)}">${panel(40, 1000, 640, 250)}${QL(360, 1040, 'العصورُ الجليديّة: آخرُ ٨٠٠ ألفِ سنة', 1, '#cfd8e8', 24)}${gd > .02 ? `<path d="${d}" stroke="#7ab8ff" stroke-width="3.5" fill="none"/>` : ''}<path d="M548,1080 L548,1228" stroke="#fff" stroke-width="2" stroke-dasharray="5 5"/>${QL(548, 1232, 'اليوم', 1, '#fff', 20)}${QL(610, 1170, '؟', gd, '#f4c76b', 64)}</g>`; }
  noEarth(); F.ov = ''; return s;
}
// ---------- 10: the twist: a shield, or a thrower of rocks? ----------
function sceneTwist(t) {
  const st = S0(10) - .2, T = t - st, c = [360, 760];
  let s = space(t) + `<defs>${JDEFS()}</defs>`;
  const P = (rx, an) => [c[0] + rx * Math.cos(an), c[1] + rx * .5 * Math.sin(an)];
  [[80, '#9fd0ff'], [120, '#e07a5a'], [330, '#f4c76b']].forEach(([rx, col]) => { s += `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${rx}" ry="${q1(rx * .5)}" fill="none" stroke="${col}" stroke-width="1.6" opacity=".4"/>`; });
  // the asteroid belt
  const r = RS(1010); for (let i = 0; i < 260; i++) { const an = r() * 6.283 + T * .03, rx = 165 + r() * 95, [x, y] = P(rx, an); s += `<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(.8 + r() * 1.6)}" fill="#a89a88" opacity="${q2(.45 + .4 * r())}"/>`; }
  s += sun3(c[0], c[1], .8);
  const [ex, ey] = P(80, 1.2), [jx, jy] = P(330, -2.4), er = 14;
  s += `<image href="${EICO[0]}" x="${q1(ex - er)}" y="${q1(ey - er)}" width="${2 * er}" height="${2 * er}"/>` + jupS(jx, jy, 40);
  // shield: a comet captured; thrower: a belt rock sent inward toward the Earth
  const sa = ease(ramp(t, WS(10, 9) - .3, WS(10, 9) + .2)), u1 = clamp((t - WS(10, 9) + .3) / 1.4);
  if (sa > 0) { const cx0 = 680, cy0 = 470, x = lerp(cx0, jx - 10, u1), y = lerp(cy0, jy - 10, u1); if (u1 < 1) s += comet(x, y, c[0], c[1], .55); else s += `<circle cx="${jx}" cy="${jy}" r="${q1(30 + 30 * ramp(t, WS(10, 9) + 1.1, WS(10, 9) + 1.8))}" fill="url(#jFlash)" opacity="${q2(1 - ramp(t, WS(10, 9) + 1.1, WS(10, 9) + 1.8))}"/>`;
    s += `<g opacity="${q2(sa)}">${panel(jx - 90, jy - 128, 180, 60)}${QL(jx, jy - 87, 'درعٌ؟', 1, '#9fd0ff', 30)}</g>`; }
  const ta = ease(ramp(t, WS(10, 11) - .3, WS(10, 11) + .2)), u2 = clamp((t - WS(10, 11) + .2) / 1.6);
  if (ta > 0) { const [bx, by] = P(215, -1.2), x = lerp(bx, ex, u2), y = lerp(by, ey, u2);
    s += `<path d="M${q1(bx)},${q1(by)} L${q1(x)},${q1(y)}" stroke="#ff6a4a" stroke-width="3.5" stroke-dasharray="8 6"/><circle cx="${q1(x)}" cy="${q1(y)}" r="6" fill="#8a7a6a" stroke="#ffb08a" stroke-width="1.5"/>` +
      `<g opacity="${q2(ta)}">${panel(ex - 140, ey + 50, 280, 60)}${QL(ex, ey + 91, 'أم يرمي الصخور؟', 1, '#ff8a6a', 30)}</g>`; }
  noEarth(); F.ov = ''; return s;
}
// ---------- 11: end ----------
function sceneEarth(t) {
  const q = ease(ramp(t, WS(11, 0) - .2, WS(11, 0) + .6)), b = Math.abs(Math.sin(t * 3)) * 6;
  glE(t, { d: 9.6, el: .3, lon: 40 + (t - S0(11)) * 3, clouds: .45, lights: .4, tg: [0, .64, 0] });
  F.ov = `<g opacity="${q}"><text x="360" y="440" text-anchor="middle" font-family="Amiri" font-weight="700" font-size="190" fill="#f4c76b" style="filter:drop-shadow(0 6px 20px rgba(0,0,0,.7))">؟</text></g>` +
    `<g opacity="${ramp(t, WS(11, 4) - .3, WS(11, 4) + .1)}" transform="translate(360,${1100 - b})"><rect x="-120" y="-34" width="240" height="68" rx="16" fill="#e53935"/><text x="0" y="14" text-anchor="middle" font-family="Noto Naskh Arabic" font-weight="700" font-size="34" fill="#fff">اشترك</text></g>`;
  return space(t);
}
const SCENES = [{ s: 0, f: sceneHook }, { s: S0(1) - .2, f: sceneSize }, { s: S0(2) - .2, f: sceneLight }, { s: S0(3) - .2, f: sceneNightJ }, { s: S0(4) - .2, f: sceneMoons },
  { s: S0(5) - .2, f: sceneIo }, { s: S0(6) - .2, f: sceneEuropa }, { s: S0(7) - .2, f: sceneEarthOK }, { s: S0(8) - .2, f: sceneComets }, { s: WS(8, 7) - .3, f: sceneSL9 },
  { s: S0(9) - .2, f: sceneOrbJ }, { s: S0(10) - .2, f: sceneTwist }, { s: S0(11) - .2, f: sceneEarth }];
const NOKB = new Set([sceneHook, sceneSize, sceneLight, sceneMoons, sceneIo, sceneEuropa, sceneComets, sceneSL9, sceneOrbJ, sceneTwist]);
const XF = .5;
const TLI = [['الضوء', S0(2)], ['الأقمار', S0(4)], ['آيو', S0(5)], ['أوروبا', S0(6)]];
const LIST_ON = new Set([sceneIo, sceneEuropa]);
const CHIPS = [
  ['c0', 'اختفى فجأة!', 360, 330, 'red big', WS(0, 5), S0(1) - .3],
  ['c1', 'أكبرُ كوكب', 360, 330, 'big', WS(1, 0), WS(1, 3) - .2],
  ['c1b', 'أثقلُ ×٢٫٥', 360, 330, 'red big', WS(1, 9), S0(2) - .3],
  ['c2', 'أكثرُ من نصفِ ساعة', 360, 330, 'big', WS(2, 7), S0(3) - .3],
  ['c3', 'انطفأتْ نقطةٌ لامعة', 360, 330, 'big', WS(3, 2), S0(4) - .3],
  ['c4', '+٩٠ قمراً', 360, 330, 'big', WS(4, 3), WS(4, 8) - .2],
  ['c5', 'أنشطُ براكين', 360, 330, 'red big', WS(5, 3), WS(5, 7) - .2],
  ['c5b', 'تهدأُ ببطء', 360, 330, 'big', WS(5, 7), S0(6) - .3],
  ['c6', 'محيطٌ تحتَ الجليد', 360, 330, 'big', WS(6, 3), S0(7) - .3],
  ['c7', 'لن نشعرَ بشيء', 360, 330, 'big', WS(7, 2), WS(7, 5) - .3],
  ['c8', 'شوميكر–ليفي ٩ • ١٩٩٤', 360, 330, 'red big', WS(8, 9), S0(9) - .3],
  ['c9', 'العصورُ الجليديّة', 360, 330, 'big', WS(9, 5), S0(10) - .3],
  ['c10', 'سؤالٌ بلا جواب', 360, 330, 'red big', WS(10, 1), S0(11) - .3],
  ['c11', '@MadhaLawLab', 360, 1200, 'dark', WS(11, 4) - .3, 999]];
$('ui').innerHTML = `<div class="list" id="tl" style="height:260px"><div class="hd">ما يتغيّر</div><div class="rail"></div><div class="fill" id="tlf"></div>` +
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
