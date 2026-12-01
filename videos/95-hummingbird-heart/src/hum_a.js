// ===================== #95 "what if you had a hummingbird's heart?" — scenes =====================
// built on the #94 chain (mrs_h.js: streetMR, ballS ...); 3D only in the end scene (house Earth, gl3d_mrs.js with no moon)
const h1 = v => (+v).toFixed(1), h2 = v => (+v).toFixed(2);
const HL = (x, y, tx, a, col = '#fff', fs = 28, anc = 'middle') => lbl(x, y, tx, a, col, fs, anc);
const hAR = n => String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const hNum = n => hAR(Math.round(n).toLocaleString('en-US').replace(/,/g, '٬'));
function space(t, top = '#070a1f', bot = '#0b0f2b') {
  return `<defs><linearGradient id="spg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient><radialGradient id="nebG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#4b2fa8" stop-opacity=".16"/><stop offset=".55" stop-color="#4b2fa8" stop-opacity=".07"/><stop offset="1" stop-color="#4b2fa8" stop-opacity="0"/></radialGradient></defs>` +
    `<rect width="720" height="1280" fill="url(#spg)"/>` + stars(1, t) + `<circle cx="600" cy="300" r="420" fill="url(#nebG)"/>`;
}
const HMD = `<linearGradient id="hmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f7cc0"/><stop offset=".6" stop-color="#a2c8e8"/><stop offset="1" stop-color="#f2e6c8"/></linearGradient>
<linearGradient id="hbBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f5a3a"/><stop offset=".35" stop-color="#3f9a52"/><stop offset=".62" stop-color="#7cc060"/><stop offset="1" stop-color="#2a5a34"/></linearGradient>
<linearGradient id="hbBelly" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2efe4"/><stop offset="1" stop-color="#b8b4a4"/></linearGradient>
<linearGradient id="hbGor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4a5a"/><stop offset=".45" stop-color="#c8102a"/><stop offset=".75" stop-color="#ff7a3a"/><stop offset="1" stop-color="#6a0818"/></linearGradient>
<radialGradient id="hbFan" gradientUnits="userSpaceOnUse" cx="4" cy="-20" r="86"><stop offset="0" stop-color="#e8f0f0" stop-opacity="0"/><stop offset=".35" stop-color="#e8f0f0" stop-opacity=".04"/><stop offset=".7" stop-color="#f4f8f8" stop-opacity=".12"/><stop offset=".9" stop-color="#f4f8f8" stop-opacity=".08"/><stop offset="1" stop-color="#f4f8f8" stop-opacity="0"/></radialGradient>
<radialGradient id="hrtG" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ec7a6a"/><stop offset=".35" stop-color="#c23a36"/><stop offset=".75" stop-color="#8a1a20"/><stop offset="1" stop-color="#4a0a10"/></radialGradient>
<linearGradient id="aoG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a2026"/><stop offset=".4" stop-color="#e0605a"/><stop offset="1" stop-color="#7a161e"/></linearGradient>
<linearGradient id="pvG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a3e8a"/><stop offset=".45" stop-color="#7a7ed0"/><stop offset="1" stop-color="#30347a"/></linearGradient>
<radialGradient id="atG" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#b8505a"/><stop offset="1" stop-color="#5a1424"/></radialGradient>
<radialGradient id="cutG" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#e07a6e"/><stop offset=".6" stop-color="#b8443e"/><stop offset="1" stop-color="#7a1a20"/></radialGradient>
<linearGradient id="bldG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0403a"/><stop offset="1" stop-color="#9a0e16"/></linearGradient>
<radialGradient id="chGl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff5a4a" stop-opacity=".75"/><stop offset=".45" stop-color="#ff3a2a" stop-opacity=".25"/><stop offset="1" stop-color="#ff3a2a" stop-opacity="0"/></radialGradient>
<radialGradient id="chVig" cx=".5" cy=".55" r=".75"><stop offset="0" stop-color="#4a1418"/><stop offset=".55" stop-color="#22080c"/><stop offset="1" stop-color="#070205"/></radialGradient>
<radialGradient id="warmV" cx=".5" cy=".55" r=".8"><stop offset="0" stop-color="#3a1c10"/><stop offset=".6" stop-color="#1a0c08"/><stop offset="1" stop-color="#080404"/></radialGradient>
<radialGradient id="furG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff2c0" stop-opacity=".95"/><stop offset=".3" stop-color="#ffb040" stop-opacity=".6"/><stop offset=".7" stop-color="#ff5a1a" stop-opacity=".18"/><stop offset="1" stop-color="#ff3a0a" stop-opacity="0"/></radialGradient>
<linearGradient id="barO" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#c8401a"/><stop offset=".6" stop-color="#ff8a2a"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>
<linearGradient id="barGr" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7a8490"/><stop offset="1" stop-color="#c8d0d8"/></linearGradient>
<linearGradient id="scrG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06201a"/><stop offset="1" stop-color="#020c0a"/></linearGradient>
<linearGradient id="bezG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5058"/><stop offset=".1" stop-color="#2e3238"/><stop offset="1" stop-color="#1a1c20"/></linearGradient>
<radialGradient id="flP" cx=".3" cy=".4" r=".8"><stop offset="0" stop-color="#ff6a5a"/><stop offset=".6" stop-color="#d81e2e"/><stop offset="1" stop-color="#8a0a1a"/></radialGradient>
<radialGradient id="insG" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#8ab4d8"/><stop offset="1" stop-color="#3a6488"/></radialGradient>
<radialGradient id="nightIns" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#2a3a64"/><stop offset="1" stop-color="#0a1024"/></radialGradient>
<radialGradient id="flushG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff3a2a" stop-opacity=".55"/><stop offset="1" stop-color="#ff3a2a" stop-opacity="0"/></radialGradient>
<radialGradient id="coldG" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#7ab4ff" stop-opacity="0"/><stop offset="1" stop-color="#2a5ab8" stop-opacity=".55"/></radialGradient>
<linearGradient id="foodG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8a050"/><stop offset="1" stop-color="#9a5a20"/></linearGradient>
<linearGradient id="tblG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a36"/><stop offset="1" stop-color="#5a3820"/></linearGradient>`;
const HDF = () => `${JDEFS()}${HMD}`;

