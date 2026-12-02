// ===================== #98 helpers: copied from #94 mrs_a.js (space, MRD, marsS, moonS, body3, mars3, ringO, lookers, starsSky) =====================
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

