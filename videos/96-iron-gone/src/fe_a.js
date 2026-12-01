// ===================== #96 "what if iron disappeared for 5 seconds?" — scenes =====================
// built on the #95 chain (fe_hh.js = the #95 helpers: hbird, stopW, insetC, chestH ...); 3D: house Earth (gl3d_mrs.js) in the night, core and end scenes
const f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2);
const RUST = ['#7a3a1e', '#a4552a', '#c8743a', '#5a2e1a', '#8e5a3a', '#6a6e74'];
const FED = `<linearGradient id="feSt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a626c"/><stop offset=".35" stop-color="#c8d0d8"/><stop offset=".55" stop-color="#8a929c"/><stop offset="1" stop-color="#3e444c"/></linearGradient>
<linearGradient id="feStH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3e444c"/><stop offset=".4" stop-color="#9aa2ac"/><stop offset=".6" stop-color="#c8d0d8"/><stop offset="1" stop-color="#4a5058"/></linearGradient>
<linearGradient id="feGl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8d6ea"/><stop offset=".45" stop-color="#5e86a6"/><stop offset=".55" stop-color="#9ec2dc"/><stop offset="1" stop-color="#2e4a62"/></linearGradient>
<linearGradient id="feCGl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8cce4"/><stop offset="1" stop-color="#34506a"/></linearGradient>
<linearGradient id="feCon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4c0b8"/><stop offset="1" stop-color="#8a867e"/></linearGradient>
<linearGradient id="feRiv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a94ae"/><stop offset=".5" stop-color="#3e6a86"/><stop offset="1" stop-color="#1e3e56"/></linearGradient>
<linearGradient id="feSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a8cb0"/><stop offset="1" stop-color="#1a3e5e"/></linearGradient>
<linearGradient id="feDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3260"/><stop offset=".55" stop-color="#b8687a"/><stop offset=".8" stop-color="#f0a46a"/><stop offset="1" stop-color="#f8d29a"/></linearGradient>
<linearGradient id="feRuinS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4450"/><stop offset=".55" stop-color="#a0705a"/><stop offset="1" stop-color="#d8a46e"/></linearGradient>
<linearGradient id="feTrain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fafcfe"/><stop offset=".7" stop-color="#d8dee6"/><stop offset="1" stop-color="#9aa4b0"/></linearGradient>
<radialGradient id="feAtom" cx=".35" cy=".32" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".25" stop-color="#d4dae2"/><stop offset=".7" stop-color="#7a828e"/><stop offset="1" stop-color="#3a3f48"/></radialGradient>
<radialGradient id="feCat" cx=".35" cy=".32" r=".7"><stop offset="0" stop-color="#8a8a8a"/><stop offset=".5" stop-color="#2a2a2a"/><stop offset="1" stop-color="#0a0a0a"/></radialGradient>
<radialGradient id="feRbc" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9a1a20"/><stop offset=".5" stop-color="#c8262a"/><stop offset=".8" stop-color="#e8443e"/><stop offset="1" stop-color="#b01c22"/></radialGradient>
<radialGradient id="feO2" cx=".35" cy=".32" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#9ad4ff"/><stop offset="1" stop-color="#2a74c8"/></radialGradient>
<radialGradient id="feVes" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#e88a7a"/><stop offset=".7" stop-color="#b8443e"/><stop offset="1" stop-color="#5a1418"/></radialGradient>
<radialGradient id="feDust" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#d8cbb4" stop-opacity=".95"/><stop offset=".6" stop-color="#b8a88e" stop-opacity=".7"/><stop offset="1" stop-color="#a09078" stop-opacity="0"/></radialGradient>
<radialGradient id="feDustD" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9a8c78" stop-opacity=".95"/><stop offset=".6" stop-color="#7a6e5e" stop-opacity=".7"/><stop offset="1" stop-color="#6a5e50" stop-opacity="0"/></radialGradient>
<radialGradient id="feSpark" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff" stop-opacity="1"/><stop offset=".25" stop-color="#bfe4ff" stop-opacity=".8"/><stop offset="1" stop-color="#4aa0ff" stop-opacity="0"/></radialGradient>
<radialGradient id="feXr" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#1c2a44"/><stop offset=".6" stop-color="#0c1426"/><stop offset="1" stop-color="#04060e"/></radialGradient>
<radialGradient id="feMill" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#3a3430"/><stop offset=".6" stop-color="#1e1c1c"/><stop offset="1" stop-color="#0a0a0c"/></radialGradient>
<radialGradient id="feHeat" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff9a3a" stop-opacity=".45"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/></radialGradient>
<radialGradient id="feVig" cx=".5" cy=".5" r=".72"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="1"/></radialGradient>
<filter id="feAsh" x="-40%" y="-40%" width="180%" height="180%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="4" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="70" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="feGrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9 .06" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .5 -.12"/></filter>
<filter id="feGrav" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="9"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .32  0 0 0 0 .28  0 0 0 1.4 -.4"/></filter>`;
const FDF = () => `${HDF()}${FED}`;

// ---------- vanish: the inner art is eaten from the top down (k 0→1); rust flakes drift off the front ----------
function feVan(inner, x0, y0, w, h, k, seed, id, n = 160, up = 1) {
  if (k <= 0) return inner;
  const f = k * 1.3, fy = y0 + h * Math.min(1, f), r = RS(seed); let s = '';
  if (f < 1) s += `<defs><clipPath id="fv${id}"><rect x="${f1(x0 - 400)}" y="${f1(fy)}" width="${f1(w + 800)}" height="${f1(y0 + h - fy + 400)}"/></clipPath></defs><g clip-path="url(#fv${id})">${inner}</g>`;
  for (let i = 0; i < n; i++) { const px = x0 + r() * w, py = y0 + r() * h, pass = (py - y0) / h, age = (f - pass) / .3, z = 2.5 + r() * 6, dx = (r() - .4) * 110, dy = -(30 + r() * 120) * up, rot = r() * 90, col = RUST[i % RUST.length];
    if (age <= 0 || age >= 1) continue; const x = px + dx * age, y = py + dy * age;
    s += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(z)}" height="${f1(z * .6)}" fill="${col}" opacity="${f2((1 - age) * .9)}" transform="rotate(${(rot + age * 200).toFixed(0)},${f1(x)},${f1(y)})"/>`; }
  return s;
}
function feSpk(x, y, r, a, seed) { if (a <= .02) return ''; const q = RS(seed); let g = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * .35)}" fill="url(#feSpark)" opacity="${f2(a)}"/>`;
  for (let i = 0; i < 12; i++) { const an = q() * 6.283, L = r * (.4 + q() * .8); g += `<path d="M${f1(x)},${f1(y)} L${f1(x + Math.cos(an) * L)},${f1(y + Math.sin(an) * L)}" stroke="${i % 3 ? '#fff6c0' : '#9ad4ff'}" stroke-width="${f1(1.5 + q() * 1.5)}" opacity="${f2(a)}" stroke-linecap="round"/>`; }
  return g + `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * .1)}" fill="#fff" opacity="${f2(a)}"/>`; }
const gfall = (t, t0, dur) => { const u = clamp((t - t0) / dur); return u * u; };

// ---------- a modern car, side view, faces +x, ground y = 0 (~430 px long). st: steel left (1 = all), fl: parts falling (0→1), xr: x-ray of the steel ----------
const FC_BODY = 'M-210,-44 L-213,-86 Q-210,-104 -182,-108 L-100,-114 L-58,-160 Q-48,-170 -28,-170 L62,-170 Q88,-168 104,-152 L146,-114 L192,-106 Q214,-100 215,-80 L213,-44 Z';
const FC_WR = 'M-90,-114 L-54,-156 Q-48,-162 -38,-162 L-20,-162 L-20,-114Z', FC_WF = 'M-10,-162 L60,-162 Q80,-160 94,-146 L124,-114 L-10,-114Z';
function feSeat(x, y, sc, rot = 0) { return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${sc})"><path d="M-8,-4 L-14,-96 Q-14,-108 -2,-108 L8,-108 Q18,-106 18,-94 L14,-30 L58,-26 Q66,-24 66,-14 L66,-4Z" fill="#4a3c36"/><path d="M-10,-92 L-4,-100 L10,-100 L14,-90" stroke="#4a4850" stroke-width="3" fill="none"/><path d="M14,-28 L60,-24" stroke="#46444a" stroke-width="3"/></g>`; }
function feTyre(x, y, ry = 36, rot = 0) {
  const k = ry / 36; let g = `<g transform="translate(${f1(x)},${f1(y)}) scale(1,${f2(k)})"><circle r="36" fill="#141416"/><circle r="33" fill="none" stroke="#2a2a2e" stroke-width="3" stroke-dasharray="4 3"/><circle r="23" fill="#c4cad2"/><circle r="20" fill="#7e858e"/>`;
  for (let i = 0; i < 5; i++) { const a = rot + i * 1.2566; g += `<path d="M${f1(5 * Math.cos(a))},${f1(5 * Math.sin(a))} L${f1(19 * Math.cos(a))},${f1(19 * Math.sin(a))}" stroke="#d8dde4" stroke-width="5" stroke-linecap="round"/>`; }
  return g + `<circle r="5" fill="#3a3e44"/><path d="M-28,-14 A31,31 0 0 1 -6,-31" stroke="#fff" stroke-width="2" opacity=".18" fill="none"/></g>`;
}
function feCar(x, y, s, col, f = 1, o = {}) {
  const st = o.st ?? 1, fl = o.fl || 0, xr = o.xr || 0, wr = o.wr || 0, id = o.id || 'c', g0 = 1 - st;
  const dk = mix(col, '#000000', .45), lt = mix(col, '#ffffff', .4);
  let g = `<ellipse cx="0" cy="2" rx="${f1(205 - 40 * fl)}" ry="10" fill="#000" opacity=".4" filter="url(#blur2)"/>`;
  // the inside: seats and dashboard (seen through the glass, they fall when the floor vanishes)
  const sd = 48 * fl;
  const inner = feSeat(-66, -60 + sd, 1, -62 * fl) + feSeat(30, -60 + sd, 1, -58 * fl) + `<path d="M${f1(96)},${f1(-118 + 92 * fl)} l26,0 l0,16 l-30,4Z" fill="#26262a" transform="rotate(${f1(20 * fl)},100,${f1(-110 + 92 * fl)})"/>` + `<circle cx="86" cy="${f1(-124 + 100 * fl)}" r="13" fill="none" stroke="#1e1e22" stroke-width="4"/>`;
  g += `<g opacity="${f2(.35 + .65 * g0)}">${inner}</g>`;
  // the steel body
  const winF = `<path d="${FC_WR}" fill="url(#feCGl)"/><path d="${FC_WF}" fill="url(#feCGl)"/><path d="M-80,-120 L-48,-156 M10,-120 L46,-158" stroke="#fff" stroke-width="5" opacity=".22"/>`;
  let body = `<path d="${FC_BODY}" fill="${col}"/><path d="${FC_BODY}" fill="url(#jSh)" opacity=".0"/>` +
    `<path d="M-212,-92 L214,-92 L214,-80 L-213,-80Z" fill="${lt}" opacity=".35"/><path d="M-210,-62 L214,-62 L213,-44 L-210,-44Z" fill="${dk}" opacity=".45"/>` +
    `<path d="M-20,-112 L-20,-50 M108,-112 L112,-52" stroke="${dk}" stroke-width="2"/><rect x="-6" y="-96" width="20" height="5" rx="2" fill="${dk}"/><rect x="118" y="-96" width="20" height="5" rx="2" fill="${dk}"/>` +
    `<path d="M-182,-44 A44,44 0 0 1 -94,-44Z M96,-44 A44,44 0 0 1 184,-44Z" fill="#101012"/>`;
  if (!o.noWin) body = `<g>${body}</g>`;
  // glass falls on its own when the frame is gone
  const gy = fl * 112, gl = fl > 0 ? `<g transform="translate(0,${f1(gy)}) rotate(${f1(-6 * fl)},0,-140)" opacity="${f2(1 - .5 * fl)}">${winF}</g>` : winF;
  if (st > 0) g += feVan(body, -216, -172, 432, 132, 1 - st, 71 + (o.seed || 0), id + 'b', 120);
  else g += feVan(body, -216, -172, 432, 132, 1, 71 + (o.seed || 0), id + 'b', 120);
  g += gl;
  if (fl > .98) { const r = RS(91 + (o.seed || 0)); for (let i = 0; i < 26; i++) { const sx = -150 + r() * 300, sz = 3 + r() * 8; g += `<path d="M${f1(sx)},-2 l${f1(sz)},${f1(-sz * .4)} l${f1(sz * .5)},${f1(sz * .5)}Z" fill="#cfe6f4" opacity=".8"/>`; } }
  // plastic bumpers and lamps fall to the road
  const by = 40 * fl;
  g += `<rect x="-218" y="${f1(-86 + by)}" width="20" height="38" rx="6" fill="#2a2c30"/><rect x="200" y="${f1(-86 + by)}" width="20" height="38" rx="6" fill="#2a2c30"/>` +
    `<ellipse cx="206" cy="${f1(-96 + by)}" rx="9" ry="7" fill="#fff6d8"/><rect x="-216" y="${f1(-104 + by)}" width="8" height="14" rx="3" fill="#d02a2a"/>`;
  // tyres: with no axle they fall over (seen from the side: they flatten)
  const tr = o.roll || 0;
  g += feTyre(-138, -36 + 26 * fl, 36 - 26 * fl, tr) + feTyre(140, -36 + 26 * fl, 36 - 26 * fl, tr);
  if (xr > 0) g += `<g opacity="${f2(xr * st)}"><path d="${FC_BODY}" fill="#ffb03a" opacity=".22"/><path d="${FC_BODY}" fill="none" stroke="#ffd27a" stroke-width="5"/><path d="M-200,-60 L200,-60 M-100,-114 L146,-114 M-20,-164 L-20,-50" stroke="#ffd27a" stroke-width="3" stroke-dasharray="10 6"/></g>`;
  return `<g transform="translate(${f1(x)},${f1(y)}) scale(${f2(s * f)},${f2(s)})">${g}</g>`;
}