// ---------------- the hummingbird (side view, faces +x, body horizontal before `ang`) ----------------
const HB_BODY = 'M30,-8 C28,-24 8,-29 -14,-25 C-36,-21 -50,-9 -57,4 C-47,14 -27,19 -6,18 C12,17 26,8 30,-8Z';
const HB_BELLY = 'M-52,6 C-42,15 -25,19 -6,18 C12,17 26,8 30,-4 C14,5 -12,8 -52,6Z';
const HB_FOLD = 'M10,-18 C-18,-27 -60,-20 -96,-2 C-62,-6 -26,-4 6,-7Z';
const HB_BLADE = 'M0,-3.5 C18,-9 48,-10.5 80,-5 C86,-3 86,2 80,4 C50,7.5 18,7 0,3.5Z';
// screen point of a local bird point
function hbPt(x, y, s, o, lx, ly) {
  const a = (o.ang ?? -32) * Math.PI / 180, f = o.face || 1, rx = lx * Math.cos(a) - ly * Math.sin(a), ry = lx * Math.sin(a) + ly * Math.cos(a);
  return [x + rx * s * f, y + ry * s];
}
function hbird(x, y, s, o = {}) {
  const t = o.t || 0, f = o.face || 1, ang = o.ang ?? -32, tor = o.torpor || 0, perch = o.perch || tor > 0;
  let g = '';
  // tail: five feathers, fanned a little in hover
  const fan = perch ? .35 : 1;
  for (let i = 0; i < 5; i++) { const q = (i - 2) / 2, a = (168 + q * 16 * fan + (perch ? 6 : 10)) * Math.PI / 180, L = 46 - Math.abs(q) * 6, x0 = -50, y0 = 6, tx = x0 + Math.cos(a) * L, ty = y0 + Math.sin(a) * L, nx = -Math.sin(a) * 5.5, ny = Math.cos(a) * 5.5;
    g += `<path d="M${h1(x0 - nx * .5)},${h1(y0 - ny * .5)} L${h1(tx - nx)},${h1(ty - ny)} Q${h1(tx + Math.cos(a) * 5)},${h1(ty + Math.sin(a) * 5)} ${h1(tx + nx)},${h1(ty + ny)} L${h1(x0 + nx * .5)},${h1(y0 + ny * .5)}Z" fill="${i % 2 ? '#24382a' : '#2e4a32'}" stroke="#14201a" stroke-width=".8"/>` +
      `<path d="M${h1(x0)},${h1(y0)} L${h1(tx)},${h1(ty)}" stroke="#0e1810" stroke-width=".9" opacity=".7"/>`; }
  // far wing (hover): motion fan + ghost blade
  const wph = Math.sin(t * 2 * Math.PI * 7.7), wa = -100 + 62 * wph;
  if (!perch && !o.noFan) {
    const R = 84, a1 = -172 * Math.PI / 180, a2 = -34 * Math.PI / 180, rx = 4, ry = -20;
    g += `<path d="M${rx},${ry} L${h1(rx + Math.cos(a1) * R)},${h1(ry + Math.sin(a1) * R)} A${R},${R} 0 0 1 ${h1(rx + Math.cos(a2) * R)},${h1(ry + Math.sin(a2) * R)}Z" fill="url(#hbFan)"/>`;
    [wa - 26, wa + 22].forEach(b => { g += `<g transform="translate(${rx},${ry}) rotate(${h1(b)})"><path d="${HB_BLADE}" fill="#5a6460" opacity=".13"/></g>`; });
  }
  // body
  g += `<path d="${HB_BODY}" fill="url(#hbBack)"/><path d="${HB_BELLY}" fill="url(#hbBelly)" opacity=".95"/>`;
  // iridescent scale texture on the back
  for (let i = 0; i < 26; i++) { const r = RS(950 + i), bx = -44 + r() * 66, by = -22 + r() * 16 + Math.abs(bx + 10) * .05; if (by > -2) continue; g += `<path d="M${h1(bx - 3)},${h1(by)} q3,3.4 6,0" stroke="${r() > .5 ? '#b8f08a' : '#1e4a2a'}" stroke-width="1.1" fill="none" opacity="${h2(.25 + .3 * r())}"/>`; }
  const sh = .5 + .5 * Math.sin(t * 1.7 + x * .01);
  g += `<ellipse cx="-12" cy="-19" rx="22" ry="4.5" fill="#d8ff9a" opacity="${h2(.18 + .22 * sh)}" transform="rotate(-6,-12,-19)"/>`;
  g += `<path d="${HB_BODY}" fill="#000" filter="url(#grainR)" opacity=".18"/>`;
  // fluffed feathers in torpor
  if (tor > 0) g += `<path d="M30,-8 C30,-30 6,-36 -16,-32 C-40,-28 -58,-12 -62,4 C-50,20 -26,26 -4,24 C16,22 32,10 30,-8Z" fill="url(#hbBack)" opacity="${h2(.55 * tor)}"/><path d="M-56,8 C-40,22 -20,26 -2,24 C18,22 32,10 32,-2 C14,8 -14,12 -56,8Z" fill="url(#hbBelly)" opacity="${h2(.8 * tor)}"/>`;
  // head, crown, gorget, eye, bill
  g += `<circle cx="36" cy="-16" r="14" fill="#2e7a46"/><path d="M22,-20 C24,-32 46,-34 50,-20 C42,-26 30,-26 22,-20Z" fill="#1e5a34"/><circle cx="36" cy="-16" r="14" fill="#000" filter="url(#grainR)" opacity=".15"/>`;
  const gs = .7 + .3 * Math.sin(t * 2.3 + 1);
  g += `<path d="M25,-9 C31,-1 43,-3 49,-12 C48,-1 40,9 27,9 C21,7 19,0 25,-9Z" fill="url(#hbGor)"/><path d="M29,-5 C34,0 41,-1 46,-8" stroke="#ffd0b0" stroke-width="1.6" fill="none" opacity="${h2(.55 * gs)}"/>` +
    Array.from({ length: 7 }, (_, i) => `<path d="M${27 + i * 3},${-2 + (i % 2) * 3} q1.5,2 3,0" stroke="#4a0410" stroke-width=".9" fill="none" opacity=".5"/>`).join('');
  if (tor > .5) g += `<path d="M38.5,-19 q3.5,1.6 7,0" stroke="#0a0a0a" stroke-width="1.6" fill="none"/>`;
  else g += `<circle cx="42" cy="-19" r="3.3" fill="#0a0806"/><circle cx="43.2" cy="-20.2" r="1.1" fill="#fff"/>`;
  g += `<ellipse cx="33.5" cy="-21" rx="2" ry="1.3" fill="#f4f0e4" opacity=".85"/>`;
  g += `<path d="M48,-19.5 L106,-14.2 L106,-12.6 L49,-11.6Z" fill="#1c1816"/><path d="M50,-18 L100,-13.8" stroke="#6a625a" stroke-width=".8" opacity=".7"/>`;
  // feet
  g += perch ? `<path d="M2,16 l-2,7 m2,-7 l4,7 M-6,15 l-2,7 m2,-7 l4,7" stroke="#1a1410" stroke-width="1.6" stroke-linecap="round"/>` : `<path d="M0,17 q-3,4 -7,5 M-6,16 q-3,4 -7,5" stroke="#1a1410" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
  // near wing
  if (perch) g += `<path d="${HB_FOLD}" fill="#3a3c34"/><path d="M6,-12 C-24,-16 -58,-10 -90,-2" stroke="#6a6a5a" stroke-width="1" fill="none" opacity=".6"/><path d="M8,-16 C-6,-22 -20,-22 -30,-20" stroke="#2e6a40" stroke-width="5" fill="none" opacity=".7"/>`;
  else {
    g += `<g transform="translate(4,-20) rotate(${h1(wa)})"><path d="${HB_BLADE}" fill="#4a5450" opacity=".42"/><path d="M6,0 L80,-1" stroke="#22282a" stroke-width="1" opacity=".5"/>` +
      [24, 40, 56, 70].map(q => `<path d="M${q},-6 L${q + 8},5" stroke="#22282a" stroke-width=".7" opacity=".35"/>`).join('') + `<path d="M0,-3.5 C18,-9 48,-10.5 80,-5" stroke="#dfe8e8" stroke-width="1" fill="none" opacity=".35"/></g>`;
    g += `<path d="M10,-20 C2,-26 -8,-26 -14,-22 C-6,-18 2,-16 10,-20Z" fill="#2e6a40"/>`;
  }
  if (o.heart) g += `<circle cx="14" cy="-2" r="16" fill="url(#chGl)" opacity="${h2(o.heart)}"/>` + heartA(14, -2, .07 * (1 + .14 * (o.beat || 0)), 0, { a: o.heart * .95 });
  const sha = o.shadow ?? 0;
  return `<g transform="translate(${h1(x)},${h1(y)}) scale(${h2(s * f)},${h2(s)}) rotate(${h1(ang)})">${g}</g>` + (sha ? `<ellipse cx="${h1(x)}" cy="${h1(o.gy)}" rx="${h1(40 * s)}" ry="${h1(6 * s)}" fill="#000" opacity="${h2(sha)}" filter="url(#blur5)"/>` : '');
}
// red trumpet flower: base at (0,0), tube along +x
function flowT(x, y, s, a, o = {}) {
  const op = o.open ?? 1;
  return `<g transform="translate(${h1(x)},${h1(y)}) rotate(${h1(a)}) scale(${h2(s)})"><path d="M-10,-6 L6,-7 L8,0 L6,7 L-10,6Z" fill="#3e6e2a"/><path d="M-10,-6 L-22,-11 M-10,6 L-22,11" stroke="#3e6e2a" stroke-width="3"/>` +
    `<path d="M4,-6 C22,-7 40,-9 54,-${h1(12 + 4 * op)} L58,${h1(12 + 4 * op)} C40,9 22,7 4,6Z" fill="url(#flP)"/><path d="M8,-3 C26,-4 40,-5 52,-7" stroke="#ffb0a0" stroke-width="2" fill="none" opacity=".45"/>` +
    `<ellipse cx="58" cy="-${h1(15 * op)}" rx="6" ry="${h1(8 * op + 2)}" fill="#e02a36" transform="rotate(-24,58,-${h1(15 * op)})"/><ellipse cx="62" cy="0" rx="5" ry="${h1(8 * op + 2)}" fill="#ff4a4a"/><ellipse cx="58" cy="${h1(15 * op)}" rx="6" ry="${h1(8 * op + 2)}" fill="#c81a2a" transform="rotate(24,58,${h1(15 * op)})"/>` +
    `<ellipse cx="58" cy="0" rx="3" ry="${h1(9 * op)}" fill="#5a0812" opacity=".7"/><path d="M50,0 L76,-4 M50,1 L76,4" stroke="#f4e0b0" stroke-width="1.2"/><circle cx="76" cy="-4" r="1.8" fill="#ffd24a"/><circle cx="76" cy="4" r="1.8" fill="#ffd24a"/></g>`;
}
// a flowering shrub branch from (x0,y0) to (x1,y1) with leaves and trumpets
function flowBranch(x0, y0, x1, y1, seed, t, o = {}) {
  const r = RS(seed), n = o.n || 6, s = o.s || 1, cx = (x0 + x1) / 2 + (o.bend ?? 60), cy = (y0 + y1) / 2;
  const P = q => [(1 - q) * (1 - q) * x0 + 2 * (1 - q) * q * cx + q * q * x1, (1 - q) * (1 - q) * y0 + 2 * (1 - q) * q * cy + q * q * y1];
  let g = `<path d="M${x0},${y0} Q${h1(cx)},${h1(cy)} ${x1},${y1}" stroke="#3e5a26" stroke-width="${h1(6 * s)}" fill="none" stroke-linecap="round"/><path d="M${x0 - 2},${y0} Q${h1(cx - 2)},${h1(cy)} ${x1 - 2},${y1}" stroke="#7a9a4a" stroke-width="${h1(1.6 * s)}" fill="none" opacity=".6"/>`;
  for (let i = 0; i < 10; i++) { const q = .1 + i * .09, p = P(q), sd = i % 2 ? 1 : -1, la = (sd > 0 ? 30 : 150) + (r() - .5) * 40, sw = Math.sin(t * 1.3 + i) * 3;
    g += `<g transform="translate(${h1(p[0])},${h1(p[1])}) rotate(${h1(la + sw)}) scale(${h2(s * (.8 + .4 * r()))})"><path d="M0,0 C10,-9 30,-10 44,0 C30,10 10,9 0,0Z" fill="${r() > .5 ? '#3e7a2e' : '#4e8a36'}"/><path d="M0,0 L42,0" stroke="#2a4a1e" stroke-width="1.2"/><path d="M0,0 C10,-9 30,-10 44,0" stroke="#8ab85a" stroke-width="1" fill="none" opacity=".5"/></g>`; }
  for (let i = 0; i < n; i++) { const q = .35 + i / n * .65, p = P(q), a = (o.fa ?? 70) + (r() - .5) * 70 + Math.sin(t * 1.1 + i) * 2; g += flowT(p[0], p[1], s * (.8 + .3 * r()), a); }
  return g;
}
// garden background (sky, far city, forest, trees, meadow); returns svg
function garden(t, o = {}) {
  let s = `<rect x="-20" y="-20" width="760" height="1320" fill="url(#hmSky)"/>` + sun3(o.sx ?? 590, o.sy ?? 500, .85) + cumulus(180 + t * 4, 480, 240, 951, { a: .75 }) + cumulus(560 + t * 3, 580, 170, 953, { a: .55 });
  s += farCity(o.seed || 955, 868, '#a8b4c4', { hk: .55 }) + `<rect x="-20" y="780" width="760" height="90" fill="#eee6cc" opacity=".25"/>`;
  s += forestR(880, 34, 22, 70, 957, '#4a7a3a', { haze: .4, hazeCol: '#c8d4c4' });
  (o.trees || [[60, 930, 320, 961], [680, 920, 330, 963]]).forEach(([tx, ty, h, sd]) => { s += treeR(tx, ty, h, sd, t); });
  s += meadow(880, 1300, t);
  if (o.path !== 0) s += `<path d="M-20,1010 C200,990 520,1000 740,980 L740,1022 C520,1042 200,1034 -20,1056Z" fill="#cdbf9e"/><path d="M-20,1010 C200,990 520,1000 740,980 L740,1022 C520,1042 200,1034 -20,1056Z" fill="#000" filter="url(#grainR)" opacity=".18"/>`;
  return s;
}
// ---------------- the human heart (anatomical, front view), ~200 x 330 local units ----------------
const HR_VENT = 'M-92,-34 C-104,20 -70,90 30,150 C46,158 56,150 62,138 C94,80 108,10 92,-50 C80,-74 40,-70 0,-60 C-40,-52 -80,-60 -92,-34Z';
function heartA(x, y, s, b, o = {}) {
  const a = o.a ?? 1, k = 1 - .07 * b, ka = 1 + .05 * b;
  let g = `<path d="M-64,-150 L-32,-150 L-30,-60 L-62,-56Z" fill="url(#pvG)"/><ellipse cx="-48" cy="-150" rx="16" ry="5" fill="#2a2e6a"/>` +
    `<path d="M-20,-60 C-24,-120 -10,-172 30,-174 C72,-176 90,-140 90,-100 L62,-100 C62,-130 50,-148 30,-148 C8,-148 6,-110 8,-60Z" fill="url(#aoG)"/>` +
    [[4, 18], [28, 14], [50, 13]].map(([bx, w]) => `<path d="M${bx},-168 L${bx},-206 L${bx + w},-206 L${bx + w},-166Z" fill="url(#aoG)"/><ellipse cx="${bx + w / 2}" cy="-206" rx="${w / 2}" ry="3.5" fill="#5a0c14"/>`).join('') +
    `<path d="M16,-160 C26,-166 46,-168 60,-160" stroke="#ffb0a0" stroke-width="3" fill="none" opacity=".45"/>`;
  g += `<g transform="translate(-60,-60) scale(${h2(ka)}) translate(60,60)"><path d="M-98,-40 C-116,-72 -86,-100 -56,-90 C-34,-82 -28,-52 -40,-30Z" fill="url(#atG)"/></g>` +
    `<path d="M-6,-40 C-8,-84 12,-112 42,-120 L58,-98 C34,-90 22,-70 24,-40Z" fill="url(#pvG)"/><path d="M42,-120 C62,-126 88,-120 104,-110 L98,-92 C82,-100 66,-102 54,-98Z" fill="url(#pvG)"/>` +
    `<g transform="translate(76,-58) scale(${h2(ka)}) translate(-76,58)"><path d="M62,-72 C84,-86 104,-68 94,-48 C86,-38 70,-44 62,-56Z" fill="url(#atG)"/></g>`;
  g += `<g transform="translate(0,40) scale(${h2(k)},${h2(1 - .04 * b)}) translate(0,-40)"><path d="${HR_VENT}" fill="url(#hrtG)"/><path d="${HR_VENT}" fill="#000" filter="url(#grainR)" opacity=".22"/>` +
    `<path d="M-90,-36 C-50,-50 20,-54 94,-48" stroke="#e8c070" stroke-width="10" fill="none" opacity=".55"/><path d="M14,-52 C20,0 32,70 42,138" stroke="#e6c27a" stroke-width="11" fill="none" opacity=".38"/>` +
    `<path d="M14,-52 C20,0 32,70 42,138" stroke="#a0262a" stroke-width="4" fill="none"/><path d="M22,0 C8,22 -12,40 -22,62 M30,52 C18,72 0,92 -6,112 M18,-24 C34,-10 52,6 62,24" stroke="#a0262a" stroke-width="2.4" fill="none"/>` +
    `<path d="M-42,-40 C-54,10 -44,62 -12,112 M-58,0 C-70,20 -72,40 -66,60" stroke="#4a4aa8" stroke-width="2.6" fill="none" opacity=".65"/>` +
    `<ellipse cx="-46" cy="4" rx="22" ry="52" fill="#fff" opacity=".16" transform="rotate(-18,-46,4)"/><path d="M-70,-20 C-76,10 -68,40 -52,62" stroke="#fff" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>` +
    `<path d="M70,-20 C80,30 64,90 40,140" stroke="#2a0408" stroke-width="10" fill="none" opacity=".25"/></g>`;
  return `<g transform="translate(${h1(x)},${h1(y)}) scale(${h2(s)})" opacity="${h2(a)}">${g}</g>`;
}
// cut-open heart: four chambers, blood level `fill` (0..1) in the ventricles
function heartX(x, y, s, fill, b, id) {
  const k = 1 - .05 * b;
  const OUT = 'M-96,-58 C-112,-30 -100,40 -60,90 C-30,128 10,150 40,160 C52,150 60,130 72,100 C100,40 108,-20 96,-56 C84,-86 50,-92 20,-84 C0,-96 -30,-98 -52,-88 C-76,-84 -92,-74 -96,-58Z';
  const RC = 'M-84,-56 C-90,-80 -56,-86 -40,-74 C-30,-64 -30,-44 -32,-30 L-28,-18 C-30,16 -28,60 -24,96 C-64,70 -88,24 -80,-18 L-80,-30 C-84,-38 -86,-46 -84,-56Z';
  const LC = 'M0,-60 C-2,-84 50,-88 70,-72 C82,-60 78,-42 66,-30 L58,-18 C64,40 54,94 34,128 C6,90 -8,34 -4,-18 L2,-30 C0,-40 -1,-50 0,-60Z';
  const lev = (top, bot, f) => bot - (bot - top) * f;
  let g = `<defs><clipPath id="cv${id}"><path d="${RC}"/><path d="${LC}"/></clipPath><clipPath id="co${id}"><path d="${OUT}"/></clipPath></defs>`;
  g += `<path d="M-84,-160 L-58,-160 L-56,-70 L-82,-70Z" fill="url(#pvG)"/><ellipse cx="-71" cy="-160" rx="13" ry="4" fill="#2a2e6a"/>` +
    `<path d="M-4,-70 L-6,-140 C-6,-180 76,-184 82,-130 L82,-90 L58,-90 L58,-126 C54,-152 20,-152 20,-136 L22,-70Z" fill="url(#aoG)"/>` +
    [[6, 14], [26, 12], [46, 11]].map(([bx, w]) => `<path d="M${bx},-166 L${bx},-196 L${bx + w},-196 L${bx + w},-164Z" fill="url(#aoG)"/><ellipse cx="${bx + w / 2}" cy="-196" rx="${w / 2}" ry="3" fill="#5a0c14"/>`).join('') +
    `<path d="M-36,-74 C-38,-110 -14,-124 18,-122 L22,-104 C0,-104 -14,-94 -14,-74Z" fill="url(#pvG)"/>`;
  g += `<g transform="translate(0,40) scale(${h2(k)}) translate(0,-40)"><path d="${OUT}" fill="url(#cutG)"/><g clip-path="url(#co${id})">` +
    Array.from({ length: 16 }, (_, i) => `<path d="M-120,${-70 + i * 15} C-40,${-90 + i * 18} 40,${-60 + i * 12} 120,${-90 + i * 16}" stroke="#7a1a20" stroke-width="1.4" fill="none" opacity=".22"/>`).join('') +
    `<path d="${OUT}" fill="#000" filter="url(#grainR)" opacity=".2"/></g><path d="${OUT}" fill="none" stroke="#f0a090" stroke-width="2.5" opacity=".5"/>` +
    `<path d="M-90,-42 C-60,-30 30,-30 92,-44" stroke="#e8c070" stroke-width="6" fill="none" opacity=".35"/>` +
    [RC, LC].map(d => `<path d="${d}" fill="#3a0a10"/><path d="${d}" fill="none" stroke="#5a1018" stroke-width="3"/>`).join('') +
    `<g clip-path="url(#cv${id})"><rect x="-100" y="${h1(lev(-50, 128, fill))}" width="200" height="300" fill="url(#bldG)"/><path d="M-100,${h1(lev(-50, 128, fill))} H100" stroke="#ff8a7a" stroke-width="2" opacity=".7"/></g>` +
    `<path d="M-80,-26 C-76,-10 -70,0 -64,6 M-30,-26 C-32,-10 -36,0 -42,6 M0,-26 C2,-8 6,2 12,8 M60,-26 C56,-8 52,2 46,8" stroke="#f2cfc4" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-64,6 L-58,40 M-42,6 L-46,44 M12,8 L18,60 M46,8 L40,62" stroke="#f2cfc4" stroke-width="1" opacity=".6"/>` +
    `<path d="M-70,-50 C-80,-20 -76,20 -64,50" stroke="#fff" stroke-width="3" fill="none" opacity=".12"/></g>`;
  return `<g transform="translate(${h1(x)},${h1(y)}) scale(${h2(s)})">${g}</g>`;
}
// ECG
const ecgV = (p, w = 1) => { const G = (c, sg) => Math.exp(-((p - c) ** 2) / (2 * (sg * w) ** 2)); return .12 * G(.16, .03) - .12 * G(.3, .008) + G(.33, .009) - .28 * G(.365, .01) + .28 * G(.62, .05); };
// phase of a heart whose rate goes from b0 to b1 between ta and tb (beats, integrated)
const bphase = (tt, b0, b1 = b0, ta = 0, tb = 1) => { if (tt <= ta) return tt * b0 / 60; const p0 = ta * b0 / 60; if (tt >= tb) return p0 + (tb - ta) * (b0 + b1) / 120 + (tt - tb) * b1 / 60; const u = (tt - ta) / (tb - ta), bb = lerp(b0, b1, u); return p0 + (tt - ta) * (b0 + bb) / 120; };
function monitor(x, y, w, h, t, o = {}) {
  const win = o.win || 3, n = o.n || 300, cur = ((t / win) % 1 + 1) % 1, col = o.col || '#4aff8a', ph = o.ph || (tt => tt * 70 / 60), amp = h * .32, base = y + h * .62;
  let s = `<rect x="${x - 14}" y="${y - 14}" width="${w + 28}" height="${h + 28}" rx="18" fill="url(#bezG)"/><rect x="${x - 14}" y="${y - 14}" width="${w + 28}" height="${h + 28}" rx="18" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="2"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="url(#scrG)"/>`;
  for (let gx = 0; gx <= w; gx += 24) s += `<path d="M${x + gx},${y} V${y + h}" stroke="${col}" stroke-opacity=".08" stroke-width="1"/>`;
  for (let gy = 0; gy <= h; gy += 24) s += `<path d="M${x},${y + gy} H${x + w}" stroke="${col}" stroke-opacity=".08" stroke-width="1"/>`;
  const tw = o.tw ?? w * .7;
  let A = [], B = [];
  for (let i = 0; i <= n; i++) { const u = i / n; if (u > cur && u < cur + .04) continue; const tt = t - ((cur - u + 1) % 1) * win, p = ph(tt), v = ecgV(((p % 1) + 1) % 1, o.wf || 1), px = x + 8 + u * (tw - 16), py = base - v * amp;
    (u <= cur ? A : B).push(`${h1(px)},${h1(py)}`); }
  [A, B].forEach(L => { if (L.length > 1) s += `<polyline points="${L.join(' ')}" fill="none" stroke="${col}" stroke-width="7" stroke-opacity=".18" stroke-linejoin="round"/><polyline points="${L.join(' ')}" fill="none" stroke="${col}" stroke-width="2.6" stroke-linejoin="round"/>`; });
  const cx = x + 8 + cur * (tw - 16), tt = t, cv = ecgV(((ph(tt) % 1) + 1) % 1, o.wf || 1);
  s += `<circle cx="${h1(cx)}" cy="${h1(base - cv * amp)}" r="4" fill="#fff"/><circle cx="${h1(cx)}" cy="${h1(base - cv * amp)}" r="10" fill="${col}" opacity=".3"/>`;
  // number block
  const nx = x + tw + (w - tw) / 2;
  s += `<path d="M${x + tw},${y + 8} V${y + h - 8}" stroke="${col}" stroke-opacity=".25"/>` +
    `<text x="${h1(nx)}" y="${y + h * .62}" text-anchor="middle" direction="ltr" font-family="Noto Naskh Arabic" font-weight="700" font-size="${o.fs || 46}" fill="${col}">${o.num}</text>` +
    `<text x="${h1(nx)}" y="${y + h * .88}" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic" font-weight="700" font-size="18" fill="${col}" opacity=".85">نبضة/دقيقة</text>`;
  // heart blink
  const blink = Math.max(0, 1 - (((ph(tt) % 1) + 1) % 1 - .33 + 1) % 1 * 6);
  s += `<path d="M${h1(nx)},${y + 30} c-6,-8 -16,-4 -14,4 c2,6 14,12 14,12 c0,0 12,-6 14,-12 c2,-8 -8,-12 -14,-4Z" fill="${col}" opacity="${h2(.35 + .65 * blink)}"/>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h * .35}" rx="6" fill="#fff" opacity=".04"/>`;
  if (o.lab) s += HL(x + tw / 2, y - 26, o.lab, 1, o.labCol || '#fff', 26);
  return s;
}
// a stopwatch with a one-second sweep and 20 beat ticks
function stopW(x, y, r, t, t0, a) {
  if (a <= 0) return ''; const u = Math.max(0, t - t0) % 1, ang = u * 360 - 90, nb = t < t0 ? 0 : Math.floor(u * 20) + 1;
  let s = `<g opacity="${h2(a)}"><circle cx="${x + 4}" cy="${y + 6}" r="${r + 10}" fill="#000" opacity=".35" filter="url(#blur5)"/><rect x="${x - 12}" y="${y - r - 30}" width="24" height="22" rx="5" fill="#9aa2aa"/><circle cx="${x}" cy="${y}" r="${r + 10}" fill="#c8ced4"/><circle cx="${x}" cy="${y}" r="${r + 4}" fill="#5a626a"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f6f4ee"/>`;
  for (let i = 0; i < 20; i++) { const q = (i / 20) * 2 * Math.PI - Math.PI / 2, on = i < nb; s += `<circle cx="${h1(x + Math.cos(q) * (r - 12))}" cy="${h1(y + Math.sin(q) * (r - 12))}" r="${on ? 5 : 3}" fill="${on ? '#e0302a' : '#9a9a9a'}"/>`; }
  s += `<path d="M${x},${y} L${h1(x + Math.cos(ang * Math.PI / 180) * (r - 18))},${h1(y + Math.sin(ang * Math.PI / 180) * (r - 18))}" stroke="#1a1a1a" stroke-width="3.5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="5" fill="#c0392b"/>` +
    `<path d="M${x - r * .6},${y - r * .58} A${r * .82},${r * .82} 0 0 1 ${x + r * .25},${y - r * .8}" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/>` +
    `<text x="${x}" y="${y + r * .45}" text-anchor="middle" direction="ltr" font-family="Noto Naskh Arabic" font-weight="700" font-size="${h1(r * .42)}" fill="#c0302a">${hAR(nb)}</text></g>`;
  return s;
}
// chest glow + small x-ray heart at the person's chest (call right after hero())
function chestH(t, rate, a, sc = .1) {
  if (a <= 0) return ''; const p = HP.chest, ph = ((t * rate / 60) % 1), b = Math.max(0, Math.sin(ph * Math.PI * 2)) ** 3;
  return `<circle cx="${h1(p[0] + 4)}" cy="${h1(p[1] - 4)}" r="${h1(46 + 10 * b)}" fill="url(#chGl)" opacity="${h2(a * (.6 + .4 * b))}"/>` + heartA(p[0] + 4, p[1] - 2, sc * (1 + .1 * b), b, { a: a * .92 });
}
// round inset (clip) with a frame
function insetC(cx, cy, R, a, inner, id, bg = 'url(#insG)') {
  if (a <= 0) return '';
  return `<g opacity="${h2(a)}"><defs><clipPath id="ic${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs><circle cx="${cx + 4}" cy="${cy + 8}" r="${R + 8}" fill="#000" opacity=".35" filter="url(#blur5)"/>` +
    `<g clip-path="url(#ic${id})"><circle cx="${cx}" cy="${cy}" r="${R}" fill="${bg}"/>${inner}</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#f4c76b" stroke-width="5"/></g>`;
}
// compact thermometer (v in °C, 0..45 scale)
function thermoC(x, y, v, a, lab) {
  if (a <= 0) return ''; const top = y - 240, bot = y, k = clamp(v / 45), lev = bot - 26 - k * (bot - 50 - top), hot = mix('#3a8ae0', '#e8402a', clamp((v - 15) / 25));
  let s = `<g opacity="${h2(a)}">` + panel(x - 62, top - 70, 124, 350);
  s += `<rect x="${x - 13}" y="${top}" width="26" height="${bot - top - 8}" rx="13" fill="#e8eef4" opacity=".92"/><circle cx="${x}" cy="${bot - 8}" r="27" fill="${hot}"/><rect x="${x - 6.5}" y="${h1(lev)}" width="13" height="${h1(bot - 8 - lev)}" fill="${hot}"/><rect x="${x - 9}" y="${top + 6}" width="4" height="${bot - top - 30}" rx="2" fill="#fff" opacity=".6"/>`;
  [0, 20, 40].forEach(q => { const yy = bot - 26 - (q / 45) * (bot - 50 - top); s += `<path d="M${x + 15},${h1(yy)} L${x + 26},${h1(yy)}" stroke="#fff" stroke-width="2"/>`; });
  return s + `<text x="${x}" y="${top - 22}" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic" font-weight="700" font-size="34" fill="${v > 30 ? '#ffb08a' : '#a8d4ff'}">${lab}</text></g>`;
}
// a plate (side-ish view) with food amount k (0 = empty)
function plateH(x, y, s, k, seed) {
  const r = RS(seed);
  let g = `<ellipse cx="0" cy="6" rx="60" ry="13" fill="#000" opacity=".25" filter="url(#blur2)"/><ellipse cx="0" cy="0" rx="58" ry="15" fill="#f4f2ec"/><ellipse cx="0" cy="-2" rx="42" ry="9" fill="#dcd8ce"/>`;
  if (k > 0) { g += `<ellipse cx="0" cy="${h1(-6 * k)}" rx="${h1(38 * k + 4)}" ry="${h1(12 * k + 2)}" fill="#f2e2b8"/>`; for (let i = 0; i < 6; i++) { const dx = (r() - .5) * 50 * k, dy = -8 * k - r() * 10 * k; g += `<ellipse cx="${h1(dx)}" cy="${h1(dy)}" rx="${h1(9 * k + 2)}" ry="${h1(6 * k + 1.5)}" fill="${['#c8562a', '#5a9a3a', '#e8b04a', '#8a3a1a'][i % 4]}"/>`; } }
  return `<g transform="translate(${h1(x)},${h1(y)}) scale(${h2(s)})">${g}</g>`;
}

