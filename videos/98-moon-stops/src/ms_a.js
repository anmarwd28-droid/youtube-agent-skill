// ===================== #98 "what if the Moon suddenly stopped in its orbit?" — scenes =====================
// chain: the #94 chain with ms_h.js (#94 helpers: space, moonS, body3, lookers, starsSky) + this file; 3D module gl3d_mrs.js (mars: 0 = the real Moon).
const MSD = `<radialGradient id="msGl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f4f6ff" stop-opacity=".5"/><stop offset=".35" stop-color="#cdd8f4" stop-opacity=".16"/><stop offset="1" stop-color="#9ab0e0" stop-opacity="0"/></radialGradient>
<radialGradient id="msFl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".3" stop-color="#ffe0b0" stop-opacity=".45"/><stop offset="1" stop-color="#ff9a50" stop-opacity="0"/></radialGradient>
<radialGradient id="msImp" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#fff4c8" stop-opacity=".95"/><stop offset=".25" stop-color="#ffb050" stop-opacity=".6"/><stop offset=".6" stop-color="#ff5a1a" stop-opacity=".22"/><stop offset="1" stop-color="#a02000" stop-opacity="0"/></radialGradient>
<radialGradient id="msHead" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".3" stop-color="#ffe6a0" stop-opacity=".8"/><stop offset="1" stop-color="#ff8a30" stop-opacity="0"/></radialGradient>
<linearGradient id="msTail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff7a20" stop-opacity="0"/><stop offset=".7" stop-color="#ffb050" stop-opacity=".55"/><stop offset="1" stop-color="#fff0c0" stop-opacity=".95"/></linearGradient>
<linearGradient id="msLz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7aff8a" stop-opacity=".9"/><stop offset="1" stop-color="#7aff8a" stop-opacity=".25"/></linearGradient>
<radialGradient id="msRk" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#b8b4ac"/><stop offset=".6" stop-color="#6a665e"/><stop offset="1" stop-color="#2a2824"/></radialGradient>
<radialGradient id="msHot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd080" stop-opacity=".7"/><stop offset=".5" stop-color="#ff7020" stop-opacity=".25"/><stop offset="1" stop-color="#ff4010" stop-opacity="0"/></radialGradient>`;
const MSF = () => `${MDF()}${MSD}`;
// a big drawn Moon for the street skies: lit rock disc + the near-side maria, Tycho with rays, Copernicus, sphere shading
function moonBig(id, x, y, r, a = 1, glow = 1) {
  if (a <= 0) return '';
  const M = [[-.55, .02, .3, .5, -.2, .55], [-.3, -.36, .27, .24, 0, .6], [.14, -.36, .15, .14, 0, .55], [.31, -.04, .2, .17, .3, .58], [.68, -.26, .1, .08, 0, .6], [.55, .2, .11, .17, .2, .5], [-.2, .4, .17, .11, 0, .45], [-.5, .4, .09, .09, 0, .45], [-.08, -.63, .42, .06, -.05, .45], [.05, .05, .1, .08, 0, .35]];
  const b = Math.max(1, r * .035);
  let ex = `<filter id="mbl${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${q1(b)}"/></filter><g filter="url(#mbl${id})">`;
  M.forEach(([dx, dy, w, h, an, o]) => { ex += `<ellipse cx="${q1(x + dx * r)}" cy="${q1(y + dy * r)}" rx="${q1(w * r)}" ry="${q1(h * r)}" transform="rotate(${q1(an * 57.3)},${q1(x + dx * r)},${q1(y + dy * r)})" fill="#55565a" opacity="${o}"/>`; });
  ex += `</g>`;
  if (r > 60) { const tx = x - .12 * r, ty = y + .72 * r; let ray = ''; for (let i = 0; i < 12; i++) { const an = i / 12 * 6.283 + .2, L = r * (.25 + .25 * ((i * 7) % 5) / 4); ray += `<path d="M${q1(tx)},${q1(ty)} L${q1(tx + Math.cos(an) * L)},${q1(ty + Math.sin(an) * L)}" stroke="#f4f2ea" stroke-width="${q1(r * .012)}" opacity=".3"/>`; }
    ex += `<g filter="url(#mbl${id})" opacity=".8">${ray}</g><circle cx="${q1(tx)}" cy="${q1(ty)}" r="${q1(r * .03)}" fill="#f8f6ee" opacity=".85"/><circle cx="${q1(x - .3 * r)}" cy="${q1(y - .06 * r)}" r="${q1(r * .03)}" fill="#ecebe4" opacity=".7"/>`;
    const rr = RS(77); for (let i = 0; i < 26; i++) { const u = rr() * 6.283, d = Math.sqrt(rr()) * .9, cx = x + Math.cos(u) * d * r, cy = y + Math.sin(u) * d * r, cr = r * (.012 + .03 * rr() * rr());
      ex += `<circle cx="${q1(cx)}" cy="${q1(cy)}" r="${q1(cr)}" fill="none" stroke="#3a3a3a" stroke-width="${q1(cr * .35)}" opacity=".28"/><path d="M${q1(cx - cr * .7)},${q1(cy + cr * .7)} A${q1(cr)},${q1(cr)} 0 0 0 ${q1(cx + cr * .7)},${q1(cy - cr * .7)}" stroke="#fff" stroke-width="${q1(cr * .25)}" fill="none" opacity=".25"/>`; } }
  return `<g opacity="${q2(a)}">${glow ? `<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(r * 2.1)}" fill="url(#msGl)" opacity="${q2(glow)}"/>` : ''}` + ballS(id, x, y, r, '#e2e2dc', '#9a9a94', { seed: 23, f: Math.min(.12, 3.2 / r), sc: 3, k1: 1.2, extra: ex }) + `</g>`;
}
// a fiery fragment falling through the air: glowing head, tapered tail
function fireball(x, y, an, L, s, a = 1) {
  if (a <= 0) return '';
  return `<g opacity="${q2(a)}"><g transform="translate(${q1(x)},${q1(y)}) rotate(${q1(an * 57.3)})"><path d="M${q1(-L)},${q1(-1.5 * s)} L0,${q1(-7 * s)} L0,${q1(7 * s)} L${q1(-L)},${q1(1.5 * s)}Z" fill="url(#msTail)"/></g>` +
    `<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(22 * s)}" fill="url(#msHead)"/><circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(4.5 * s)}" fill="#fff"/></g>`;
}
// an impact behind the skyline: a glowing dome that swells and a rising plume
const impactGlow = (x, y, k, w = 220) => k <= 0 || k >= 1 ? '' : `<ellipse cx="${q1(x)}" cy="${q1(y)}" rx="${q1(w * (.3 + .9 * k))}" ry="${q1(w * (.25 + 1.1 * k))}" fill="url(#msImp)" opacity="${q2(Math.min(1, 4 * k) * (1 - k) ** .7)}"/>`;
// a rock fragment (irregular, lit from the upper left)
const rockF = (x, y, r, an, hot = 0) => `<path d="${potato(x, y, r, an, 1.25)}" fill="url(#msRk)"/>` + (hot > 0 ? `<path d="${potato(x, y, r, an, 1.25)}" fill="#ff6a20" opacity="${q2(hot * .45)}"/>` : '');
function potato(x, y, r, an, k = 1.35) { const p = []; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.2832, rr = r * (1 + .12 * Math.sin(a * 3 + 1) + .08 * Math.sin(a * 5)); p.push([x + Math.cos(a + an) * rr * k, y + Math.sin(a + an) * rr]); }
  let d = `M${q1(p[0][0])},${q1(p[0][1])}`; p.forEach((q, i) => { const n = p[(i + 1) % 14]; d += ` Q${q1(q[0])},${q1(q[1])} ${q1((q[0] + n[0]) / 2)},${q1((q[1] + n[1]) / 2)}`; }); return d + 'Z'; }