// ---------- a new street for #96 ----------
const FEBLK = [[-14, 150, 330, '#a88a6e', 1961, 1], [136, 160, 390, '#6e7a86', 1962, 0], [296, 150, 300, '#c4b294', 1963, 2], [446, 160, 410, '#8a5e4e', 1964, 1], [606, 150, 350, '#7e8c7a', 1965, 0]];
const FESHOP = [[-4, 140, 'مكتبة', '#3a4a6a'], [146, 140, 'مقهى', '#5a3420'], [306, 130, 'زهور', '#3a6a3a'], [456, 140, 'حلويات', '#7a2a3a'], [616, 130, 'أحذية', '#2a3a3a']];
function streetFE(t, o = {}) {
  const N = o.N || 0, id = o.id || 'fe', win = o.win ?? N, lk = o.lamp ?? 0;
  const sky = o.sky || ['#3a74b8', '#98c2e4', '#f2e4c8'];
  let s = `<defs>${DEFN()}${mulF('sf' + id, N * .9)}<linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".6" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient></defs><rect x="-200" y="-200" width="1120" height="1700" fill="url(#sk${id})"/>`;
  s += o.skyX != null ? o.skyX : sun3(600, 520, .75) + cumulus(180 + t * 2, 470, 230, 53, { a: .7 }) + cumulus(520 + t * 1.2, 600, 160, 57, { a: .5 });
  let g = farCity(o.fc || 97, 905, mix(sky[2], '#58607a', .45)) + `<rect x="-20" y="780" width="760" height="125" fill="${sky[2]}" opacity=".3"/>`, e = '';
  g += o.back || '';
  FEBLK.forEach(([x, w, h, c, sd, kk]) => { const b = blockN(x, PV, w, h, c, sd, kk); g += b.s; e += b.e; });
  const sh = (() => { const keep = SHOPB.slice(); SHOPB.splice(0, SHOPB.length, ...FESHOP); const r = shopRowB(PV); SHOPB.splice(0, SHOPB.length, ...keep); return r; })(); g += sh.s; e += sh.e;
  g += `<rect x="-20" y="${PV - 20}" width="760" height="20" fill="url(#aoUp)" opacity=".5"/>`;
  g += `<rect x="-200" y="${PV}" width="1120" height="${KB - PV}" fill="#b4aca0"/><rect x="-20" y="${PV}" width="760" height="${KB - PV}" fill="#000" filter="url(#grainR)" opacity=".25"/><rect x="-20" y="${PV}" width="760" height="26" fill="url(#aoDn)" opacity=".7"/>`;
  for (let q = 0; q < 4; q++) for (let r = 0; r < 9; r++) g += `<rect x="${r * 86 - 20 + (q % 2) * 43}" y="${PV + q * 26 + 2}" width="84" height="24" fill="none" stroke="#9a9284" stroke-width="1.2"/>`;
  g += `<rect x="-200" y="${KB}" width="1120" height="12" fill="#dedad0"/><rect x="-200" y="${KB + 8}" width="1120" height="4" fill="#8a8478"/>`;
  g += `<rect x="-200" y="${KB + 12}" width="1120" height="${1500 - KB}" fill="#44464c"/><rect x="-20" y="${KB + 12}" width="760" height="${1290 - KB}" fill="#000" filter="url(#grainR)" opacity=".5"/><rect x="-20" y="${KB + 12}" width="760" height="16" fill="url(#aoDn)" opacity=".6"/>` +
    Array.from({ length: 8 }, (_, i) => `<rect x="${i * 120 - 10}" y="1214" width="64" height="7" fill="#e8e4d8" opacity=".8"/>`).join('');
  const trees = [[226, 280, 181], [546, 300, 184]].map(([px, h, sd]) => { const py = PV + 60; return `<rect x="${px - 30}" y="${py - 8}" width="60" height="16" fill="#5a5048"/><rect x="${px - 26}" y="${py - 5}" width="52" height="10" fill="#3a2a1e"/>` + treeR(px, py - 2, h, sd, t); }).join('');
  const lamps = lampD(60, PV + 80, 250) + lampD(690, PV + 80, 250);
  g += trees + feVan(lamps, 0, PV + 80 - 262, 720, 270, lk, 131, id + 'L', 60);
  g += o.fg || '';
  s += `<g filter="url(#sf${id})">${g}</g>`;
  if (win > .02) s += `<g opacity="${f2(win)}">${e}</g><g filter="url(#sf${id})">${trees}</g>`;
  if (o.dim) s += `<rect x="-20" y="-20" width="760" height="1320" fill="#0c1430" opacity="${f2(o.dim)}" style="mix-blend-mode:multiply"/>`;
  if (o.top) s += o.top;
  return s;
}

// ---------- a steel frame under construction with a tower crane (behind the street) ----------
function feFrame(x, base, w, h, nf, t) {
  const top = base - h, fh = h / nf, cols = 5; let s = '';
  // concrete floors on the lower half, bare steel above
  for (let i = 0; i <= nf; i++) { const y = base - i * fh; s += `<rect x="${f1(x - 6)}" y="${f1(y - 5)}" width="${f1(w + 12)}" height="7" fill="${i < nf * .45 ? '#a8a49c' : '#5a4a44'}"/>`; }
  for (let c = 0; c < cols; c++) { const cx = x + c * w / (cols - 1); s += `<rect x="${f1(cx - 4)}" y="${f1(top)}" width="8" height="${f1(h)}" fill="url(#feStH)"/>`; }
  for (let i = 0; i < nf; i++) { const y = base - i * fh; if (i % 3 === 1) for (let c = 0; c < cols - 1; c += 2) { const xa = x + c * w / (cols - 1), xb = x + (c + 1) * w / (cols - 1); s += `<path d="M${f1(xa)},${f1(y)} L${f1(xb)},${f1(y - fh)} M${f1(xb)},${f1(y)} L${f1(xa)},${f1(y - fh)}" stroke="#4e4440" stroke-width="3"/>`; } }
  for (let i = 0; i < Math.floor(nf * .45); i++) { const y = base - (i + 1) * fh; s += `<rect x="${f1(x)}" y="${f1(y + 2)}" width="${f1(w)}" height="${f1(fh - 7)}" fill="#5e7e98" opacity=".55"/>`; }
  // the crane: lattice mast, jib, counter-jib, hook
  const mx = x + w * .78, mt = top - 70, jy = mt + 6;
  let c = `<rect x="${f1(mx - 9)}" y="${f1(mt)}" width="18" height="${f1(base - mt)}" fill="none" stroke="#e0a020" stroke-width="3"/>`;
  for (let y = mt; y < base; y += 18) c += `<path d="M${f1(mx - 9)},${f1(y)} L${f1(mx + 9)},${f1(y + 18)} M${f1(mx - 9)},${f1(y)} L${f1(mx + 9)},${f1(y)}" stroke="#d09018" stroke-width="2"/>`;
  c += `<path d="M${f1(mx - 260)},${f1(jy)} L${f1(mx + 110)},${f1(jy)} L${f1(mx + 110)},${f1(jy + 12)} L${f1(mx - 260)},${f1(jy + 12)}Z" fill="none" stroke="#e0a020" stroke-width="3"/>`;
  for (let xx = mx - 260; xx < mx + 110; xx += 16) c += `<path d="M${f1(xx)},${f1(jy + 12)} L${f1(xx + 8)},${f1(jy)} L${f1(xx + 16)},${f1(jy + 12)}" stroke="#d09018" stroke-width="2" fill="none"/>`;
  c += `<path d="M${f1(mx)},${f1(mt - 34)} L${f1(mx - 200)},${f1(jy)} M${f1(mx)},${f1(mt - 34)} L${f1(mx + 100)},${f1(jy)} M${f1(mx - 8)},${f1(mt)} L${f1(mx)},${f1(mt - 34)} L${f1(mx + 8)},${f1(mt)}" stroke="#c88a18" stroke-width="2"/>` +
    `<rect x="${f1(mx + 70)}" y="${f1(jy + 12)}" width="36" height="26" fill="#6a6e74"/><rect x="${f1(mx - 14)}" y="${f1(jy + 12)}" width="28" height="22" fill="#e8b030"/><rect x="${f1(mx - 10)}" y="${f1(jy + 15)}" width="20" height="10" fill="#9ec4dc"/>`;
  const hx = mx - 170, hy = jy + 140 + 8 * Math.sin(t * .8);
  c += `<path d="M${f1(hx)},${f1(jy + 12)} L${f1(hx)},${f1(hy)}" stroke="#2a2a2a" stroke-width="1.5"/><path d="M${f1(hx - 5)},${f1(hy)} l10,0 l-2,10 q-3,6 -6,0Z" fill="#c8a020"/><rect x="${f1(hx - 50)}" y="${f1(hy + 14)}" width="100" height="9" fill="url(#feStH)"/>`;
  return s + c;
}

