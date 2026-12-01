// ===================== #94 "what if Mars took the Moon's place?" (helpers copied from #93 jup_a.js; new street) =====================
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
const JPBLK = [[-14, 160, 360, '#8c7462', 961, 2], [146, 150, 300, '#5e6e7e', 962, 0], [296, 170, 420, '#b8a68a', 963, 1], [466, 140, 330, '#7a5a4a', 964, 2], [606, 150, 380, '#9aa6b0', 965, 0]];
const JPSHOP = [[-4, 150, 'صيدلية', '#2a5a4a'], [156, 130, 'مطعم', '#6a2a22'], [306, 150, 'ساعات', '#3a3a52'], [476, 120, 'خبز', '#7a5226'], [616, 130, 'ملابس', '#4a2a4a']];
function streetMR(t, o = {}) {
  const N = o.N || 0, id = o.id || 'mr', win = o.win ?? N;
  const sky = o.sky || ['#3e78bc', '#9cc4e6', '#f4e2c4'];
  let s = `<defs>${DEFN()}${mulF('sf' + id, N * .9)}<linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".6" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient></defs><rect x="-200" y="-200" width="1120" height="1700" fill="url(#sk${id})"/>`;
  s += o.skyX != null ? o.skyX : sun3(170, 540, .75) + cumulus(420 + t * 2, 470, 240, 43, { a: .75 }) + cumulus(640 + t * 1.2, 600, 170, 47, { a: .55 });
  let g = farCity(o.fc || 81, 905, mix(sky[2], '#58607a', .45)) + `<rect x="-20" y="780" width="760" height="125" fill="${sky[2]}" opacity=".3"/>`, e = '';
  JPBLK.forEach(([x, w, h, c, sd, kk]) => { const b = blockN(x, PV, w, h, c, sd, kk); g += b.s; e += b.e; });
  const sh = (() => { const keep = SHOPB.slice(); SHOPB.splice(0, SHOPB.length, ...JPSHOP); const r = shopRowB(PV); SHOPB.splice(0, SHOPB.length, ...keep); return r; })(); g += sh.s; e += sh.e;
  g += `<rect x="-20" y="${PV - 20}" width="760" height="20" fill="url(#aoUp)" opacity=".5"/>`;
  g += `<rect x="-200" y="${PV}" width="1120" height="${KB - PV}" fill="#b8b0a4"/><rect x="-20" y="${PV}" width="760" height="${KB - PV}" fill="#000" filter="url(#grainR)" opacity=".25"/><rect x="-20" y="${PV}" width="760" height="26" fill="url(#aoDn)" opacity=".7"/>`;
  for (let q = 0; q < 6; q++) for (let r = 0; r < 12; r++) g += `<rect x="${r * 64 - 20 + (q % 2) * 32}" y="${PV + q * 17 + 2}" width="62" height="15" fill="none" stroke="#9c9484" stroke-width="1.2"/>`;
  g += `<rect x="-200" y="${KB}" width="1120" height="12" fill="#e2ddd0"/><rect x="-200" y="${KB + 8}" width="1120" height="4" fill="#8a8478"/>`;
  g += `<rect x="-200" y="${KB + 12}" width="1120" height="${1500 - KB}" fill="#46484e"/><rect x="-20" y="${KB + 12}" width="760" height="${1290 - KB}" fill="#000" filter="url(#grainR)" opacity=".5"/><rect x="-20" y="${KB + 12}" width="760" height="16" fill="url(#aoDn)" opacity=".6"/>` +
    Array.from({ length: 8 }, (_, i) => `<rect x="${i * 120 - 10}" y="1210" width="64" height="7" fill="#e8e4d8" opacity=".8"/>`).join('');
  const trees = [[225, 290, 171], [545, 310, 174]].map(([px, h, sd]) => { const py = PV + 60; return `<rect x="${px - 30}" y="${py - 8}" width="60" height="16" fill="#5a5048"/><rect x="${px - 26}" y="${py - 5}" width="52" height="10" fill="#3a2a1e"/>` + treeR(px, py - 2, h, sd, t); }).join('');
  g += trees + lampD(60, PV + 80, 250) + lampD(690, PV + 80, 250);
  g += o.fg || '';
  s += `<g filter="url(#sf${id})">${g}</g>`;
  if (win > .02) s += `<g opacity="${q2(win)}">${e}</g><g filter="url(#sf${id})">${trees}</g>`;
  if (o.dim) s += `<rect x="-20" y="-20" width="760" height="1320" fill="#0c1430" opacity="${q2(o.dim)}" style="mix-blend-mode:multiply"/>`;
  if (o.top) s += o.top;
  return s;
}