// the street for #98: new blocks and shops, lower in the middle so the sky shows
const MSBLK = [[-14, 160, 340, '#7e6a5c', 981, 1], [146, 150, 250, '#a8b2b8', 982, 2], [296, 170, 290, '#c4a884', 983, 0], [466, 140, 240, '#6e7a6a', 984, 1], [606, 150, 330, '#8a5e52', 985, 2]];
const MSSHOP = [[-4, 150, 'مكتبة', '#3a4a6a'], [156, 130, 'حلويات', '#7a3a4a'], [306, 150, 'بقالة', '#3a5a2a'], [476, 120, 'مقهى', '#5a3a22'], [616, 130, 'زهور', '#6a2a5a']];
function streetMS(t, o) { const kb = JPBLK.slice(), ks = JPSHOP.slice(); JPBLK.splice(0, JPBLK.length, ...MSBLK); JPSHOP.splice(0, JPSHOP.length, ...MSSHOP);
  const s = streetMR(t, o); JPBLK.splice(0, JPBLK.length, ...kb); JPSHOP.splice(0, JPSHOP.length, ...ks); return s; }
const arrM = (x0, y0, x1, y1, col, w, a = 1) => { if (a <= 0) return ''; const an = Math.atan2(y1 - y0, x1 - x0), h = 10 + w * 2;
  return `<g opacity="${q2(a)}"><path d="M${q1(x0)},${q1(y0)} L${q1(x1 - Math.cos(an) * h * .6)},${q1(y1 - Math.sin(an) * h * .6)}" stroke="${col}" stroke-width="${q1(w)}" stroke-linecap="round"/><path d="M${q1(x1)},${q1(y1)} L${q1(x1 - Math.cos(an - .45) * h)},${q1(y1 - Math.sin(an - .45) * h)} L${q1(x1 - Math.cos(an + .45) * h)},${q1(y1 - Math.sin(an + .45) * h)}Z" fill="${col}"/></g>`; };
const MROT = 0;   // moon texture rotation that shows the near side