// ---------- 0: hook: the street, a steel frame, cars and lamps; the iron vanishes ----------
function sceneHook(t) {
  const k = ramp(t, WS(0, 3), WS(0, 3) + 1.4), kc = ramp(t, WS(0, 5) - .2, WS(0, 5) + .6), fl = gfall(t, WS(0, 5) + .5, .6);
  const back = feVan(feFrame(330, 900, 170, 470, 14, t), 0, 330, 720, 580, k, 11, 'hf', 200);
  const w1 = 90 + 40 * t;
  const fg = feCar(560, 1200, .62, '#b8202a', -1, { st: 1 - kc, fl, id: 'h1', seed: 1 }) + feCar(170, 1262, .66, '#2a4a7a', 1, { st: 1 - kc, fl, id: 'h2', seed: 2 }) +
    hero(w1, 1078, Object.assign({ s: .72, face: 1, walk: t * 2.4, amp: .42 }, gp(1))) + hero(420, 1070, Object.assign({ s: .7, face: -1, lookUp: .6 * k }, gp(3)));
  let s = `<defs>${FDF()}</defs>` + streetFE(t, { id: 'h0', back, fg, lamp: kc });
  // the Fe tile
  const ta = ease(ramp(t, WS(0, 3) - .1, WS(0, 3) + .3));
  if (ta > 0) s += `<g opacity="${f2(ta * (1 - .6 * k))}" transform="translate(110,520)">${panel(-70, -80, 140, 160)}<rect x="-62" y="-72" width="124" height="144" rx="12" fill="none" stroke="#f4c76b" stroke-width="3"/><text x="-50" y="-40" font-family="Noto Naskh Arabic" font-size="22" fill="#f4c76b" direction="ltr">26</text><text x="0" y="24" text-anchor="middle" direction="ltr" font-family="Inter Display, Noto Naskh Arabic" font-weight="700" font-size="64" fill="#fff">Fe</text><text x="0" y="60" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic" font-weight="700" font-size="22" fill="#f4c76b">حديد</text></g>`;
  noEarth(); F.ov = ''; return s;
}

// ---------- 1: steel is more than 95% iron (beam + the atoms inside) ----------
function feLattice(cx, cy, s, kv, t) {
  // a BCC iron lattice (3 x 3 x 2 cells) in a simple oblique view; carbon in a few gaps
  const P = (i, j, k) => [cx + (i - 1.5) * 92 * s + (k - 1) * 40 * s, cy + (j - 1.5) * 92 * s - (k - 1) * 30 * s];
  const at = [], r = RS(301);
  for (let k = 0; k <= 2; k++) for (let j = 0; j <= 3; j++) for (let i = 0; i <= 3; i++) at.push([i, j, k, 0]);
  for (let k = 0; k < 2; k++) for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) at.push([i + .5, j + .5, k + .5, 0]);
  [[1, 1.5, .5], [2.5, 1, 1.5], [.5, 2, 1], [2, 2.5, .5]].forEach(p => at.push([...p, 1]));
  at.sort((a, b) => a[2] - b[2] || a[1] - b[1]);
  let s2 = '';
  for (let k = 0; k <= 2; k++) for (let j = 0; j <= 3; j++) { const [x0, y0] = P(0, j, k), [x1, y1] = P(3, j, k); s2 += `<path d="M${f1(x0)},${f1(y0)} L${f1(x1)},${f1(y1)}" stroke="#8a96a6" stroke-width="1.4" opacity="${f2(.35 * (1 - kv))}"/>`; }
  for (let k = 0; k <= 2; k++) for (let i = 0; i <= 3; i++) { const [x0, y0] = P(i, 0, k), [x1, y1] = P(i, 3, k); s2 += `<path d="M${f1(x0)},${f1(y0)} L${f1(x1)},${f1(y1)}" stroke="#8a96a6" stroke-width="1.4" opacity="${f2(.35 * (1 - kv))}"/>`; }
  at.forEach((a, n) => {
    let [x, y] = P(a[0], a[1], a[2]); const sh = 1 - .12 * (2 - a[2]);
    if (a[3]) { const fall = kv * kv * 160; s2 += `<circle cx="${f1(x)}" cy="${f1(y + fall)}" r="${f1(10 * s)}" fill="url(#feCat)"/>`; return; }
    const ord = RS(400 + n)(), lk = clamp((kv - ord * .6) / .4); if (lk >= 1) return;
    const rr = 25 * s * sh * (1 - lk * .6);
    s2 += `<circle cx="${f1(x + 3)}" cy="${f1(y + 5)}" r="${f1(rr)}" fill="#000" opacity="${f2(.3 * (1 - lk))}" filter="url(#blur2)"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr)}" fill="url(#feAtom)" opacity="${f2(1 - lk)}"/>`;
    if (lk > 0) { const q = RS(500 + n); for (let i = 0; i < 6; i++) { const dx = (q() - .5) * 70 * lk, dy = -(10 + q() * 60) * lk; s2 += `<rect x="${f1(x + dx)}" y="${f1(y + dy)}" width="4" height="3" fill="${RUST[i % 6]}" opacity="${f2(1 - lk)}"/>`; } }
  });
  return s2;
}
function feBeam(x, y, L, s) {
  // an I-beam lying along x, seen slightly from above; end cap at the left
  const hH = 120 * s, fw = 70 * s, tf = 16 * s, dd = 36 * s;
  let g = `<ellipse cx="${f1(x + L / 2)}" cy="${f1(y + hH / 2 + 10)}" rx="${f1(L / 2 + 30)}" ry="16" fill="#000" opacity=".5" filter="url(#blur5)"/>`;
  // top flange (top face), web side, bottom flange front
  g += `<path d="M${f1(x)},${f1(y - hH / 2)} L${f1(x + L)},${f1(y - hH / 2)} L${f1(x + L + dd)},${f1(y - hH / 2 - dd)} L${f1(x + dd)},${f1(y - hH / 2 - dd)}Z" fill="#b8c0c8"/>`;
  g += `<rect x="${f1(x)}" y="${f1(y - hH / 2)}" width="${f1(L)}" height="${f1(tf)}" fill="url(#feSt)"/><rect x="${f1(x)}" y="${f1(y - hH / 2 + tf)}" width="${f1(L)}" height="${f1(hH - 2 * tf)}" fill="#4a5058"/><rect x="${f1(x)}" y="${f1(y - hH / 2 + tf)}" width="${f1(L)}" height="${f1(hH - 2 * tf)}" fill="url(#feSt)" opacity=".35"/>` +
    `<rect x="${f1(x)}" y="${f1(y + hH / 2 - tf)}" width="${f1(L)}" height="${f1(tf)}" fill="url(#feSt)"/>` +
    `<rect x="${f1(x)}" y="${f1(y - hH / 2)}" width="${f1(L)}" height="${f1(hH)}" fill="#000" filter="url(#feGrain)" opacity=".35"/>`;
  // end cap (I profile)
  const ex = x, ey = y;
  g += `<path d="M${f1(ex - fw / 2)},${f1(ey - hH / 2)} h${f1(fw)} v${f1(tf)} h${f1(-fw / 2 + 7 * s)} v${f1(hH - 2 * tf)} h${f1(fw / 2 - 7 * s)} v${f1(tf)} h${f1(-fw)} v${f1(-tf)} h${f1(fw / 2 - 7 * s)} v${f1(-(hH - 2 * tf))} h${f1(-fw / 2 + 7 * s)}Z" fill="#9aa2ac" stroke="#5a626c" stroke-width="2"/>`;
  return g;
}
function sceneSteel(t) {
  const st = S0(1) - .2, T = t - st, kv = ease(ramp(t, WS(1, 8) - .1, WS(1, 8) + 1.1)), za = ease(ramp(t, st + .2, st + .8));
  let s = `<defs>${FDF()}</defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#feMill)"/>`;
  // the mill: roof trusses, a glowing furnace mouth far back, stacks of beams
  for (let i = 0; i < 7; i++) s += `<path d="M${-40 + i * 130},300 L${20 + i * 130},220 L${80 + i * 130},300" stroke="#3a3634" stroke-width="5" fill="none"/>`;
  s += `<rect x="-20" y="296" width="760" height="10" fill="#2e2a28"/><circle cx="560" cy="760" r="240" fill="url(#feHeat)"/><rect x="500" y="700" width="120" height="110" rx="8" fill="#ffb04a" opacity=".85"/><rect x="500" y="700" width="120" height="110" rx="8" fill="#fff2c0" opacity=".4" filter="url(#blur5)"/><rect x="480" y="680" width="160" height="30" fill="#2a2420"/>`;
  let bb = ''; for (let i = 0; i < 4; i++) bb += feBeam(-60 + i * 30, 1000 - i * 40, 330, .5); s += feVan(bb, -80, 820, 460, 240, kv, 19, 'bb', 120);
  s += `<rect x="-20" y="1090" width="760" height="200" fill="#1a1816"/><rect x="-20" y="1090" width="760" height="200" fill="#000" filter="url(#grainR)" opacity=".4"/>`;
  // the big beam in front
  s += feVan(feBeam(70, 1160, 600, 1.05 + .02 * T), 30, 1000, 700, 260, kv, 17, 'bm', 220);
  // the lattice inset
  const inner = `<rect x="200" y="380" width="560" height="560" fill="#141a26"/>` + feLattice(470, 655, .82, kv, t);
  s += insetC(470, 650, 205, za, inner, 'lt', '#141a26');
  s += `<g opacity="${f2(za)}"><path d="M${f1(290)},${f1(1040)} L${f1(372)},${f1(820)}" stroke="#f4c76b" stroke-width="3" stroke-dasharray="8 6"/></g>`;
  // the composition bar
  const pa = ease(ramp(t, WS(1, 1) - .2, WS(1, 1) + .3)), pf = ease(ramp(t, WS(1, 3), WS(1, 6)));
  if (pa > 0) { const x0 = 60, w = 380, y0 = 470;
    s += `<g opacity="${f2(pa * (1 - kv))}">${panel(40, 400, 210, 200)}${HL(145, 418, 'أكثرُ من', 1, '#fff', 22)}<rect x="62" y="${y0 - 40}" width="166" height="32" rx="8" fill="#2a2e3a"/><rect x="62" y="${y0 - 40}" width="${f1(166 * .97 * pf)}" height="32" rx="8" fill="#9aa4b0"/><rect x="62" y="${y0 - 40}" width="${f1(166 * .97 * pf)}" height="12" rx="6" fill="#fff" opacity=".25"/>` +
      `<text x="145" y="${y0 + 32}" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic" font-weight="700" font-size="40" fill="#f4c76b">${hAR(95)}٪</text>${HL(145, y0 + 72, 'حديد', 1, '#fff', 26)}</g>`; }
  noEarth(); F.ov = ''; return s;
}

