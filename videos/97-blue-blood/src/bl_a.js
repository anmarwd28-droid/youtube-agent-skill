// ===================== #97 "what if your blood were blue?" — scenes =====================
// built on the #96 chain (bl_h.js = fe_a.js helpers without its SCENES/UI); 3D: house Earth (gl3d_mrs.js) only in the end scene
const BLD = `<radialGradient id="blOct" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#f0a070"/><stop offset=".45" stop-color="#c8603a"/><stop offset=".85" stop-color="#7a2e1e"/><stop offset="1" stop-color="#4a1a12"/></radialGradient>
<linearGradient id="blArm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d87850"/><stop offset=".6" stop-color="#a8482e"/><stop offset="1" stop-color="#6a2818"/></linearGradient>
<linearGradient id="blArmB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a85a3a"/><stop offset="1" stop-color="#4e2014"/></linearGradient>
<radialGradient id="blEye" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff2a8"/><stop offset=".6" stop-color="#e0b040"/><stop offset="1" stop-color="#8a6a18"/></radialGradient>
<radialGradient id="blCrab" cx=".45" cy=".3" r=".85"><stop offset="0" stop-color="#9a8a5e"/><stop offset=".5" stop-color="#6a5a38"/><stop offset="1" stop-color="#2e2414"/></radialGradient>
<linearGradient id="blCrabT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e5e3c"/><stop offset="1" stop-color="#3a2e1a"/></linearGradient>
<radialGradient id="blHa" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ff9a8a"/><stop offset=".5" stop-color="#d0363a"/><stop offset="1" stop-color="#6a1018"/></radialGradient>
<radialGradient id="blHb" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffc090"/><stop offset=".5" stop-color="#e0703a"/><stop offset="1" stop-color="#7a2a10"/></radialGradient>
<radialGradient id="blHem" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#5a0a10"/><stop offset="1" stop-color="#2a0408"/></radialGradient>
<radialGradient id="blFeG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".95"/><stop offset=".4" stop-color="#f4c76b" stop-opacity=".45"/><stop offset="1" stop-color="#f4c76b" stop-opacity="0"/></radialGradient>
<radialGradient id="blHc" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#9ad8ff"/><stop offset=".5" stop-color="#2a74c8"/><stop offset="1" stop-color="#0a2a6a"/></radialGradient>
<linearGradient id="blPl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a2a5a"/><stop offset=".5" stop-color="#1a5aa8"/><stop offset="1" stop-color="#0a2a5a"/></linearGradient>
<linearGradient id="blSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8b898"/><stop offset=".45" stop-color="#d49a78"/><stop offset="1" stop-color="#9a6448"/></linearGradient>
<linearGradient id="blGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".2" stop-color="#fff" stop-opacity=".08"/><stop offset=".75" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient>
<linearGradient id="blBlu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a4ab0"/><stop offset=".4" stop-color="#3a86f0"/><stop offset="1" stop-color="#0e2e80"/></linearGradient>
<linearGradient id="blRed" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a0408"/><stop offset=".4" stop-color="#6a0e14"/><stop offset="1" stop-color="#2a0206"/></linearGradient>
<linearGradient id="blTab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a4a"/><stop offset="1" stop-color="#4a3424"/></linearGradient>
<filter id="blMot" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .26  0 0 0 0 .08  0 0 0 0 .05  0 0 0 -2.6 1.5"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<filter id="blPap" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .85  0 0 0 0 .7  0 0 0 2.4 -1.45"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<filter id="blCrM" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="3" seed="12"/><feColorMatrix values="0 0 0 0 .12  0 0 0 0 .1  0 0 0 0 .05  0 0 0 -2 1.25"/><feComposite in2="SourceGraphic" operator="in"/></filter>`;
const BDF = () => `${FDF()}${BLD}`;
const BLU = '#2f6ee8', BLUL = '#7ab4ff';

