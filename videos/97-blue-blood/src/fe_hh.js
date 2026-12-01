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