// ---------- 2: skyscrapers lose their steel frames; the floors fall on each other ----------
function feTowerFloors(x, base, w, nf, fh, d, t, seed) {
  // all floors fall together (free fall d px); the ones that land pile up crushed
  const r = RS(seed), cr = .26; let s = '', landed = 0;
  for (let i = nf - 1; i >= 0; i--) {
    const h0 = (i + 1) * fh, pile = (i + 1) * fh * cr; let yTop = base - h0 + d, crushed = 0;
    if (base - yTop < pile + .01) { yTop = base - pile; crushed = 1; landed++; }
    const hh = crushed ? fh * cr : fh, jx = (r() - .5) * Math.min(1, d / 300) * 26, rot = (r() - .5) * Math.min(1, d / 260) * 5;
    const cx = x + w / 2 + jx, gl = mix('#7aa6c8', '#3e6280', (i % 5) / 6);
    let fl = `<rect x="${f1(x)}" y="${f1(yTop)}" width="${f1(w)}" height="${f1(hh)}" fill="${crushed ? '#8a8478' : gl}"/>`;
    if (!crushed) { fl += `<rect x="${f1(x)}" y="${f1(yTop + hh - 6)}" width="${f1(w)}" height="6" fill="#c8c4bc"/>`; for (let m = 1; m < 10; m++) fl += `<rect x="${f1(x + m * w / 10 - 1)}" y="${f1(yTop)}" width="2" height="${f1(hh - 6)}" fill="#d8dee4" opacity=".7"/>`;
      if (d > 30) for (let m = 0; m < 3; m++) { const q = r(); if (q < Math.min(.7, d / 400)) fl += `<rect x="${f1(x + r() * (w - 30))}" y="${f1(yTop + 2)}" width="28" height="${f1(hh - 8)}" fill="#1a2230" opacity=".85"/>`; } }
    else fl += `<path d="M${f1(x)},${f1(yTop)} l${f1(w * .3)},-6 l${f1(w * .3)},5 l${f1(w * .4)},-4" stroke="#5a5650" stroke-width="3" fill="none"/>`;
    s += `<g transform="rotate(${f1(crushed ? 0 : rot)},${f1(cx)},${f1(yTop + hh / 2)})">${fl}</g>`;
  }
  return { s, landed };
}
function sceneTower(t) {
  const st = S0(2) - .2, T = t - st, xr = ease(ramp(t, WS(2, 2) - .2, WS(2, 3) + .1)), kF = ramp(t, WS(2, 4) - .3, WS(2, 4) + .5);
  const t0 = WS(2, 4) + .15, Tf = Math.max(0, t - t0), d = .5 * 74 * Tf * Tf;
  const X = 220, B = 1150, Wd = 280, NF = 25, FH = 30;
  let s = `<defs>${FDF()}<linearGradient id="twS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a82c0"/><stop offset=".7" stop-color="#a8cce8"/><stop offset="1" stop-color="#eadcc4"/></linearGradient><linearGradient id="twSh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset=".5" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
  s += `<rect x="-20" y="-20" width="760" height="1320" fill="url(#twS)"/>` + sun3(110, 470, .6) + cumulus(560 + T * 3, 450, 220, 63, { a: .6 });
  s += farCity(109, 1010, '#8a98aa');
  // distant towers (also losing their steel, slowly: far away)
  [[40, 520, 90], [600, 470, 100], [520, 640, 70]].forEach(([x, top, w], i) => { const dd = Math.max(0, .5 * 30 * (t - t0 - .3) ** 2) * (t > t0 + .3 ? 1 : 0); const yy = top + Math.min(dd, 1010 - top - 60); s += `<rect x="${x}" y="${f1(yy)}" width="${w}" height="${f1(1010 - yy)}" fill="${['#7a8ea4', '#6a7e96', '#8a9cb0'][i]}"/><rect x="${x}" y="${f1(yy)}" width="${w}" height="${f1(1010 - yy)}" fill="url(#twSh)"/>`; for (let r = 0; r < 20; r++) s += `<rect x="${x}" y="${f1(yy + r * 22)}" width="${w}" height="2" fill="#c8d0d8" opacity=".35"/>`; });
  // neighbours: masonry blocks (no steel frame: they crack but stand)
  s += blockN(-30, B, 200, 420, '#b09078', 2961, 1).s + blockN(540, B, 200, 380, '#8a7a6a', 2962, 2).s;
  // the tower
  const fr = feTowerFloors(X, B, Wd, NF, FH, d, t, 77);
  s += `<g opacity="${f2(1 - .55 * xr * (1 - kF))}">${fr.s}</g><rect x="${X}" y="${f1(B - NF * FH + d)}" width="${Wd}" height="${f1(Math.max(0, NF * FH - d))}" fill="url(#twSh)" opacity="${d > 0 ? .4 : 1}"/>`;
  // the steel frame (x-ray), vanishing top-down
  if (xr > 0) { let fm = ''; const top = B - NF * FH; for (let c = 0; c <= 4; c++) fm += `<rect x="${X + c * Wd / 4 - 5}" y="${top}" width="10" height="${NF * FH}" fill="#ffc25a"/>`; for (let i = 0; i <= NF; i++) fm += `<rect x="${X}" y="${top + i * FH - 3}" width="${Wd}" height="5" fill="#ffb03a"/>`;
    for (let i = 0; i < NF; i += 2) fm += `<path d="M${X + Wd * .5},${top + i * FH} L${X + Wd * .75},${top + (i + 1) * FH} M${X + Wd * .75},${top + i * FH} L${X + Wd * .5},${top + (i + 1) * FH}" stroke="#ffc25a" stroke-width="3"/>`;
    s += `<g opacity="${f2(xr * .8)}">${feVan(`<g style="filter:drop-shadow(0 0 6px #ff9a2a)">${fm}</g>`, X - 10, top, Wd + 20, NF * FH, kF, 23, 'tf', 260)}</g>`; }
  // dust from the pile
  const n = fr.landed; if (n > 0 || d > 200) { const k = clamp((d - 30) / 500), r = RS(81); let dg = '';
    for (let i = 0; i < 40; i++) { const q = r(), x = X + Wd / 2 + (r() - .5) * (Wd + 380 * k), y = B - 10 - q * (80 + 360 * k), rr = 40 + r() * 70 + 60 * k; dg += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr)}" fill="url(#${i % 3 ? 'feDust' : 'feDustD'})" opacity="${f2(.85 * clamp(k * 3))}"/>`; }
    s += `<g filter="url(#feAsh)">${dg}</g>`; }
  s += `<rect x="-20" y="${B}" width="760" height="140" fill="#5a5854"/><rect x="-20" y="${B}" width="760" height="140" fill="#000" filter="url(#grainR)" opacity=".4"/><rect x="-20" y="${B}" width="760" height="8" fill="#8a8680"/>`;
  noEarth(); F.ov = ''; return s;
}

