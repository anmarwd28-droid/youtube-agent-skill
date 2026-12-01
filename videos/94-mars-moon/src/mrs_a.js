// ===================== #94 "what if Mars took the Moon's place?" — scenes =====================
// 3D: gl3d_mrs.js = gl3d_jup.js + `mars` (0..1) in the moon slot: Moon texture → Mars texture (tex/mars_dry.jpg) with a thin dusty limb.
// the house space background, with the faint violet nebula as a radial gradient (the blurred circle showed a hard edge)
function space(t, top = '#070a1f', bot = '#0b0f2b') {
  return `<defs><linearGradient id="spg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient><radialGradient id="nebG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#4b2fa8" stop-opacity=".16"/><stop offset=".55" stop-color="#4b2fa8" stop-opacity=".07"/><stop offset="1" stop-color="#4b2fa8" stop-opacity="0"/></radialGradient></defs>` +
    `<rect width="720" height="1280" fill="url(#spg)"/>` + stars(1, t) + `<circle cx="600" cy="300" r="420" fill="url(#nebG)"/>`;
}
const MRD = `<radialGradient id="mGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb07a" stop-opacity=".55"/><stop offset=".4" stop-color="#ff8a50" stop-opacity=".18"/><stop offset="1" stop-color="#ff7040" stop-opacity="0"/></radialGradient>
<radialGradient id="moonGl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#eef2ff" stop-opacity=".45"/><stop offset=".4" stop-color="#c8d4f0" stop-opacity=".14"/><stop offset="1" stop-color="#9ab0e0" stop-opacity="0"/></radialGradient>
<radialGradient id="mFl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".35" stop-color="#ffd0a8" stop-opacity=".35"/><stop offset="1" stop-color="#ff9a60" stop-opacity="0"/></radialGradient>
<radialGradient id="mRimE" cx=".5" cy=".5" r=".5"><stop offset=".9" stop-color="#ff9a5a" stop-opacity="0"/><stop offset=".965" stop-color="#ffb07a" stop-opacity=".75"/><stop offset="1" stop-color="#ff8a4a" stop-opacity="0"/></radialGradient>
<radialGradient id="corG" cx=".5" cy=".5" r=".5"><stop offset=".3" stop-color="#f4f0ff" stop-opacity=".55"/><stop offset=".55" stop-color="#d8dcff" stop-opacity=".18"/><stop offset="1" stop-color="#c8d0ff" stop-opacity="0"/></radialGradient>
<radialGradient id="pob" cx=".35" cy=".32" r=".75"><stop offset="0" stop-color="#9a8a7a"/><stop offset=".6" stop-color="#5a4e44"/><stop offset="1" stop-color="#2a221c"/></radialGradient>
<linearGradient id="wtr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a98a0" stop-opacity=".78"/><stop offset=".3" stop-color="#3e6e7a" stop-opacity=".86"/><stop offset="1" stop-color="#1e3e4a" stop-opacity=".95"/></linearGradient>
<linearGradient id="pilG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a5a26"/><stop offset=".45" stop-color="#e8d4a0"/><stop offset="1" stop-color="#6a4a1e"/></linearGradient>
<linearGradient id="beamG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8d4a0"/><stop offset="1" stop-color="#9a7a3a"/></linearGradient>
<linearGradient id="rkG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff9a3a" stop-opacity="0"/><stop offset="1" stop-color="#ffe0a0" stop-opacity=".95"/></linearGradient>`;
const MDF = () => `${JDEFS()}${MRD}`;
// a drawn Mars (for skies and diagrams): lit rock texture clipped to a disc, dark regions, a polar cap, sphere shading
function marsS(id, x, y, r, a = 1, o = {}) {
  if (a <= 0) return '';
  const rr = RS(o.seed || 7); let ex = '';
  [[-.25, .15, .42, .16, -.3], [.3, -.12, .26, .13, .4], [.05, .45, .5, .12, .1], [-.45, -.35, .22, .1, .7]].forEach(([dx, dy, w, h, an]) => { ex += `<ellipse cx="${q1(x + dx * r)}" cy="${q1(y + dy * r)}" rx="${q1(w * r)}" ry="${q1(h * r)}" transform="rotate(${q1(an * 57.3)},${q1(x + dx * r)},${q1(y + dy * r)})" fill="#5a2a18" opacity="${q2(.42 + .1 * rr())}" filter="url(#blur2)"/>`; });
  ex += `<ellipse cx="${q1(x - r * .08)}" cy="${q1(y - r * .9)}" rx="${q1(r * .34)}" ry="${q1(r * .14)}" fill="#fff6ee" opacity=".85" filter="url(#blur2)"/>`;
  return `<g opacity="${q2(a)}">${o.glow ? `<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(r * 2.4)}" fill="url(#mGlow)" opacity="${q2(o.glow)}"/>` : ''}` + ballS(id, x, y, r, '#e39a62', '#a85428', { seed: o.seed || 7, f: Math.min(.06, 1.5 / r), sc: 1.6, k1: 1.18, extra: ex }) + `</g>`;
}
// a drawn grey Moon (diagrams)
const moonS = (id, x, y, r, a = 1) => a <= 0 ? '' : `<g opacity="${q2(a)}">` + ballS(id, x, y, r, '#d8d8d4', '#8a8a86', { seed: 17, f: Math.min(.14, 4 / r), sc: 3, k1: 1.25, extra: `<ellipse cx="${q1(x - r * .25)}" cy="${q1(y - r * .2)}" rx="${q1(r * .3)}" ry="${q1(r * .22)}" fill="#6a6a6a" opacity=".35" filter="url(#blur2)"/><ellipse cx="${q1(x + r * .2)}" cy="${q1(y + r * .25)}" rx="${q1(r * .22)}" ry="${q1(r * .16)}" fill="#6a6a6a" opacity=".3" filter="url(#blur2)"/>` }) + `</g>`;
// the 3D moon slot at screen (x, y), radius rpx, depth z along the view (needs F.w from glE/gW)
function body3(x, y, rpx, z, o = {}) {
  const c = F.w.cam, p = camPt(c, x, y, z), r = rpx * z / fpx(c);
  F.w.moon = { pos: p, r, L: F.w.L, shC: NOFAR, shR: .001, rot: o.rot || 0, mars: o.mars ?? 1, jup: 0, ex: 0 };
}
// the 3D Mars alone (space close-up)
function mars3(x, y, r, rot, L = [-.62, .38, .68]) {
  const cam = { pos: [0, 0, 10], look: [0, 0, 0], fov: 30 };
  F.w = { set: 'space', cam, L, disc: null, moon: { pos: [(x - 360) * JWZ, -(y - 640) * JWZ, 0], r: r * JWZ, L, shC: NOFAR, shR: .001, rot, mars: 1, jup: 0, ex: 0 } };
  F.earth = null; F.moon = null; F.sun = null;
}
// overlay-safe ring (no filters: F.ov sits over the 3D layer)
const ringO = (x, y, p, R0, R1, col) => p > 0 && p < 1 ? `<circle cx="${x}" cy="${y}" r="${q1(R0 + p * R1)}" fill="none" stroke="${col}" stroke-width="${q1(8 * (1 - p) + 2)}" opacity="${q2(.6 * (1 - p))}"/>` : '';
const lookers = (t, k, o = {}) => hero(o.x1 ?? 250, 1075, Object.assign({ s: .8, face: 1, lookUp: lerp(.2, 1.25, k), aF: [lerp(.1, -2.3, o.pt ?? 0), lerp(.3, -2.55, o.pt ?? 0)], aB: [-.05, .25] }, gp(o.g1 ?? 3))) +
  hero(o.x2 ?? 400, 1088, Object.assign({ s: .78, face: -1, lookUp: lerp(.2, 1.2, k), aF: [.1, .3], aB: [-.05, .25] }, gp(o.g2 ?? 5))) + (o.third ? hero(560, 1080, Object.assign({ s: .79, face: -1, lookUp: lerp(.2, 1.1, k) }, gp(1))) : '');