// ---------- a tapered arm/tentacle as a filled outline around a centreline ----------
function blTent(P, w0, w1) {
  const L = [], R = [];
  for (let i = 0; i < P.length; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, u = i / (P.length - 1), w = lerp(w0, w1, Math.pow(u, .85)) / 2;
    L.push([P[i][0] + nx * w, P[i][1] + ny * w]); R.push([P[i][0] - nx * w, P[i][1] - ny * w]); }
  const e = P[P.length - 1];
  return 'M' + L.map(p => `${f1(p[0])},${f1(p[1])}`).join(' L') + ` Q${f1(e[0] + (e[0] - P[P.length - 2][0]))},${f1(e[1] + (e[1] - P[P.length - 2][1]))} ` + R.reverse().map(p => `${f1(p[0])},${f1(p[1])}`).join(' L') + 'Z';
}
function blArmPts(x0, y0, a0, L, curl, t, ph, n = 26) {
  const P = [[x0, y0]]; let a = a0 * Math.PI / 180, x = x0, y = y0;
  for (let i = 1; i <= n; i++) { const u = i / n; a += (curl * Math.pow(u, 1.6) * 3.2 + .05 * Math.sin(t * 1.4 + ph + u * 5)) / n * 3; x += Math.cos(a) * L / n; y += Math.sin(a) * L / n; P.push([x, y]); }
  return P;
}
// ---------- the octopus (3/4 front view, sitting), head centre at (x, y); o.xr = x-ray (hearts), o.vb = blue vessels glow ----------
function octo(x, y, sc, t, o = {}) {
  const id = o.id || 'oc', xr = o.xr || 0, vb = o.vb || 0;
  // arms: [base x, start angle, length, curl, back?]
  const ARMS = [[-46, 168, 250, -1.0, 1], [-26, 140, 230, -.7, 1], [24, 40, 230, .7, 1], [44, 12, 250, 1.0, 1],
    [-50, 150, 290, -1.3, 0], [-18, 112, 250, -.9, 0], [16, 70, 250, .9, 0], [50, 30, 290, 1.3, 0]];
  const arm = (A, i) => { const [bx, a0, L, c, bk] = A, P = blArmPts(bx, 44, a0, L, c, t, i * 1.3), d = blTent(P, 40, 3);
    let g = `<path d="${d}" fill="url(#${bk ? 'blArmB' : 'blArm'})"/><path d="${d}" fill="#000" filter="url(#blMot)" opacity="${bk ? .45 : .6}"/>`;
    // suckers along the lower edge
    if (!bk) for (let k = 3; k < P.length - 2; k += 2) { const a = P[k - 1], b = P[k + 1], dx = b[0] - a[0], dy = b[1] - a[1], dd = Math.hypot(dx, dy) || 1, nx = -dy / dd, ny = dx / dd, u = k / (P.length - 1), w = lerp(40, 3, Math.pow(u, .85)) / 2, sd = ny > 0 ? 1 : -1, r = w * .42;
      if (r < 1.6) continue; const cx = P[k][0] + nx * w * .62 * sd, cy = P[k][1] + ny * w * .62 * sd;
      g += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(r)}" ry="${f1(r * .8)}" fill="#f4d0c0"/><ellipse cx="${f1(cx)}" cy="${f1(cy + r * .15)}" rx="${f1(r * .5)}" ry="${f1(r * .38)}" fill="#b0705a"/>`; }
    g += `<path d="${d}" fill="none" stroke="#3a120a" stroke-width="1.4" opacity=".35"/>`;
    return g; };
  let s = `<g transform="translate(${f1(x)},${f1(y)}) scale(${f2(sc)})"><ellipse cx="0" cy="${f1(150)}" rx="230" ry="28" fill="#000" opacity="${o.sh ?? .3}" filter="url(#blur9)"/>`;
  ARMS.filter(A => A[4]).forEach((A, i) => s += arm(A, i));
  // mantle (behind and above the head), breathing
  const br = 1 + .03 * Math.sin(t * 2.2), M = `M-70,-20 C-110,-90 -100,-230 6,-262 C110,-284 156,-170 118,-80 C100,-40 70,-14 40,-4Z`;
  s += `<g transform="translate(20,-60) scale(${f2(br)}) translate(-20,60)"><path d="${M}" fill="url(#blOct)"/><path d="${M}" fill="#000" filter="url(#blMot)" opacity=".75"/><path d="${M}" fill="#000" filter="url(#blPap)" opacity=".55"/>` +
    `<path d="M-40,-150 C-30,-220 30,-250 80,-230" stroke="#ffd0b0" stroke-width="10" fill="none" opacity=".22" stroke-linecap="round"/><path d="M110,-90 C90,-50 60,-24 36,-10" stroke="#3a0e08" stroke-width="14" fill="none" opacity=".25"/></g>`;
  // head with eyes
  const H = 'M-74,10 C-84,-34 -50,-62 0,-62 C50,-62 84,-34 74,10 C66,40 40,54 0,54 C-40,54 -66,40 -74,10Z';
  s += `<path d="${H}" fill="url(#blOct)"/><path d="${H}" fill="#000" filter="url(#blMot)" opacity=".6"/><path d="${H}" fill="#000" filter="url(#blPap)" opacity=".4"/>`;
  [-1, 1].forEach(q => { const ex = q * 40, ey = -30, bl = Math.max(0, 1 - Math.abs(((t * .23 + (q > 0 ? .02 : 0)) % 1) - .5) * 40);
    s += `<ellipse cx="${ex}" cy="${ey - 6}" rx="26" ry="24" fill="#b8583a"/><ellipse cx="${ex}" cy="${ey - 10}" rx="22" ry="12" fill="#ffd0b0" opacity=".25"/>` +
      `<ellipse cx="${ex}" cy="${ey}" rx="15" ry="${f1(12 * (1 - .9 * bl))}" fill="url(#blEye)"/><rect x="${ex - 9}" y="${ey - 2.5}" width="18" height="${f1(5 * (1 - .9 * bl))}" rx="2.5" fill="#0a0806"/><circle cx="${ex - 5}" cy="${ey - 5}" r="2.4" fill="#fff" opacity=".85"/>` +
      `<path d="M${ex - 24},${ey - 12} Q${ex},${ey - 30} ${ex + 24},${ey - 12}" stroke="#7a2a18" stroke-width="5" fill="none" opacity=".6"/><path d="M${ex - 4},${ey - 30} l-3,-12 M${ex + 6},${ey - 30} l4,-10" stroke="#c0603a" stroke-width="4" stroke-linecap="round" opacity=".8"/>`; });
  // siphon
  s += `<path d="M58,24 C78,22 92,34 90,48 C84,52 74,46 62,44Z" fill="#a84a30"/><ellipse cx="88" cy="44" rx="5" ry="7" fill="#4a1a10"/>`;
  ARMS.filter(A => !A[4]).forEach((A, i) => s += arm(A, i + 4));
  // x-ray: darken the body and show the three hearts with blue vessels
  if (xr > 0) {
    const b = Math.max(0, Math.sin(t * 7)) ** 3, b2 = Math.max(0, Math.sin(t * 7 - 1.2)) ** 3;
    s += `<g opacity="${f2(xr)}"><path d="${M}" fill="#0a1830" opacity=".38" transform="translate(20,-60) scale(${f2(br)}) translate(-20,60)"/><path d="${H}" fill="#0a1830" opacity=".3"/>`;
    const V = 'M-60,-80 C-30,-60 -10,-70 18,-120 M100,-80 C70,-60 50,-70 18,-120 M18,-120 C20,-170 30,-210 40,-236 M18,-120 C0,-60 -6,-10 0,40 M-60,-80 C-90,-50 -100,-20 -110,10 M100,-80 C120,-50 130,-20 140,10';
    s += `<path d="${V}" stroke="${BLU}" stroke-width="12" fill="none" opacity="${f2(.3 + .2 * b)}" filter="url(#blur5)"/><path d="${V}" stroke="${BLUL}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    // gills (feathery) under the hearts
    [-1, 1].forEach(q => { const gx = q < 0 ? -76 : 116; for (let k = 0; k < 7; k++) s += `<path d="M${gx},${-110 + k * 10} q${q * 22},4 ${q * 34},-4" stroke="#8ac8ff" stroke-width="2.4" fill="none" opacity=".6"/>`; });
    const hrt = (hx, hy, r, bb) => `<circle cx="${hx}" cy="${hy}" r="${f1(r * 2.2)}" fill="url(#chGl)" opacity="${f2(.5 + .4 * bb)}"/><g transform="translate(${hx},${hy}) scale(${f2(r / 20 * (1 + .14 * bb))})"><path d="M0,16 C-26,0 -24,-20 -10,-20 C-4,-20 0,-14 0,-10 C0,-14 4,-20 10,-20 C24,-20 26,0 0,16Z" fill="url(#blHa)"/><path d="M-12,-14 q-6,4 -6,10" stroke="#fff" stroke-width="2.4" fill="none" opacity=".5"/></g>`;
    s += hrt(18, -120, 26, b) + hrt(-60, -80, 17, b2) + hrt(100, -80, 17, b2) + `</g>`;
  }
  if (vb > 0) { const V2 = 'M-30,40 C-120,60 -200,40 -250,-10 M0,46 C-40,140 -60,200 -40,240 M20,46 C60,140 80,200 60,240 M40,40 C130,60 210,40 260,-10 M18,-20 C20,-90 30,-170 40,-230';
    s += `<path d="${V2}" stroke="${BLU}" stroke-width="14" fill="none" opacity="${f2(.35 * vb)}" filter="url(#blur5)"/><path d="${V2}" stroke="${BLUL}" stroke-width="3.5" fill="none" opacity="${f2(.8 * vb)}" stroke-linecap="round"/>`; }
  return s + `</g>`;
}
// ---------- the Atlantic horseshoe crab, seen from above at a slant; front at -y; o.walk moves the telson ----------
function hcrab(x, y, s, t, o = {}) {
  const tw = Math.sin(t * 1.3) * 6, rot = o.rot || 0;
  const P = 'M-100,30 C-108,-34 -64,-92 0,-94 C64,-92 108,-34 100,30 C70,40 30,34 0,34 C-30,34 -70,40 -100,30Z';
  const O = 'M-62,32 L62,32 L56,74 L40,104 L0,116 L-40,104 L-56,74Z';
  let g = `<ellipse cx="6" cy="40" rx="118" ry="70" fill="#000" opacity=".35" filter="url(#blur9)"/>`;
  // telson (tail spike)
  g += `<g transform="rotate(${f1(tw)},0,110)"><path d="M-7,106 L0,262 L7,106Z" fill="url(#blCrabT)"/><path d="M-2,110 L0,250" stroke="#a8946a" stroke-width="2" opacity=".6"/></g>`;
  // abdomen with marginal spines
  for (let k = 0; k < 6; k++) { const yy = 40 + k * 11; [-1, 1].forEach(q => { const xx = q * (60 - k * 3.2); g += `<path d="M${f1(xx)},${f1(yy)} l${q * 14},${4} l${-q * 10},${6}Z" fill="#4a3a22"/>`; }); }
  g += `<path d="${O}" fill="url(#blCrab)"/><path d="${O}" fill="#000" filter="url(#blCrM)" opacity=".6"/><path d="M0,36 L0,112" stroke="#2a2010" stroke-width="3" opacity=".5"/><path d="M-30,46 L-24,96 M30,46 L24,96" stroke="#2a2010" stroke-width="2" opacity=".4"/>`;
  // carapace
  g += `<path d="${P}" fill="url(#blCrab)"/><path d="${P}" fill="#000" filter="url(#blCrM)" opacity=".7"/>` +
    `<path d="M0,-88 L0,30" stroke="#c8b888" stroke-width="3" opacity=".35"/><path d="M-36,-70 C-50,-30 -52,0 -50,28 M36,-70 C50,-30 52,0 50,28" stroke="#c8b888" stroke-width="3" fill="none" opacity=".3"/>` +
    `<path d="M-96,24 C-104,-30 -64,-86 0,-88" stroke="#f0e0b0" stroke-width="4" fill="none" opacity=".22"/><path d="M-100,30 C-70,40 -30,34 0,34 C30,34 70,40 100,30" stroke="#1a1408" stroke-width="5" fill="none" opacity=".5"/>`;
  [-1, 1].forEach(q => g += `<ellipse cx="${q * 44}" cy="-38" rx="6" ry="10" fill="#1a1410" transform="rotate(${q * 14},${q * 44},-38)"/><ellipse cx="${q * 43}" cy="-41" rx="2" ry="3" fill="#fff" opacity=".4"/>`);
  g += `<ellipse cx="-30" cy="-50" rx="40" ry="22" fill="#fff" opacity=".1" filter="url(#blur5)"/>`;
  return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f2(s)},${f2(s * (o.sy || .78))})">${g}</g>`;
}
// ---------- haemoglobin: four globin chains, a haem with Fe in each; fa = Fe glow, oa = O2 bound ----------
function hbMol(x, y, s, t, a, fa, oa) {
  if (a <= 0) return '';
  const SU = [[-52, -44, 'blHa', 3], [52, -44, 'blHb', 5], [-52, 46, 'blHb', 7], [52, 46, 'blHa', 9]];
  let g = `<ellipse cx="6" cy="14" rx="140" ry="128" fill="#000" opacity=".35" filter="url(#blur9)"/>`;
  SU.forEach(([cx, cy, gr, sd]) => { const r = RS(sd); let d = '';
    for (let k = 0; k < 9; k++) { const q = k / 9 * Math.PI * 2, rr = 62 + r() * 14; d += `<circle cx="${f1(cx + Math.cos(q) * 24)}" cy="${f1(cy + Math.sin(q) * 22)}" r="${f1(rr * .62)}" fill="url(#${gr})"/>`; }
    g += d + `<circle cx="${cx}" cy="${cy}" r="48" fill="url(#${gr})"/>`;
    // ribbon folds
    for (let k = 0; k < 4; k++) { const q = r() * 6.28; g += `<path d="M${f1(cx + Math.cos(q) * 40)},${f1(cy + Math.sin(q) * 34)} q${f1(18 - r() * 36)},${f1(-16 + r() * 8)} ${f1(30 - r() * 60)},${f1(10 - r() * 20)} t${f1(24 - r() * 48)},${f1(12 - r() * 24)}" stroke="#fff" stroke-width="3" fill="none" opacity=".22" stroke-linecap="round"/>`; } });
  SU.forEach(([cx, cy], i) => { const hx = cx * .78 + (cx > 0 ? 10 : -10), hy = cy * .62;
    g += `<g transform="rotate(${i * 25 - 30},${f1(hx)},${f1(hy)})"><rect x="${f1(hx - 15)}" y="${f1(hy - 5)}" width="30" height="10" rx="3" fill="#8a1a22" stroke="#e8a080" stroke-width="1.4" stroke-opacity=".6"/></g>`;
    if (fa > 0) g += `<circle cx="${f1(hx)}" cy="${f1(hy)}" r="${f1(16 + 4 * Math.sin(t * 5 + i))}" fill="url(#blFeG)" opacity="${f2(fa)}"/>`;
    g += `<circle cx="${f1(hx)}" cy="${f1(hy)}" r="7" fill="url(#feAtom)"/>`;
    if (oa > 0) { const k = clamp(oa * 1.4 - i * .12), dx = (cx > 0 ? 1 : -1) * 70 * (1 - k), dy = (cy > 0 ? 1 : -1) * 60 * (1 - k);
      if (k > 0) g += `<g opacity="${f2(k)}"><circle cx="${f1(hx + dx - 6)}" cy="${f1(hy + dy - 14)}" r="8" fill="url(#feO2)"/><circle cx="${f1(hx + dx + 6)}" cy="${f1(hy + dy - 14)}" r="8" fill="url(#feO2)"/></g>`; } });
  return `<g opacity="${f2(a)}" transform="translate(${f1(x)},${f1(y)}) scale(${f2(s * (.85 + .15 * a))}) rotate(${f1(t * 3)})">${g}</g>`;
}
// ---------- blue plasma: haemocyanin dissolved in the fluid (no cells), few O2 ----------
function blPlasma(cx, cy, R, t, o2) {
  let s = `<rect x="${cx - R}" y="${cy - R}" width="${2 * R}" height="${2 * R}" fill="#061630"/><rect x="${cx - R}" y="${cy - R * .62}" width="${2 * R}" height="${R * 1.24}" fill="url(#blPl)"/><rect x="${cx - R}" y="${cy - R * .62}" width="${2 * R}" height="${R * 1.24}" fill="#000" filter="url(#grainR)" opacity=".2"/>`;
  s += `<rect x="${cx - R}" y="${cy - R * .66}" width="${2 * R}" height="10" fill="#5a8ad0" opacity=".6"/><rect x="${cx - R}" y="${cy + R * .62}" width="${2 * R}" height="10" fill="#5a8ad0" opacity=".6"/>`;
  const r = RS(431);
  for (let i = 0; i < 34; i++) { const sp = 40 + r() * 20, x = cx - R - 40 + ((r() * 2 * R + t * sp) % (2 * R + 80)), y = cy + (r() - .5) * R * 1.05, sc = .7 + r() * .5;
    s += `<g transform="translate(${f1(x)},${f1(y)}) scale(${f2(sc)})"><circle cx="-5" cy="-3" r="7" fill="url(#blHc)"/><circle cx="5" cy="-4" r="6.5" fill="url(#blHc)"/><circle cx="0" cy="5" r="7" fill="url(#blHc)"/><circle cx="0" cy="0" r="2.4" fill="#e8a060"/></g>`;
    if (i % 9 === 0 && o2) s += `<circle cx="${f1(x - 5)}" cy="${f1(y - 14)}" r="6" fill="url(#feO2)"/><circle cx="${f1(x + 5)}" cy="${f1(y - 14)}" r="6" fill="url(#feO2)"/>`; }
  return s;
}
// ---------- the house person with x-ray vessels in any colour ----------
function blBody(x, y, s, face, col, glow, o = {}) {
  const me = hero(x, y, Object.assign({ s, face, shade: 1, lean: o.lean || 0, aF: o.aF || [.12, .3], aB: o.aB || [-.08, .25] }, o.h || YOU));
  const c = HP.chest, h = HP.head, hp = HP.hip, hd = HP.hand, hb = HP.handB, fF = HP.footF, fB = HP.footB, ww = s / 1.6;
  if (glow <= 0) return me;
  const V = `M${f1(c[0])},${f1(c[1])} L${f1(h[0])},${f1(h[1] + 34 * ww)} M${f1(c[0])},${f1(c[1])} Q${f1(hd[0] - 10 * face * ww)},${f1(c[1] + 20 * ww)} ${f1(hd[0])},${f1(hd[1])} M${f1(c[0])},${f1(c[1])} Q${f1(hb[0] + 20 * face * ww)},${f1(c[1] + 10 * ww)} ${f1(hb[0])},${f1(hb[1])} M${f1(c[0])},${f1(c[1])} L${f1(hp[0])},${f1(hp[1])} Q${f1(fF[0])},${f1(hp[1] + 80 * ww)} ${f1(fF[0])},${f1(fF[1] - 10 * ww)} M${f1(hp[0])},${f1(hp[1])} Q${f1(fB[0])},${f1(hp[1] + 90 * ww)} ${f1(fB[0])},${f1(fB[1] - 10 * ww)}`;
  const pul = .6 + .4 * Math.max(0, Math.sin((o.t || 0) * 7.3)) ** 3;
  return me + `<g opacity="${f2(glow)}"><path d="${V}" stroke="${col}" stroke-width="${f1(10 * ww)}" fill="none" opacity="${f2(.4 * pul)}" filter="url(#blur5)"/><path d="${V}" stroke="${col}" stroke-width="${f1(3.5 * ww)}" fill="none" opacity=".9" stroke-linecap="round"/><circle cx="${f1(c[0] + 6 * face * ww)}" cy="${f1(c[1])}" r="${f1((14 + 4 * pul) * ww)}" fill="${col}" opacity=".8"/></g>`;
}
// ---------- glass test tube with a liquid (level 0..1) ----------
function blTube(x, y, h, col, lev, a = 1, lab) {
  if (a <= 0) return ''; const w = 46, top = y - h, ly = y - 10 - (h - 30) * lev;
  return `<g opacity="${f2(a)}"><ellipse cx="${x + 6}" cy="${y + 8}" rx="34" ry="8" fill="#000" opacity=".35" filter="url(#blur2)"/><defs><clipPath id="tb${x}${y}"><path d="M${x - w / 2},${top} V${y - w / 2} A${w / 2},${w / 2} 0 0 0 ${x + w / 2},${y - w / 2} V${top}Z"/></clipPath></defs>` +
    `<path d="M${x - w / 2},${top} V${y - w / 2} A${w / 2},${w / 2} 0 0 0 ${x + w / 2},${y - w / 2} V${top}Z" fill="#dfeef6" opacity=".18"/>` +
    `<g clip-path="url(#tb${x}${y})"><rect x="${x - w}" y="${f1(ly)}" width="${2 * w}" height="${h}" fill="${col}"/><rect x="${x - w / 2}" y="${f1(ly)}" width="${w}" height="5" fill="#fff" opacity=".3"/></g>` +
    `<path d="M${x - w / 2},${top} V${y - w / 2} A${w / 2},${w / 2} 0 0 0 ${x + w / 2},${y - w / 2} V${top}Z" fill="url(#blGlass)"/><path d="M${x - w / 2},${top} V${y - w / 2} A${w / 2},${w / 2} 0 0 0 ${x + w / 2},${y - w / 2} V${top}" stroke="#e8f4fa" stroke-width="2.4" fill="none" opacity=".8"/>` +
    `<rect x="${x - w / 2 - 5}" y="${top - 8}" width="${w + 10}" height="10" rx="4" fill="#e8f4fa" opacity=".7"/><path d="M${x - w / 2 + 8},${top + 12} V${y - w / 2}" stroke="#fff" stroke-width="4" opacity=".4"/>` +
    (lab ? HL(x, y + 46, lab, 1, '#fff', 22) : '') + `</g>`;
}
// ---------- element tile ----------
function blTile(x, y, n, sym, name, a, col = '#f4c76b', cross = 0) {
  if (a <= 0) return '';
  let s = `<g opacity="${f2(a)}" transform="translate(${x},${y})">${panel(-70, -80, 140, 160)}<rect x="-62" y="-72" width="124" height="144" rx="12" fill="none" stroke="${col}" stroke-width="3"/><text x="-50" y="-40" font-family="Noto Naskh Arabic" font-size="22" fill="${col}" direction="ltr">${n}</text><text x="0" y="24" text-anchor="middle" direction="ltr" font-family="Inter Display, Noto Naskh Arabic" font-weight="700" font-size="64" fill="#fff">${sym}</text><text x="0" y="60" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic" font-weight="700" font-size="22" fill="${col}">${name}</text>`;
  if (cross > 0) s += `<path d="M-56,-66 L${f1(-56 + 112 * cross)},${f1(-66 + 132 * cross)}" stroke="#e53935" stroke-width="9" stroke-linecap="round"/>`;
  return s + `</g>`;
}

// ---------- a new street (#97): bakery, pharmacy, books, florist, café ----------
const BLBLK = [[-14, 150, 360, '#b49a7a', 2971, 2], [136, 160, 300, '#7a8a96', 2972, 1], [296, 150, 420, '#a07a62', 2973, 0], [446, 160, 330, '#8e9a84', 2974, 2], [606, 150, 380, '#c2a88a', 2975, 1]];
const BLSHOP = [[-4, 140, 'مخبز', '#7a4a20'], [146, 140, 'صيدلية', '#2a6a5a'], [306, 130, 'كتب', '#3a3a6a'], [456, 140, 'زهور', '#4a7a3a'], [616, 130, 'مقهى', '#5a3420']];
function streetBL(t, o = {}) {
  const keepB = FEBLK.slice(), keepS = FESHOP.slice();
  FEBLK.splice(0, FEBLK.length, ...BLBLK); FESHOP.splice(0, FESHOP.length, ...BLSHOP);
  const s = streetFE(t, Object.assign({ fc: 113 }, o));
  FEBLK.splice(0, FEBLK.length, ...keepB); FESHOP.splice(0, FESHOP.length, ...keepS);
  return s;
}

// ---------- 0: hook: you on a street; x-ray vessels turn from red to blue; the octopus ----------
function sceneHook(t) {
  const ga = ease(ramp(t, .3, .9)), bk = ease(ramp(t, WS(0, 4) - .1, WS(0, 4) + .5)), oa = ease(ramp(t, WS(0, 6) - .3, WS(0, 7) + .1));
  const col = mix('#ff3a3a', BLUL, bk);
  const fg = hero(60 + 46 * t, 1070, Object.assign({ s: .92, face: 1, walk: t * 2.4, amp: .42 }, gp(2))) + hero(700 - 44 * t, 1084, Object.assign({ s: .95, face: -1, walk: t * 2.3 + 1, amp: .42 }, gp(4)));
  let s = `<defs>${BDF()}</defs>` + streetBL(t, { id: 'b0', fg });
  s += blBody(450, 1098, 1.08, -1, col, ga, { t, h: Object.assign({}, YOU, { lookUp: -.2 }) });
  // a blue drop from the raised hand
  const hd = HP.hand; if (bk > 0) { const ph = ((t - WS(0, 4)) % 1.1) / 1.1, dy = ph * ph * 160; s += `<path d="M${f1(hd[0])},${f1(hd[1] + 10 + dy)} q-7,12 0,16 q7,-4 0,-16Z" fill="${BLU}" opacity="${f2(bk * (1 - ph * .6))}"/>`; }
  s += insetC(200, 620, 150, oa, `<rect x="40" y="460" width="320" height="320" fill="#0e4a6e"/>` + uwBg(t, { floor: 760, coral: 0, snowN: 20 }).replace(/<rect x="-200" y="-200" width="1120" height="1700" fill="url\(#uwS\)"\/>/, '<rect x="40" y="460" width="320" height="320" fill="url(#uwS)"/>') + octo(200, 660, .5, t, { id: 'h', vb: bk }), 'ho', '#0e4a6e');
  noEarth(); F.ov = ''; return s;
}
// ---------- 1: haemoglobin: a protein with iron that carries oxygen ----------
function sceneHb(t) {
  const ma = ease(ramp(t, WS(1, 3) - .2, WS(1, 3) + .5)), fa = ease(ramp(t, WS(1, 7) - .1, WS(1, 7) + .4)), oa = ease(ramp(t, WS(1, 9) - .2, WS(1, 9) + .8)), ca = ease(ramp(t, S0(1), S0(1) + .5));
  let s = `<defs>${BDF()}</defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#feXr)"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="-20" y="${420 + i * 100}" width="760" height="1" fill="#4a6aa0" opacity=".18"/>`;
  s += blBody(170, 1235, 1.5, 1, '#ff3a3a', 1, { t });
  s += insetC(510, 1060, 130, ca, feCells(510, 1060, 130, t, 0, 0), 'hc', '#3a0c10') + HL(510, 1230, 'كريّاتُ الدمِ الحمراء', ca, '#ffb0a0', 22);
  s += hbMol(480, 680, 1, t, ma, fa, oa) + HL(480, 860, 'الهيموغلوبين', ma, '#fff', 28);
  if (fa > 0) s += tag(440, 640, 300, 520, 'Fe حديد', fa, '#ffe08a', 26);
  if (oa > 0) s += `<g opacity="${f2(oa)}"><circle cx="604" cy="470" r="9" fill="url(#feO2)"/><circle cx="620" cy="470" r="9" fill="url(#feO2)"/>${HL(588, 480, 'أكسجين', 1, '#9ad4ff', 22, 'start')}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 2: the octopus and the horseshoe crab: blue blood, copper instead of iron; colourless without oxygen ----------
function sceneSea(t) {
  const st = S0(2) - .2, T = t - st, vb = ease(ramp(t, WS(2, 6) - .2, WS(2, 6) + .5)), ta = ease(ramp(t, WS(2, 9) - .3, WS(2, 9) + .2)) * (1 - ease(ramp(t, WS(2, 12) - .3, WS(2, 12))));
  const cr = ease(ramp(t, WS(2, 11) - .2, WS(2, 11) + .3)), tb = ease(ramp(t, WS(2, 12) - .1, WS(2, 12) + .4)), dc = ease(ramp(t, WS(2, 15) - .2, WS(2, 17) + .2));
  let s = `<defs>${BDF()}${MDEF}${UDEF}</defs>` + uwBg(t, { floor: 1110, coral: 1 });
  s += `<path d="M30,1120 C40,1020 120,960 210,970 C300,960 380,1030 390,1120Z" fill="#4a4a46"/>` + litRock('M30,1120 C40,1020 120,960 210,970 C300,960 380,1030 390,1120Z', 'blr', '#a09884', '#4e4a40', 23);
  s += octo(215, 930, .62 + .02 * Math.sin(T * .6), t, { id: 's', vb });
  s += hcrab(545 - T * 6, 1150, .9, t, { rot: -8 });
  s += tag(548 - T * 6, 1120, 470, 1030, 'سرطانُ حدوةِ الحصان', ease(ramp(t, WS(2, 2), WS(2, 4))) * (1 - tb), '#fff', 22);
  s += tag(270, 800, 420, 700, 'الأخطبوط', ease(ramp(t, WS(2, 1), WS(2, 2))) * (1 - ta) * (1 - tb), '#fff', 24);
  s += tintU(-20, .08);
  // element tiles: Fe crossed, Cu
  s += blTile(250, 590, 26, 'Fe', 'حديد', ta, '#f4c76b', cr) + blTile(470, 590, 29, 'Cu', 'نحاس', ta * ease(ramp(t, WS(2, 9), WS(2, 10))), '#6ad0c8');
  // two tubes: with oxygen (blue) / without (colourless)
  if (tb > 0) s += `<g opacity="${f2(tb)}">${panel(170, 400, 380, 340)}</g>` + blTube(280, 670, 220, mix('#3a86f0', '#d8e4ec', 0), .78, tb, 'مع الأكسجين') + blTube(440, 670, 220, mix('#3a86f0', '#e2eaf0', dc), .78, tb * ease(ramp(t, WS(2, 13) - .2, WS(2, 13) + .3)), 'بلا أكسجين');
  noEarth(); F.ov = ''; return s;
}
// ---------- 3: blue lips, blue blush, a cut bleeds blue ----------
function blFinger(cx, cy, t, t0) {
  const T = t - t0;
  let s = `<rect x="${cx - 160}" y="${cy - 160}" width="320" height="320" fill="#e8e4dc"/><rect x="${cx - 160}" y="${cy + 40}" width="320" height="120" fill="#cfc8bc"/><rect x="${cx - 160}" y="${cy + 40}" width="320" height="8" fill="#000" opacity=".12"/>`;
  // the finger, side view, coming from the left
  const F = `M${cx - 170},${cy - 58} L${cx + 50},${cy - 52} C${cx + 96},${cy - 50} ${cx + 106},${cy - 8} ${cx + 96},${cy + 10} C${cx + 86},${cy + 30} ${cx + 60},${cy + 34} ${cx + 30},${cy + 32} L${cx - 170},${cy + 40}Z`;
  s += `<path d="${F}" fill="url(#blSkin)"/><path d="${F}" fill="#000" filter="url(#grainR)" opacity=".1"/><path d="M${cx - 170},${cy - 50} L${cx + 50},${cy - 44}" stroke="#fff" stroke-width="5" opacity=".2"/>`;
  s += `<path d="M${cx + 30},${cy - 52} C${cx + 70},${cy - 56} ${cx + 92},${cy - 40} ${cx + 96},${cy - 20} C${cx + 80},${cy - 26} ${cx + 52},${cy - 30} ${cx + 30},${cy - 30}Z" fill="#f0d0c0"/><path d="M${cx + 30},${cy - 52} C${cx + 70},${cy - 56} ${cx + 92},${cy - 40} ${cx + 96},${cy - 20}" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`;
  s += `<path d="M${cx - 40},${cy - 52} q6,40 0,90 M${cx - 52},${cy - 52} q6,40 0,90" stroke="#8a5a40" stroke-width="2" fill="none" opacity=".35"/>`;
  // the cut on the pad and a blue drop that grows, falls and splashes
  s += `<path d="M${cx + 40},${cy + 31} l24,-3" stroke="${BLU}" stroke-width="3.5"/>`;
  const per = 1.6, ph = T < 0 ? -1 : (T % per) / per;
  if (ph >= 0) { const gr = clamp(ph / .55), fall = clamp((ph - .55) / .3), dy = fall * fall * 70, r = 6 + 6 * gr;
    if (fall < 1) s += `<path d="M${cx + 52},${f1(cy + 32 + dy)} q${f1(-r)},${f1(r * 1.6)} 0,${f1(r * 2.2)} q${f1(r)},${f1(-r * .6)} 0,${f1(-r * 2.2)}Z" fill="${BLU}"/><circle cx="${cx + 49}" cy="${f1(cy + 32 + dy + r * 1.2)}" r="${f1(r * .3)}" fill="#fff" opacity=".6"/>`;
    const sp = clamp((ph - .85) / .15); if (sp > 0) s += `<ellipse cx="${cx + 52}" cy="${cy + 104}" rx="${f1(10 + 26 * sp)}" ry="${f1(3 + 6 * sp)}" fill="${BLU}" opacity="${f2(1 - .3 * sp)}"/>`; }
  const pool = clamp(T / 4); if (pool > 0) s += `<ellipse cx="${cx + 52}" cy="${cy + 106}" rx="${f1(18 + 30 * pool)}" ry="${f1(5 + 7 * pool)}" fill="${BLU}" opacity=".85"/><ellipse cx="${cx + 46}" cy="${cy + 103}" rx="${f1(6 + 10 * pool)}" ry="2" fill="#fff" opacity=".35"/>`;
  return s;
}
function sceneFace(t) {
  const sk = ease(ramp(t, S0(3) - .2, WS(3, 1))), li = ease(ramp(t, WS(3, 1) - .1, WS(3, 2) + .3)), bl = ease(ramp(t, WS(3, 5) - .2, WS(3, 6) + .3)), wa = ease(ramp(t, WS(3, 7) - .2, WS(3, 7) + .3));
  let s = `<defs>${BDF()}</defs>` + studio('stB', '#3a4a62', '#0c1220', 9);
  const cx = 360, cy = 770, S = 1.32;
  s += faceF('bf', cx, cy, S, { top: '#2a5a8a', mood: bl > .3 ? 'joy' : '', k: .45 * bl, look: bl > .3 ? .2 : 0 });
  const HD = 'M-126,-20 C-128,-122 -72,-168 0,-168 C72,-168 128,-122 126,-20 C124,64 92,132 0,164 C-92,132 -124,64 -126,-20Z';
  const MO = bl > .3 ? `M-${f1(36 + 14 * .45 * bl)},${f1(100 - 6 * .45 * bl)} Q0,${f1(104 + 22 * .45 * bl * 1.8 + 8)} ${f1(36 + 14 * .45 * bl)},${f1(100 - 6 * .45 * bl)} Q0,${f1(96)} -${f1(36 + 14 * .45 * bl)},${f1(100 - 6 * .45 * bl)}Z` : 'M-38,104 Q-14,94 0,98 Q14,94 38,104 Q16,116 0,115 Q-16,116 -38,104Z';
  s += `<g transform="translate(${cx},${cy}) scale(${S})"><path d="${HD}" fill="#6a84c0" opacity="${f2(.1 * sk)}" style="mix-blend-mode:multiply"/>` +
    `<path d="${MO}" fill="#3a5ab8" opacity="${f2(.75 * li)}" style="mix-blend-mode:multiply"/><path d="M-30,106 Q0,110 30,106" stroke="#9ab8ff" stroke-width="2" fill="none" opacity="${f2(.3 * li)}"/>` +
    `<ellipse cx="-64" cy="46" rx="48" ry="26" fill="#4a6ad8" opacity="${f2(.3 * bl)}" filter="url(#blur9)"/><ellipse cx="64" cy="46" rx="48" ry="26" fill="#4a6ad8" opacity="${f2(.27 * bl)}" filter="url(#blur9)"/></g>`;
  s += insetC(200, 1100, 140, wa, blFinger(200, 1100, t, WS(3, 7) + .1), 'fw', '#e8e4dc');
  noEarth(); F.ov = ''; return s;
}
// ---------- 4: blue blood carries about a quarter of the oxygen ----------
function sceneO2(t) {
  const st = S0(4) - .2, a1 = ease(ramp(t, st, st + .5)), a2 = ease(ramp(t, WS(4, 1), WS(4, 2) + .3)), ba = ease(ramp(t, WS(4, 4) - .2, WS(4, 6) + .3));
  let s = `<defs>${BDF()}</defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#feXr)"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="-20" y="${420 + i * 100}" width="760" height="1" fill="#4a6aa0" opacity=".18"/>`;
  s += insetC(190, 660, 150, a1, feCells(190, 660, 150, t, 0, 0), 'o1', '#3a0c10') + HL(190, 850, 'دمُك', a1, '#ffb0a0', 28);
  s += insetC(530, 660, 150, a2, blPlasma(530, 660, 150, t, 1), 'o2', '#061630') + HL(530, 850, 'الدمُ الأزرق', a2, BLUL, 28);
  // the oxygen bars
  if (ba > 0) { const W = 520, x0 = 100;
    s += `<g opacity="${f2(ba)}">${panel(60, 900, 600, 300)}` + HL(360, 950, 'الأكسجين في كلِّ لتر', 1, '#fff', 26) +
      `<rect x="${x0}" y="985" width="${W}" height="52" rx="10" fill="#2a1a1e"/><rect x="${x0}" y="985" width="${f1(W * ease(ramp(t, WS(4, 4), WS(4, 6))))}" height="52" rx="10" fill="#d83a3a"/>` +
      `<rect x="${x0}" y="1095" width="${W}" height="52" rx="10" fill="#14203a"/><rect x="${x0}" y="1095" width="${f1(W * .25 * ease(ramp(t, WS(4, 5), WS(4, 7))))}" height="52" rx="10" fill="${BLU}"/>` +
      Array.from({ length: 16 }, (_, i) => `<circle cx="${f1(x0 + 18 + i * 32)}" cy="1011" r="8" fill="url(#feO2)" opacity="${f2(clamp((t - WS(4, 4)) * 3 - i * .12))}"/>`).join('') +
      Array.from({ length: 4 }, (_, i) => `<circle cx="${f1(x0 + 18 + i * 32)}" cy="1121" r="8" fill="url(#feO2)" opacity="${f2(clamp((t - WS(4, 5)) * 3 - i * .12))}"/>`).join('') +
      `<text x="${x0 + W * .25 + 40}" y="1134" direction="ltr" font-family="Inter Display, Noto Naskh Arabic" font-weight="700" font-size="34" fill="${BLUL}" opacity="${f2(ease(ramp(t, WS(4, 6), WS(4, 7))))}">¼</text></g>`; }
  noEarth(); F.ov = ''; return s;
}
// ---------- 5: the heart pumps about four times the blood; you pant after a few steps ----------
function scenePant(t) {
  const st = S0(5) - .2, T = t - st, tStop = WS(5, 6) - .3, wk = t < tStop, xs = 110 + 52 * Math.min(T, tStop - st);
  const bend = ease(ramp(t, tStop, tStop + .6)), pant = Math.sin(t * 9) * bend;
  const fg = hero(640 - 30 * T, 1090, Object.assign({ s: .7, face: -1, walk: t * 2.4, amp: .42 }, gp(5)));
  let s = `<defs>${BDF()}</defs>` + streetBL(t, { id: 'b5', fg });
  const o = wk ? { s: 1.0, face: 1, walk: t * 2.0, amp: .4, shade: 1 } : { s: 1.0, face: 1, shade: 1, lean: 30 * bend + 2 * pant, hF: [xs + 40, 1098 - 80], hB: [xs + 28, 1098 - 78], lF: [.3 * bend + .1, .1 * bend], lB: [-.12, -.12 - .3 * bend] };
  s += hero(xs, 1098, Object.assign(o, YOU));
  s += chestH(t, 150, ease(ramp(t, WS(5, 0) - .2, WS(5, 1))), .14);
  // sweat drops when panting
  if (bend > 0) { const hh = HP.head; for (let i = 0; i < 3; i++) { const ph = ((t * .9 + i * .33) % 1); s += `<path d="M${f1(hh[0] - 14 + i * 12)},${f1(hh[1] - 10 + ph * 50)} q-4,7 0,9 q4,-2 0,-9Z" fill="#cfe8ff" opacity="${f2(bend * (1 - ph))}"/>`; } }
  // the heart inset: pumping fast, flow counter 5 -> 20 L/min
  const ha = ease(ramp(t, WS(5, 1) - .2, WS(5, 2) + .1)), fl = Math.round(lerp(5, 20, ease(ramp(t, WS(5, 3), WS(5, 5) + .3)))), b = Math.max(0, Math.sin(t * 2 * Math.PI * 2.5)) ** 3;
  s += insetC(510, 610, 150, ha, `<rect x="360" y="460" width="300" height="300" fill="#1a0a10"/>` + heartA(510, 640, .62 * (1 + .06 * b), b), 'ph', '#1a0a10');
  if (ha > 0) s += `<g opacity="${f2(ha)}">${panel(360, 780, 300, 92)}<text x="510" y="838" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic" font-weight="700" font-size="30" fill="#fff">${hAR(fl)} لتراً في الدقيقة</text></g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 6: so the octopus has three hearts ----------
function sceneHearts(t) {
  const st = S0(6) - .2, T = t - st, xr = ease(ramp(t, WS(6, 1) - .2, WS(6, 2) + .1)), la = ease(ramp(t, WS(6, 3) - .1, WS(6, 3) + .3));
  let s = `<defs>${BDF()}${MDEF}${UDEF}</defs>` + uwBg(t, { g: 'uwD', floor: 1150, coral: 0, rays: .5 });
  s += octo(360, 900, 1.05 + T * .02, t, { id: 'x', xr });
  if (la > 0) { const sc = 1.05 + T * .02, P = (px, py) => [360 + px * sc, 900 + py * sc];
    [[18, -120, '١'], [-60, -80, '٢'], [100, -80, '٣']].forEach(([px, py, n], i) => { const [hx, hy] = P(px, py), k = clamp(la * 1.6 - i * .25); if (k <= 0) return;
      const lx = hx + (i === 0 ? 0 : i === 1 ? -90 : 90), ly = hy - (i === 0 ? 120 : 40);
      s += `<g opacity="${f2(k)}"><path d="M${f1(hx)},${f1(hy - 26)} L${f1(lx)},${f1(ly + 22)}" stroke="#f4c76b" stroke-width="2.4"/><circle cx="${f1(lx)}" cy="${f1(ly)}" r="26" fill="#0a0e1c" stroke="#f4c76b" stroke-width="3"/><text x="${f1(lx)}" y="${f1(ly + 11)}" text-anchor="middle" font-family="Noto Naskh Arabic" font-weight="700" font-size="30" fill="#f4c76b">${n}</text></g>`; }); }
  noEarth(); F.ov = ''; return s;
}
// ---------- 7: horseshoe crab blood tests medicines and vaccines; a litre costs thousands of dollars ----------
function sceneLab(t) {
  const st = S0(7) - .2, T = t - st, ca = ease(ramp(t, st, st + .5)) * (1 - ease(ramp(t, WS(7, 5) - .3, WS(7, 5)))), ra = ease(ramp(t, WS(7, 5) - .2, WS(7, 5) + .3)), pa = ease(ramp(t, WS(7, 10) - .2, WS(7, 10) + .3));
  let s = `<defs>${BDF()}${MDEF}${UDEF}</defs>` + labRoom(t, T);
  // a flask of blue blood on the bench (front), with a small sign
  s += `<g transform="translate(360,1010)"><ellipse cx="4" cy="4" rx="70" ry="10" fill="#000" opacity=".3" filter="url(#blur2)"/><path d="M-20,-150 V-96 L-66,-8 Q-70,0 -60,0 H60 Q70,0 66,-8 L20,-96 V-150Z" fill="#dfeef6" opacity=".25"/>` +
    `<path d="M-52,-26 L-66,-8 Q-70,0 -60,0 H60 Q70,0 66,-8 L52,-26 Q0,-36 -52,-26Z" fill="url(#blBlu)"/><path d="M-62,-30 L62,-30 L42,-70 L-42,-70Z" fill="url(#blBlu)" opacity=".96"/><path d="M-42,-70 Q0,-76 42,-70" stroke="#9ad0ff" stroke-width="3" fill="none"/>` +
    `<path d="M-20,-150 V-96 L-66,-8 Q-70,0 -60,0 H60 Q70,0 66,-8 L20,-96 V-150" stroke="#e8f4fa" stroke-width="3" fill="none" opacity=".85"/><path d="M-12,-140 V-98 L-48,-20" stroke="#fff" stroke-width="5" fill="none" opacity=".4"/><rect x="-24" y="-160" width="48" height="12" rx="4" fill="#e8f4fa" opacity=".7"/></g>`;
  // the crab in an inset (as it lives on the shore)
  s += insetC(200, 560, 130, ca, `<rect x="70" y="430" width="260" height="260" fill="#c9b48c"/><rect x="70" y="430" width="260" height="260" fill="#000" filter="url(#grainS)" opacity=".25"/><path d="M70,430 L330,430 L330,500 Q200,530 70,490Z" fill="#5aa0c0" opacity=".7"/>` + hcrab(200, 560, .62, t, { rot: -20 }), 'lc', '#c9b48c') + HL(200, 720, 'سرطانُ حدوةِ الحصان', ca, '#fff', 22);
  // test tube rack: LAL test (gel forms when bacterial toxin is present)
  if (ra > 0) { s += `<g opacity="${f2(ra)}">${panel(60, 440, 300, 300)}<rect x="90" y="640" width="240" height="20" rx="4" fill="#8a96a2"/><rect x="90" y="560" width="240" height="12" rx="4" fill="#8a96a2"/>`;
    for (let i = 0; i < 5; i++) { const x = 114 + i * 48, gel = i === 3; s += blTube(x, 656, 150, gel ? '#e8dcc0' : '#f4efe0', .5, 1); }
    s += `</g>` + HL(210, 720, 'فحصُ الأدويةِ واللقاحات', ra, '#fff', 22); }
  // price tag
  if (pa > 0) s += `<g opacity="${f2(pa)}" transform="translate(530,${f1(620 - 10 * (1 - pa))}) rotate(-6)">${panel(-140, -70, 280, 140)}<rect x="-130" y="-60" width="260" height="120" rx="14" fill="none" stroke="#f4c76b" stroke-width="3"/><text x="0" y="-6" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic" font-weight="700" font-size="32" fill="#f4c76b">لترٌ واحد</text><text x="0" y="40" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic" font-weight="700" font-size="30" fill="#fff">آلافُ الدولارات</text></g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 8: twist: your veins look blue, but your blood is dark red ----------
function sceneVeins(t) {
  const st = S0(8) - .2, va = ease(ramp(t, WS(8, 1) - .2, WS(8, 3) + .3)), na = ease(ramp(t, WS(8, 5) - .3, WS(8, 5) + .2)), fl = ease(ramp(t, WS(8, 6), WS(8, 12))), ra = ease(ramp(t, WS(8, 12) - .2, WS(8, 12) + .3));
  let s = `<defs>${BDF()}</defs>` + studio('stV', '#5a4a3e', '#1a120e', 13);
  // table
  s += `<rect x="-20" y="900" width="760" height="420" fill="url(#blTab)"/><rect x="-20" y="900" width="760" height="420" fill="#000" filter="url(#grainR)" opacity=".25"/><rect x="-20" y="900" width="760" height="6" fill="#fff" opacity=".18"/>`;
  // the forearm (palm up), sleeve on the left, the hand cut by the right edge
  const A = 'M100,676 C260,684 420,700 548,712 L548,862 C420,868 260,884 100,904Z';
  s += `<ellipse cx="360" cy="904" rx="400" ry="22" fill="#000" opacity=".38" filter="url(#blur9)"/>`;
  // the hand, palm up: thumb along the top, four fingers to the right (cut by the frame)
  const FG = [[716, 32], [752, 34], [790, 33], [826, 29]];
  FG.forEach(([fy, w], i) => { const x1 = 760 - i * 6; s += `<path d="M640,${fy} L${x1},${fy - 2}" stroke="#a86a4c" stroke-width="${w + 3}" stroke-linecap="round"/><path d="M640,${fy} L${x1},${fy - 2}" stroke="#d8a080" stroke-width="${w}" stroke-linecap="round"/>` +
    `<path d="M642,${fy - w * .28} L${x1},${fy - 2 - w * .28}" stroke="#f4cdb4" stroke-width="${f1(w * .2)}" stroke-linecap="round" opacity=".55"/>` +
    [690, 724].map(cx => `<path d="M${cx},${fy - w * .42} q3,${f1(w * .42)} 0,${f1(w * .84)}" stroke="#8a5a40" stroke-width="1.6" fill="none" opacity=".45"/>`).join(''); });
  const PM = 'M540,712 C580,700 620,694 652,700 C672,704 676,720 672,760 L672,830 C670,856 660,866 636,868 C600,870 570,866 540,862Z';
  s += `<path d="${PM}" fill="url(#blSkin)"/><path d="${PM}" fill="#000" filter="url(#grainR)" opacity=".08"/>` +
    `<path d="M560,780 Q600,760 650,770 M566,812 Q608,800 660,810 M600,712 Q584,770 600,858" stroke="#8a5a40" stroke-width="2.2" fill="none" opacity=".4"/><ellipse cx="590" cy="840" rx="40" ry="18" fill="#f0c4a8" opacity=".35" filter="url(#blur5)"/>`;
  s += `<path d="M560,716 C590,700 630,676 664,652" stroke="#a86a4c" stroke-width="40" stroke-linecap="round" fill="none"/><path d="M560,716 C590,700 630,676 664,652" stroke="#d8a080" stroke-width="36" stroke-linecap="round" fill="none"/><path d="M568,706 C594,692 628,670 660,646" stroke="#f4cdb4" stroke-width="6" stroke-linecap="round" fill="none" opacity=".5"/>`;
  // the forearm, tapering to the wrist, with the sleeve rolled up at the elbow
  s += `<path d="${A}" fill="url(#blSkin)"/><path d="${A}" fill="#000" filter="url(#grainR)" opacity=".08"/>` +
    `<path d="M100,690 C260,698 420,712 548,722" stroke="#fff" stroke-width="12" fill="none" opacity=".16" filter="url(#blur5)"/><path d="M100,890 C260,872 420,858 548,852" stroke="#6a3a28" stroke-width="18" fill="none" opacity=".25" filter="url(#blur5)"/>` +
    `<path d="M536,716 Q546,788 536,858 M548,714 Q558,788 548,860" stroke="#a06848" stroke-width="2.4" fill="none" opacity=".4"/>`;
  s += `<path d="M-40,656 L132,662 C146,720 148,860 132,920 L-40,928Z" fill="#3a5a7a"/><path d="M118,664 C130,720 132,860 118,918" stroke="#000" stroke-width="12" opacity=".25" fill="none"/><path d="M-40,672 L126,676" stroke="#fff" stroke-width="5" opacity=".15"/><path d="M20,700 C40,760 40,840 20,900 M60,690 C78,760 78,840 60,910" stroke="#2a4460" stroke-width="3" fill="none" opacity=".6"/>`;
  // veins under the skin (they look blue-green)
  const VN = 'M140,770 C260,760 360,800 470,780 C510,772 530,768 548,766 M300,786 C360,744 430,736 548,740 M200,806 C300,834 420,842 548,830 M380,820 C420,800 460,800 500,806';
  s += `<path d="${VN}" stroke="#4a6a9a" stroke-width="16" fill="none" opacity="${f2(.22 + .25 * va)}" filter="url(#blur5)"/><path d="${VN}" stroke="#5a7aa8" stroke-width="6" fill="none" opacity="${f2(.25 + .3 * va)}" filter="url(#blur2)"/>`;
  if (va > 0) s += tag(470, 780, 540, 560, 'تبدو زرقاء', va * (1 - na), '#9ad4ff', 26);
  // a needle into the vein and a tube filling with dark red blood
  if (na > 0) { s += `<g opacity="${f2(na)}"><path d="M470,780 L520,740" stroke="#c8d0d8" stroke-width="3"/><rect x="514" y="726" width="30" height="16" rx="4" fill="#3a8ad0" transform="rotate(-38,529,734)"/>` +
      `<path d="M540,724 C600,680 650,660 600,620" stroke="#e8f0f4" stroke-width="6" fill="none" opacity=".7"/><path d="M540,724 C600,680 650,660 600,620" stroke="#5a0a10" stroke-width="3" fill="none" stroke-dasharray="${f1(260 * clamp(fl * 3))} 400"/></g>`;
    s += blTube(600, 620, 220, 'url(#blRed)', .82 * fl, na); s += `<rect x="572" y="384" width="56" height="20" rx="5" fill="#9a2a3a" opacity="${f2(na)}"/>`; }
  if (ra > 0) s += tag(620, 530, 470, 530, 'أحمرُ داكن', ra, '#ffb0a0', 30);
  noEarth(); F.ov = ''; return s;
}
// ---------- 9: end ----------
function sceneEarth(t) {
  const q = ease(ramp(t, WS(9, 0) - .2, WS(9, 0) + .6)), b = Math.abs(Math.sin(t * 3)) * 6;
  glE(t, { d: 9.6, el: .3, lon: 40 + (t - S0(9)) * 3, clouds: .45, lights: .4, tg: [0, .64, 0] });
  F.ov = `<g opacity="${q}"><text x="360" y="440" text-anchor="middle" font-family="Amiri" font-weight="700" font-size="190" fill="#f4c76b" style="filter:drop-shadow(0 6px 20px rgba(0,0,0,.7))">؟</text></g>` +
    `<g opacity="${ramp(t, WS(9, 8) - .3, WS(9, 8) + .1)}" transform="translate(360,${1100 - b})"><rect x="-120" y="-34" width="240" height="68" rx="16" fill="#e53935"/><text x="0" y="14" text-anchor="middle" font-family="Noto Naskh Arabic" font-weight="700" font-size="34" fill="#fff">اشترك</text></g>`;
  return space(t);
}
const SCENES = [{ s: 0, f: sceneHook }, { s: S0(1) - .2, f: sceneHb }, { s: S0(2) - .2, f: sceneSea }, { s: S0(3) - .2, f: sceneFace }, { s: S0(4) - .2, f: sceneO2 },
  { s: S0(5) - .2, f: scenePant }, { s: S0(6) - .2, f: sceneHearts }, { s: S0(7) - .2, f: sceneLab }, { s: S0(8) - .2, f: sceneVeins }, { s: S0(9) - .2, f: sceneEarth }];
const NOKB = new Set([sceneHb, sceneO2, sceneFace, sceneVeins]);
const XF = .5;
const TLI = [['الشفاه', WS(3, 1)], ['الخجل', WS(3, 6)], ['الجروح', WS(3, 8)]];
const LIST_ON = new Set([sceneFace]);
const CHIPS = [
  ['c0', 'دمٌ أزرق؟', 360, 330, 'big', WS(0, 4), S0(1) - .3],
  ['c1', 'الهيموغلوبين = حديد', 360, 330, 'big', WS(1, 7), S0(2) - .3],
  ['c2', 'الهيموسيانين = نحاس', 360, 330, 'big', WS(2, 10), S0(3) - .3],
  ['c4', 'نحو ربع الأكسجين', 360, 330, 'red big', WS(4, 5), S0(5) - .3],
  ['c5', 'القلب يضخّ ٤ أضعاف', 360, 330, 'red big', WS(5, 4), S0(6) - .3],
  ['c6', '٣ قلوب', 360, 330, 'big', WS(6, 3), S0(7) - .3],
  ['c7', 'يكشف سموم البكتيريا', 360, 330, 'big', WS(7, 6), S0(8) - .3],
  ['c8', 'الدم دائماً أحمر', 360, 330, 'big', WS(8, 10), S0(9) - .3],
  ['c9', '@MadhaLawLab', 360, 1200, 'dark', WS(9, 8) - .3, 999]];
$('ui').innerHTML = `<div class="list" id="tl" style="height:210px"><div class="hd">دمٌ أزرق</div><div class="rail"></div><div class="fill" id="tlf"></div>` +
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