// ---------- 3: concrete without rebar cracks; bridges fall into rivers ----------
function sceneBridge(t) {
  const st = S0(3) - .2, T = t - st, ia = ease(ramp(t, st + .2, st + .7)), kr = ramp(t, WS(3, 3), WS(3, 4)), cr = ease(ramp(t, WS(3, 4), WS(3, 4) + .6));
  const tb = WS(3, 5) - .1, fb = gfall(t, tb, 1.1), Tb = Math.max(0, t - tb);
  let s = `<defs>${FDF()}<linearGradient id="brS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a8cc4"/><stop offset=".7" stop-color="#b4d2ea"/><stop offset="1" stop-color="#efe4cc"/></linearGradient></defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#brS)"/>` + cumulus(200 + T * 3, 700, 260, 71, { a: .65 });
  // far bank: hills and a town
  s += mountainsR(900, 120, 73, {}) + farCity(113, 930, '#8a9aaa') + `<rect x="-20" y="925" width="760" height="20" fill="#6a7a56"/>`;
  // river
  s += `<rect x="-20" y="940" width="760" height="360" fill="url(#feRiv)"/>`;
  for (let i = 0; i < 22; i++) { const y = 955 + i * 15 + (i * i) * .4, x = ((i * 137 + T * 18) % 820) - 60; s += `<rect x="${f1(x)}" y="${f1(y)}" width="${80 + (i % 4) * 30}" height="2" fill="#dff0ff" opacity="${f2(.18 + .02 * (i % 3))}"/>`; }
  // the bridge: deck y 860..900, piers at 130, 360, 590
  const PI = [130, 360, 590], DY = 860;
  const span = (x0, x1, fall, rot, id) => { const yy = DY + fall, cx = (x0 + x1) / 2; let g = `<g transform="rotate(${f1(rot)},${f1(cx)},${f1(yy + 20)})"><rect x="${x0}" y="${f1(yy)}" width="${x1 - x0}" height="40" fill="url(#feCon)"/><rect x="${x0}" y="${f1(yy)}" width="${x1 - x0}" height="40" fill="#000" filter="url(#grainR)" opacity=".2"/><rect x="${x0}" y="${f1(yy - 14)}" width="${x1 - x0}" height="14" fill="#b8b4aa"/>`;
    for (let x = x0 + 6; x < x1; x += 18) g += `<rect x="${x}" y="${f1(yy - 30)}" width="4" height="16" fill="#8a867c"/>`; g += `<rect x="${x0}" y="${f1(yy - 34)}" width="${x1 - x0}" height="5" fill="#9a968c"/>`;
    if (fall > 0) g += `<path d="M${x0},${f1(yy)} l6,10 l-4,12 l5,18 M${x1},${f1(yy)} l-6,12 l5,10 l-5,18" stroke="#4a4640" stroke-width="3" fill="none"/>`;
    return g + `</g>`; };
  // piers
  PI.forEach(px => { s += `<rect x="${px - 22}" y="${DY + 40}" width="44" height="${1040 - DY}" fill="url(#feCon)"/><rect x="${px - 22}" y="${DY + 40}" width="44" height="${1040 - DY}" fill="#000" filter="url(#grainR)" opacity=".25"/><rect x="${px - 22}" y="${DY + 40}" width="12" height="${1040 - DY}" fill="#000" opacity=".15"/>`; });
  const fallY = fb * 260, sink = (y) => Math.min(y, 230);
  s += span(-30, PI[0], 0, 0, 'a') + span(PI[2], 760, 0, 0, 'd');
  s += span(PI[0] + 2, PI[1] - 2, sink(fallY), 14 * fb, 'b') + span(PI[1] + 2, PI[2] - 2, sink(fallY * .9), -10 * fb, 'c');
  // reflection of the piers
  s += `<g opacity=".18">${PI.map(px => `<rect x="${px - 22}" y="1050" width="44" height="120" fill="#c8c4bc"/>`).join('')}</g>`;
  // splash where the spans hit the water
  const hit = tb + .75; if (t > hit) { const k = clamp((t - hit) / 1.6), r = RS(131); let sp = '';
    [245, 475].forEach((cx, j) => { for (let i = 0; i < 26; i++) { const a = -Math.PI / 2 + (r() - .5) * 1.6, v = 160 + r() * 260, tt = (t - hit) * (.9 + r() * .4), x = cx + Math.cos(a) * v * tt * .7, y = 1080 + Math.sin(a) * v * tt + 300 * tt * tt; if (y > 1100) continue; sp += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(4 + r() * 7)}" fill="#f4fbff" opacity="${f2(.85 * (1 - k))}"/>`; }
      sp += `<ellipse cx="${cx}" cy="1086" rx="${f1(60 + 200 * k)}" ry="${f1(10 + 30 * k)}" fill="none" stroke="#e8f6ff" stroke-width="4" opacity="${f2(.7 * (1 - k))}"/><path d="M${cx - 70},1086 q20,${f1(-120 * (1 - k))} 40,0 q15,${f1(-170 * (1 - k))} 30,0 q15,${f1(-140 * (1 - k))} 30,0 q20,${f1(-100 * (1 - k))} 40,0Z" fill="#f4fbff" opacity="${f2(.75 * (1 - k))}"/>`; });
    s += sp + `<rect x="-20" y="1080" width="760" height="10" fill="#fff" opacity="${f2(.15 * (1 - k))}"/>`; }
  // inset: a concrete beam with its steel bars; bars vanish, a crack opens from below
  if (ia > 0) { const x0 = 90, x1 = 630, yb = 470, hb = 90, sag = 26 * cr, cx = 360;
    let b = `${panel(50, 390, 620, 250)}<path d="M${x0 - 10},${yb + hb + 20} l20,-20 l20,20Z M${x1 - 10},${yb + hb + 20} l20,-20 l20,20Z" fill="#6a6e74"/>`;
    const beam = (xa, xb, rot, pv) => `<g transform="rotate(${f1(rot)},${f1(pv)},${yb + hb})"><rect x="${xa}" y="${yb}" width="${xb - xa}" height="${hb}" fill="url(#feCon)"/><rect x="${xa}" y="${yb}" width="${xb - xa}" height="${hb}" fill="#000" filter="url(#grainR)" opacity=".25"/></g>`;
    b += cr < .02 ? beam(x0, x1, 0, cx) : beam(x0, cx - 1, 4 * cr, x0) + beam(cx + 1, x1, -4 * cr, x1);
    // rebar (steel): 3 bars + stirrups, highlighted, vanish
    let rb = ''; [yb + hb - 14, yb + hb - 26, yb + 14].forEach(y => rb += `<rect x="${x0 + 8}" y="${y - 3}" width="${x1 - x0 - 16}" height="6" rx="3" fill="#c8743a"/>`); for (let x = x0 + 20; x < x1 - 10; x += 34) rb += `<rect x="${x}" y="${yb + 10}" width="4" height="${hb - 20}" fill="#b0602e"/>`;
    b += `<g opacity="${f2(.95 * (1 - kr))}">${rb}</g>` + (kr > 0 && kr < 1 ? dissolveR(x0, yb, x1 - x0, hb, kr, 151, RUST) : '');
    if (cr > 0) b += `<path d="M${cx},${yb + hb} l-6,${f1(-22 * cr)} l9,${f1(-18 * cr)} l-7,${f1(-20 * cr)} l6,${f1(-18 * cr)}" stroke="#1a1816" stroke-width="${f1(2 + 5 * cr)}" fill="none"/>`;
    b += `<path d="M${cx},${yb - 60} v40" stroke="#f4c76b" stroke-width="6"/><path d="M${cx - 14},${yb - 24} l14,18 l14,-18Z" fill="#f4c76b"/>`;
    b += HL(560, 630, 'قضبانُ التسليح', 1 - kr * .6, '#ffb07a', 24);
    s += `<g opacity="${f2(ia)}" transform="translate(0,${f1(sag * 0)})">${b}</g>`; }
  noEarth(); F.ov = ''; return s;
}

// ---------- 4: every car loses about 900 kg of steel ----------
function sceneCars(t) {
  const st = S0(4) - .2, T = t - st, xr = ease(ramp(t, WS(4, 2) - .2, WS(4, 3))) * (1 - ramp(t, WS(4, 7), WS(4, 8))), kc = ramp(t, WS(4, 8) - .4, WS(4, 8) + .3), fl = gfall(t, WS(4, 8) + .2, .55);
  const fg = feCar(390, 1236, 1, '#d8dde4', 1, { st: 1 - kc, fl, xr, id: 'm', seed: 4 }) + feCar(-60, 1196, .78, '#2a6a4a', 1, { st: 1 - kc, fl, id: 'n', seed: 5 }) +
    hero(150, 1084, Object.assign({ s: .74, face: 1 }, gp(2))) + hero(640, 1076, Object.assign({ s: .74, face: -1, aF: [-.5, -1.2] }, gp(4)));
  let s = `<defs>${FDF()}</defs>` + streetFE(t + 6, { id: 'c4', fg, lamp: kc });
  // weight tag
  const wa = ease(ramp(t, WS(4, 4) - .2, WS(4, 5))) * (1 - ease(ramp(t, WS(4, 8), WS(4, 8) + .4)));
  if (wa > 0) s += `<g opacity="${f2(wa)}">${panel(250, 880, 240, 96)}<text x="370" y="944" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic" font-weight="700" font-size="40" fill="#ffd27a">نحو ${hAR(900)} كغ</text><path d="M370,976 L380,1040" stroke="#ffd27a" stroke-width="3" stroke-dasharray="6 5"/></g>`;
  noEarth(); F.ov = ''; return s;
}