// ---------- 0: hook: the Moon glides along its orbit… and stops dead ----------
function sceneHook(t) {
  const G = glE(t, { d: 8.4, el: .22, lon: 20 + t * 4, clouds: .45, lights: .35, tg: [0, 1.15, 0], off: -.75 });
  const ts = WS(0, 2) + .05, P = u => [lerp(700, 505, u), 560 - 90 * Math.sin(u * 1.4)], u = clamp(Math.min(t, ts) / ts);
  const [mx, my] = P(u), S = 1 + .02 * t;
  body3(mx, my, 66 * S, 30, { mars: 0, rot: MROT + .25 + .1 * u });
  let ov = `<defs>${MSD}</defs>`, d = '';
  for (let i = 0; i <= 30; i++) { const k = i / 30 * u; const [x, y] = P(k); d += (i ? ' L' : 'M') + q1(x) + ',' + q1(y); }
  ov += `<path d="${d}" stroke="#e8eef8" stroke-width="2.5" stroke-dasharray="9 8" fill="none" opacity=".55"/>`;
  if (t > ts) { const k = ramp(t, ts, ts + .9), ah = ease(ramp(t, ts, ts + .25));
    let d2 = ''; for (let i = 0; i <= 20; i++) { const kk = 1 + i / 20 * .5, [x, y] = [lerp(700, 505, kk), 560 - 90 * Math.sin(kk * 1.4)]; d2 += (i ? ' L' : 'M') + q1(x) + ',' + q1(y); }
    ov += `<path d="${d2}" stroke="#ff6a5a" stroke-width="2.5" stroke-dasharray="5 9" fill="none" opacity="${q2(.6 * ah)}"/>`;
    if (k < 1) ov += `<circle cx="${q1(mx)}" cy="${q1(my)}" r="${q1(70 + 90 * k)}" fill="none" stroke="#ff6a5a" stroke-width="${q1(7 * (1 - k) + 1.5)}" opacity="${q2(.75 * (1 - k))}"/>`;
    ov += `<g opacity="${q2(ah)}"><rect x="${q1(mx - 15)}" y="${q1(my + 82)}" width="10" height="30" rx="3" fill="#ff6a5a"/><rect x="${q1(mx + 5)}" y="${q1(my + 82)}" width="10" height="30" rx="3" fill="#ff6a5a"/></g>`; }
  F.ov = ov; return space(t);
}
// ---------- 1–2: why it does not fall (1 km/s sideways), then it stops and falls straight in ----------
function sceneOrbit(t) {
  const st = S0(1) - .2, T = t - st;
  const G = glE(t, { d: 21, el: .55, lon: 30 + T * 5, clouds: .45, lights: .3, tg: [1.15, 1.05, 0], off: -.5 });
  const cx = G.c0[0], cy = G.c0[1], rx = 330, ry = 128, tS = WS(2, 1), tF = WS(2, 2) - .1;
  const th = -.55 + (Math.min(t, tS) - st) * .095, mx0 = cx + rx * Math.cos(th), my0 = cy + ry * Math.sin(th);
  const uf = clamp((t - tF) / (S0(3) - .2 - tF)), fk = .45 * uf * uf, mx = lerp(mx0, cx, fk), my = lerp(my0, cy, fk);
  body3(mx, my, 34, 30, { mars: 0, rot: MROT + .3 });
  let ov = `<defs>${MSD}</defs>`;
  const oa = 1 - .55 * ease(ramp(t, tS, tS + .6));
  ov += `<ellipse cx="${q1(cx)}" cy="${q1(cy)}" rx="${rx}" ry="${ry}" fill="none" stroke="#e8eef8" stroke-width="2.2" stroke-dasharray="8 8" opacity="${q2(.5 * oa)}"/>`;
  // velocity (gold, tangent) and gravity (blue, to the Earth)
  const tx = -Math.sin(th) * rx, ty = Math.cos(th) * ry, tl = Math.hypot(tx, ty), va = ease(ramp(t, WS(1, 3) - .2, WS(1, 3) + .3)) * (1 - ease(ramp(t, tS, tS + .35)));
  ov += arrM(mx, my, mx + tx / tl * 120, my + ty / tl * 120, '#f4c76b', 6, va);
  if (va > 0) ov += QL(mx + tx / tl * 120 - 62, my + ty / tl * 120 + 10, '١ كم/ث', va, '#f4c76b', 26);
  const ga = ease(ramp(t, WS(1, 10) - .2, WS(1, 10) + .3)), gx = cx - mx, gy = cy - my, gl = Math.hypot(gx, gy), gL = Math.min(lerp(95, 140, ease(ramp(t, tS, tF + .5))), gl - 40 - G.R - 14);
  ov += arrM(mx + gx / gl * 40, my + gy / gl * 40, mx + gx / gl * (40 + gL), my + gy / gl * (40 + gL), '#7ac4ff', 6, ga);
  if (ga > 0) ov += QL(mx + gx / gl * 110 - 10, my + gy / gl * 110 - 28, 'الجاذبيّة', ga * (1 - ease(ramp(t, tF, tF + .4))), '#9fd0ff', 24);
  // stopped: a red cross over the sideways speed, then a straight dashed fall line
  const xa = ease(ramp(t, tS, tS + .3)) * (1 - ease(ramp(t, tF + .6, tF + 1)));
  if (xa > 0) ov += `<g opacity="${q2(xa)}"><path d="M${q1(mx0 + 40)},${q1(my0 + 26)} l40,40 M${q1(mx0 + 80)},${q1(my0 + 26)} l-40,40" stroke="#ff5a4a" stroke-width="7" stroke-linecap="round"/></g>`;
  const fa = ease(ramp(t, tF, tF + .4));
  if (fa > 0) ov += `<path d="M${q1(mx0)},${q1(my0)} L${q1(cx + (mx0 - cx) * .16)},${q1(cy + (my0 - cy) * .16)}" stroke="#ff6a5a" stroke-width="3" stroke-dasharray="10 8" opacity="${q2(.75 * fa)}"/>`;
  const pa1 = ease(ramp(t, WS(1, 7) - .2, WS(1, 7) + .3)) * (1 - ease(ramp(t, tS - .1, tS + .2))), pa2 = ease(ramp(t, tF - .1, tF + .3));
  if (pa1 > 0) ov += `<g opacity="${q2(pa1)}">${panel(90, 1020, 540, 120)}${QL(360, 1068, 'يسقطُ نحوَ الأرضِ دائماً…', 1, '#9fd0ff', 26)}${QL(360, 1112, 'لكنّ سرعتَه الجانبيّةَ تُبقيه في المدار', 1, '#f4c76b', 24)}</g>`;
  if (pa2 > 0) ov += `<g opacity="${q2(pa2)}">${panel(90, 1020, 540, 120)}${QL(360, 1068, 'بلا سرعةٍ جانبيّة', 1, '#cfd8e8', 26)}${QL(360, 1112, 'يسقطُ في خطٍّ مستقيم', 1, '#ff8a7a', 26)}</g>`;
  ov += QL(cx, cy + G.R + 46, 'الأرض', ease(ramp(t, st + .3, st + .7)), '#9fd0ff', 26) + QL(360, 1240, 'الأحجامُ والمسافاتُ للتوضيح', .7, '#cfd8e8', 20);
  F.ov = ov; return space(t);
}
// ---------- 3: night after night it looks a little bigger (side list: day 1 … day 4) ----------
const NIGHTS = () => [S0(3) - .2, WS(3, 6), WS(3, 8), WS(3, 10) + .1];
const NGR = [1.03, 1.13, 1.36, 2.11];
function sceneNights(t) {
  const st = S0(3) - .2, T = t - st, N = NIGHTS(); let n = 0; N.forEach((x, i) => { if (t >= x) n = i; });
  const k = ease(ramp(t, N[n], N[n] + .45)), g = n ? lerp(NGR[n - 1], NGR[n], k) : NGR[0], R0 = 30, mx = 215, my = 560;
  let sky = starsSky(t, .7, 981, 60, 340, 440) + moonBig('mn3', mx, my, R0 * g, 1, .9);
  const ra = ease(ramp(t, N[1], N[1] + .4));
  if (ra > 0) sky += `<circle cx="${mx}" cy="${my}" r="${R0}" fill="none" stroke="#f4c76b" stroke-width="2" stroke-dasharray="5 5" opacity="${q2(.85 * ra)}"/>`;
  const fl = n && k < 1 ? .25 * Math.sin(Math.PI * k) : 0;
  const top = `<g filter="url(#sfn3)">${lookers(t, ease(ramp(t, st + .3, st + 1.1)), { x1: 200, x2: 360, g1: 2, g2: 6, pt: ease(ramp(t, WS(3, 7) - .2, WS(3, 7) + .4)) })}</g>`;
  let s = `<defs>${MSF()}${mulF('sfn3', .82)}</defs><g transform="translate(360,900) scale(${q2(1.02 + .01 * T)}) translate(-360,-900)">` + streetMS(t, { id: 'n3', N: .84, win: .8, sky: ['#060a1e', '#0e1838', '#2a3456'], skyX: sky, fc: 93, top }) + `</g>`;
  if (fl > 0) s += `<rect x="-20" y="-20" width="760" height="1320" fill="#000" opacity="${q2(fl)}"/>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 4: the tides grow many times over; coastal streets flood ----------
function sceneFlood(t) {
  const st = S0(4) - .2, T = t - st, rise = ease(ramp(t, WS(4, 5) - .3, S0(5))), lv = lerp(1300, 1078, rise);
  let w = '';
  let d = `M-30,${q1(lv)}`; for (let x = -30; x <= 750; x += 20) d += ` L${x},${q1(lv + 3 * Math.sin(x * .05 + t * 2.4) + 2 * Math.sin(x * .13 - t * 3.1))}`; d += ' L750,1320 L-30,1320Z';
  w += `<path d="${d}" fill="url(#wtr)"/>`;
  for (let i = 0; i < 16; i++) { const r = RS(1600 + i), y = lv + 10 + r() * (1300 - lv), x = pmod(r() * 760 + t * (14 + r() * 18), 820) - 50; if (y < 1290) w += `<path d="M${q1(x)},${q1(y)} q14,-3 28,0 t28,0" stroke="#cfe6ee" stroke-width="1.6" fill="none" opacity="${q2(.25 + .2 * r())}"/>`; }
  w += `<path d="M-30,${q1(lv)} ${Array.from({ length: 40 }, (_, i) => `L${i * 20 - 30},${q1(lv + 3 * Math.sin((i * 20 - 30) * .05 + t * 2.4) + 2 * Math.sin((i * 20 - 30) * .13 - t * 3.1))}`).join(' ')}" stroke="#eef8fa" stroke-width="2.4" fill="none" opacity=".55"/>`;
  [[60, 'lp'], [690, 'lp'], [470, 'car'], [170, 'car']].forEach(([x, k]) => { if (lv < 1250) { const rw = k === 'car' ? 140 : 18, ph = pmod(t * 1.2, 1); w += `<ellipse cx="${x}" cy="${q1(lv + 4)}" rx="${q1(rw * (1 + .4 * ph))}" ry="${q1(5 + 3 * ph)}" fill="none" stroke="#eef8fa" stroke-width="1.5" opacity="${q2(.5 * (1 - ph))}"/>`; } });
  const fg = car(470, 1166, .9, '#2e5a3a', -1) + car(170, 1166, .88, '#7a6a2a', 1) + w;
  const sky = moonBig('mn4', 540, 686, 52, .85, .35) + cumulus(560 + t * 3, 700, 260, 61, { a: .8 }) + cumulus(90 + t * 2, 760, 200, 63, { a: .7 });
  let s = `<defs>${MSF()}</defs><g transform="translate(360,950) scale(${q2(1.03 + .008 * T)}) translate(-360,-950)">` + streetMS(t, { id: 'f4', N: .3, win: 0, sky: ['#4a6a8e', '#8aa4bc', '#d0ccc0'], skyX: sky, fc: 95, fg }) + `</g>`;
  // tide chart: today vs the fourth day (≈ 9 times higher)
  const ca = ease(ramp(t, st + .3, st + .8)), gd = ease(ramp(t, st + .5, WS(4, 4) + .4));
  if (ca > 0) { let p1 = '', p2 = ''; for (let i = 0; i <= 96; i++) { const u = i / 96 * gd, x = 90 + u * 470, ph = u * 2 * 6.2832; p1 += (i ? ' L' : 'M') + q1(x) + ',' + q1(500 - 8 * Math.cos(ph)); p2 += (i ? ' L' : 'M') + q1(x) + ',' + q1(500 - 70 * Math.cos(ph)); }
    s += `<g opacity="${q2(ca)}">${panel(40, 396, 640, 218)}<path d="M90,500 L560,500" stroke="#fff" stroke-width="1" opacity=".3"/>${gd > .02 ? `<path d="${p1}" stroke="#cfd8e8" stroke-width="3" fill="none" opacity=".85"/><path d="${p2}" stroke="#4aa8ff" stroke-width="4" fill="none"/>` : ''}` +
      `${QL(325, 600, '٢٤ ساعة', 1, '#cfd8e8', 20)}${QL(660, 440, 'اليوم الرابع', 1, '#7ac4ff', 22, 'start')}${QL(660, 472, '×٩', 1, '#f4c76b', 28, 'start')}${QL(660, 530, 'اليوم', 1, '#cfd8e8', 20, 'start')}</g>`; }
  noEarth(); F.ov = ''; return s;
}
// ---------- 5: the last hour: twenty times bigger than our Moon ----------
function sceneHuge(t) {
  const st = S0(5) - .2, T = t - st, g = ease(ramp(t, st, WS(5, 8) + .3)), R = lerp(210, 430, g), mx = 430, my = lerp(720, 690, g);
  const sky = starsSky(t, .5 * (1 - g), 990, 40, 330, 400) + moonBig('mn5', mx, my, R, 1, .7);
  const top = `<g filter="url(#sfh5)">${lookers(t, 1, { x1: 190, x2: 345, g1: 4, g2: 0, pt: ease(ramp(t, WS(5, 3), WS(5, 4) + .3)) })}</g>`;
  let s = `<defs>${MSF()}${mulF('sfh5', lerp(.7, .5, g))}</defs><g transform="translate(360,900) scale(${q2(1.02 + .01 * T)}) translate(-360,-900)">` + streetMS(t, { id: 'h5', N: lerp(.74, .55, g), win: .7, sky: ['#070b22', '#18224a', '#3a4470'], skyX: sky, fc: 97, top }) + `</g>`;
  const ia = ease(ramp(t, WS(5, 5) - .2, WS(5, 5) + .3));
  if (ia > 0) s += `<g opacity="${q2(ia)}">${panel(36, 400, 150, 160)}${moonBig('mn5s', 111, 462, 21, 1, 0)}${QL(111, 530, 'قمرُنا', 1, '#e8eef8', 22)}</g>` +
    `<g opacity="${q2(ease(ramp(t, WS(5, 7) - .2, WS(5, 7) + .3)))}">${panel(470, 1120, 210, 80)}${QL(575, 1172, 'أكبرُ ×٢٠', 1, '#f4c76b', 30)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 6: Earth's pull tears it apart ----------
function sceneTear(t) {
  const st = S0(6) - .2, T = t - st;
  const G = glE(t, { d: 6.2, el: .1, lon: 70 + T * 3, clouds: .45, lights: .3, tg: [0, 2.05, 0], off: -.55, up: .6 });
  const mx = 360, my = 520, rp = 150, z = 18, cr = ease(ramp(t, WS(6, 1), WS(6, 4) + .2)), tB = WS(6, 4) + .35, bk = ramp(t, tB, S0(7) + .2);
  const c = F.w.cam, p = camPt(c, mx, my, z), r = rp * z / fpx(c);
  if (t < tB) body3(mx, my, rp * (1 + .03 * cr), z, { mars: 0, rot: MROT + .4 + T * .02 });
  F.w.moon && (F.w.moon.crack = cr);
  if (t >= tB - .02) F.w.debris = { c: [p[0], p[1] - r * 2.6 * bk * bk, p[2]], k: r * (.95 + 1.3 * ease(bk)), size: r * .17, hot: .04, a: 1, n: .32, spread: 0 };
  let ov = `<defs>${MSD}</defs>`;
  const fk = ramp(t, tB - .15, tB + .5); if (fk > 0 && fk < 1) ov += `<circle cx="${mx}" cy="${my}" r="${q1(rp * (1.1 + .8 * fk))}" fill="url(#msFl)" opacity="${q2(.9 * Math.sin(Math.PI * fk))}"/>`;
  const la = ease(ramp(t, st + .4, st + .9)) * (1 - ease(ramp(t, tB, tB + .3)));
  if (la > 0) ov += `<g opacity="${q2(la)}">${panel(170, 1150, 380, 70)}${QL(360, 1196, 'حدُّ روش ≈ ١٨ ألف كم', 1, '#f4c76b', 26)}</g>`;
  F.ov = ov; return space(t);
}
// ---------- 7a: rocks rain down at 10 km/s ----------
function sceneRain(t) {
  const st = S0(7) - .2, T = t - st, rg = ease(ramp(t, st, st + 1.5));
  let sky = starsSky(t, .3, 995, 30, 330, 300);
  // the broken Moon overhead: a band of lit fragments
  for (let i = 0; i < 26; i++) { const r = RS(3100 + i), x = -40 + r() * 800 + T * (6 + r() * 6), y = 360 + r() * 170 + (x - 360) * .12, rr = 5 + 26 * r() * r(); sky += rockF(x, y, rr, r() * 6 + T * .3 * (r() - .5), .35); }
  // fireballs and impacts behind the skyline
  let imp = '';
  for (let i = 0; i < 14; i++) { const r = RS(3300 + i), t0 = st - .6 + r() * 4.6, life = .7 + r() * .6, k = (t - t0) / life, an = 1.95 + r() * .35, x1 = 60 + r() * 600, y1 = 860, L = 520 + r() * 220, x0 = x1 - Math.cos(an) * L, y0 = y1 - Math.sin(an) * L;
    if (k > 0 && k < 1) { const x = lerp(x0, x1, k), y = lerp(y0, y1, k); sky += fireball(x, y, an, 120 + 160 * Math.min(1, k * 2), .9 + r() * .9, Math.min(1, k * 5)); }
    imp += impactGlow(x1, 880, (t - t0 - life) / 2.4, 150 + r() * 120); }
  const glow = `<rect x="-20" y="560" width="760" height="420" fill="url(#msHot)" opacity="${q2(.45 * rg)}"/>`;
  const run = (x0, sp, y, s, g, ph) => hero(x0 - sp * T, y, Object.assign({ s, face: -1, walk: T * 6.5 + ph, amp: .78, lean: 8 }, gp(g)));
  const top = `<g filter="url(#sfr7)">${run(560, 118, 1072, .78, 5, 0)}${run(700, 122, 1090, .8, 1, 1.4)}${run(430, 116, 1082, .77, 3, 2.6)}</g>`;
  let s = `<defs>${MSF()}${mulF('sfr7', .5)}</defs><g transform="translate(360,900) scale(${q2(1.02 + .012 * T)}) translate(-360,-900)">` +
    streetMS(t, { id: 'r7', N: .62, win: .55, sky: [mix('#0a0c20', '#2a0e10', rg), mix('#1a1c3a', '#6a2414', rg), mix('#3a3a5a', '#d0602a', rg)], skyX: sky + imp + glow, fc: 99, top }) + `</g>`;
  s += `<rect x="-20" y="-20" width="760" height="1320" fill="#ff6a20" opacity="${q2(.08 * rg)}" style="mix-blend-mode:overlay"/>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 7b: ten million times the dinosaur asteroid; the surface melts ----------
function sceneMelt(t) {
  const st = WS(7, 8) - .3, T = t - st;
  const G = glE(t, { d: 9.2, el: .25, lon: 100 + T * 6, clouds: .45 * (1 - .6 * ramp(t, WS(7, 15), S0(8))), lights: .25, tg: [0, .35, 0], off: -.5 });
  F.w.disc.star = .3 * ease(ramp(t, WS(7, 15) - .6, S0(8) - .1)) + .06 * ease(ramp(t, st, WS(7, 15)));
  const cx = G.c0[0], cy = G.c0[1], R = G.R;
  let ov = `<defs>${MSD}</defs>`;
  // fragments streaking in to the globe, and impact flashes on its face
  for (let i = 0; i < 12; i++) { const r = RS(3500 + i), t0 = st - .3 + r() * (S0(8) - st), life = .55 + r() * .3, k = (t - t0) / life, a0 = -2.6 + r() * 2.2, ra = .3 + .6 * Math.sqrt(r());
    const ex = cx + Math.cos(a0) * R * ra, ey = cy + Math.sin(a0) * R * ra * .9, sx = ex + Math.cos(a0) * 420, sy = ey + Math.sin(a0) * 420 - 140;
    if (k > 0 && k < 1) { const x = lerp(sx, ex, k), y = lerp(sy, ey, k), an = Math.atan2(ey - sy, ex - sx); ov += fireball(x, y, an, 90, .7, 1); }
    const f = (t - t0 - life) / 1.6; if (f > 0 && f < 1) ov += `<circle cx="${q1(ex)}" cy="${q1(ey)}" r="${q1(14 + 70 * f)}" fill="url(#msHot)" opacity="${q2(1 - f)}"/>`; }
  const ba = ease(ramp(t, WS(7, 9) - .2, WS(7, 9) + .3)), b1 = ease(ramp(t, WS(7, 10), WS(7, 11) + .3)), b2 = ease(ramp(t, WS(7, 12) - .2, WS(7, 14) + .3));
  if (ba > 0) ov += `<g opacity="${q2(ba)}">${panel(40, 1040, 640, 190)}${QL(360, 1080, 'طاقةُ الاصطدام', 1, '#cfd8e8', 22)}` +
    `<rect x="${q1(500 - 6 * b1)}" y="1100" width="${q1(6 * b1)}" height="34" rx="3" fill="#cfa070"/>${QL(520, 1126, 'كويكبُ الديناصورات', 1, '#e8d8c0', 22, 'end')}${QL(484, 1126, '×١', b1, '#e8d8c0', 22, 'start')}` +
    `<rect x="${q1(500 - 430 * b2)}" y="1160" width="${q1(430 * b2)}" height="38" rx="8" fill="#ff7a30"/>${QL(520, 1188, 'القمر', 1, '#ffb07a', 24, 'end')}<text x="${q1(500 - 215 * b2)}" y="1188" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic" font-weight="700" font-size="24" fill="#1c140a" opacity="${b2 > .5 ? 1 : 0}">×١٠ ملايين</text></g>`;
  F.ov = ov; return space(t);
}
// ---------- 8: all of it in less than five days ----------
function sceneDays(t) {
  const st = S0(8) - .2, T = t - st, a = ease(ramp(t, st + .1, st + .5)), x0 = 630, x1 = 100, y = 740, dx = (x0 - x1) / 5;
  const p = ease(clamp((t - st - .2) / (WS(8, 6) + .2 - st - .2))) * 4.82, px = x0 - dx * p;
  let s = space(t) + `<defs>${MSF()}</defs><g opacity="${q2(a)}">`;
  s += `<path d="M${x0},${y} L${x1},${y}" stroke="#fff" stroke-width="4" opacity=".25" stroke-linecap="round"/><path d="M${x0},${y} L${q1(px)},${y}" stroke="#f4c76b" stroke-width="6" stroke-linecap="round"/>`;
  const G5 = [1, 1.03, 1.13, 1.36, 2.11];
  for (let i = 0; i <= 5; i++) { const x = x0 - dx * i, on = p >= i - .01;
    s += `<circle cx="${x}" cy="${y}" r="8" fill="${on ? '#f4c76b' : '#5a6070'}"/>` + QL(x, y + 54, i ? `اليوم ${AR(i)}` : 'البداية', on ? 1 : .5, on ? '#fff' : '#9aa0b0', 23);
    if (i < 5) s += moonBig('md' + i, x, y - 80, 17 * G5[i], on ? 1 : .35, 0); }
  // the Earth at the end, with the impact flash when the marker arrives
  const ex = x0 - dx * 4.82, fx = ramp(t, WS(8, 6) + .2, WS(8, 6) + 1.2);
  s += `<image href="${EICO[0]}" x="${q1(ex - 30)}" y="${y - 110}" width="60" height="60"/>` + QL(ex, y - 126, 'الأرض', 1, '#9fd0ff', 20);
  if (fx > 0 && fx < 1) s += `<circle cx="${q1(ex)}" cy="${y - 80}" r="${q1(40 + 120 * fx)}" fill="url(#msFl)" opacity="${q2(Math.sin(Math.PI * fx))}"/>`;
  s += `<path d="M${q1(px)},${y - 22} l-10,-16 l20,0Z" fill="#f4c76b"/>`;
  s += `</g>`;
  const ba = ease(ramp(t, WS(8, 5) - .2, WS(8, 5) + .3));
  if (ba > 0) s += `<g opacity="${q2(ba)}">${panel(160, 1000, 400, 130)}${QL(360, 1060, '٤٫٨ أيّام', 1, '#f4c76b', 44)}${QL(360, 1104, 'من التوقّفِ إلى الاصطدام', 1, '#cfd8e8', 22)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 9: the twist: in reality the Moon drifts away ~3.8 cm a year (laser ranging) ----------
function sceneTwist(t) {
  const st = S0(9) - .2, T = t - st;
  const G = glE(t, { d: 12.5, el: .25, lon: 40 + T * 4, clouds: .45, lights: .35, tg: [1.25, .2, 0], off: -.5 });
  const ex = G.c0[0], ey = G.c0[1], R = G.R, dr = ease(ramp(t, WS(9, 4) - .2, S0(10))) * 22, mx = 520 + dr * .8, my = 500 - dr * .5;
  body3(mx, my, 52, 30, { mars: 0, rot: MROT + .2 });
  let ov = `<defs>${MSD}</defs>`;
  const la = ease(ramp(t, WS(9, 1) - .2, WS(9, 1) + .4)), lz = .65 + .35 * Math.sin(t * 9);
  const sx = ex + R * .45, sy = ey - R * .7;
  if (la > 0) ov += `<path d="M${q1(sx)},${q1(sy)} L${q1(mx - 30)},${q1(my + 30)}" stroke="#7aff8a" stroke-width="2.5" opacity="${q2(la * lz)}"/><circle cx="${q1(sx)}" cy="${q1(sy)}" r="5" fill="#bfffc8" opacity="${q2(la)}"/>` + QL((sx + mx) / 2 - 64, (sy + my) / 2 + 6, 'ليزر', la, '#9fffaa', 22);
  const aa = ease(ramp(t, WS(9, 4) - .2, WS(9, 4) + .3));
  ov += arrM(mx + 46, my - 30, mx + 120, my - 78, '#f4c76b', 6, aa);
  if (aa > 0) ov += `<circle cx="${q1(mx)}" cy="${q1(my)}" r="${q1(60 - dr * .2)}" fill="none" stroke="#e8eef8" stroke-width="2" stroke-dasharray="6 6" opacity="${q2(.5 * aa)}"/>`;
  const pa = ease(ramp(t, WS(9, 6) - .2, WS(9, 6) + .3));
  if (pa > 0) ov += `<g opacity="${q2(pa)}">${panel(90, 1080, 540, 120)}${QL(360, 1130, 'يبتعدُ نحوَ ٣٫٨ سم كلَّ سنة', 1, '#f4c76b', 30)}${QL(360, 1176, 'يُقاسُ بالليزر منذ ١٩٦٩', 1, '#cfd8e8', 22)}</g>`;
  ov += QL(360, 1250, 'الأحجامُ والمسافاتُ للتوضيح', .7, '#cfd8e8', 20);
  F.ov = ov; return space(t);
}
// ---------- 10: end ----------
function sceneEarth(t) {
  const q = ease(ramp(t, WS(10, 0) - .2, WS(10, 0) + .6)), b = Math.abs(Math.sin(t * 3)) * 6;
  glE(t, { d: 9.6, el: .3, lon: 40 + (t - S0(10)) * 3, clouds: .45, lights: .4, tg: [0, .64, 0] });
  body3(118, 540, 40, 30, { mars: 0, rot: MROT + .2 });
  F.ov = `<g opacity="${q}"><text x="360" y="440" text-anchor="middle" font-family="Amiri" font-weight="700" font-size="190" fill="#f4c76b" style="filter:drop-shadow(0 6px 20px rgba(0,0,0,.7))">؟</text></g>` +
    `<g opacity="${ramp(t, WS(10, 3) - .3, WS(10, 3) + .1)}" transform="translate(360,${1100 - b})"><rect x="-120" y="-34" width="240" height="68" rx="16" fill="#e53935"/><text x="0" y="14" text-anchor="middle" font-family="Noto Naskh Arabic" font-weight="700" font-size="34" fill="#fff">اشترك</text></g>`;
  return space(t);
}
const SCENES = [{ s: 0, f: sceneHook }, { s: S0(1) - .2, f: sceneOrbit }, { s: S0(3) - .2, f: sceneNights }, { s: S0(4) - .2, f: sceneFlood }, { s: S0(5) - .2, f: sceneHuge },
  { s: S0(6) - .2, f: sceneTear }, { s: S0(7) - .2, f: sceneRain }, { s: WS(7, 8) - .3, f: sceneMelt }, { s: S0(8) - .2, f: sceneDays }, { s: S0(9) - .2, f: sceneTwist }, { s: S0(10) - .2, f: sceneEarth }];
const NOKB = new Set([sceneHook, sceneOrbit, sceneTear, sceneMelt, sceneDays, sceneTwist]);
const XF = .5;
const TLI = [['اليوم ١', NIGHTS()[0]], ['اليوم ٢', NIGHTS()[1]], ['اليوم ٣', NIGHTS()[2]], ['اليوم ٤', NIGHTS()[3]]];
const LIST_ON = new Set([sceneNights]);
const CHIPS = [
  ['c0', 'توقّفَ القمرُ!', 360, 330, 'red big', WS(0, 2) + .1, S0(1) - .3],
  ['c1', 'يدورُ بسرعةِ ١ كم/ث', 360, 330, 'big', WS(1, 4), WS(2, 0) - .3],
  ['c2', 'يسقطُ نحوَنا', 360, 330, 'red big', WS(2, 2), S0(3) - .3],
  ['c3', 'يكبرُ كلَّ ليلة', 300, 330, 'big', WS(3, 7), S0(4) - .3],
  ['c4', 'المدُّ أضعافاً', 360, 330, 'big', WS(4, 3), WS(4, 5) - .2],
  ['c4b', 'تغرقُ المدنُ الساحليّة', 360, 330, 'red big', WS(4, 5), S0(5) - .3],
  ['c5', 'الساعةُ الأخيرة', 360, 330, 'red big', WS(5, 1), S0(6) - .3],
  ['c6', 'يتمزّق!', 360, 330, 'red big', WS(6, 4), S0(7) - .3],
  ['c7', '١٠ كم في الثانية', 360, 330, 'big', WS(7, 4), WS(7, 8) - .3],
  ['c7b', 'يذوبُ سطحُ الأرض', 360, 330, 'red big', WS(7, 15), S0(8) - .3],
  ['c8', 'أقلُّ من ٥ أيّام', 360, 330, 'big', WS(8, 3), S0(9) - .3],
  ['c9', 'المفاجأة!', 360, 330, 'red big', WS(9, 0), S0(10) - .3],
  ['c10', '@MadhaLawLab', 360, 1200, 'dark', WS(10, 4) - .3, 999]];
$('ui').innerHTML = `<div class="list" id="tl" style="height:260px"><div class="hd">كلَّ ليلة</div><div class="rail"></div><div class="fill" id="tlf"></div>` +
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
