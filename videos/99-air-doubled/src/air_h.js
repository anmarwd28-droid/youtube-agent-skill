// ===================== #99 helpers: copied from #98 ms_a.js (MSD defs, moonBig, fireball, impactGlow, rockF, potato, streetMS, arrM) =====================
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