// ---------- 5: ships sink, trains drop off rails that are gone ----------
function feTrain(x, y, L, fall, tilt) {
  // two aluminium coaches (they stay); the steel bogies and wheels vanish
  let g = `<g transform="translate(${f1(x)},${f1(y + fall)}) rotate(${f1(tilt)})">`;
  for (let c = 0; c < 2; c++) { const x0 = c * (L + 14); g += `<path d="M${x0},-120 L${x0 + L},-120 L${x0 + L},-22 L${x0},-22Z" fill="url(#feTrain)"/>` + (c === 0 ? `<path d="M${x0},-120 L${x0 - 60},-60 Q${x0 - 70},-30 ${x0 - 40},-22 L${x0},-22Z" fill="url(#feTrain)"/><path d="M${x0 - 4},-110 L${x0 - 46},-66 L${x0 - 4},-66Z" fill="#2a3a4a"/>` : '') +
    `<rect x="${x0}" y="-56" width="${L}" height="10" fill="#c8202a"/><rect x="${x0}" y="-44" width="${L}" height="4" fill="#2a4a8a"/>`;
    for (let w = 0; w < 6; w++) g += `<rect x="${x0 + 22 + w * (L - 30) / 6}" y="-104" width="${(L - 30) / 6 - 10}" height="34" rx="5" fill="#2a3a4a"/><rect x="${x0 + 24 + w * (L - 30) / 6}" y="-102" width="10" height="30" fill="#fff" opacity=".18"/>`;
    g += `<rect x="${x0}" y="-24" width="${L}" height="6" fill="#5a606a"/>`; }
  return g + `</g>`;
}
function sceneShips(t) {
  const st = S0(5) - .2, T = t - st, ks = ramp(t, WS(5, 3) - .4, WS(5, 3) + .6), sk = ease(ramp(t, WS(5, 2), WS(5, 4)));
  const kt = ramp(t, WS(5, 5) - .3, WS(5, 5) + .2), ft = gfall(t, WS(5, 5) + .1, .35);
  let s = `<defs>${FDF()}<linearGradient id="shS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a8ac0"/><stop offset="1" stop-color="#d8e8f2"/></linearGradient><clipPath id="shTop"><rect x="-20" y="-20" width="760" height="${846}"/></clipPath><clipPath id="shBot"><rect x="-20" y="834" width="760" height="470"/></clipPath></defs>`;
  // --- top: the sea
  let a = `<rect x="-20" y="-20" width="760" height="600" fill="url(#shS)"/>` + cumulus(300 + T * 3, 470, 240, 83, { a: .6 }) + `<rect x="-20" y="560" width="760" height="300" fill="url(#feSea)"/>`;
  for (let i = 0; i < 18; i++) { const y = 572 + i * 14 + i * i * .3, x = ((i * 173 + T * 14) % 840) - 80; a += `<rect x="${f1(x)}" y="${f1(y)}" width="${60 + (i % 3) * 30}" height="2" fill="#e8f4ff" opacity=".22"/>`; }
  const sx = 360, sy = 700 + sk * 60;
  let ship = `<g transform="translate(${sx},${f1(sy)}) scale(1.15)">${cargoShip(1, 7)}</g>`;
  a += `<defs><clipPath id="shW"><rect x="-20" y="-20" width="760" height="${f1(720)}"/></clipPath></defs><g clip-path="url(#shW)">${feVan(ship, 120, 560, 480, 160, ks, 41, 'sh', 220)}</g>`;
  // what floats: wooden pallets, plastic drums, foam
  if (ks > .3) { const r = RS(171), fk = clamp((ks - .3) / .7); for (let i = 0; i < 16; i++) { const x = 160 + r() * 420 + Math.sin(t * 1.2 + i) * 6, y = 712 + r() * 14 + Math.sin(t * 2 + i) * 2, ty = r(); a += ty < .5 ? `<rect x="${f1(x)}" y="${f1(y - 6)}" width="22" height="7" fill="#a07a4a" opacity="${f2(fk)}"/><rect x="${f1(x)}" y="${f1(y - 6)}" width="22" height="2" fill="#c89a5a" opacity="${f2(fk)}"/>` : `<ellipse cx="${f1(x)}" cy="${f1(y - 4)}" rx="7" ry="6" fill="${['#2a6ab0', '#e8a23a', '#3a8a5a'][i % 3]}" opacity="${f2(fk)}"/>`; }
    a += `<ellipse cx="360" cy="716" rx="${f1(140 + 120 * fk)}" ry="${f1(10 + 8 * fk)}" fill="none" stroke="#f4fbff" stroke-width="3" opacity="${f2(.6 * (1 - fk * .6))}"/>`;
    for (let i = 0; i < 12; i++) { const ph = (t * 1.3 + i / 12) % 1; a += `<circle cx="${f1(220 + i * 26)}" cy="${f1(730 - ph * 14)}" r="${f1(2 + ph * 3)}" fill="none" stroke="#e8f6ff" stroke-width="1.5" opacity="${f2((1 - ph) * .7)}"/>`; } }
  s += `<g clip-path="url(#shTop)">${a}</g>`;
  // --- bottom: the train on its embankment
  let b = `<rect x="-20" y="830" width="760" height="470" fill="#a8c4dc"/>` + mountainsR(1030, 70, 87, {}) + meadow(1020, 1290, t) + `<path d="M-20,1150 L740,1150 L740,1200 L-20,1200Z" fill="#7a7068"/><path d="M-20,1150 L740,1150 L740,1200 L-20,1200Z" fill="#000" filter="url(#feGrav)" opacity=".7"/><path d="M-20,1200 L740,1200 L760,1260 L-40,1260Z" fill="#6a6258"/><path d="M-20,1200 L740,1200 L760,1260 L-40,1260Z" fill="#000" filter="url(#feGrav)" opacity=".5"/>`;
  for (let x = -20; x < 760; x += 30) b += `<rect x="${x}" y="1138" width="18" height="14" fill="#6a4a30"/>`;   // wooden sleepers stay
  b += `<g opacity="${f2(1 - kt)}"><rect x="-20" y="1130" width="760" height="6" fill="url(#feStH)"/><rect x="-20" y="1140" width="760" height="5" fill="#5a5048"/></g>` + (kt > 0 && kt < 1 ? dissolveR(-20, 1126, 760, 20, kt, 191, RUST) : '');
  const vx = Math.max(0, 1 - ft) * 240 + 30, xs = 900 - 240 * Math.min(T, WS(5, 5) + .1 - st) - (T > WS(5, 5) + .1 - st ? 80 * (1 - Math.exp(-(t - WS(5, 5) - .1) * 2)) : 0);
  // bogies + wheels (steel) under the coaches
  let bog = ''; for (let c = 0; c < 2; c++) [60, 300].forEach(bx => { const X = xs + c * 374 + bx; bog += `<rect x="${f1(X - 40)}" y="1104" width="80" height="12" fill="#3a3e44"/><circle cx="${f1(X - 22)}" cy="1122" r="12" fill="#2a2c30"/><circle cx="${f1(X + 22)}" cy="1122" r="12" fill="#2a2c30"/>`; });
  b += kt < 1 ? `<g opacity="${f2(1 - kt)}">${bog}</g>` : '';
  b += feTrain(xs, 1116, 360, ft * 44, ft * 4);
  if (ft > .9) { const k = clamp((t - WS(5, 5) - .45) / 1.2), r = RS(211); let dg = ''; for (let i = 0; i < 16; i++) dg += `<circle cx="${f1(xs - 60 + r() * 800)}" cy="${f1(1150 - r() * 40 * k)}" r="${f1(20 + r() * 30 * k)}" fill="url(#feDust)" opacity="${f2(.7 * (1 - k * .5))}"/>`; b += `<g filter="url(#feAsh)">${dg}</g>`; }
  s += `<g clip-path="url(#shBot)">${b}</g><rect x="-20" y="826" width="760" height="10" fill="#f4c76b"/><rect x="-20" y="836" width="760" height="6" fill="#000" opacity=".3"/>`;
  noEarth(); F.ov = ''; return s;
}

// ---------- 6a: power pylons fall, transformers fail ----------
function fePylon(x, base, h, s) {
  const w = h * .16, top = base - h; let g = '';
  const L = (a, b, c, d, wd = 2.2) => `<path d="M${f1(a)},${f1(b)} L${f1(c)},${f1(d)}" stroke="#3a3e46" stroke-width="${f1(wd * 1.5 * s)}"/>`;
  const xl = y => x - w * (1 - (base - y) / h * .8), xr = y => x + w * (1 - (base - y) / h * .8);
  g += L(xl(base), base, xl(top), top, 3.2) + L(xr(base), base, xr(top), top, 3.2);
  for (let i = 0; i < 10; i++) { const y0 = base - i * h / 10, y1 = base - (i + 1) * h / 10; g += L(xl(y0), y0, xr(y1), y1) + L(xr(y0), y0, xl(y1), y1) + L(xl(y1), y1, xr(y1), y1, 1.6); }
  [.62, .78, .92].forEach((f, j) => { const y = base - h * f, aw = w * (2.6 - j * .3); g += L(x - aw, y, x + aw, y, 2.6) + L(x - aw, y, xl(y + h * .06), y + h * .06, 1.6) + L(x + aw, y, xr(y + h * .06), y + h * .06, 1.6) + `<path d="M${f1(x - aw)},${f1(y)} v${f1(14 * s)} M${f1(x + aw)},${f1(y)} v${f1(14 * s)}" stroke="#8a9aa8" stroke-width="${f1(3 * s)}"/>`; });
  g += L(x, top - h * .06, xl(top), top, 1.6) + L(x, top - h * .06, xr(top), top, 1.6);
  return g;
}
function sceneGrid(t) {
  const st = S0(6) - .2, T = t - st, kp = ramp(t, WS(6, 1) + .2, WS(6, 2) + .5), fw = gfall(t, WS(6, 2) - .1, .7), ta = ramp(t, WS(6, 3), WS(6, 4) + .4), off = ease(ramp(t, WS(6, 5) - .3, WS(6, 5) + .3));
  let s = `<defs>${FDF()}</defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#feDusk)"/>` + sun3(560, 860, .7, '#ffd8a0');
  // a far city at dusk whose lights go out
  let city = [0, 432].map(ox => `<g transform="translate(${ox},384) scale(.6)">${farCity(127, 960, '#3a3850')}</g>`).join('') + `<rect x="-20" y="800" width="760" height="200" fill="#c88a8a" opacity=".25"/>`; const r = RS(229); let li = ''; for (let i = 0; i < 70; i++) li += `<rect x="${f1(r() * 720)}" y="${f1(930 + r() * 40)}" width="3" height="3" fill="#ffd27a"/>`;
  s += city + `<g opacity="${f2(1 - off)}">${li}</g>` + meadow(990, 1290, t);
  // three pylons (near to far) with the wires between them
  const P = [[150, 1180, 560, 1], [460, 1040, 300, .62], [640, 985, 170, .4]];
  const tips = P.map(([x, b, h, sc]) => [[x - h * .16 * 2.6, b - h * .62], [x + h * .16 * 2.6, b - h * .62], [x - h * .16 * 2.3, b - h * .78]]);
  let wires = '';
  for (let j = 0; j < 3; j++) { const pts = [[-40, tips[0][j][1] + 30]].concat(tips.map(q => q[j])).concat([[760, tips[2][j][1] - 10]]);
    for (let i = 0; i < pts.length - 1; i++) { const [xa, ya] = pts[i], [xb, yb] = pts[i + 1], gy = Math.max(ya, yb), ground = i === 0 ? 1240 : i === 1 ? 1110 : 1000;
      const sag0 = 18 + Math.abs(xb - xa) * .05, ya2 = lerp(ya, ground - 4, fw), yb2 = lerp(yb, ground - 4, fw), sag = lerp(sag0, 4, fw);
      wires += `<path d="M${f1(xa)},${f1(ya2)} Q${f1((xa + xb) / 2)},${f1((ya2 + yb2) / 2 + sag * 2)} ${f1(xb)},${f1(yb2)}" stroke="#1e2026" stroke-width="2" fill="none"/>`; } }
  s += wires;
  P.forEach(([x, b, h, sc], i) => { s += feVan(fePylon(x, b, h, sc), x - h * .5, b - h - 20, h, h + 20, clamp(kp * 1.1 - i * .08), 241 + i, 'py' + i, 90); });
  // sparks where the wires hit the ground and at the substation
  if (fw > .95) { const k = (t - WS(6, 2) - .6); for (let i = 0; i < 4; i++) { const x = [80, 300, 520, 610][i], y = [1236, 1105, 1105, 998][i], fl = Math.max(0, Math.sin(t * 37 + i * 2)) * Math.exp(-Math.max(0, k) * 1.4); s += feSpk(x, y, 30 + 30 * fl, fl, 601 + i + Math.floor(t * 12)); } }
  // the substation with transformers (right, mid-ground)
  const sub = (x, y) => `<rect x="${x}" y="${y - 60}" width="70" height="60" fill="#6a7078"/><rect x="${x}" y="${y - 60}" width="70" height="8" fill="#8a9098"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${x + 4 + i * 13}" y="${y - 52}" width="8" height="46" fill="#4a5058"/>`).join('')}<rect x="${x + 10}" y="${y - 84}" width="8" height="24" fill="#c8ccd0"/><rect x="${x + 30}" y="${y - 84}" width="8" height="24" fill="#c8ccd0"/><rect x="${x + 50}" y="${y - 84}" width="8" height="24" fill="#c8ccd0"/>`;
  s += sub(470, 1150) + sub(570, 1170);
  if (ta > 0) { for (let i = 0; i < 2; i++) { const x = [504, 604][i], y = [1080, 1100][i], fl = Math.max(0, Math.sin(t * 29 + i * 1.7)) ** 2 * (1 - ta * .4); s += feSpk(x, y, 40 + 40 * fl, fl * ta, 701 + i + Math.floor(t * 12)); } s += smokeCol(540, 1080, 260, t, 251, ta * .8); }
  s += `<rect x="-20" y="-20" width="760" height="1320" fill="#0a1024" opacity="${f2(.35 * off)}"/>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 6b: the night side of the Earth goes dark ----------