// ---------- 0: hook: a hummingbird hovers at a red flower; your chest glows with its heart ----------
function sceneHook(t) {
  const T = t, BX = 470 - 8 * Math.sin(t * 1.3), BY = 610 + 6 * Math.sin(t * 2.1), BS = 2.15, bo = { t, ang: -28 };
  const tip = hbPt(BX, BY, BS, bo, 104, -13);
  const ha = ease(ramp(t, WS(0, 3) - .2, WS(0, 4) + .2));
  let s = `<defs>${HDF()}</defs>` + garden(t, { trees: [[50, 940, 330, 961], [700, 930, 300, 963]] });
  // you
  s += hero(150, 1200, Object.assign({ s: 1.2, face: 1, lookUp: .55, shade: 1, aF: [.1, .35], aB: [-.05, .25] }, YOU)) + chestH(t, 1200, ha, .085);
  // flowering branch from the right edge to the bill tip
  s += flowBranch(760, 1100, tip[0] + 64, tip[1] + 30, 971, t, { n: 4, s: 1.1, bend: -40, fa: 150 }) + flowT(tip[0] + 72, tip[1] + 4, 1.25, 190) + flowT(tip[0] + 96, tip[1] + 70, 1.1, 210) + flowT(tip[0] + 40, tip[1] + 110, 1.05, 240);
  s += flowBranch(420, 1300, 330, 1060, 977, t, { n: 3, s: 1, bend: 50, fa: 250 }) + flowBranch(470, 1300, 560, 1120, 979, t, { n: 3, s: .95, bend: -40, fa: 290 });
  s += hbird(BX, BY, BS, Object.assign({ heart: ease(ramp(t, WS(0, 3), WS(0, 4))), beat: Math.abs(Math.sin(t * 31)) }, bo));
  noEarth(); F.ov = ''; return s;
}
// ---------- 1: your heart 70 vs the hummingbird 1,200 ----------
function scenePulse(t) {
  const st = S0(1) - .2, T = t - st, ha = ease(ramp(t, st, st + .5)), ba = ease(ramp(t, WS(1, 8) - .3, WS(1, 9)));
  const BX = 540, BY = 900 + 5 * Math.sin(t * 2), bo = { t, ang: -30, face: -1 };
  const tip = hbPt(BX, BY, 1.5, bo, 104, -13);
  const hc = Math.round(lerp(0, 1200, ease(ramp(t, WS(1, 10), WS(1, 15) + .3))));
  let s = `<defs>${HDF()}${mulF('pd1', .35)}</defs><g filter="url(#pd1)">` + garden(t + 4, { trees: [[680, 930, 330, 963]] }) + `</g><rect x="-20" y="-20" width="760" height="1320" fill="#0a0e1c" opacity=".35"/>`;
  s += hero(170, 1220, Object.assign({ s: 1.15, face: 1, lookUp: .2, shade: 1 }, YOU)) + chestH(t, 70, 1, .085);
  s += flowBranch(330, 1290, tip[0] - 64, tip[1] + 14, 973, t, { n: 2, s: 1, bend: -40, fa: 300 }) + flowT(tip[0] - 70, tip[1] - 2, 1.2, 350);
  s += `<g opacity="${h2(ba)}">` + hbird(BX, BY, 1.5, Object.assign({ heart: 1, beat: Math.abs(Math.sin(t * 31)) }, bo)) + `</g>`;
  s += `<g opacity="${h2(ha)}">` + monitor(38, 440, 300, 170, t, { ph: tt => tt * 70 / 60, num: hAR(70), lab: 'قلبُك', labCol: '#ffd27a', tw: 196 }) + `</g>`;
  s += `<g opacity="${h2(ba)}">` + monitor(382, 440, 300, 170, t, { ph: tt => bphase(tt, 0, 1200, WS(1, 9), WS(1, 15)), num: hAR(hc), lab: 'الطنّان', labCol: '#9af0b0', tw: 186, n: 520, wf: 1.6, fs: 40, col: '#ff6a5a' }) + `</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 2: twenty beats every second ----------
function sceneSecond(t) {
  const st = S0(2) - .2, T = t - st, t0 = WS(2, 1) - .1, b = Math.abs(Math.sin(t * Math.PI * 20 + .4)), ca = ease(ramp(t, st, st + .5));
  let s = `<defs>${HDF()}</defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#chVig)"/>`;
  // faint ribs behind the heart
  for (let i = 0; i < 6; i++) { const y = 520 + i * 92; s += `<path d="M360,${y} C250,${y - 30} 120,${y + 10} 60,${y + 90}" stroke="#e8c8b8" stroke-width="22" fill="none" opacity=".07" stroke-linecap="round"/><path d="M360,${y} C470,${y - 30} 600,${y + 10} 660,${y + 90}" stroke="#e8c8b8" stroke-width="22" fill="none" opacity=".07" stroke-linecap="round"/>`; }
  s += `<rect x="345" y="420" width="30" height="760" rx="12" fill="#e8c8b8" opacity=".06"/>`;
  // the heart with motion ghosts
  const HX = 330, HY = 830, HS = 1.45;
  s += `<circle cx="${HX}" cy="${HY}" r="330" fill="url(#chGl)" opacity="${h2(.35 + .25 * b)}"/>`;
  s += `<g opacity=".22">${heartA(HX, HY, HS * 1.04, 0)}</g>` + heartA(HX, HY, HS, b);
  s += stopW(560, 520, 92, t, t0, ca);
  const ra = ease(ramp(t, WS(2, 5) - .2, WS(2, 5) + .3));
  s += `<g opacity="${h2(ra)}">${panel(470, 1120, 220, 100)}<text x="580" y="1188" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic" font-weight="700" font-size="40" fill="#ffd27a">${hAR(20)} / ثانية</text></g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 3: 250 breaths a minute, body at 40 °C (walking in the street) ----------
function sceneBreath(t) {
  const st = S0(3) - .2, T = t - st, la = ease(ramp(t, st + .2, st + .7)), ta = ease(ramp(t, WS(3, 7) - .3, WS(3, 8)));
  const br = .5 + .5 * Math.sin(t * Math.PI * 2 * 4.17), bc = Math.round(lerp(0, 250, ease(ramp(t, WS(3, 1), WS(3, 6)))));
  const hx = 300 + 34 * T, wk = T * 2.6;
  const flush = ta;
  const me = hero(hx, 1160, Object.assign({ s: 1.0, face: 1, walk: wk, amp: .42, shade: 1 }, YOU));
  const hp = HP.head;
  let top = me + chestH(t, 1200, .8, .07) + `<ellipse cx="${h1(hp[0] + 4)}" cy="${h1(hp[1] + 2)}" rx="22" ry="24" fill="url(#flushG)" opacity="${h2(flush)}"/>`;
  // short quick puffs from the mouth
  for (let i = 0; i < 3; i++) { const p = ((t * 4.17 + i / 3) % 1); top += `<ellipse cx="${h1(hp[0] + 24 + p * 30)}" cy="${h1(hp[1] + 10 - p * 6)}" rx="${h1(4 + p * 10)}" ry="${h1(3 + p * 6)}" fill="#fff" opacity="${h2((1 - p) * .35)}" filter="url(#blur2)"/>`; }
  // heat shimmer around the body
  if (ta > 0) for (let i = 0; i < 5; i++) { const p = ((t * .8 + i / 5) % 1), yy = hp[1] - 20 - p * 120; top += `<path d="M${h1(hp[0] - 30 + i * 12)},${h1(yy)} q8,-10 0,-20 q-8,-10 0,-20" stroke="#ffb07a" stroke-width="3" fill="none" opacity="${h2(ta * .5 * Math.sin(p * Math.PI))}"/>`; }
  const other = hero(620 - 30 * T, 1092, Object.assign({ s: .82, face: -1, walk: T * 2.2 + 1.1, amp: .42 }, gp(0)));
  let s = `<defs>${HDF()}</defs>` + streetMR(t, { id: 'b3', N: 0, win: 0, fg: other, top });
  // lungs inset (left top)
  const lg = `<rect x="40" y="420" width="250" height="250" fill="#14182a"/>` + `<g transform="translate(165,560) scale(${h2(1 + .12 * br)},${h2(1 + .08 * br)}) translate(-165,-560)">${lungs(165, 560, .95, 0)}</g>`;
  s += `<g opacity="${h2(la)}">${panel(30, 400, 270, 340)}<g>${`<defs><clipPath id="lgC"><rect x="40" y="410" width="250" height="250" rx="12"/></clipPath></defs><g clip-path="url(#lgC)">${lg}</g>`}</g>` +
    `<text x="165" y="712" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic" font-weight="700" font-size="34" fill="#ffd27a">${hAR(bc)} نَفَساً/دقيقة</text></g>`;
  s += thermoC(388, 720, lerp(37, 40, ta), ta, hAR(Math.round(lerp(37, 40, ta))) + '°');
  noEarth(); F.ov = ''; return s;
}
// ---------- 4: the engine burns 150,000 calories a day instead of 2,500 ----------
function sceneCal(t) {
  const st = S0(4) - .2, T = t - st, fa = ease(ramp(t, WS(4, 2) - .2, WS(4, 4))), b1 = ease(ramp(t, st + .3, st + .9)), b2 = ease(ramp(t, WS(4, 3), WS(4, 15) + .4));
  let s = `<defs>${HDF()}</defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#warmV)"/>`;
  // floor
  s += `<path d="M-20,1150 H740 V1300 H-20Z" fill="#1a0e0a"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${360 + (i - 4) * 60},1150 L${360 + (i - 4) * 190},1300" stroke="#ff8a3a" stroke-opacity=".08"/>`).join('') + `<path d="M-20,1150 H740" stroke="#ff8a3a" stroke-opacity=".25" stroke-width="2"/><ellipse cx="190" cy="1150" rx="170" ry="26" fill="#ff7a2a" opacity="${h2(.25 * fa)}" filter="url(#blur5)"/>`;
  // you with a furnace in the chest
  s += hero(190, 1150, Object.assign({ s: 1.35, face: 1, lookUp: .1, shade: 1, aF: [.25, .5], aB: [-.1, .2] }, YOU));
  const p = HP.chest, fl = .85 + .15 * Math.sin(t * 13) * Math.sin(t * 7.3);
  s += `<circle cx="${h1(p[0] + 4)}" cy="${h1(p[1])}" r="${h1(120 * fa * fl)}" fill="url(#furG)" style="mix-blend-mode:screen"/>` + chestH(t, 1200, fa, .09);
  for (let i = 0; i < 18; i++) { const r = RS(960 + i), q = ((t * (.35 + .3 * r()) + r()) % 1); s += `<circle cx="${h1(p[0] + (r() - .5) * 90 + Math.sin(t * 2 + i) * 8)}" cy="${h1(p[1] - q * 260)}" r="${h1(1.5 + 2 * r())}" fill="#ffb04a" opacity="${h2(fa * (1 - q) * .8)}"/>`; }
  // bars: base 1120, 150,000 → 640 px
  const H = 640, base = 1120, x1 = 430, x2 = 580, bw = 100, hb1 = Math.max(3, H * 2500 / 150000) * b1, hb2 = H * b2;
  s += `<path d="M${x1 - 30},${base} H${x2 + bw + 20}" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`;
  if (b2 > 0) s += `<rect x="${x2}" y="${h1(base - hb2)}" width="${bw}" height="${h1(hb2)}" rx="8" fill="url(#barO)"/><rect x="${x2 + 8}" y="${h1(base - hb2 + 6)}" width="10" height="${h1(Math.max(0, hb2 - 12))}" rx="4" fill="#fff" opacity=".25"/>` +
    `<text x="${x2 + bw / 2}" y="${h1(base - hb2 - 18)}" text-anchor="middle" direction="ltr" font-family="Noto Naskh Arabic" font-weight="700" font-size="34" fill="#ffd27a" opacity="${h2(b2)}">${hNum(150000 * b2)}</text>` + HL(x2 + bw / 2, base + 46, 'بقلبِ الطنّان', b2, '#ffb07a', 24);
  if (b1 > 0) s += `<rect x="${x1}" y="${h1(base - hb1)}" width="${bw}" height="${h1(hb1)}" rx="3" fill="url(#barGr)"/><text x="${x1 + bw / 2}" y="${h1(base - hb1 - 16)}" text-anchor="middle" direction="ltr" font-family="Noto Naskh Arabic" font-weight="700" font-size="30" fill="#e8eef4" opacity="${h2(b1)}">${hNum(2500)}</text>` + HL(x1 + bw / 2, base + 46, 'اليوم', b1, '#e8eef4', 24);
  s += HL(560, 1250, 'سُعرة في اليوم', Math.max(b1, b2), '#fff', 26);
  noEarth(); F.ov = ''; return s;
}
// ---------- 5: about 300 meals: you eat every quarter hour or you grow weak ----------
function sceneEat(t) {
  const st = S0(5) - .2, T = t - st, cyc = 1.35, ia = ease(ramp(t, WS(5, 5) - .2, WS(5, 6)));
  const mm = ((T / cyc) * 15) % 60, hh = 9 + Math.floor((T / cyc) * 15 / 60);
  const meals = Math.min(300, Math.round(lerp(1, 300, ease(ramp(t, st + .3, WS(5, 4) + .4))) + Math.floor(Math.max(0, T - 2.2) / cyc)));
  // energy: refills at each bite (at the start of each cycle), drains fast; weak at "وإلا ضعفت"
  const wk = ease(ramp(t, WS(5, 11) - .1, WS(5, 12) + .2)), cp = (T % cyc) / cyc, en = wk > 0 ? lerp(.9 - .9 * cp, .12, wk) : 1 - .75 * cp;
  const bite = wk > 0 ? 0 : Math.max(0, Math.sin(Math.min(1, cp * 3) * Math.PI));
  let s = `<defs>${HDF()}</defs>` + room(t, { N: .05, id: 'e5', hh, mm }) + sunBeam(.7);
  // table + plates
  const TX = 250, TY = 1090;
  s += `<rect x="${TX - 170}" y="${TY - 196}" width="340" height="20" rx="6" fill="url(#tblG)"/><rect x="${TX - 170}" y="${TY - 196}" width="340" height="5" fill="#fff" opacity=".18"/><rect x="${TX - 150}" y="${TY - 176}" width="14" height="176" fill="#4a2e1a"/><rect x="${TX + 136}" y="${TY - 176}" width="14" height="176" fill="#4a2e1a"/><ellipse cx="${TX}" cy="${TY + 4}" rx="190" ry="14" fill="#000" opacity=".3" filter="url(#blur2)"/>`;
  const nst = Math.min(9, 1 + Math.floor(T / cyc));
  for (let i = 0; i < nst; i++) s += `<ellipse cx="${TX - 110}" cy="${TY - 202 - i * 7}" rx="46" ry="11" fill="#f4f2ec" stroke="#c8c4b8" stroke-width="1.5"/>`;
  s += plateH(TX + 10, TY - 206, 1, wk > 0 ? 0 : 1 - cp * .9, 990 + Math.floor(T / cyc));
  // you, seated, eating (fork to the mouth at each bite)
  const SX = 450, SY = 1090, SS = 1.08;
  s += chair(SX, SY, SS, -1);
  const lean = lerp(4, 22, wk);
  const yo = Object.assign({ s: SS, face: -1, shade: 1, lF: [1.5708, .02], lB: [1.45, -.05], noShadow: 1, lean, lookUp: -.15 - .3 * wk }, YOU);
  hero(SX, SY, yo); const mouth = [HP.head[0] - 16, HP.head[1] + 14];
  yo.hF = wk > 0 ? [SX - 70, SY - 150] : [lerp(TX + 30, mouth[0], bite), lerp(TY - 214, mouth[1], bite)];
  yo.hB = [SX - 60, SY - 196];
  s += hero(SX, SY, yo);
  const hf = HP.hand; s += `<path d="M${h1(hf[0])},${h1(hf[1])} l-22,-6" stroke="#c8ccd0" stroke-width="3.5" stroke-linecap="round"/><path d="M${h1(hf[0] - 22)},${h1(hf[1] - 6)} l-8,-3 m8,3 l-8,1 m8,-1 l-8,5" stroke="#c8ccd0" stroke-width="1.6"/>` + (bite > .2 ? `<ellipse cx="${h1(hf[0] - 26)}" cy="${h1(hf[1] - 7)}" rx="6" ry="4" fill="#c8562a"/>` : '');
  // energy bar over your head
  const ex = 470, ey = 640;
  s += `<g>${panel(ex - 130, ey - 52, 260, 96)}<rect x="${ex - 100}" y="${ey - 6}" width="200" height="30" rx="8" fill="#1a1e28" stroke="#8a929a" stroke-width="2"/><rect x="${ex - 96}" y="${ey - 2}" width="${h1(192 * clamp(en))}" height="22" rx="5" fill="${en < .3 ? '#e53935' : en < .55 ? '#f4b03a' : '#5ad06a'}"/><rect x="${ex + 100}" y="${ey + 2}" width="8" height="14" rx="2" fill="#8a929a"/>` +
    `<text x="${ex}" y="${ey - 16}" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic" font-weight="700" font-size="24" fill="#fff">طاقتُك</text></g>`;
  // meals counter
  s += `<g>${panel(30, 1150, 280, 96)}<text x="170" y="1213" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic" font-weight="700" font-size="40" fill="#ffd27a">وجبة ${hAR(meals)}</text></g>`;
  // inset: the real hummingbird does the same at the flowers
  const inn = `<rect x="420" y="760" width="280" height="280" fill="url(#hmSky)"/>` + `<path d="M420,960 C500,950 600,958 700,948 L700,1040 L420,1040Z" fill="#5a8a3a"/>` + meadow(960, 1040, t).replace(/<rect[^>]*>/, '') +
    flowBranch(720, 1060, 640, 900, 975, t, { n: 4, s: .9, bend: 30, fa: 160 }) + flowT(612, 902, 1, 185) + hbird(520 + 4 * Math.sin(t * 2), 880, .85, { t, ang: -22 });
  const ib = `<g transform="translate(600,1108) scale(.75) translate(-560,-900)">${insetC(560, 900, 120, ia, inn, 'e5i')}</g>`;
  s += ib;
  noEarth(); F.ov = ''; return s;
}
// ---------- 6: at night: deep torpor, pulse ~50, body ~20 °C ----------
function sceneNight(t) {
  const st = S0(6) - .2, T = t - st, ca = ease(ramp(t, WS(6, 5) - .3, WS(6, 6) + .2)), pa = ease(ramp(t, WS(6, 7) - .3, WS(6, 8))), ta = ease(ramp(t, WS(6, 12) - .3, WS(6, 13)));
  const bpm = Math.round(lerp(1200, 50, ease(ramp(t, WS(6, 8), WS(6, 11) + .3)))), temp = lerp(40, 20, ease(ramp(t, WS(6, 13), WS(6, 17) + .3)));
  let s = `<defs>${HDF()}</defs>` + room(t, { N: .97, id: 'n6', hh: 2, mm: 10 + T * .5 });
  s += bedK(300, 1150, 1.15, { sleep: 1, skin: YOU.skin, hair: YOU.hair, blanket: '#3a5a8a' });
  // moonlight from the window
  s += scr(`<path d="M${WX},${WY + WHt} L${WX + WWd},${WY + WHt} L${WX + WWd - 160},1280 L${WX - 300},1280Z" fill="#9ab8ff" opacity=".12"/>`);
  // cold blue creeping in
  s += `<rect x="-20" y="-20" width="760" height="1320" fill="url(#coldG)" opacity="${h2(ca * (.4 + .6 * ta))}"/>`;
  // frost-like breath is slow; a slow Z
  for (let i = 0; i < 2; i++) { const p = ((t * .25 + i / 2) % 1); s += `<text x="${h1(190 + p * 60)}" y="${h1(930 - p * 90)}" font-family="Noto Naskh Arabic" font-size="${h1(26 + p * 14)}" fill="#cfe0ff" opacity="${h2(ca * (1 - p) * .8)}">z</text>`; }
  // bedside monitor
  s += `<g opacity="${h2(pa)}">` + monitor(60, 430, 290, 150, t, { ph: tt => bphase(tt, 1200, 50, WS(6, 8), WS(6, 11) + .3), num: hAR(bpm), tw: 180, n: 420, wf: 1.3, fs: 38, col: '#6ab4ff' }) + `</g>`;
  s += thermoC(620, 1110, temp, ta, hAR(Math.round(temp)) + '°');
  // inset: a torpid hummingbird on a twig at night
  const inn = `<path d="M440,760 C480,750 560,756 640,744" stroke="#4a3a2a" stroke-width="7" fill="none"/>` + hbird(560, 724, .95, { t, ang: -8, torpor: 1 }) + Array.from({ length: 14 }, (_, i) => { const r = RS(990 + i); return `<circle cx="${h1(440 + r() * 240)}" cy="${h1(570 + r() * 120)}" r="${h1(.8 + r())}" fill="#fff" opacity="${h2(.3 + .5 * r())}"/>`; }).join('');
  s += insetC(560, 700, 110, ca, inn, 'n6i', 'url(#nightIns)');
  noEarth(); F.ov = ''; return s;
}
// ---------- 7: twist: a human heart that fast would not fill with blood ----------
function sceneFill(t) {
  const st = S0(7) - .2, T = t - st, ba = ease(ramp(t, WS(7, 1) - .3, WS(7, 2))), fx = ease(ramp(t, WS(7, 7) - .3, WS(7, 8) + .2)), pa = ease(ramp(t, WS(7, 12) - .2, WS(7, 13) + .2));
  // normal: 70 bpm (shown slowed to 1 beat per ~1.2 s): fills fully; fast: barely fills
  const p1 = (T / 1.2) % 1, f1 = p1 < .35 ? 1 - p1 / .35 * .65 : .35 + (p1 - .35) / .65 * .65, b1 = p1 < .35 ? Math.sin(p1 / .35 * Math.PI) : 0;
  const p2 = (T * 6.5) % 1, f2 = .12 + .14 * (p2 < .4 ? 1 - p2 / .4 : (p2 - .4) / .6), b2 = Math.sin(p2 * Math.PI);
  let s = `<defs>${HDF()}</defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#chVig)"/>`;
  s += `<line x1="360" y1="430" x2="360" y2="1200" stroke="#fff" stroke-opacity=".12" stroke-width="2"/>`;
  s += heartX(190, 780, 1.15, f1, b1, 'a') + HL(190, 1040, 'اليوم: ' + hAR(70), 1, '#9af0b0', 30);
  s += `<g opacity="${h2(ba)}">` + heartX(530, 780, 1.15, lerp(f1, f2, fx), lerp(b1, b2, fx), 'b') + HL(530, 1040, hAR(1200) + ' نبضة', 1, '#ff8a7a', 30) + `</g>`;
  // fill gauges
  const gauge = (x, v, col) => `<rect x="${x - 90}" y="1080" width="180" height="22" rx="8" fill="#1a1e28" stroke="#8a929a" stroke-width="2"/><rect x="${x - 86}" y="1084" width="${h1(172 * clamp(v))}" height="14" rx="5" fill="${col}"/>`;
  s += gauge(190, .95, '#e83a3a') + `<g opacity="${h2(ba)}">${gauge(530, lerp(.95, .2, fx), '#e83a3a')}</g>` + HL(360, 1150, 'الدمُ الذي يضخُّه القلب', ba, '#fff', 26);
  if (fx > 0) s += `<g opacity="${h2(fx)}"><path d="M640,610 L640,700" stroke="#ff5a4a" stroke-width="10" stroke-linecap="round"/><path d="M618,680 L640,712 L662,680" stroke="#ff5a4a" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  if (pa > 0) s += `<g opacity="${h2(pa)}">${panel(410, 1190, 240, 70)}<text x="530" y="1240" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic" font-weight="700" font-size="34" fill="#ff8a7a">يضخُّ أقلّ!</text></g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 8: the hummingbird's heart is ~5x bigger for its body ----------
function sceneSize(t) {
  const st = S0(8) - .2, T = t - st, ha = ease(ramp(t, WS(8, 1) - .2, WS(8, 2) + .2)), ya = ease(ramp(t, WS(8, 5) - .3, WS(8, 5) + .3)), xa = ease(ramp(t, WS(8, 10) - .2, WS(8, 11) + .2));
  let s = `<defs>${HDF()}${mulF('sz8', .2)}</defs><g filter="url(#sz8)">` + garden(t + 9, { trees: [[690, 930, 300, 963]] }) + `</g><rect x="-20" y="-20" width="760" height="1320" fill="#0a0e1c" opacity=".45"/>`;
  // hummingbird, x-ray: big heart inside
  const BX = 210, BY = 640, BS = 1.9, bo = { t, ang: -24 };
  s += `<g opacity="${h2(ha)}">` + flowT(hbPt(BX, BY, BS, bo, 104, -13)[0] + 6, hbPt(BX, BY, BS, bo, 104, -13)[1] + 2, 1.3, 185) + hbird(BX, BY, BS, Object.assign({ heart: 1, noFan: 1, beat: Math.abs(Math.sin(t * 31)) }, bo)) +
    `<circle cx="${h1(hbPt(BX, BY, BS, bo, 14, -2)[0])}" cy="${h1(hbPt(BX, BY, BS, bo, 14, -2)[1])}" r="40" fill="none" stroke="#f4c76b" stroke-width="3" stroke-dasharray="7 6"/></g>`;
  // you, x-ray: small heart
  s += `<g opacity="${h2(ya)}">` + hero(540, 1080, Object.assign({ s: 1.05, face: -1, shade: 1 }, YOU)) + chestH(t, 70, 1, .07) + `<circle cx="${h1(HP.chest[0] + 4)}" cy="${h1(HP.chest[1] - 2)}" r="30" fill="none" stroke="#f4c76b" stroke-width="3" stroke-dasharray="7 6"/></g>`;
  // share of body weight
  const bar = (x, y, v, lab, col, a) => a <= 0 ? '' : `<g opacity="${h2(a)}">${panel(x - 110, y - 50, 220, 104)}<text x="${x}" y="${y + 4}" text-anchor="middle" direction="ltr" font-family="Noto Naskh Arabic" font-weight="700" font-size="42" fill="${col}">${v}</text>${HL(x, y + 40, lab, 1, '#fff', 20)}</g>`;
  s += bar(200, 930, '≈ ٢٫٥٪', 'من وزنِ الجسم', '#ffd27a', ha) + bar(540, 500, '≈ ٠٫٥٪', 'من وزنِ الجسم', '#e8eef4', ya);
  if (xa > 0) s += `<g opacity="${h2(xa)}" transform="translate(360,${h1(1180 - 10 * Math.sin(xa * Math.PI))})"><text x="0" y="0" text-anchor="middle" direction="ltr" font-family="Noto Naskh Arabic" font-weight="800" font-size="96" fill="#f4c76b" style="filter:drop-shadow(0 4px 12px rgba(0,0,0,.7))">× ٥</text></g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 9: end ----------
function sceneEarth(t) {
  const q = ease(ramp(t, WS(9, 0) - .2, WS(9, 0) + .6)), b = Math.abs(Math.sin(t * 3)) * 6;
  glE(t, { d: 9.6, el: .3, lon: 40 + (t - S0(9)) * 3, clouds: .45, lights: .4, tg: [0, .64, 0] });
  F.ov = `<g opacity="${q}"><text x="360" y="440" text-anchor="middle" font-family="Amiri" font-weight="700" font-size="190" fill="#f4c76b" style="filter:drop-shadow(0 6px 20px rgba(0,0,0,.7))">؟</text></g>` +
    `<g opacity="${ramp(t, WS(9, 7) - .3, WS(9, 7) + .1)}" transform="translate(360,${1100 - b})"><rect x="-120" y="-34" width="240" height="68" rx="16" fill="#e53935"/><text x="0" y="14" text-anchor="middle" font-family="Noto Naskh Arabic" font-weight="700" font-size="34" fill="#fff">اشترك</text></g>`;
  return space(t);
}
const SCENES = [{ s: 0, f: sceneHook }, { s: S0(1) - .2, f: scenePulse }, { s: S0(2) - .2, f: sceneSecond }, { s: S0(3) - .2, f: sceneBreath }, { s: S0(4) - .2, f: sceneCal },
  { s: S0(5) - .2, f: sceneEat }, { s: S0(6) - .2, f: sceneNight }, { s: S0(7) - .2, f: sceneFill }, { s: S0(8) - .2, f: sceneSize }, { s: S0(9) - .2, f: sceneEarth }];
const NOKB = new Set([scenePulse, sceneSecond, sceneCal, sceneFill, sceneSize]);
const XF = .5;
const TLI = [['النبض', S0(1)], ['التنفّس', S0(3)], ['الطاقة', S0(4)], ['الليل', S0(6)]];
const LIST_ON = new Set([sceneBreath]);
const CHIPS = [
  ['c0', 'قلبُ طائرِ الطنّان', 360, 330, 'big', WS(0, 4), S0(1) - .3],
  ['c1', '٧٠ ← ١٢٠٠ نبضة', 360, 330, 'red big', WS(1, 13), S0(2) - .3],
  ['c2', '٢٠ نبضة كلَّ ثانية', 360, 330, 'big', WS(2, 1) + .2, S0(3) - .3],
  ['c3', '≈ ٤٠ درجة', 360, 330, 'red big', WS(3, 11), S0(4) - .3],
  ['c4', '> ١٥٠٬٠٠٠ سُعرة يومياً', 360, 330, 'red big', WS(4, 12), S0(5) - .3],
  ['c5', 'كلَّ ربعِ ساعة', 360, 330, 'big', WS(5, 7), S0(6) - .3],
  ['c6', 'خُمولٌ عميق', 360, 330, 'ice big', WS(6, 5), S0(7) - .3],
  ['c7', 'لا يمتلئُ بالدم', 360, 330, 'red big', WS(7, 8), S0(8) - .3],
  ['c8', 'قلبٌ أكبرُ × ٥', 360, 330, 'big', WS(8, 10), S0(9) - .3],
  ['c9', '@MadhaLawLab', 360, 1200, 'dark', WS(9, 7) - .3, 999]];
$('ui').innerHTML = `<div class="list" id="tl" style="height:260px"><div class="hd">قلبُ الطنّان</div><div class="rail"></div><div class="fill" id="tlf"></div>` +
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