const starsSky = (t, a, seed = 940, n = 50, y0 = 320, h = 360) => a <= 0 ? '' : Array.from({ length: n }, (_, i) => { const r = RS(seed + i); return `<circle cx="${q1(r() * 720)}" cy="${q1(y0 + r() * h)}" r="${q1(.7 + r() * 1.1)}" fill="#fff" opacity="${q2(a * (.25 + .45 * r() * (.7 + .3 * Math.sin(t * 3 + i))))}"/>`; }).join('');

// ---------- 0: hook: the Moon beside the Earth turns into Mars ----------
function sceneHook(t) {
  const G = glE(t, { d: 8.4, el: .22, lon: 20 + t * 4, clouds: .45, lights: .35, tg: [0, 1.15, 0], off: -.75 });
  const tm = WS(0, 3) - .15, m = ease(ramp(t, tm, tm + .55)), S = 1 + .02 * t, mx = 525, my = 505;
  body3(mx, my, lerp(48, 93, m) * S, 30, { mars: m, rot: 1.1 + t * .03 });
  let ov = `<defs>${MRD}</defs>`;
  if (m > 0 && m < 1) ov += `<circle cx="${mx}" cy="${my}" r="${q1(93 * (1 + .5 * m))}" fill="url(#mFl)" opacity="${q2(.8 * Math.sin(Math.PI * m))}"/>`;
  ov += ringO(mx, my, ramp(t, tm + .2, tm + 1.3), 94, 150, '#ffb07a');
  if (t > tm + .5) ov += `<circle cx="${mx}" cy="${my}" r="${q1(48 * S)}" fill="none" stroke="#e8eef8" stroke-width="2.5" stroke-dasharray="9 8" opacity="${q2(.7 * ease(ramp(t, tm + .5, tm + .9)))}"/>`;
  F.ov = ov; return space(t);
}
// ---------- 1: a red disc in our sky, twice as wide as the Moon ----------
function sceneSky(t) {
  const st = S0(1) - .2, T = t - st, k = ease(ramp(t, st + .2, st + 1.2)), ca = ease(ramp(t, WS(1, 5) - .2, WS(1, 5) + .3));
  const mx = 500, my = 490, R = 66, ox = 200;
  let sky = starsSky(t, .5) + marsS('ms1', mx, my, R, 1, { glow: .9, seed: 9 });
  if (ca > 0) { const bar = (x, r, y, col) => `<path d="M${x - r},${y} L${x + r},${y}" stroke="${col}" stroke-width="3"/><path d="M${x - r},${y - 10} l0,20 M${x + r},${y - 10} l0,20" stroke="${col}" stroke-width="3"/>`;
    sky += `<g opacity="${q2(ca)}"><circle cx="${ox}" cy="${my}" r="${R / 2}" fill="none" stroke="#e8eef8" stroke-width="2.5" stroke-dasharray="7 6"/>${moonS('mn1', ox, my, R / 2 - 2, .55)}` + bar(ox, R / 2, my + R / 2 + 20, '#e8eef8') + QL(ox, my + R / 2 + 58, 'القمر', 1, '#e8eef8', 26) + bar(mx, R, my + R + 20, '#f4c76b') + QL(mx, my + R + 58, 'المريخ', 1, '#ffb07a', 26) + `</g>`; }
  const top = `<g filter="url(#sfs1)">${lookers(t, k, { pt: ease(ramp(t, WS(1, 3), WS(1, 4) + .3)) })}</g>`;
  noEarth(); F.ov = '';
  return `<defs>${MDF()}${mulF('sfs1', .6)}</defs><g transform="translate(360,900) scale(${q2(1.02 + .01 * T)}) translate(-360,-900)">` + streetMR(t, { id: 's1', N: .62, win: .55, sky: ['#141c3a', '#3a3a62', '#c0705a'], skyX: sky, fc: 85, top }) + `</g>`;
}
// ---------- 2: full Mars: five times brighter, the city turns orange ----------
function sceneGlow(t) {
  const st = S0(2) - .2, T = t - st, og = ease(ramp(t, WS(2, 9) - .3, WS(2, 11) + .3)), mx = 360, my = 462;
  const sky = starsSky(t, .45 * (1 - .5 * og), 950, 40) + marsS('ms2', mx, my, 58, 1, { glow: 1.1 + .5 * og, seed: 11 }) + `<circle cx="${mx}" cy="${my}" r="300" fill="url(#mGlow)" opacity="${q2(.35 + .4 * og)}"/>`;
  // long soft shadows of the walkers, cast away from the bright disc
  const L = [[1060, hero(120 + 30 * T, 1060, Object.assign({ s: .8, face: 1, walk: T * 2.2, amp: .42 }, gp(2)))], [1092, hero(640 - 31 * T, 1092, Object.assign({ s: .83, face: -1, walk: T * 2.2 + 1.1, amp: .42 }, gp(0)))]];
  const top = `<g filter="url(#sfs2)">${L.map(p => p[1]).join('')}</g><rect x="-20" y="-20" width="760" height="1320" fill="#ff7a30" opacity="${q2(.16 * og)}" style="mix-blend-mode:overlay"/>`;
  let s = `<defs>${MDF()}${mulF('sfs2', lerp(.88, .7, og))}</defs><g transform="translate(360,900) scale(${q2(1.02 + .01 * T)}) translate(-360,-900)">` + streetMR(t, { id: 's2', N: lerp(.9, .72, og), win: .75, sky: [mix('#08102a', '#2a1410', og), mix('#141c3a', '#5a2a1a', og), mix('#2a3050', '#a85a30', og)], skyX: sky, fc: 87, top, dim: .12 * (1 - og) }) + `</g>`;
  const ba = ease(ramp(t, WS(2, 3) - .3, WS(2, 3) + .2)), g = ease(ramp(t, WS(2, 4), WS(2, 8) + .2));
  if (ba > 0) s += `<g opacity="${q2(ba)}">${panel(60, 1090, 600, 150)}${QL(360, 1126, 'ضوءُ الليل', 1, '#cfd8e8', 22)}` +
    `<rect x="${q1(510 - 74 * g)}" y="1142" width="${q1(74 * g)}" height="32" rx="8" fill="#d8dce6"/>${QL(530, 1167, 'القمر', 1, '#fff', 24, 'end')}` +
    `<rect x="${q1(510 - 370 * g)}" y="1186" width="${q1(370 * g)}" height="32" rx="8" fill="#e8844a"/>${QL(530, 1211, 'المريخ', 1, '#ffb07a', 24, 'end')}${QL(510 - 370 * g - 10, 1211, '×٥', g, '#f4c76b', 28, 'start')}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 3: Mars is about nine times heavier: a balance ----------
function sceneMass(t) {
  const st = S0(3) - .2, T = t - st, a = ease(ramp(t, st + .1, st + .6)), tl = ease(ramp(t, WS(3, 2) - .2, WS(3, 2) + .9)) * .09, cx = 330, cy = 830, L = 205;
  let s = space(t) + `<defs>${MDF()}</defs><g opacity="${q2(a)}">`;
  const ex = Math.cos(tl) * L, ey = Math.sin(tl) * L, lx = cx - ex, ly = cy - ey, rx = cx + ex, ry = cy + ey;
  // stand and beam
  s += `<rect x="${cx - 9}" y="${cy}" width="18" height="${1150 - cy}" fill="url(#pilG)"/><path d="M${cx - 60},1172 Q${cx},1138 ${cx + 60},1172Z" fill="url(#pilG)"/><rect x="${cx - 90}" y="1168" width="180" height="14" rx="6" fill="#7a5a26"/>`;
  s += `<path d="M${q1(lx)},${q1(ly)} L${q1(rx)},${q1(ry)}" stroke="url(#beamG)" stroke-width="12" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="14" fill="#e8d4a0" stroke="#7a5a26" stroke-width="3"/>`;
  const pan = (px, py) => `<path d="M${q1(px)},${q1(py)} L${q1(px - 88)},${q1(py + 150)} M${q1(px)},${q1(py)} L${q1(px + 88)},${q1(py + 150)}" stroke="#c8b070" stroke-width="2.5"/><path d="M${q1(px - 100)},${q1(py + 150)} Q${q1(px)},${q1(py + 196)} ${q1(px + 100)},${q1(py + 150)}Z" fill="url(#beamG)" stroke="#7a5a26" stroke-width="2"/>`;
  s += pan(lx, ly) + pan(rx, ry);
  // Mars on the low (right, heavier) pan; nine Moons on the left pan
  s += marsS('ms3', rx, ry + 94, 62, 1, { seed: 13 });
  const P = [[-68, 0], [-23, 0], [22, 0], [67, 0], [-45, -40], [0, -40], [45, -40], [-22, -80], [23, -80]];
  const mn = Math.floor(clamp((t - WS(3, 4) + .2) / .5) * 9.99);
  P.forEach(([dx, dy], i) => { if (i < Math.max(1, mn)) s += moonS('mm' + i, lx + dx, ly + 128 + dy, 21, 1); });
  s += QL(rx, ry + 200, 'المريخ', 1, '#ffb07a', 26) + QL(lx, ly + 226, `${AR(Math.max(1, mn))} × القمر`, 1, '#e8eef8', 26);
  s += `</g>`;
  if (t > WS(3, 6)) s += `<g opacity="${q2(ease(ramp(t, WS(3, 6), WS(3, 6) + .3)))}">${panel(100, 1196, 460, 60)}${QL(330, 1236, 'كتلةُ المريخِ ≈ ٨٫٧ أقمار', 1, '#f4c76b', 26)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 4a: its pull on the oceans is nine times stronger ----------
function sceneTide(t) {
  const st = S0(4) - .2, T = t - st;
  const G = glE(t, { d: 13, el: .9, lon: 10 + T * 6, clouds: .4, lights: .3, tg: [.62, .25, 0], off: -.2, up: .7 });
  const cx = G.c0[0], cy = G.c0[1], R = G.R;
  body3(735, cy, 120, 30, { mars: 1, rot: 2.0 });
  const k = lerp(.035, .2, ease(ramp(t, WS(4, 3) - .2, WS(4, 5) + .4))), pu = 1 + .03 * Math.sin(t * 3);
  let ov = `<defs>${MRD}</defs>`;
  ov += `<ellipse cx="${q1(cx)}" cy="${q1(cy)}" rx="${q1(R * (1 + k) * pu)}" ry="${q1(R * (1 - k * .35))}" fill="#4aa8ff" fill-opacity=".16" stroke="#7ac4ff" stroke-width="3.5" stroke-dasharray="10 7"/>`;
  const aa = ease(ramp(t, WS(4, 0), WS(4, 0) + .4)), aw = lerp(3, 8, ease(ramp(t, WS(4, 3), WS(4, 5))));
  if (aa > 0) ov += `<g opacity="${q2(aa)}">` + [[cx + R * 1.12, 1], [cx - R * 1.12, -1]].map(([x, d]) => `<path d="M${q1(x)},${q1(cy)} L${q1(x + d * 44)},${q1(cy)}" stroke="#f4c76b" stroke-width="${q1(aw)}"/><path d="M${q1(x + d * 30)},${q1(cy - 14)} L${q1(x + d * 48)},${q1(cy)} L${q1(x + d * 30)},${q1(cy + 14)}" stroke="#f4c76b" stroke-width="${q1(aw * .8)}" fill="none"/>`).join('') + `</g>`;
  ov += `${QL(cx, cy + R + 62, k < .08 ? 'المدُّ اليوم (مُكبَّر)' : 'المدُّ مع المريخ (مُكبَّر)', ease(ramp(t, st + .3, st + .7)), '#9fd0ff', 24)}${QL(650, cy - 150, 'المريخ', ease(ramp(t, st + .3, st + .7)), '#ffb07a', 26)}`;
  ov += QL(360, 1225, 'الأبعادُ ليست بمقياسِ رسم', .75, '#cfd8e8', 20);
  F.ov = ov; return space(t);
}
// ---------- 4b: coastal streets flood twice a day ----------
function sceneFlood(t) {
  const st = WS(4, 6) - .3, T = t - st, rise = ease(ramp(t, st + .2, WS(4, 14))), lv = lerp(1300, 1088, rise);
  let w = '';
  // water: wavy surface, body, highlights and ripples around the car and the lamp posts
  let d = `M-30,${q1(lv)}`; for (let x = -30; x <= 750; x += 20) d += ` L${x},${q1(lv + 3 * Math.sin(x * .05 + t * 2.4) + 2 * Math.sin(x * .13 - t * 3.1))}`; d += ' L750,1320 L-30,1320Z';
  w += `<path d="${d}" fill="url(#wtr)"/>`;
  for (let i = 0; i < 16; i++) { const r = RS(1500 + i), y = lv + 10 + r() * (1300 - lv), x = pmod(r() * 760 + t * (14 + r() * 18), 820) - 50; if (y < 1290) w += `<path d="M${q1(x)},${q1(y)} q14,-3 28,0 t28,0" stroke="#cfe6ee" stroke-width="1.6" fill="none" opacity="${q2(.25 + .2 * r())}"/>`; }
  w += `<path d="M-30,${q1(lv)} ${Array.from({ length: 40 }, (_, i) => `L${i * 20 - 30},${q1(lv + 3 * Math.sin((i * 20 - 30) * .05 + t * 2.4) + 2 * Math.sin((i * 20 - 30) * .13 - t * 3.1))}`).join(' ')}" stroke="#eef8fa" stroke-width="2.4" fill="none" opacity=".55"/>`;
  [[60, 'lp'], [690, 'lp'], [470, 'car'], [160, 'car']].forEach(([x, k]) => { if (lv < 1250) { const rw = k === 'car' ? 140 : 18, ph = pmod(t * 1.2, 1); w += `<ellipse cx="${x}" cy="${q1(lv + 4)}" rx="${q1(rw * (1 + .4 * ph))}" ry="${q1(5 + 3 * ph)}" fill="none" stroke="#eef8fa" stroke-width="1.5" opacity="${q2(.5 * (1 - ph))}"/>`; } });
  const fg = car(470, 1166, .9, '#8a2e2a', -1) + car(160, 1166, .88, '#3a5a7a', 1) + w;
  let s = `<defs>${MDF()}${mulF('sff', .25)}</defs><g transform="translate(360,950) scale(${q2(1.03 + .008 * T)}) translate(-360,-950)">` + streetMR(t, { id: 'ff', N: .25, win: 0, sky: ['#5a7a9e', '#9ab4c8', '#d8d4c8'], skyX: cumulus(380 + t * 3, 470, 300, 51, { a: .85 }) + cumulus(110 + t * 2, 600, 220, 53, { a: .7 }) + cumulus(650 + t * 2.5, 560, 200, 57, { a: .65 }), fc: 89, fg }) + `</g>`;
  // tide chart: today vs with Mars, two high tides a day
  const ca = ease(ramp(t, st + .4, st + .9)), gd = ease(ramp(t, st + .6, WS(4, 17)));
  if (ca > 0) { let p1 = '', p2 = ''; for (let i = 0; i <= 96; i++) { const u = i / 96 * gd, x = 90 + u * 540, ph = u * 2 * 6.2832 * 24 / 24.84; p1 += (i ? ' L' : 'M') + q1(x) + ',' + q1(500 - 9 * Math.cos(ph)); p2 += (i ? ' L' : 'M') + q1(x) + ',' + q1(500 - 58 * Math.cos(ph)); }
    s += `<g opacity="${q2(ca)}">${panel(40, 396, 640, 218)}<path d="M90,500 L630,500" stroke="#fff" stroke-width="1" opacity=".3"/>${gd > .02 ? `<path d="${p1}" stroke="#cfd8e8" stroke-width="3" fill="none" opacity=".8"/><path d="${p2}" stroke="#4aa8ff" stroke-width="4" fill="none"/>` : ''}` +
      `${QL(360, 600, '٢٤ ساعة', 1, '#cfd8e8', 20)}${QL(660, 430, 'مع المريخ', 1, '#7ac4ff', 22, 'start')}${QL(660, 532, 'اليوم', 1, '#cfd8e8', 20, 'start')}</g>`; }
  noEarth(); F.ov = ''; return s;
}
// ---------- 5: the two dance around one point outside the Earth ----------
function sceneBary(t) {
  const st = S0(5) - .2, T = t - st, a = ease(ramp(t, st + .1, st + .6)), bx = 330, by = 770, RE = 46, D = 5.83 * RE, Rm = 370;
  let s = space(t) + `<defs>${MDF()}</defs>`;
  const th = .3 + T * .32, ex = bx - D * Math.cos(th), ey = by - D * .42 * Math.sin(th), mx = bx + Rm * Math.cos(th), my = by + Rm * .42 * Math.sin(th);
  s += `<g opacity="${q2(a)}"><ellipse cx="${bx}" cy="${by}" rx="${q1(D)}" ry="${q1(D * .42)}" fill="none" stroke="#9fd0ff" stroke-width="2" stroke-dasharray="7 7" opacity=".6"/><ellipse cx="${bx}" cy="${by}" rx="${Rm}" ry="${q1(Rm * .42)}" fill="none" stroke="#ffb07a" stroke-width="2" stroke-dasharray="7 7" opacity=".45"/>`;
  const pa = ease(ramp(t, WS(5, 5) - .2, WS(5, 5) + .3)), da = ease(ramp(t, WS(5, 8) - .2, WS(5, 8) + .3));
  const bodies = [[ey, `<image href="${EICO[0]}" x="${q1(ex - RE)}" y="${q1(ey - RE)}" width="${2 * RE}" height="${2 * RE}"/>` + QL(ex, ey - RE - 14, 'الأرض', 1, '#9fd0ff', 24)], [my, marsS('ms5', mx, my, 34, 1, { seed: 15 }) + QL(mx, my + 66, 'المريخ', 1, '#ffb07a', 24)]];
  bodies.sort((p, q) => p[0] - q[0]).forEach(b => { s += b[1]; });
  if (da > 0) s += `<g opacity="${q2(da)}"><path d="M${q1(ex)},${q1(ey)} L${bx},${by}" stroke="#f4c76b" stroke-width="3" stroke-dasharray="6 5"/>${QL((ex + bx) / 2, (ey + by) / 2 + 40, '٣٧ ألف كم', 1, '#f4c76b', 26)}</g>`;
  if (pa > 0) s += `<g opacity="${q2(pa)}"><circle cx="${bx}" cy="${by}" r="${q1(10 + 4 * Math.sin(t * 5))}" fill="#f4c76b"/><circle cx="${bx}" cy="${by}" r="22" fill="none" stroke="#f4c76b" stroke-width="2.5"/></g>`;
  s += `</g>`;
  if (pa > 0) s += `<g opacity="${q2(pa)}">${panel(130, 1100, 460, 120)}${QL(360, 1144, 'نقطةُ الدورانِ المشتركة', 1, '#f4c76b', 26)}${QL(360, 1190, 'مع القمرِ اليوم: داخلَ الأرض', 1, '#cfd8e8', 22)}</g>`;
  s += QL(360, 1250, 'بُعدُ المريخِ مُصغَّرٌ في الرسم', .7, '#cfd8e8', 20);
  noEarth(); F.ov = ''; return s;
}
// ---------- 6: eclipses: more often, and up to an hour of darkness ----------
function sceneEcl(t) {
  const st = S0(6) - .2, T = t - st, sx = 420, sy = 455, u = clamp((t - st - .2) / (WS(6, 8) - st - .2)), cov = ease(u);
  const mx = lerp(640, sx, cov), my = lerp(400, sy, cov), dk = ease(ramp(t, WS(6, 6) - .6, WS(6, 8)));
  const sk = ['#3a6fb8', '#8ab4de', '#e8dcc4'].map((c, i) => mix(c, ['#060a1c', '#0e1630', '#4a3a42'][i], dk));
  const dv = clamp(1 - (Math.hypot(mx - sx, my - sy) - 50) / 40);
  let sky = starsSky(t, dk * .9, 960, 46) + sun3(sx, sy, 1 - .85 * dk) + `<circle cx="${sx}" cy="${sy}" r="120" fill="url(#corG)" opacity="${q2(.8 * dk)}"/><circle cx="${q1(mx)}" cy="${q1(my)}" r="44" fill="#1a0e0a" opacity="${q2(Math.max(dv, dk))}"/>` + `<circle cx="${q1(mx)}" cy="${q1(my)}" r="47" fill="url(#mRimE)" opacity="${q2((.3 + .6 * dk) * Math.max(dv, dk))}"/>`;
  if (dk > .3) sky += `<rect x="-20" y="760" width="760" height="160" fill="#ff9a5a" opacity="${q2(.18 * dk)}" filter="url(#blur9)"/>`;
  const top = `<g filter="url(#sfe)">${lookers(t, ease(ramp(t, st + .2, st + 1)), { x1: 230, x2: 380, g1: 6, g2: 4, pt: ease(ramp(t, WS(6, 1), WS(6, 2) + .3)) })}</g>`;
  let s = `<defs>${MDF()}${mulF('sfe', .1 + .8 * dk)}</defs><g transform="translate(360,900) scale(${q2(1.02 + .01 * T)}) translate(-360,-900)">` + streetMR(t, { id: 'ee', N: .1 + .8 * dk, win: dk * .85, sky: sk, skyX: sky, fc: 91, top, dim: .25 * dk }) + `</g>`;
  const ba = ease(ramp(t, WS(6, 9) - .3, WS(6, 9) + .2)), g1 = ease(ramp(t, WS(6, 9), WS(6, 10) + .3)), g2 = ease(ramp(t, WS(6, 11), WS(6, 13) + .3));
  if (ba > 0) s += `<g opacity="${q2(ba)}">${panel(60, 1090, 600, 150)}${QL(360, 1126, 'أطولُ ظلامٍ كامل', 1, '#cfd8e8', 22)}` +
    `<rect x="${q1(510 - 380 * g1)}" y="1142" width="${q1(380 * g1)}" height="32" rx="8" fill="#e8844a"/>${QL(530, 1167, 'المريخ', 1, '#ffb07a', 24, 'end')}${QL(510 - 380 * g1 - 10, 1167, '≈ ساعة', g1, '#f4c76b', 26, 'start')}` +
    `<rect x="${q1(510 - 46 * g2)}" y="1186" width="${q1(46 * g2)}" height="32" rx="6" fill="#d8dce6"/>${QL(530, 1211, 'القمر', 1, '#fff', 24, 'end')}${QL(510 - 46 * g2 - 10, 1211, '٧ دقائق', g2, '#fff', 24, 'start')}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 7: Phobos and Deimos come with it ----------
function potato(x, y, r, an, k = 1.35) { const p = []; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.2832, rr = r * (1 + .12 * Math.sin(a * 3 + 1) + .08 * Math.sin(a * 5)); p.push([x + Math.cos(a + an) * rr * k, y + Math.sin(a + an) * rr]); }
  let d = `M${q1(p[0][0])},${q1(p[0][1])}`; p.forEach((q, i) => { const n = p[(i + 1) % 14]; d += ` Q${q1(q[0])},${q1(q[1])} ${q1((q[0] + n[0]) / 2)},${q1((q[1] + n[1]) / 2)}`; }); return d + 'Z'; }
function scenePhobos(t) {
  const st = S0(7) - .2, T = t - st, cx = 330, cy = 790, R = 205;
  mars3(cx, cy, R, 1.4 + T * .06);
  let ov = `<defs>${MRD}<clipPath id="behind"><path d="M-50,-50 L780,-50 L780,1400 L-50,1400Z ${circD(cx, cy, R + 2)}" clip-rule="evenodd"/></clipPath></defs>`;
  const orb = (rx, ry, tl, th, sz, an, lab, la, sd) => { const x = cx + rx * Math.cos(th), y = cy + ry * Math.sin(th) + tl * rx * Math.cos(th) * .0, behind = Math.sin(th) < 0;
    let o = `<g clip-path="url(#behind)"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#e8d8c8" stroke-width="1.6" stroke-dasharray="6 7" opacity=".45"/></g><path d="M${cx + rx},${cy} A${rx},${ry} 0 0 1 ${cx - rx},${cy}" fill="none" stroke="#e8d8c8" stroke-width="1.6" stroke-dasharray="6 7" opacity=".45"/>`;
    const body = `<path d="${potato(x, y, sz, an)}" fill="url(#pob)"/><path d="${potato(x - sz * .15, y - sz * .15, sz * .35, an)}" fill="#000" opacity=".22"/>`;
    o += behind ? `<g clip-path="url(#behind)">${body}</g>` : body;
    if (la > 0 && !(behind && Math.hypot(x - cx, y - cy) < R)) o += QL(x, y - sz - 16, lab, la, '#fff', 24);
    return o; };
  const la = ease(ramp(t, WS(7, 4) - .2, WS(7, 4) + .3)), lb = ease(ramp(t, WS(7, 5) - .2, WS(7, 5) + .3));
  ov += orb(R * 1.48, R * .36, 0, 2.2 + T * 1.0, 13, T * .7, 'فوبوس', la) + orb(R * 2.55 > 600 ? 330 : R * 1.62, R * .5, 0, .6 + T * .35, 9, T * .4, 'دِيموس', lb);
  const ba = ease(ramp(t, WS(7, 6) - .2, WS(7, 6) + .3));
  ov += QL(330, 1240, 'الأحجامُ والمسافاتُ للتوضيح', .7, '#cfd8e8', 20);
  if (ba > 0) ov += `<g opacity="${q2(ba)}">${panel(90, 1140, 480, 64)}${QL(330, 1182, 'تُرى من الأرض نقطتينِ لامعتين', 1, '#f4c76b', 24)}</g>`;
  F.ov = ov; return space(t);
}
// ---------- 8: the twist: three days to Mars instead of seven months ----------
function sceneTrip(t) {
  const st = S0(8) - .2, T = t - st;
  const G = glE(t, { d: 10.5, el: .25, lon: 35 + T * 4, clouds: .45, lights: .35, tg: [.6, 1.0, 0], off: -.4 });
  body3(545, 480, 82, 30, { mars: 1, rot: 2.3 + T * .03 });
  const ex = G.c0[0], ey = G.c0[1], R = G.R;
  const P0 = [ex + R * .55, ey - R * .8], P1 = [492, 545], C = [600, 820], u = ease(clamp((t - WS(8, 1)) / (WS(8, 7) - WS(8, 1)))), B = (k, i) => (1 - k) * (1 - k) * P0[i] + 2 * (1 - k) * k * C[i] + k * k * P1[i];
  let ov = `<defs>${MRD}</defs>`;
  let d = ''; for (let i = 0; i <= 40; i++) { const k = i / 40 * u; d += (i ? ' L' : 'M') + q1(B(k, 0)) + ',' + q1(B(k, 1)); }
  if (u > .01) { const k = u, x = B(k, 0), y = B(k, 1), k2 = Math.max(0, k - .02), an = Math.atan2(y - B(k2, 1), x - B(k2, 0)) * 57.3;
    ov += `<path d="${d}" stroke="#f4c76b" stroke-width="3" stroke-dasharray="8 7" fill="none" opacity=".8"/>`;
    if (u < .98) ov += `<g transform="translate(${q1(x)},${q1(y)}) rotate(${q1(an)})"><path d="M-46,0 L-14,-5 L-14,5Z" fill="url(#rkG)"/><path d="M-14,-6 L10,-6 Q22,0 10,6 L-14,6Z" fill="#eef0f4"/><path d="M-14,-6 L-20,-12 L-8,-6Z M-14,6 L-20,12 L-8,6Z" fill="#c84a3a"/><circle cx="3" cy="0" r="2.4" fill="#4a7ab8"/></g>`; }
  const ba = ease(ramp(t, WS(8, 5) - .2, WS(8, 5) + .3)), xa = ease(ramp(t, WS(8, 8) - .2, WS(8, 9) + .2));
  if (ba > 0) ov += `<g opacity="${q2(ba)}"><rect x="370" y="1040" width="300" height="140" rx="18" fill="#0a0e1c" opacity=".85"/>${QL(520, 1095, '٣ أيّامٍ فقط', 1, '#f4c76b', 36)}<g opacity="${q2(xa)}">${QL(520, 1152, 'بدلَ ٧ أشهر', 1, '#cfd8e8', 26)}<path d="M430,1144 L610,1144" stroke="#ff6a4a" stroke-width="3"/></g></g>`;
  F.ov = ov; return space(t);
}
// ---------- 9: end ----------
function sceneEarth(t) {
  const q = ease(ramp(t, WS(9, 0) - .2, WS(9, 0) + .6)), b = Math.abs(Math.sin(t * 3)) * 6;
  glE(t, { d: 9.6, el: .3, lon: 40 + (t - S0(9)) * 3, clouds: .45, lights: .4, tg: [0, .64, 0] });
  body3(118, 540, 40, 30, { mars: 1, rot: 2.6 });
  F.ov = `<g opacity="${q}"><text x="360" y="440" text-anchor="middle" font-family="Amiri" font-weight="700" font-size="190" fill="#f4c76b" style="filter:drop-shadow(0 6px 20px rgba(0,0,0,.7))">؟</text></g>` +
    `<g opacity="${ramp(t, WS(9, 4) - .3, WS(9, 4) + .1)}" transform="translate(360,${1100 - b})"><rect x="-120" y="-34" width="240" height="68" rx="16" fill="#e53935"/><text x="0" y="14" text-anchor="middle" font-family="Noto Naskh Arabic" font-weight="700" font-size="34" fill="#fff">اشترك</text></g>`;
  return space(t);
}
const SCENES = [{ s: 0, f: sceneHook }, { s: S0(1) - .2, f: sceneSky }, { s: S0(2) - .2, f: sceneGlow }, { s: S0(3) - .2, f: sceneMass }, { s: S0(4) - .2, f: sceneTide },
  { s: WS(4, 6) - .3, f: sceneFlood }, { s: S0(5) - .2, f: sceneBary }, { s: S0(6) - .2, f: sceneEcl }, { s: S0(7) - .2, f: scenePhobos }, { s: S0(8) - .2, f: sceneTrip }, { s: S0(9) - .2, f: sceneEarth }];
const NOKB = new Set([sceneHook, sceneMass, sceneTide, sceneBary, scenePhobos, sceneTrip]);
const XF = .5;
const TLI = [['الحجم', S0(1)], ['الضوء', S0(2)], ['الكتلة', S0(3)], ['المدّ', S0(4)]];
const LIST_ON = new Set([sceneMass]);
const CHIPS = [
  ['c0', 'المريخُ مكانَ القمر!', 360, 330, 'red big', WS(0, 3), S0(1) - .3],
  ['c1', 'أعرضُ ×٢', 360, 330, 'big', WS(1, 5), S0(2) - .3],
  ['c2', 'أسطعُ ×٥', 360, 330, 'big', WS(2, 7), S0(3) - .3],
  ['c3', 'أثقلُ ×٩', 360, 330, 'red big', WS(3, 2), S0(4) - .3],
  ['c4', 'جذبٌ أقوى ×٩', 360, 330, 'big', WS(4, 3), WS(4, 6) - .4],
  ['c4b', 'مرّتينِ كلَّ يوم', 360, 330, 'red big', WS(4, 15), S0(5) - .3],
  ['c5', 'نقطةٌ خارجَ الأرض', 360, 330, 'big', WS(5, 8), S0(6) - .3],
  ['c6', 'كسوفٌ لساعة', 360, 330, 'red big', WS(6, 9), S0(7) - .3],
  ['c7', 'فوبوس ودِيموس', 360, 330, 'big', WS(7, 4), S0(8) - .3],
  ['c8', 'المفاجأة!', 360, 330, 'red big', WS(8, 0), S0(9) - .3],
  ['c9', '@MadhaLawLab', 360, 1200, 'dark', WS(9, 4) - .3, 999]];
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