function sceneNight(t) {
  const t0 = WS(6, 5) - .3, T = t - t0, lk = 1 - ease(ramp(t, WS(6, 5) + .1, WS(6, 9) + .2));
  glE(t, { d: 8.6 - T * .1, el: .32, lon: 30 + T * 3, clouds: .3, lights: lk, sunI: .9, off: 2.75, tg: [0, .45, 0] });
  F.ov = ''; return space(t);
}

// ---------- 7: 4 g of iron in your body, mostly in the blood carrying oxygen ----------
function feCells(cx, cy, R, t, o2k, dark) {
  // inside a vessel: red cells flowing with O2 bound
  let s = `<rect x="${cx - R}" y="${cy - R}" width="${2 * R}" height="${2 * R}" fill="#3a0c10"/><rect x="${cx - R}" y="${cy - R * .62}" width="${2 * R}" height="${R * 1.24}" fill="#7a1a1e"/><rect x="${cx - R}" y="${cy - R * .62}" width="${2 * R}" height="${R * 1.24}" fill="#000" filter="url(#grainR)" opacity=".2"/>`;
  s += `<rect x="${cx - R}" y="${cy - R * .66}" width="${2 * R}" height="10" fill="#c8605a" opacity=".6"/><rect x="${cx - R}" y="${cy + R * .62}" width="${2 * R}" height="10" fill="#c8605a" opacity=".6"/>`;
  const r = RS(331);
  for (let i = 0; i < 14; i++) { const sp = 40 + r() * 20, x = cx - R - 60 + ((r() * 2 * R + t * sp) % (2 * R + 120)), y = cy + (r() - .5) * R * 1.0, rot = r() * 60 - 30 + Math.sin(t + i) * 10, sc = .8 + r() * .35;
    s += `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f2(sc)})"><ellipse cx="3" cy="5" rx="34" ry="30" fill="#000" opacity=".25" filter="url(#blur2)"/><ellipse rx="34" ry="30" fill="url(#feRbc)"/><ellipse rx="15" ry="12" fill="#8a1218" opacity=".55"/><path d="M-24,-16 A30,26 0 0 1 10,-27" stroke="#ff9a8a" stroke-width="3" fill="none" opacity=".5"/></g>`;
    for (let q = 0; q < 2; q++) { const ax = x + (q ? 20 : -16), ay = y - 22 - (q ? 4 : 0), dx = (r() - .5) * 120 * o2k, dy = -(30 + r() * 90) * o2k; if (o2k >= 1) continue;
      s += `<g opacity="${f2(1 - o2k)}"><circle cx="${f1(ax + dx - 5)}" cy="${f1(ay + dy)}" r="8" fill="url(#feO2)"/><circle cx="${f1(ax + dx + 5)}" cy="${f1(ay + dy)}" r="8" fill="url(#feO2)"/></g>`; } }
  return s;
}
function feBody(t, o2, sway, glow) {
  const me = hero(200, 1235, Object.assign({ s: 1.6, face: 1, shade: 1, lean: sway, aF: [.12, .3], aB: [-.08, .25] }, YOU));
  const c = HP.chest, h = HP.head, hp = HP.hip, hd = HP.hand, hb = HP.handB, fF = HP.footF, fB = HP.footB;
  const pul = .6 + .4 * Math.max(0, Math.sin(t * 7.3)) ** 3;
  const col = mix('#ff3a3a', '#7a4a8a', 1 - o2);
  const V = `M${f1(c[0])},${f1(c[1])} L${f1(h[0])},${f1(h[1] + 34)} M${f1(c[0])},${f1(c[1])} Q${f1(hd[0] - 10)},${f1(c[1] + 20)} ${f1(hd[0])},${f1(hd[1])} M${f1(c[0])},${f1(c[1])} Q${f1(hb[0] + 20)},${f1(c[1] + 10)} ${f1(hb[0])},${f1(hb[1])} M${f1(c[0])},${f1(c[1])} L${f1(hp[0])},${f1(hp[1])} Q${f1(fF[0])},${f1(hp[1] + 80)} ${f1(fF[0])},${f1(fF[1] - 10)} M${f1(hp[0])},${f1(hp[1])} Q${f1(fB[0])},${f1(hp[1] + 90)} ${f1(fB[0])},${f1(fB[1] - 10)}`;
  return me + `<g opacity="${f2(glow)}"><path d="${V}" stroke="${col}" stroke-width="10" fill="none" opacity="${f2(.35 * pul)}" filter="url(#blur5)"/><path d="${V}" stroke="${col}" stroke-width="3.5" fill="none" opacity=".9" stroke-linecap="round"/><circle cx="${f1(c[0] + 6)}" cy="${f1(c[1])}" r="${f1(14 + 4 * pul)}" fill="${col}" opacity=".8"/></g>`;
}
function feScale(x, y, a, val, lab) {
  if (a <= 0) return '';
  return `<g opacity="${f2(a)}" transform="translate(${x},${y})">${panel(-120, -150, 240, 230)}<ellipse cx="0" cy="40" rx="96" ry="18" fill="#000" opacity=".4" filter="url(#blur2)"/><rect x="-90" y="-10" width="180" height="46" rx="10" fill="#e8ecf0"/><rect x="-90" y="-10" width="180" height="10" rx="5" fill="#fff" opacity=".6"/><rect x="-46" y="4" width="92" height="26" rx="4" fill="#1a2a22"/><text x="0" y="25" text-anchor="middle" direction="ltr" font-family="Noto Naskh Arabic" font-weight="700" font-size="22" fill="#7cf0a0">${val}</text>` +
    `<g transform="translate(0,-36) rotate(-8)"><rect x="-70" y="-6" width="128" height="12" rx="3" fill="url(#feSt)"/><path d="M58,-6 L84,0 L58,6Z" fill="#9aa2ac"/><rect x="-82" y="-12" width="14" height="24" rx="3" fill="#7a828e"/></g>${HL(0, -96, lab, 1, '#ffd27a', 26)}</g>`;
}
function sceneBody(t) {
  const st = S0(7) - .2, T = t - st, ga = ease(ramp(t, WS(7, 1), WS(7, 2) + .2)), na = ease(ramp(t, WS(7, 3) - .2, WS(7, 4) + .2)), ba = ease(ramp(t, WS(7, 8) - .2, WS(7, 9) + .2));
  let s = `<defs>${FDF()}</defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#feXr)"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="-20" y="${420 + i * 100}" width="760" height="1" fill="#4a6aa0" opacity=".18"/>`;
  s += feBody(t, 1, 0, ga);
  s += feScale(150, 540, na, '٤٫٠ g', 'نحو ٤ غرامات');
  s += insetC(510, 700, 175, ba, feCells(510, 700, 175, t, 0, 0), 'bl', '#3a0c10');
  if (ba > 0) s += HL(510, 920, 'كريّاتُ الدمِ الحمراء', ba, '#ffb0a0', 24) + `<g opacity="${f2(ba)}"><circle cx="610" cy="470" r="9" fill="url(#feO2)"/><circle cx="626" cy="470" r="9" fill="url(#feO2)"/>${HL(570, 480, 'أكسجين', 1, '#9ad4ff', 22, 'start')}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 8: for 5 seconds the blood carries no oxygen ----------
function feWatch(x, y, r, t, t0, a) {
  if (a <= 0) return ''; const u = clamp((t - t0) / 5), ang = u * 360 - 90, n = Math.min(5, Math.floor(Math.max(0, t - t0)));
  let s = `<g opacity="${f2(a)}"><circle cx="${x + 4}" cy="${y + 6}" r="${r + 10}" fill="#000" opacity=".35" filter="url(#blur5)"/><rect x="${x - 12}" y="${y - r - 30}" width="24" height="22" rx="5" fill="#9aa2aa"/><circle cx="${x}" cy="${y}" r="${r + 10}" fill="#c8ced4"/><circle cx="${x}" cy="${y}" r="${r + 4}" fill="#5a626a"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f6f4ee"/>`;
  s += `<path d="${sectP(x, y, r - 6, -Math.PI / 2, -Math.PI / 2 + u * 2 * Math.PI + .0001)}" fill="#e0302a" opacity=".22"/>`;
  for (let i = 0; i < 5; i++) { const q = i / 5 * 2 * Math.PI - Math.PI / 2; s += `<circle cx="${f1(x + Math.cos(q) * (r - 12))}" cy="${f1(y + Math.sin(q) * (r - 12))}" r="5" fill="#5a5a5a"/>`; }
  s += `<path d="M${x},${y} L${f1(x + Math.cos(ang * Math.PI / 180) * (r - 16))},${f1(y + Math.sin(ang * Math.PI / 180) * (r - 16))}" stroke="#1a1a1a" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="6" fill="#c0392b"/>` +
    `<text x="${x}" y="${y + r * .55}" text-anchor="middle" direction="ltr" font-family="Noto Naskh Arabic" font-weight="700" font-size="${f1(r * .42)}" fill="#c0302a">${hAR(n)}</text></g>`;
  return s;
}
function sceneNoO2(t) {
  const st = S0(8) - .2, T = t - st, o2k = ease(ramp(t, WS(8, 2), WS(8, 6))), dz = ease(ramp(t, WS(8, 4), WS(8, 7))), lo = ease(ramp(t, WS(8, 9), WS(8, 11) + .2));
  const sway = dz * (4 * Math.sin(t * 2.2)) + lo * 6;
  let s = `<defs>${FDF()}</defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#feXr)"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="-20" y="${420 + i * 100}" width="760" height="1" fill="#4a6aa0" opacity=".18"/>`;
  s += `<g transform="rotate(${f1(dz * 1.2 * Math.sin(t * 1.6))},360,800)">` + feBody(t, 1 - o2k, sway, 1);
  s += insetC(510, 700, 175, 1, feCells(510, 700, 175, t, o2k, 0), 'bl2', '#3a0c10') + `</g>`;
  s += feWatch(150, 530, 84, t, WS(8, 0), ease(ramp(t, st, st + .4)));
  // dizziness: soft double image + closing vignette
  s += `<rect x="-20" y="-20" width="760" height="1320" fill="url(#feVig)" opacity="${f2(.25 * dz + .7 * lo)}"/><rect x="-20" y="-20" width="760" height="1320" fill="#000" opacity="${f2(.35 * lo)}"/>`;
  noEarth(); F.ov = ''; return s;
}

// ---------- 9: twist: iron is about a third of the Earth's mass, most in its core: you weigh a third less ----------
function sceneCore(t) {
  const t0 = S0(9) - .2, T = t - t0, op = ease(ramp(t, WS(9, 1) - .2, WS(9, 3) + .2)), ca = ease(ramp(t, WS(9, 6) - .2, WS(9, 8) + .2)), hk = ease(ramp(t, WS(9, 8) + .2, WS(9, 9) + .4));
  const G = glE(t, { d: 10.6 - T * .08, el: .12, az: .3, lon: 20 - T * 2, clouds: .4, lights: .3, off: -.75, tg: [0, .45, 0] });
  const x = G.c0[0], y = G.c0[1], R = G.R;
  let o = `<defs>${STDEFS()}${FED}</defs>`;
  const stops = [[0, '#fffbe6'], [.12, '#fff0b0'], [.19, '#ffd66a'], [.2, '#ffb236'], [.4, '#f58a24'], [.54, '#e66a1c'], [.555, '#b8400f'], [.75, '#a0300e'], [.965, '#6e2412'], [.97, '#5a4636'], [1, '#76604a']];
  o += cutaway('e', x, y, R * .998, -.3, -.3 + op * 1.65, stops, [[.555, .97, 'flowF', .3], [.2, .54, 'cellF', .18], [.97, 1, 'rockF', .4]], t);
  // the core empties (dark hollow) when the iron goes
  if (hk > 0) o += `<defs><clipPath id="ccH"><path d="${sectP(x, y, R * .55, -.3, -.3 + op * 1.65)}"/></clipPath></defs><g clip-path="url(#ccH)"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(R * .55)}" fill="#05060a" opacity="${f2(hk)}"/></g>` + (hk < 1 ? dissolveR(x, y - R * .5, R * .55, R * .5, hk, 271, RUST) : '');
  if (ca > 0) o += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(R * .55)}" fill="none" stroke="#f4c76b" stroke-width="3" stroke-dasharray="10 7" opacity="${f2(ca * (1 - hk * .5))}"/>` + tag(x + R * .3, y - R * .12, x + R * .7, y - R * .95, 'قلبُ الأرض: حديد', ca, '#fff2c0', 28);
  // the bathroom scale: 70 → 47 kg
  const sa = ease(ramp(t, WS(9, 9) - .3, WS(9, 9) + .2)), w = Math.round(lerp(70, 47, ease(ramp(t, WS(9, 10), WS(9, 12) + .2))));
  if (sa > 0) { o += `<g opacity="${f2(sa)}">${panel(180, 1000, 360, 200)}<rect x="230" y="1110" width="260" height="60" rx="14" fill="#e8ecf0"/><rect x="230" y="1110" width="260" height="12" rx="6" fill="#fff" opacity=".6"/><rect x="300" y="1022" width="120" height="70" rx="8" fill="#1a2a22"/><text x="360" y="1074" text-anchor="middle" direction="ltr" font-family="Noto Naskh Arabic" font-weight="700" font-size="46" fill="#7cf0a0">${hAR(w)}</text>${lbl(468, 1072, 'كغ', 1, '#fff', 28, 'middle')}</g>`; }
  F.ov = o; return space(t);
}

// ---------- 10: the iron returns, but what fell stays fallen ----------
function sceneRuins(t) {
  const st = S0(10) - .2, T = t - st, back = ease(ramp(t, WS(10, 3) - .2, WS(10, 4) + .5));
  let s = `<defs>${FDF()}</defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#feRuinS)"/>` + sun3(520, 760, .55, '#ffcf9a');
  s += farCity(139, 960, '#5a4e56');
  const strip = q => q.replace(/<path d="M[^"]*" stroke="#f4f6fa"[^>]*\/>/g, '').replace(/<path d="M[^"]*" fill="#0e0e12"[^>]*\/>/g, '');
  [[-20, 170, 460, '#8a7a6a', 3961, 1], [150, 150, 340, '#6e6a70', 3962, 0], [300, 170, 520, '#9a8670', 3963, 2], [470, 150, 380, '#7a6458', 3964, 1], [610, 140, 300, '#8a8a80', 3965, 0]].forEach(([x, w, h, c, sd, k]) => s += strip(ruinB2(x, 1060, w, h, c, sd, k)));
  s += smokeCol(380, 760, 420, t, 281, .8) + smokeCol(90, 820, 300, t + 4, 283, .6) + smokeCol(640, 840, 300, t + 2, 287, .55);
  // rubble field
  s += `<rect x="-20" y="1040" width="760" height="260" fill="#7a6e62"/><rect x="-20" y="1040" width="760" height="260" fill="#000" filter="url(#feGrav)" opacity=".8"/>`;
  const r = RS(291); for (let i = 0; i < 46; i++) { const x = r() * 760 - 20, y = 1050 + r() * 220, w = 20 + r() * 60, h = 10 + r() * 26; s += `<path d="M${f1(x)},${f1(y)} l${f1(w * .3)},${f1(-h)} l${f1(w * .5)},${f1(-h * .4)} l${f1(w * .2)},${f1(h * 1.2)}Z" fill="${['#9a8e80', '#7a7064', '#b0a494', '#6a6258'][i % 4]}"/>`; }
  // a crushed car and glass in the rubble
  s += feCar(180, 1210, .6, '#b8202a', 1, { st: 0, fl: 1, id: 'r1', seed: 9 });
  // bent beams that come back (rust flakes gather into them)
  const beams = [[380, 1150, 260, -14], [560, 1210, 200, 9], [60, 1120, 180, 22]];
  beams.forEach(([x, y, L, a], i) => { const k = clamp(back * 1.2 - i * .1); if (k <= 0) return; const q = RS(301 + i);
    let g = `<g transform="rotate(${a},${x},${y})" opacity="${f2(k)}"><rect x="${x - L / 2}" y="${y - 10}" width="${L}" height="20" fill="#4a3a34"/><rect x="${x - L / 2}" y="${y - 10}" width="${L}" height="5" fill="#8a5a3a"/><rect x="${x - L / 2}" y="${y + 5}" width="${L}" height="5" fill="#6a4030"/><rect x="${x - L / 2}" y="${y - 2}" width="${L}" height="3" fill="#2a2220"/><rect x="${x - L / 2}" y="${y - 10}" width="${L}" height="20" fill="#000" filter="url(#feGrain)" opacity=".4"/></g>`;
    for (let j = 0; j < 30; j++) { const px = x + (q() - .5) * L, py = y + (q() - .5) * 16, dx = (q() - .5) * 300, dy = -(80 + q() * 260), u = 1 - k; g += `<rect x="${f1(px + dx * u)}" y="${f1(py + dy * u)}" width="4" height="3" fill="${RUST[j % 6]}" opacity="${f2(Math.sin(k * Math.PI))}"/>`; }
    s += g; });
  s += `<rect x="-20" y="-20" width="760" height="1320" fill="#c8a080" opacity=".16"/>`;
  noEarth(); F.ov = ''; return s;
}

// ---------- 11: end ----------
function sceneEarth(t) {
  const q = ease(ramp(t, WS(11, 0) - .2, WS(11, 0) + .6)), b = Math.abs(Math.sin(t * 3)) * 6;
  glE(t, { d: 9.6, el: .3, lon: 40 + (t - S0(11)) * 3, clouds: .45, lights: .4, tg: [0, .64, 0] });
  F.ov = `<g opacity="${q}"><text x="360" y="440" text-anchor="middle" font-family="Amiri" font-weight="700" font-size="190" fill="#f4c76b" style="filter:drop-shadow(0 6px 20px rgba(0,0,0,.7))">؟</text></g>` +
    `<g opacity="${ramp(t, WS(11, 7) - .3, WS(11, 7) + .1)}" transform="translate(360,${1100 - b})"><rect x="-120" y="-34" width="240" height="68" rx="16" fill="#e53935"/><text x="0" y="14" text-anchor="middle" font-family="Noto Naskh Arabic" font-weight="700" font-size="34" fill="#fff">اشترك</text></g>`;
  return space(t);
}
const SCENES = [{ s: 0, f: sceneHook }, { s: S0(1) - .2, f: sceneSteel }, { s: S0(2) - .2, f: sceneTower }, { s: S0(3) - .2, f: sceneBridge }, { s: S0(4) - .2, f: sceneCars },
  { s: S0(5) - .2, f: sceneShips }, { s: S0(6) - .2, f: sceneGrid }, { s: WS(6, 5) - .3, f: sceneNight }, { s: S0(7) - .2, f: sceneBody }, { s: S0(8) - .2, f: sceneNoO2 },
  { s: S0(9) - .2, f: sceneCore }, { s: S0(10) - .2, f: sceneRuins }, { s: S0(11) - .2, f: sceneEarth }];
const NOKB = new Set([sceneSteel, sceneTower, sceneShips, sceneNight, sceneBody, sceneNoO2, sceneCore]);
const XF = .5;
const TLI = [['المباني', S0(2)], ['الجسور', S0(3)], ['السيارات', S0(4)], ['السفن', S0(5)]];
const LIST_ON = new Set([sceneCars]);
const CHIPS = [
  ['c0', 'اختفى الحديد ٥ ثوانٍ', 360, 330, 'big', WS(0, 6), S0(1) - .3],
  ['c1', 'الفولاذ = حديد + قليلٌ من الكربون', 360, 330, 'big', WS(1, 2), S0(2) - .3],
  ['c2', 'بلا هيكلٍ فولاذيّ', 360, 330, 'red big', WS(2, 3), S0(3) - .3],
  ['c3', 'بلا تسليح: تتشقّق', 360, 330, 'red big', WS(3, 4), S0(4) - .3],
  ['c4', 'نحو ٩٠٠ كغ فولاذ في كل سيارة', 360, 330, 'big', WS(4, 5), S0(5) - .3],
  ['c5', 'السفن تغرق', 360, 330, 'red big', WS(5, 3), S0(6) - .3],
  ['c6', 'انقطاعٌ عالميّ للكهرباء', 360, 330, 'red big', WS(6, 6), S0(7) - .3],
  ['c7', 'الحديد في الهيموغلوبين', 360, 330, 'big', WS(7, 9), S0(8) - .3],
  ['c8', '٥ ثوانٍ بلا أكسجين', 360, 330, 'red big', WS(8, 1), S0(9) - .3],
  ['c9', 'الحديد نحو ثلث كتلة الأرض', 360, 330, 'big', WS(9, 3), S0(10) - .3],
  ['c10', 'بعد ٥ ثوانٍ', 360, 330, 'big', WS(10, 1), S0(11) - .3],
  ['c11', '@MadhaLawLab', 360, 1200, 'dark', WS(11, 7) - .3, 999]];
$('ui').innerHTML = `<div class="list" id="tl" style="height:260px"><div class="hd">بلا حديد</div><div class="rail"></div><div class="fill" id="tlf"></div>` +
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
