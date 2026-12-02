// ===================== #100 "what if you had six fingers on each hand?" — scenes =====================
// chain: the #99 chain with air_hh.js (the #99 air_a.js helpers, no scenes) + this file; 3D module gl3d_fg.js (= gl3d_air.js).
const FGD = `<linearGradient id="fgFin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a86c4a"/><stop offset=".38" stop-color="#d9a584"/><stop offset=".7" stop-color="#cf9878"/><stop offset="1" stop-color="#9a6040"/></linearGradient>
<radialGradient id="fgPalm" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#e4b394"/><stop offset=".55" stop-color="#d39c7a"/><stop offset="1" stop-color="#a8704e"/></radialGradient>
<radialGradient id="fgThen" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ecc0a2" stop-opacity=".75"/><stop offset="1" stop-color="#ecc0a2" stop-opacity="0"/></radialGradient>
<linearGradient id="fgArm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9a603e"/><stop offset=".45" stop-color="#cf9878"/><stop offset="1" stop-color="#94603e"/></linearGradient>
<linearGradient id="fgWool" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a1e22"/><stop offset=".45" stop-color="#c8423a"/><stop offset="1" stop-color="#6a1a1e"/></linearGradient>
<radialGradient id="fgWoolP" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#d0504a"/><stop offset="1" stop-color="#8a2428"/></radialGradient>
<linearGradient id="fgMet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2e34"/><stop offset=".4" stop-color="#6a727c"/><stop offset=".6" stop-color="#4a5058"/><stop offset="1" stop-color="#1a1e22"/></linearGradient>
<radialGradient id="fgGold" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe08a" stop-opacity=".85"/><stop offset=".45" stop-color="#f4c76b" stop-opacity=".35"/><stop offset="1" stop-color="#f4c76b" stop-opacity="0"/></radialGradient>
<radialGradient id="fgEgg" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff6ea"/><stop offset=".5" stop-color="#ecd2b2"/><stop offset="1" stop-color="#b88a62"/></radialGradient>
<linearGradient id="fgWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a4226"/><stop offset=".5" stop-color="#8a5a34"/><stop offset="1" stop-color="#5a361e"/></linearGradient>
<linearGradient id="fgCard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8b0a2"/><stop offset="1" stop-color="#8a8274"/></linearGradient>
<radialGradient id="fgXr" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#1e3a5a"/><stop offset="1" stop-color="#050a16"/></radialGradient>
<radialGradient id="fgVig" cx=".5" cy=".5" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
<linearGradient id="fgDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
<filter id="fgDof" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3.2"/></filter>
<filter id="fgSkin" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .2  0 0 0 0 .12  0 0 0 -1.1 .6"/><feComposite in2="SourceGraphic" operator="in"/></filter>`;
const FGF = () => `${ARF()}${FGD}`;
// the street for #100: new blocks, colours and shops
const FGBLK = [[-14, 160, 300, '#8a7a6a', 1001, 2], [146, 150, 350, '#5a6a7a', 1002, 0], [296, 170, 280, '#b8a080', 1003, 1], [466, 140, 370, '#6a5a6a', 1004, 2], [606, 150, 290, '#a8987a', 1005, 0]];
const FGSHOP = [[-4, 150, 'قفّازات', '#5a2a2a'], [156, 130, 'كتب', '#2a3a5a'], [306, 150, 'آلاتٌ موسيقيّة', '#3a2a1a'], [476, 120, 'حواسيب', '#1a3a4a'], [616, 130, 'زهور', '#3a5a2a']];
function streetFG(t, o) { const kb = ARBLK.slice(), ks = ARSHOP.slice(); ARBLK.splice(0, ARBLK.length, ...FGBLK); ARSHOP.splice(0, ARSHOP.length, ...FGSHOP);
  const s = streetAR(t, o); ARBLK.splice(0, ARBLK.length, ...kb); ARSHOP.splice(0, ARSHOP.length, ...ks); return s; }
// people walking on the pavement (x moves with the legs: ≈36 px/s at s .7)
function fgWalkers(t, T, list) { return list.map(([x0, y, f, pi, sp, ph]) => hero(x0 + f * sp * T, y, Object.assign({ s: .7, face: f, walk: t * 2.4 + ph, amp: .42, shade: 1 }, gp(pi)))).join(''); }

// ---------- a hand seen from the palm side: wrist at (0,0), fingers up. c = curls [thumb, f1..fn] (0 straight .. 1 folded); o.n = 4 (normal) or 5 (six digits)
// o.mir mirrors (left hand), o.glow6 rings the extra finger in gold, o.glove draws a knitted glove, o.robo (0..1) adds a robotic extra thumb, o.rk its bend
let HT = [];   // fingertip points (screen) of the last palmN, thumb first
function palmN(x, y, S, rot, c, o = {}) {
  const n = o.n || 4, mir = o.mir ? -1 : 1, gl = o.glove, fin = gl ? 'url(#fgWool)' : 'url(#fgFin)', pal = gl ? 'url(#fgWoolP)' : 'url(#fgPalm)', base = gl ? '#8a2428' : '#b8805e', lit = gl ? '#e8706a' : '#f0c4a6', crease = gl ? '#4a0e12' : '#7a4a32', pad = gl ? '#d85a52' : '#f2cdb6';
  const xr = n === 5 ? 60 : 44, a0 = rot * Math.PI / 180, toS = (lx, ly) => { const px = lx * mir * S, py = ly * S; return [x + px * Math.cos(a0) - py * Math.sin(a0), y + px * Math.sin(a0) + py * Math.cos(a0)]; };
  let s = `<g transform="translate(${q1(x)},${q1(y)}) rotate(${q1(rot)}) scale(${(S * mir).toFixed(3)},${S.toFixed(3)})">`;
  if (!o.noShadow) s += `<ellipse cx="14" cy="-70" rx="${xr + 40}" ry="120" fill="#000" opacity=".25" filter="url(#blur9)" transform="translate(12,16)"/>`;
  // forearm
  s += `<path d="M-36,${o.arm || 90} C-37,40 -40,10 -42,-8 L${xr - 4},-8 C${xr - 6},10 ${xr - 9},40 ${xr - 10},${o.arm || 90}Z" fill="${gl ? base : 'url(#fgArm)'}"/>` + (o.sleeve ? `<path d="M-44,${(o.arm || 90) + 4} L-40,40 L${xr - 6},40 L${xr - 8},${(o.arm || 90) + 4}Z" fill="${o.sleeve}"/><path d="M-42,42 L${xr - 6},42" stroke="#000" stroke-width="5" opacity=".22"/>` : '');
  if (gl) s += `<rect x="-44" y="-10" width="${xr + 42}" height="30" rx="6" fill="#5a1418"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${-40 + i * (xr + 34) / 9},-8 V18" stroke="#3a0a0e" stroke-width="2" opacity=".6"/>`).join('');
  const F = n === 5 ? [[-34, -102, 82, 19.5, -8], [-13, -109, 92, 20.5, -3], [8, -108, 87, 19.5, 2], [28, -100, 73, 17.5, 7], [47, -88, 58, 15.5, 13]] : [[-33, -102, 84, 20, -7], [-11, -108, 94, 21, -2], [11, -106, 88, 20, 3], [32, -97, 68, 17, 9]];
  const over = []; HT = [];
  const finger = (bx, by, Ls, w, a, k) => { const ux = Math.sin(a), uy = -Math.cos(a), px = Math.cos(a), py = Math.sin(a), ex = bx + ux * Ls, ey = by + uy * Ls, wt = w * .4, wb = w * .5;
    const d = `M${q1(bx - px * wb)},${q1(by - py * wb + 12)} L${q1(ex - px * wt)},${q1(ey - py * wt)} Q${q1(ex + ux * w * .55)},${q1(ey + uy * w * .55)} ${q1(ex + px * wt)},${q1(ey + py * wt)} L${q1(bx + px * wb)},${q1(by + py * wb + 12)}Z`;
    let g = `<path d="${d}" fill="${crease}" opacity=".5" transform="translate(${q1(px * 1.6)},${q1(1.5)})"/><path d="${d}" fill="${fin}"/>` + (gl ? '' : `<path d="${d}" fill="#fff" filter="url(#fgSkin)" opacity=".35"/>`);
    g += `<path d="M${q1(bx - px * wb * .55)},${q1(by + 8)} L${q1(ex - px * wt * .55 - ux * 6)},${q1(ey - uy * -6)}" stroke="${lit}" stroke-width="${q1(w * .16)}" stroke-linecap="round" opacity=".5"/>`;
    [.36, .66].forEach(f => { const jx = bx + ux * Ls * f, jy = by + uy * Ls * f; g += `<path d="M${q1(jx - px * w * .36)},${q1(jy - py * w * .36)} Q${q1(jx + ux * 3)},${q1(jy + uy * 3)} ${q1(jx + px * w * .36)},${q1(jy + py * w * .36)}" stroke="${crease}" stroke-width="1.7" fill="none" opacity=".55"/><path d="M${q1(jx - px * w * .3)},${q1(jy - py * w * .3 + 2.6)} Q${q1(jx)},${q1(jy + 5)} ${q1(jx + px * w * .3)},${q1(jy + py * w * .3 + 2.6)}" stroke="${crease}" stroke-width="1.1" fill="none" opacity=".35"/>`; });
    if (!gl) g += `<ellipse cx="${q1(ex - ux * w * .25)}" cy="${q1(ey - uy * w * .25)}" rx="${q1(w * .3)}" ry="${q1(w * .4)}" transform="rotate(${q1(a * 57.3)},${q1(ex - ux * w * .25)},${q1(ey - uy * w * .25)})" fill="${pad}" opacity=".7"/>`;
    else g += Array.from({ length: Math.floor(Ls / 9) }, (_, i) => { const q = (i + .5) / Math.floor(Ls / 9), jx = bx + ux * Ls * q, jy = by + uy * Ls * q; return `<path d="M${q1(jx - px * w * .4)},${q1(jy - py * w * .4)} l${q1(px * w * .4 + ux * 4)},${q1(py * w * .4 + uy * 4)} l${q1(px * w * .4 - ux * 4)},${q1(py * w * .4 - uy * 4)}" stroke="#4a0e12" stroke-width="1.2" fill="none" opacity=".45"/>`; }).join('');
    return g; };
  F.forEach(([bx, by, L, w, ang], i) => { const cu = clamp(c[i + 1] || 0), a = ang * Math.PI / 180, Ls = L * (1 - .78 * cu), ux = Math.sin(a), uy = -Math.cos(a);
    if (Ls > 6) s += finger(bx, by, Ls, w, a, i);
    HT.push(toS(bx + ux * Ls, by + uy * Ls));
    if (cu > .25) { const Lf = L * .5 * cu; over.push(`<path d="M${bx},${by + 2} L${q1(bx - ux * 4)},${q1(by + Lf)}" stroke="${crease}" stroke-width="${w + 3}" fill="none" stroke-linecap="round" opacity=".5"/><path d="M${bx},${by + 2} L${q1(bx - ux * 4)},${q1(by + Lf)}" stroke="${base}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="M${q1(bx - w * .22)},${by} L${q1(bx - w * .22 - ux * 4)},${q1(by + Lf - 4)}" stroke="${lit}" stroke-width="${q1(w * .24)}" fill="none" stroke-linecap="round" opacity=".45"/>`); }
    if (o.glow6 && i === n - 1) { const gx = bx + ux * Ls * .5, gy = by + uy * Ls * .5; over.push(`<ellipse cx="${q1(gx)}" cy="${q1(gy)}" rx="${q1(w * 1.5)}" ry="${q1(Ls * .62 + 14)}" transform="rotate(${q1(ang)},${q1(gx)},${q1(gy)})" fill="none" stroke="#f4c76b" stroke-width="${q1(3.5 / S * 1.6)}" opacity="${q2(o.glow6)}"/>`); } });
  // the palm: shaded body, the thenar bulge, the creases
  const pp = `M-46,-6 C-52,-40 -50,-82 -44,-106 C-24,-120 ${xr - 22},-118 ${xr},${n === 5 ? -92 : -100} C${xr + 6},-68 ${xr + 6},-36 ${xr - 2},-6 C20,6 -22,6 -46,-6Z`;
  s += `<path d="${pp}" fill="${pal}"/>` + (gl ? '' : `<path d="${pp}" fill="#fff" filter="url(#fgSkin)" opacity=".3"/><ellipse cx="-26" cy="-34" rx="26" ry="34" fill="url(#fgThen)"/><ellipse cx="${xr - 16}" cy="-40" rx="16" ry="30" fill="url(#fgThen)" opacity=".7"/>` +
    `<path d="M-38,-64 Q-6,-52 ${xr - 10},-76 M-42,-42 Q-4,-30 ${xr - 6},-50 M-6,-4 Q-26,-40 -22,-96" stroke="${crease}" stroke-width="2.3" fill="none" opacity=".42"/><path d="M-36,-62 Q-6,-50 ${xr - 12},-74" stroke="#fff" stroke-width="1.4" fill="none" opacity=".25" transform="translate(0,3)"/>`) +
    `<path d="M-42,-102 C-22,-116 ${xr - 24},-114 ${xr - 4},${n === 5 ? -92 : -98}" stroke="${lit}" stroke-width="4" fill="none" opacity=".3"/>` + over.join('');
  // the thumb (two tapered segments)
  const ct = c[0] || 0, tb = [-40, -38], tm = [lerp(-76, -40, ct), lerp(-74, -70, ct)], tt = [lerp(-96, -16, ct), lerp(-112, -82, ct)];
  s += `<path d="M${tb[0]},${tb[1]} L${q1(tm[0])},${q1(tm[1])} L${q1(tt[0])},${q1(tt[1])}" stroke="${crease}" stroke-width="27" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".45" transform="translate(1.5,1.5)"/>` +
    `<path d="M${tb[0]},${tb[1]} L${q1(tm[0])},${q1(tm[1])} L${q1(tt[0])},${q1(tt[1])}" stroke="${base}" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M${tb[0] + 5},${tb[1] - 4} L${q1(tm[0] + 4)},${q1(tm[1] - 2)} L${q1(tt[0] + 3)},${q1(tt[1] + 2)}" stroke="${lit}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>` +
    `<path d="M${q1(tm[0] - 10)},${q1(tm[1] + 2)} q10,-4 20,2" stroke="${crease}" stroke-width="1.8" fill="none" opacity=".5"/>` + (gl ? '' : `<ellipse cx="${q1(tt[0] + 2)}" cy="${q1(tt[1] + 6)}" rx="7" ry="8.5" fill="${pad}" opacity=".75"/>`);
  HT.unshift(toS(tt[0], tt[1]));
  // a robotic extra thumb on the little-finger side, with its strap
  if (o.robo > 0) { const k = o.rk || 0, r0 = [xr - 2, -44], a1 = (-38 - 28 * k) * Math.PI / 180, p1 = [r0[0] + Math.cos(a1) * 60, r0[1] + Math.sin(a1) * 60], a2 = a1 - (.35 + 1.1 * k), p2 = [p1[0] + Math.cos(a2) * 54, p1[1] + Math.sin(a2) * 54];
    const seg = (A, B, w) => { const an = Math.atan2(B[1] - A[1], B[0] - A[0]) * 57.3, L = Math.hypot(B[0] - A[0], B[1] - A[1]); return `<g transform="translate(${q1(A[0])},${q1(A[1])}) rotate(${q1(an)})"><rect x="-6" y="${-w / 2}" width="${q1(L + 12)}" height="${w}" rx="${w / 2}" fill="#16191d"/><rect x="-4" y="${-w / 2 + 2}" width="${q1(L + 8)}" height="${w - 4}" rx="${w / 2 - 2}" fill="url(#fgMet)" transform="rotate(90,${q1(L / 2)},0) rotate(-90,${q1(L / 2)},0)"/><rect x="2" y="${-w / 2 + 3}" width="${q1(L - 4)}" height="4" rx="2" fill="#fff" opacity=".28"/></g>`; };
    s += `<g opacity="${q2(o.robo)}"><rect x="-50" y="-58" width="${xr + 56}" height="24" rx="8" fill="#22262c"/><rect x="-50" y="-58" width="${xr + 56}" height="6" rx="3" fill="#fff" opacity=".14"/><rect x="${xr - 18}" y="-66" width="30" height="40" rx="8" fill="#2e333a"/>` +
      seg(r0, p1, 28) + seg(p1, p2, 24) + `<circle cx="${q1(r0[0])}" cy="${q1(r0[1])}" r="12" fill="#3a4048" stroke="#111" stroke-width="2"/><circle cx="${q1(p1[0])}" cy="${q1(p1[1])}" r="10" fill="#4a525c" stroke="#111" stroke-width="2"/><circle cx="${q1(p1[0])}" cy="${q1(p1[1])}" r="3" fill="#9aa4ae"/>` +
      `<ellipse cx="${q1(p2[0] + Math.cos(a2) * 6)}" cy="${q1(p2[1] + Math.sin(a2) * 6)}" rx="10" ry="10" fill="#1a1d22"/><path d="M${q1(r0[0] + 8)},-30 C${xr + 20},0 ${xr + 10},40 ${xr - 4},80" stroke="#1a1d22" stroke-width="5" fill="none"/></g>`;
    HT.push(toS(p2[0], p2[1])); }
  return s + `</g>`;
}
// an X-ray view of a six-digit hand: soft outline, bones, the extra finger in gold; m = muscles 0..1, nv = nerve 0..1
function handX(x, y, S, m, nv, t) {
  let s = `<g transform="translate(${q1(x)},${q1(y)}) scale(${S})">`;
  const F = [[-34, -102, 82, -8], [-13, -109, 92, -3], [8, -108, 87, 2], [28, -100, 73, 7], [47, -88, 58, 13]];
  // soft tissue outline
  s += `<path d="M-46,-6 C-52,-40 -50,-82 -44,-106 C-24,-120 38,-118 60,-92 C66,-68 66,-36 58,-6 C20,6 -22,6 -46,-6Z M-36,90 L-42,-8 L56,-8 L50,90Z" fill="#9ad0ff" opacity=".16"/>`;
  F.forEach(([bx, by, L, ang], i) => { const a = ang * Math.PI / 180, ux = Math.sin(a), uy = -Math.cos(a), w = i === 4 ? 15 : 19;
    s += `<path d="M${bx},${by + 10} L${q1(bx + ux * L)},${q1(by + uy * L)}" stroke="#9ad0ff" stroke-width="${w}" stroke-linecap="round" opacity=".16"/>`; });
  s += `<path d="M-40,-38 L-76,-74 L-96,-112" stroke="#9ad0ff" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".16"/>`;
  const bone = (A, B, w, col = '#eef6ff', op = .9) => `<path d="M${q1(A[0])},${q1(A[1])} L${q1(B[0])},${q1(B[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/><circle cx="${q1(A[0])}" cy="${q1(A[1])}" r="${q1(w * .62)}" fill="${col}" opacity="${op}"/><circle cx="${q1(B[0])}" cy="${q1(B[1])}" r="${q1(w * .62)}" fill="${col}" opacity="${op}"/>`;
  // forearm bones and wrist
  s += bone([-22, 88], [-22, 6], 15, '#dfeaf6', .8) + bone([24, 88], [22, 6], 13, '#dfeaf6', .8);
  [[-28, -6], [-10, -4], [8, -4], [26, -6], [-20, -20], [0, -20], [20, -20], [38, -18]].forEach(([cx, cy]) => s += `<ellipse cx="${cx}" cy="${cy}" rx="9" ry="7" fill="#e6f0fa" opacity=".82"/>`);
  F.forEach(([bx, by, L, ang], i) => { const a = ang * Math.PI / 180, ux = Math.sin(a), uy = -Math.cos(a), w = i === 4 ? 7 : 8.5, col = i === 4 ? '#ffd36a' : '#eef6ff';
    const m0 = [bx * .7, -28], k0 = [bx, by + 10], p1 = [bx + ux * L * .44, by + uy * L * .44], p2 = [bx + ux * L * .74, by + uy * L * .74], p3 = [bx + ux * (L - 6), by + uy * (L - 6)];
    s += bone(m0, k0, w + 1, col) + bone([k0[0] + ux * 6, k0[1] + uy * 6], p1, w, col) + bone([p1[0] + ux * 5, p1[1] + uy * 5], p2, w - 1, col) + bone([p2[0] + ux * 5, p2[1] + uy * 5], p3, w - 2, col); });
  s += bone([-26, -26], [-54, -58], 9) + bone([-58, -62], [-78, -86], 8.5) + bone([-82, -90], [-94, -108], 7.5);
  // the extra finger's own muscle (red) and nerve (yellow, running up the arm)
  if (m > 0) s += `<path d="M52,-20 C56,-50 52,-80 54,-120" stroke="#e8403a" stroke-width="10" fill="none" stroke-linecap="round" opacity="${q2(.75 * m)}" stroke-dasharray="${q1(120 * m)} 400"/><path d="M40,-14 C46,-40 46,-64 50,-96" stroke="#ff7a6a" stroke-width="5" fill="none" stroke-linecap="round" opacity="${q2(.7 * m)}" stroke-dasharray="${q1(100 * m)} 400"/>`;
  if (nv > 0) { const p = pmod(t * .9, 1); s += `<path d="M46,-116 C50,-60 44,-10 30,40 C22,70 20,90 18,120" stroke="#ffe066" stroke-width="4" fill="none" stroke-linecap="round" opacity="${q2(.9 * nv)}" stroke-dasharray="${q1(260 * nv)} 400"/>` + (nv > .95 ? `<circle cx="${q1(46 - 28 * p)}" cy="${q1(-116 + 236 * p)}" r="6" fill="#fff6c0"/>` : ''); }
  return s + `</g>`;
}
// a gold number tag above a point
const fgNum = (P, n, a, big = 0) => a <= 0 ? '' : `<g opacity="${q2(a)}"><circle cx="${q1(P[0])}" cy="${q1(P[1] - 38)}" r="${big ? 26 : 21}" fill="#0a0e1c" opacity=".78"/><circle cx="${q1(P[0])}" cy="${q1(P[1] - 38)}" r="${big ? 26 : 21}" fill="none" stroke="#f4c76b" stroke-width="2.5"/>${QL(P[0], P[1] - 38 + (big ? 11 : 9), AR(n), 1, '#f4c76b', big ? 30 : 24)}</g>`;
// a gold glow on a counted fingertip
const fgTip = (P, a, r = 14) => a <= 0 ? '' : `<circle cx="${q1(P[0])}" cy="${q1(P[1] + r * .6)}" r="${q1(r * 2.2)}" fill="url(#fgGold)" opacity="${q2(a * .9)}"/><circle cx="${q1(P[0])}" cy="${q1(P[1] + r * .6)}" r="${q1(r * .9)}" fill="none" stroke="#f4c76b" stroke-width="3" opacity="${q2(a)}"/>`;
// a real egg seen from above-front
const fgEggS = (x, y, s = 1, glow = 0) => `<g transform="translate(${q1(x)},${q1(y)}) scale(${s})"><ellipse cx="4" cy="10" rx="30" ry="22" fill="#000" opacity=".3" filter="url(#blur5)"/><ellipse cx="0" cy="0" rx="29" ry="36" fill="url(#fgEgg)"/><ellipse cx="-9" cy="-14" rx="8" ry="11" fill="#fff" opacity=".45"/>${glow ? `<ellipse cx="0" cy="0" rx="31" ry="38" fill="none" stroke="#f4c76b" stroke-width="3" opacity="${q2(glow)}"/>` : ''}</g>`;

// ---------- 0: hook: a hand opens finger by finger… six ----------
function sceneHook(t) {
  const T = t;
  const top = fgWalkers(t, T, [[90, 1066, 1, 2, 36, 0], [640, 1072, -1, 4, 34, 1], [300, 1060, 1, 1, 36, 2]]);
  let s = `<defs>${FGF()}</defs><g filter="url(#fgDof)">` + streetFG(t, { id: 'h0', N: 0, win: 0, sky: ['#3a74bc', '#98c2e6', '#f0e6d2'], fc: 107, top }) + `</g><rect x="-20" y="-20" width="760" height="1320" fill="url(#fgVig)"/><rect x="-20" y="700" width="760" height="600" fill="url(#fgDark)"/>`;
  // fingers open one by one: thumb, then f1..f5
  const c = [0, .04, 0, .03, .05, .06 + .08 * Math.sin(t * 3)];
  const S = 2.45 + .05 * t, hx = 350, hy = 1290 - 50 * ease(ramp(t, 0, .7));
  s += palmN(hx, hy, S, -4, c, { n: 5, glow6: ease(ramp(t, 1.9, 2.3)), sleeve: '#2a3a5a', arm: 120 });
  HT.forEach((P, i) => { const a = ease(ramp(t, .3 + i * .3, .5 + i * .3)); s += fgTip(P, a, 16) + fgNum(P, i + 1, a, i === 5); });
  noEarth(); F.ov = ''; return s;
}
// ---------- 1: one baby in about a thousand: the globe, births sparkling ----------
function sceneBirth(t) {
  const st = S0(1) - .2, T = t - st;
  const G = glE(t, { d: 9.4, el: .2, lon: 20 + T * 5, clouds: .5, lights: .35, tg: [0, .62, 0], off: -.6 });
  const cx = G.c0[0], cy = G.c0[1], R = G.R;
  let ov = `<defs>${FGD}</defs>`;
  // births: small warm twinkles over the day side
  for (let i = 0; i < 26; i++) { const r = RS(1100 + i), ph = pmod(T * .7 + r(), 1), a = r() * 6.283, d = Math.sqrt(r()) * .85, x = cx + Math.cos(a) * R * d, y = cy + Math.sin(a) * R * d, k = Math.sin(ph * Math.PI), gold = i % 7 === 3 && t > WS(1, 7);
    ov += `<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1((gold ? 12 : 6) * k)}" fill="url(#fgGold)" opacity="${q2(k * (gold ? 1 : .55))}"/>`; }
  // the panel: 1,000 dots, one gold
  const pa = ease(ramp(t, WS(1, 3) - .2, WS(1, 4) + .2));
  if (pa > 0) { const X = 110, Y = 960, cols = 40, rows = 25, dx = 10, dy = 9.4;
    ov += `<g opacity="${q2(pa)}">${panel(70, 880, 580, 330)}`;
    const n = Math.round(1000 * ease(ramp(t, WS(1, 4), WS(1, 6) + .3)));
    let dots = '';
    for (let k = 0; k < n; k++) { const i = k % cols, j = Math.floor(k / cols); if (k === 455) continue; dots += `M${q1(X + i * dx)},${q1(Y + j * dy)} h.01 `; }
    ov += `<path d="${dots}" stroke="#cfd8e8" stroke-width="5.5" stroke-linecap="round" opacity=".55"/>`;
    const ga = ease(ramp(t, WS(1, 8), WS(1, 9))), gx = X + (455 % cols) * dx, gy = Y + Math.floor(455 / cols) * dy;
    if (ga > 0) ov += `<circle cx="${q1(gx)}" cy="${q1(gy)}" r="${q1(30 * ga)}" fill="url(#fgGold)"/><circle cx="${q1(gx)}" cy="${q1(gy)}" r="6" fill="#f4c76b"/>` +
      palmN(568, 1180, .62 * ga, 0, [0, 0, 0, 0, 0, 0], { n: 5, noShadow: 1, glow6: 1 }) + `<path d="M${q1(gx + 12)},${q1(gy)} L512,${q1(gy)}" stroke="#f4c76b" stroke-width="2.5" opacity="${q2(ga)}"/>`;
    ov += QL(300, 928, '١٠٠٠ طفل', 1, '#e8eef8', 26) + QL(568, 928, 'إصبعٌ زائد', ga, '#f4c76b', 22) + `</g>`; }
  F.ov = ov; return space(t);
}
// ---------- 2: 2019: a mother and her son, each with six fingers, in a brain-scan room ----------
function mriRoom(t) {
  let s = `<rect x="-20" y="-20" width="760" height="1320" fill="#d8e0e6"/>`;
  for (let i = 0; i < 19; i++) s += `<path d="M${i * 40 - 10},300 V900" stroke="#b6c2cc" stroke-width="1.4"/>`;
  for (let i = 0; i < 16; i++) s += `<path d="M-20,${300 + i * 40} H740" stroke="#b6c2cc" stroke-width="1.4"/>`;
  s += `<rect x="-20" y="-20" width="760" height="1320" fill="#000" filter="url(#grainR)" opacity=".07"/>`;
  // a viewing window to the control room, a ceiling light strip
  s += `<rect x="40" y="430" width="250" height="170" rx="6" fill="#aeb8c0"/><rect x="52" y="442" width="226" height="146" fill="#2a3a4a"/><rect x="52" y="442" width="226" height="146" fill="url(#glsG)" opacity=".4"/><rect x="70" y="520" width="80" height="54" fill="#3a6a9a" opacity=".7"/><rect x="160" y="520" width="80" height="54" fill="#3a6a9a" opacity=".6"/><path d="M60,580 L140,450" stroke="#fff" stroke-width="10" opacity=".12"/>`;
  s += `<rect x="-20" y="300" width="760" height="30" fill="#eef2f4"/><rect x="-20" y="330" width="760" height="16" fill="url(#aoDn)" opacity=".4"/>`;
  // floor
  s += `<rect x="-20" y="900" width="760" height="400" fill="#b8c0c4"/><rect x="-20" y="900" width="760" height="400" fill="#000" filter="url(#grainR)" opacity=".12"/><rect x="-20" y="900" width="760" height="24" fill="url(#aoDn)" opacity=".5"/>`;
  for (let i = 0; i < 9; i++) s += `<path d="M${360 + (i - 4) * 60},900 L${360 + (i - 4) * 210},1300" stroke="#a2aaae" stroke-width="2"/>`;
  [960, 1040, 1150].forEach(y => s += `<path d="M-20,${y} H740" stroke="#a2aaae" stroke-width="2"/>`);
  // the scanner: a big white ring with the bore, the patient table
  const X = 500, Y = 700;
  s += `<ellipse cx="${X + 10}" cy="935" rx="230" ry="26" fill="#000" opacity=".28" filter="url(#blur9)"/>`;
  s += `<rect x="${X - 190}" y="${Y - 230}" width="390" height="460" rx="70" fill="#eef1f3"/><rect x="${X - 190}" y="${Y - 230}" width="390" height="460" rx="70" fill="url(#torsoSh)" opacity=".25"/><rect x="${X - 176}" y="${Y - 216}" width="18" height="430" rx="9" fill="#fff" opacity=".6"/>`;
  s += `<rect x="${X - 150}" y="${Y + 150}" width="300" height="26" rx="8" fill="#3a6aa8"/><text x="${X}" y="${Y + 170}" text-anchor="middle" font-family="Inter" font-size="16" fill="#fff" opacity=".85" letter-spacing="4">MRI 3T</text>`;
  s += `<circle cx="${X}" cy="${Y - 20}" r="128" fill="#c8d0d6"/><circle cx="${X}" cy="${Y - 20}" r="112" fill="#2a3038"/><circle cx="${X}" cy="${Y - 20}" r="112" fill="url(#aoDn)" opacity=".3"/><circle cx="${X + 6}" cy="${Y - 14}" r="96" fill="#14181e"/><circle cx="${X}" cy="${Y - 20}" r="128" fill="none" stroke="#fff" stroke-width="4" opacity=".5"/>`;
  s += `<rect x="${X - 330}" y="${Y + 40}" width="400" height="34" rx="12" fill="#e4e8ea"/><rect x="${X - 330}" y="${Y + 40}" width="400" height="8" rx="4" fill="#fff" opacity=".7"/><rect x="${X - 320}" y="${Y + 28}" width="300" height="16" rx="7" fill="#8ab0d8"/><rect x="${X - 230}" y="${Y + 74}" width="120" height="156" fill="#c0c8cc"/><rect x="${X - 230}" y="${Y + 74}" width="20" height="156" fill="#000" opacity=".12"/><rect x="${X - 270}" y="${Y + 226}" width="200" height="12" rx="4" fill="#9aa4aa"/>`;
  return s;
}
function sceneStudy(t) {
  const st = S0(2) - .2, T = t - st, z = 1.0 + .012 * T;
  let s = `<defs>${FGF()}${IQDEF2}</defs><g transform="translate(360,900) scale(${q2(z)}) translate(-360,-900)">` + mriRoom(t);
  // the researcher, the mother and her son (on the floor, in front of the scanner)
  s += coatP(640, 1150, .96, -1, 3, t, { h: { lookUp: -.1, hF: [592, 900], hB: [600, 960] } }) + `<rect x="566" y="872" width="40" height="56" rx="4" fill="#2a2e36" transform="rotate(-8,586,900)"/><rect x="571" y="878" width="30" height="42" rx="2" fill="#7ab4e8" transform="rotate(-8,586,900)"/>`;
  const ma = { top: '#6a3a5a', pants: '#2a2a3a', skin: '#c08868', hair: '#2a1a12' }, so = { top: '#3a7a5a', pants: '#2a3040', skin: '#c08868', hair: '#2a1a12' };
  const wv = ease(ramp(t, WS(2, 11) - .3, WS(2, 11) + .1));
  s += hero(150, 1160, Object.assign({ s: 1.0, face: 1, shade: 1, hF: [lerp(210, 232, wv), lerp(1000, 820, wv)] }, ma)) + hairL(1.0, 1, '#2a1a12');
  s += hero(290, 1172, Object.assign({ s: .82, face: 1, shade: 1, hF: [lerp(330, 352, wv), lerp(1046, 900, wv)] }, so));
  s += `</g>`;
  // inset: the two six-fingered hands
  const ia = ease(ramp(t, WS(2, 10) - .2, WS(2, 11) + .1));
  if (ia > 0) { s += `<g opacity="${q2(ia)}">${panel(60, 420, 600, 400)}`;
    const wig = k => [0, .15 + .15 * Math.sin(T * 3 + k), .1, .12 + .1 * Math.sin(T * 2.6 + k), .1, .2 + .2 * Math.sin(T * 3.4 + k)];
    s += palmN(225, 800, 1.2, -6, wig(0), { n: 5, glow6: .9, noShadow: 1, arm: 10 }) + palmN(500, 800, 1.0, 6, wig(2), { n: 5, glow6: .9, noShadow: 1, arm: 10 });
    s += QL(225, 470, 'الأمّ', 1, '#e8eef8', 28) + QL(500, 470, 'الابن', 1, '#e8eef8', 28) + `</g>`; }
  noEarth(); F.ov = ''; return s;
}
// ---------- 3: its own muscles and nerves… and its own place in the brain ----------
function sceneScan(t) {
  const st = S0(3) - .2, T = t - st, m = ease(ramp(t, WS(3, 3) - .1, WS(3, 3) + .6)), nv = ease(ramp(t, WS(3, 4) - .1, WS(3, 5) + .3)), br = ease(ramp(t, WS(3, 6) - .3, WS(3, 6) + .1)), gl = ease(ramp(t, WS(3, 8), WS(3, 9) + .3));
  let s = `<defs>${FGF()}${IQDEF2}</defs><rect x="-20" y="-20" width="760" height="1320" fill="#0a0e18"/>`;
  // the radiology monitor
  s += `<rect x="24" y="360" width="672" height="880" rx="22" fill="#1a1e26"/><rect x="40" y="376" width="640" height="848" rx="10" fill="url(#fgXr)"/>`;
  for (let i = 0; i < 16; i++) s += `<path d="M40,${380 + i * 54} H680" stroke="#3a5a7a" stroke-width="1" opacity=".18"/>`;
  s += `<rect x="40" y="376" width="640" height="848" rx="10" fill="#fff" filter="url(#grainR)" opacity=".05"/>`;
  // the X-ray hand (left / centre), shifting left as the brain comes in
  const hx = lerp(360, 230, br), hy = lerp(1020, 1066, br), S = lerp(2.25, 1.75, br);
  s += handX(hx, hy, S, m, nv, t);
  if (m > .3) s += QL(hx + 70 * S, hy - 70 * S, 'عضلات', m, '#ff8a7a', 26, 'end');
  if (nv > .3) s += QL(hx + 46 * S, hy + 50 * S, 'أعصاب', nv, '#ffe066', 26, 'end');
  // the brain with the lit hand area (sensorimotor strip)
  if (br > 0) { const bx = 470, by = 620;
    s += `<g opacity="${q2(br)}">${brainSide(bx, by, .95, 12, { noShadow: 1 })}`;
    if (gl > 0) { const px = bx + 20 * .95, py = by - 70 * .95, pu = 1 + .12 * Math.sin(T * 6);
      s += `<ellipse cx="${q1(px)}" cy="${q1(py)}" rx="${q1(42 * pu)}" ry="${q1(30 * pu)}" fill="url(#fgGold)" opacity="${q2(gl)}"/><circle cx="${q1(px)}" cy="${q1(py)}" r="7" fill="#fff6c0" opacity="${q2(gl)}"/>` +
        `<path d="M${q1(hx + 30)},${q1(hy - 300 * S / 2.25)} C${q1(hx + 90)},${q1(py + 180)} ${q1(px - 60)},${q1(py + 120)} ${q1(px)},${q1(py + 8)}" stroke="#ffe066" stroke-width="3" fill="none" stroke-dasharray="8 8" opacity="${q2(.8 * gl)}"/>` + QL(px, by + 150, 'مكانٌ خاصّ في الدماغ', gl, '#f4c76b', 26); }
    s += `</g>`; }
  noEarth(); F.ov = ''; return s;
}
// ---------- 4: with one hand they did what others need two hands for ----------
function sceneOne(t) {
  const st = S0(4) - .2, T = t - st;
  const top = fgWalkers(t, T, [[120, 1066, 1, 3, 36, 0], [610, 1070, -1, 5, 34, 1]]);
  let s = `<defs>${FGF()}</defs><g filter="url(#fgDof)">` + streetFG(t, { id: 'o4', N: .1, win: .2, sky: ['#2e5a9a', '#8ab0d8', '#f0d8b8'], fc: 108, top }) + `</g><rect x="-20" y="-20" width="760" height="1320" fill="#0a0e1c" opacity=".35"/>`;
  const pa = ease(ramp(t, st + .1, st + .5)), ok = ease(ramp(t, WS(4, 1) - .1, WS(4, 1) + .3));
  // fingers tap in a running sequence (like a game); each tap lights the fingertip
  const seq = k => { const p = pmod(T * 3 - k * .42, 4.6); return p < .4 ? Math.sin(p / .4 * Math.PI) : 0; };
  s += `<g opacity="${q2(pa)}">${panel(40, 400, 640, 400)}${panel(40, 820, 640, 420)}`;
  // two normal hands: 10 digits; the left one mirrored (thumbs toward the middle)
  const cA = o => [seq(o) * .45, seq(o + 1) * .4, seq(o + 2) * .4, seq(o + 3) * .4, seq(o + 4) * .4];
  s += palmN(215, 785, .95, 0, cA(0), { n: 4, mir: 1, noShadow: 1, arm: 12 }); HT.forEach((P, i) => s += fgTip(P, seq(i), 10));
  s += palmN(505, 785, .95, 0, cA(5), { n: 4, noShadow: 1, arm: 12 }); HT.forEach((P, i) => s += fgTip(P, seq(5 + i), 10));
  // one six-digit hand doing the same
  const cB = [seq(0) * .45, seq(1) * .4, seq(2) * .4, seq(3) * .4, seq(4) * .4, seq(5) * .4];
  s += palmN(360, 1225, 1.02, 0, cB, { n: 5, noShadow: 1, glow6: .8, arm: 12 }); HT.forEach((P, i) => s += fgTip(P, seq(i), 10));
  s += QL(360, 452, 'يدان', 1, '#e8eef8', 30) + QL(360, 874, 'يدٌ واحدة', 1, '#f4c76b', 30);
  if (ok > 0) s += `<g opacity="${q2(ok)}"><circle cx="530" cy="864" r="24" fill="#2a9a5a"/><path d="M518,865 l8,9 l16,-19" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  s += `</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 5: we might count in twelves instead of tens ----------
function sceneCount(t) {
  const st = S0(5) - .2, T = t - st;
  const top = fgWalkers(t, T, [[100, 1066, 1, 6, 36, 0], [650, 1072, -1, 2, 34, 1]]);
  let s = `<defs>${FGF()}</defs><g filter="url(#fgDof)">` + streetFG(t, { id: 'c5', N: 0, win: 0, sky: ['#3a74bc', '#98c2e6', '#f0e6d2'], fc: 109, top }) + `</g><rect x="-20" y="-20" width="760" height="1320" fill="url(#fgVig)"/><rect x="-20" y="640" width="760" height="660" fill="url(#fgDark)"/>`;
  const t0 = WS(5, 4) - .1, t1 = WS(5, 7) + .3, dt = (t1 - t0) / 12, up = ease(ramp(t, st, st + .5)), Y = 1250 + 40 * (1 - up);
  const w = k => ease(clamp((t - t0 - k * dt) / .18)), cnt = Math.max(0, Math.min(12, Math.floor((t - t0) / dt) + 1));
  // left hand (mirrored): thumb toward the middle; count from its little finger to its thumb, then the right thumb to its little finger
  const wg = k => .06 * w(k) * (1 - w(k));
  s += palmN(166, Y, 1.45, 10, [0, 0, 0, 0, 0, 0], { n: 5, mir: 1, sleeve: '#2a3a5a', arm: 110 }); const HL = HT.slice();
  s += palmN(554, Y, 1.45, -10, [0, 0, 0, 0, 0, 0], { n: 5, sleeve: '#2a3a5a', arm: 110 }); const HR = HT.slice();
  const order = [HL[5], HL[4], HL[3], HL[2], HL[1], HL[0], HR[0], HR[1], HR[2], HR[3], HR[4], HR[5]];
  order.forEach((P, k) => s += fgTip(P, w(k), 12));
  // the counter: 1..12, then 10 → 12
  const pa = ease(ramp(t, t0 - .2, t0 + .1)) * (1 - ease(ramp(t, WS(5, 9) - .35, WS(5, 9) - .1))), ca = ease(ramp(t, WS(5, 9) - .1, WS(5, 9) + .25));
  if (pa > 0) s += `<g opacity="${q2(pa)}">${panel(200, 420, 280, 140)}${cnt > 0 ? QL(340, 520, AR(cnt), 1, '#f4c76b', 84) : ''}</g>`;
  if (ca > 0) s += `<g opacity="${q2(ca)}">${panel(150, 420, 380, 140)}${QL(430, 514, '١٠', 1, '#8a94a8', 58)}<path d="M388,500 L474,468" stroke="#e53935" stroke-width="4.5" stroke-linecap="round"/>${QL(260, 516, '١٢', 1, '#f4c76b', 68)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 6: twelve splits by 2, 3, 4 and 6: a carton of a dozen eggs ----------
function sceneDozen(t) {
  const st = S0(6) - .2, T = t - st;
  let s = `<defs>${FGF()}</defs><rect x="-20" y="-20" width="760" height="1320" fill="url(#fgWood)"/>`;
  for (let i = 0; i < 40; i++) { const r = RS(1200 + i), y = r() * 1300; s += `<path d="M-20,${q1(y)} C200,${q1(y + (r() - .5) * 30)} 500,${q1(y + (r() - .5) * 30)} 740,${q1(y + (r() - .5) * 20)}" stroke="${r() > .5 ? '#4a2a14' : '#a8744a'}" stroke-width="${q1(1 + r() * 3)}" fill="none" opacity=".35"/>`; }
  s += `<rect x="-20" y="-20" width="760" height="1320" fill="#000" filter="url(#grainR)" opacity=".1"/><rect x="-20" y="-20" width="760" height="1320" fill="url(#fgVig)"/>`;
  // which split: 0 none, 1 ÷2, 2 ÷3, 3 ÷4, 4 ÷6
  const ks = [WS(6, 4), WS(6, 5), WS(6, 6), WS(6, 7)], lv = ks.reduce((a, k) => a + (t >= k - .1 ? 1 : 0), 0), u = lv ? ease(ramp(t, ks[lv - 1] - .1, ks[lv - 1] + .3)) : 0;
  const grp = (L, i, j) => L === 1 ? Math.floor(i / 6) * 1 : L === 2 ? Math.floor(i / 2) : L === 3 ? Math.floor(i / 3) + 2 * j : L === 4 ? i + 6 * j : 0;   // i = column 0..5, j = row 0..1
  const ng = [1, 2, 3, 4, 6][lv], gap = 22 * u;
  const COL = ['#f4c76b', '#6ac0ff', '#ff8a6a', '#8ae07a', '#d88aff', '#ffd36a'];
  const cx0 = 360, cy0 = 856, dx = 90, dy = 106;
  const pos = []; for (let j = 0; j < 2; j++) for (let i = 0; i < 6; i++) {
    const g = grp(lv, i, j), gx = lv === 1 ? (i < 3 ? -1 : 1) * 0 + (i >= 3 ? 0 : 0) : 0;
    // spread groups apart along x by group column index
    const gc = lv === 0 ? 0 : lv === 1 ? 0 : lv === 2 ? Math.floor(i / 2) - 1 : lv === 3 ? (i < 3 ? -.5 : .5) : i - 2.5, gr = lv === 1 ? (j ? .5 : -.5) : lv === 4 ? 0 : 0;
    pos.push([cx0 + (i - 2.5) * dx + gc * gap * (lv === 2 ? 1.5 : lv === 4 ? .5 : 1), cy0 + (j - .5) * dy + gr * gap * 1.4, g, i, j]); }
  const mnx = Math.min(...pos.map(p => p[0])) - 52, mxx = Math.max(...pos.map(p => p[0])) + 52, mny = Math.min(...pos.map(p => p[1])) - 62, mxy = Math.max(...pos.map(p => p[1])) + 62;
  s += `<rect x="${q1(mnx)}" y="${q1(mny)}" width="${q1(mxx - mnx)}" height="${q1(mxy - mny)}" rx="26" fill="url(#fgCard)"/><rect x="${q1(mnx)}" y="${q1(mny)}" width="${q1(mxx - mnx)}" height="${q1(mxy - mny)}" rx="26" fill="#000" filter="url(#grainR)" opacity=".18"/><rect x="${q1(mnx)}" y="${q1(mxy - 10)}" width="${q1(mxx - mnx)}" height="26" rx="10" fill="#6a6256"/>`;
  pos.forEach(([x, y]) => s += `<ellipse cx="${q1(x)}" cy="${q1(y + 6)}" rx="40" ry="44" fill="#6a6256" opacity=".55"/>`);
  if (lv > 0) { const boxes = {}; pos.forEach(([x, y, g]) => { const b = boxes[g] || (boxes[g] = [1e9, 1e9, -1e9, -1e9]); b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); });
    Object.keys(boxes).forEach(g => { const b = boxes[g]; s += `<rect x="${q1(b[0] - 42)}" y="${q1(b[1] - 48)}" width="${q1(b[2] - b[0] + 84)}" height="${q1(b[3] - b[1] + 96)}" rx="22" fill="${COL[g % 6]}" opacity="${q2(.18 * u)}" stroke="${COL[g % 6]}" stroke-width="4" stroke-opacity="${q2(.9 * u)}"/>`; }); }
  pos.forEach(([x, y, g]) => s += fgEggS(x, y, 1, 0));
  // the label under the carton
  const la = ease(ramp(t, st + .2, st + .6));
  s += `<g opacity="${q2(la)}">${panel(150, 1030, 420, 100)}${lv === 0 ? QL(360, 1096, '١٢ بيضة', 1, '#e8eef8', 44) : QL(360, 1096, `١٢ ÷ ${AR(ng)} = ${AR(12 / ng)}`, 1, '#f4c76b', 48)}</g>`;
  const ea = ease(ramp(t, WS(6, 8) - .1, WS(6, 8) + .3));
  if (ea > 0) s += `<g opacity="${q2(ea)}">${panel(150, 1144, 420, 86)}${QL(360, 1198, '١٠ ÷ ٣ = ٣٫٣٣…', 1, '#ff8a7a', 32)}</g>`;
  noEarth(); F.ov = ''; return s;
}
// ---------- 7: gloves, keyboards, the piano ----------
function sceneTools(t) {
  const st = S0(7) - .2, T = t - st;
  const top = fgWalkers(t, T, [[60, 1066, 1, 1, 36, 0], [660, 1072, -1, 3, 34, 1], [380, 1060, -1, 5, 35, 2]]);
  let s = `<defs>${FGF()}</defs><g transform="translate(360,900) scale(${q2(1.02 + .008 * T)}) translate(-360,-900)">` + streetFG(t, { id: 't7', N: 0, win: 0, sky: ['#3a74bc', '#98c2e6', '#f0e6d2'], fc: 110, top }) + `</g>`;
  const ga = ease(ramp(t, WS(7, 1) - .3, WS(7, 1))) * (1 - ease(ramp(t, WS(7, 2) - .45, WS(7, 2) - .22))),
    ka = ease(ramp(t, WS(7, 2) - .22, WS(7, 2))) * (1 - ease(ramp(t, WS(7, 4) - .45, WS(7, 4) - .22))),
    pa = ease(ramp(t, WS(7, 4) - .22, WS(7, 4)));
  const X = 40, Y = 400, Wd = 500, Ht = 560;
  const pna = t < WS(7, 1) ? ga : 1; if (pna > 0) s += `<g opacity="${q2(pna)}">${panel(X, Y, Wd, Ht)}</g>`;
  if (ga > 0) s += `<g opacity="${q2(ga)}">${palmN(290, 870, 1.25, 0, [0, 0, 0, 0, 0, 0], { n: 5, glove: 1, arm: 20 })}${QL(290, 460, 'قفّازٌ بستّة أصابع', 1, '#f4c76b', 28)}</g>`;
  if (ka > 0) { let k = `<g opacity="${q2(ka)}"><rect x="70" y="600" width="440" height="230" rx="16" fill="#2a2e36"/><rect x="70" y="600" width="440" height="10" rx="5" fill="#fff" opacity=".12"/>`;
    const rows = [14, 14, 13, 12]; rows.forEach((n, j) => { const w = 420 / n; for (let i = 0; i < n; i++) { const hl = (j === 1 && (i === 0 || i === n - 1)) || (j === 2 && i === n - 1); k += `<rect x="${q1(80 + i * w + (j === 3 ? w * .5 : 0))}" y="${612 + j * 52}" width="${q1(w - 5)}" height="44" rx="6" fill="${hl ? '#f4c76b' : '#e6e8ec'}"/><rect x="${q1(80 + i * w + (j === 3 ? w * .5 : 0))}" y="${648 + j * 52}" width="${q1(w - 5)}" height="8" rx="3" fill="#000" opacity=".18"/>`; } });
    k += `<rect x="${q1(80 + 420 / 12 * 3)}" y="820" width="200" height="0" fill="none"/>` + QL(290, 460, 'لوحاتُ مفاتيحَ جديدة', 1, '#f4c76b', 28) + QL(290, 890, 'مفاتيحُ للإصبعِ السادس', 1, '#e8eef8', 26) + `</g>`; s += k; }
  if (pa > 0) { let p = `<g opacity="${q2(pa)}">`; const k0 = 70, kw = 31.4, ky = 560;
    for (let i = 0; i < 14; i++) p += `<rect x="${q1(k0 + i * kw)}" y="${ky}" width="${q1(kw - 2)}" height="200" rx="4" fill="#f6f4ee"/><rect x="${q1(k0 + i * kw)}" y="${ky + 186}" width="${q1(kw - 2)}" height="14" rx="3" fill="#000" opacity=".12"/>`;
    [0, 1, 3, 4, 5, 7, 8, 10, 11, 12].forEach(i => p += `<rect x="${q1(k0 + (i + 1) * kw - 10)}" y="${ky}" width="20" height="122" rx="3" fill="#16161a"/>`);
    const sp = ease(ramp(t, WS(7, 7) - .2, WS(7, 8) + .2));
    // span: five fingers reach about 9 white keys; six reach about 11
    p += `<path d="M${q1(k0 + kw * .5)},${ky + 250} H${q1(k0 + kw * 8.5)}" stroke="#cfd8e8" stroke-width="5"/><path d="M${q1(k0 + kw * .5)},${ky + 238} v24 M${q1(k0 + kw * 8.5)},${ky + 238} v24" stroke="#cfd8e8" stroke-width="5"/>` + QL(k0 + kw * 4.5, ky + 232, '٥ أصابع', 1, '#cfd8e8', 20);
    if (sp > 0) p += `<g opacity="${q2(sp)}"><path d="M${q1(k0 + kw * .5)},${ky + 300} H${q1(k0 + kw * (8.5 + 2.5 * sp))}" stroke="#f4c76b" stroke-width="6"/><path d="M${q1(k0 + kw * .5)},${ky + 288} v24 M${q1(k0 + kw * (8.5 + 2.5 * sp))},${ky + 288} v24" stroke="#f4c76b" stroke-width="6"/>${QL(k0 + kw * 6, ky + 342, '٦ أصابع: أوسع', 1, '#f4c76b', 24)}</g>`;
    for (let i = 0; i < 6; i++) { const pp = pmod(T * .45 + i / 6, 1), x = 120 + i * 70 + Math.sin(pp * 6 + i) * 16, y = 620 - pp * 120; p += `<text x="${q1(x)}" y="${q1(y)}" font-family="serif" font-size="${28 + (i % 3) * 6}" fill="#f4c76b" opacity="${q2(Math.sin(pp * Math.PI) * .9)}">${i % 2 ? '♪' : '♫'}</text>`; }
    p += QL(290, 460, 'البيانو', 1, '#f4c76b', 30) + `</g>`; s += p; }
  noEarth(); F.ov = ''; return s;
}
// ---------- 8: the twist: a robotic extra thumb; 98% learned it within a minute ----------
function sceneThumb(t) {
  const st = S0(8) - .2, T = t - st;
  let s = `<defs>${FGF()}${IQDEF2}</defs><g filter="url(#fgDof)">` + labRoom(t, T) + `</g><rect x="-20" y="-20" width="760" height="1320" fill="#0a0e1c" opacity=".42"/><rect x="-20" y="-20" width="760" height="1320" fill="url(#fgVig)"/>`;
  const ra = ease(ramp(t, WS(8, 3) - .3, WS(8, 5) + .2)), rk = .5 + .5 * Math.sin(T * 2.2);
  // the hand rises, the robotic thumb clicks on and flexes; it holds a small ball against the palm at the end
  const up = ease(ramp(t, st, st + .6)), hx = 330, hy = 1330 - 40 * up;
  s += palmN(hx, hy, 2.25, -6, [.05, .05, .05, .05, .05], { n: 4, robo: ra, rk: ra * rk, sleeve: '#3a3a44', arm: 130 });
  if (ra > .1) s += QL(560, 840, 'إبهامٌ آليّ', ra, '#f4c76b', 30);
  // 98% in a minute: a ring gauge and a stopwatch
  const ga = ease(ramp(t, WS(8, 6) - .2, WS(8, 7))), gv = ease(ramp(t, WS(8, 7), WS(8, 9) + .4)), sw = ease(ramp(t, WS(8, 13) - .2, WS(8, 14)));
  if (ga > 0) { const cx = 190, cy = 520, r = 78, L = 2 * Math.PI * r;
    s += `<g opacity="${q2(ga)}">${panel(60, 400, 260, 250)}<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2a3448" stroke-width="16"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#f4c76b" stroke-width="16" stroke-linecap="round" stroke-dasharray="${q1(L * .98 * gv)} ${q1(L)}" transform="rotate(-90,${cx},${cy})"/>${QL(cx, cy + 14, `${AR(Math.round(98 * gv))}٪`, 1, '#f4c76b', 42)}${QL(cx, 630, 'تعلّموا استخدامَه', 1, '#e8eef8', 20)}</g>`; }
  if (sw > 0) { const cx = 560, cy = 760, a = -Math.PI / 2 + 2 * Math.PI * clamp((t - WS(8, 13)) / 1.2);
    s += `<g opacity="${q2(sw)}">${panel(440, 640, 240, 250)}<circle cx="${cx}" cy="${cy}" r="72" fill="#eef1f4"/><circle cx="${cx}" cy="${cy}" r="72" fill="none" stroke="#3a4048" stroke-width="8"/><rect x="${cx - 12}" y="${cy - 98}" width="24" height="20" rx="4" fill="#3a4048"/>` +
      Array.from({ length: 12 }, (_, i) => { const b = i / 12 * 6.283; return `<path d="M${q1(cx + Math.cos(b) * 60)},${q1(cy + Math.sin(b) * 60)} L${q1(cx + Math.cos(b) * 68)},${q1(cy + Math.sin(b) * 68)}" stroke="#3a4048" stroke-width="3"/>`; }).join('') +
      `<path d="M${cx},${cy} L${q1(cx + Math.cos(a) * 56)},${q1(cy + Math.sin(a) * 56)}" stroke="#e53935" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="7" fill="#3a4048"/>${QL(cx, 872, 'دقيقةٌ واحدة', 1, '#f4c76b', 24)}</g>`; }
  noEarth(); F.ov = ''; return s;
}
// ---------- 9: end ----------
function sceneEarth(t) {
  const q = ease(ramp(t, WS(9, 0) - .2, WS(9, 0) + .6)), b = Math.abs(Math.sin(t * 3)) * 6;
  glE(t, { d: 9.6, el: .3, lon: 40 + (t - S0(9)) * 3, clouds: .45, lights: .4, tg: [0, .64, 0] });
  F.ov = `<g opacity="${q}"><text x="360" y="440" text-anchor="middle" font-family="Amiri" font-weight="700" font-size="190" fill="#f4c76b" style="filter:drop-shadow(0 6px 20px rgba(0,0,0,.7))">؟</text></g>` +
    `<g opacity="${ramp(t, WS(9, 4) - .3, WS(9, 4) + .1)}" transform="translate(360,${1100 - b})"><rect x="-120" y="-34" width="240" height="68" rx="16" fill="#e53935"/><text x="0" y="14" text-anchor="middle" font-family="Noto Naskh Arabic" font-weight="700" font-size="34" fill="#fff">اشترك</text></g>`;
  return space(t);
}
const SCENES = [{ s: 0, f: sceneHook }, { s: S0(1) - .2, f: sceneBirth }, { s: S0(2) - .2, f: sceneStudy }, { s: S0(3) - .2, f: sceneScan }, { s: S0(4) - .2, f: sceneOne }, { s: S0(5) - .2, f: sceneCount },
  { s: S0(6) - .2, f: sceneDozen }, { s: S0(7) - .2, f: sceneTools }, { s: S0(8) - .2, f: sceneThumb }, { s: S0(9) - .2, f: sceneEarth }];
const NOKB = new Set([sceneHook, sceneBirth, sceneScan, sceneOne, sceneCount, sceneDozen, sceneThumb]);
const XF = .5;
const TLI = [['العدّ', S0(5) - .2], ['الحساب', S0(6) - .2], ['القفّازات', S0(7) - .2], ['البيانو', WS(7, 4) - .3]];
const LIST_ON = new Set([sceneCount, sceneDozen, sceneTools]);
const CHIPS = [
  ['c0', '٦ أصابع', 360, 330, 'big', WS(0, 4), S0(1) - .3],
  ['c1', 'طفلٌ من كلِّ ١٠٠٠', 360, 330, 'big', WS(1, 3), S0(2) - .3],
  ['c2', '٢٠١٩', 360, 330, 'big', WS(2, 1), S0(3) - .3],
  ['c3', 'عضلاتٌ وأعصابٌ خاصّة', 360, 330, 'big', WS(3, 3), S0(4) - .3],
  ['c4', 'يدٌ واحدة = يدان', 360, 330, 'big', WS(4, 2), S0(5) - .3],
  ['c5', '١٢ بدل ١٠', 270, 330, 'big', WS(5, 6), S0(6) - .3],
  ['c6', 'حسابٌ أسهل', 270, 330, 'big', WS(6, 8), S0(7) - .3],
  ['c7', 'أدواتٌ جديدة', 270, 330, 'big', WS(7, 1), S0(8) - .3],
  ['c8', 'المفاجأة!', 360, 330, 'red big', WS(8, 0), S0(9) - .3],
  ['c9', '@MadhaLawLab', 360, 1200, 'dark', WS(9, 5) - .3, 999]];
$('ui').innerHTML = `<div class="list" id="tl" style="height:260px"><div class="hd">٦ أصابع</div><div class="rail"></div><div class="fill" id="tlf"></div>` +
  TLI.map((x, i) => { const y = 64 + i * 46; return `<div class="it" id="tli${i}" style="top:${y}px">${x[0]}</div><div class="dot" id="tld${i}" style="top:${y}px"></div>`; }).join('') + `</div>` +
  CHIPS.map(c => `<div class="chip ${c[4]}" id="${c[0]}" style="${c[1][0] === '@' ? 'direction:ltr;' : ''}left:${c[2]}px;top:${c[3]}px">${c[1]}</div>`).join('');
function renderUI(t) {
  let i = 0; SCENES.forEach((sc, j) => { if (t >= sc.s) i = j; });
  const on = j => SCENES[j] && LIST_ON.has(SCENES[j].f), nx = SCENES[i + 1] ? SCENES[i + 1].s : TOTAL;
  $('tl').style.opacity = on(i) ? (on(i - 1) ? 1 : ease(ramp(t, SCENES[i].s + .2, SCENES[i].s + .6))) * (on(i + 1) ? 1 : 1 - ease(ramp(t, nx - .35, nx))) : 0;
  let act = 0; TLI.forEach((x, k) => { if (t >= x[1]) act = k; });
  $('tlf').style.height = (act * 46) + 'px';
  TLI.forEach((x, k) => { const o = t >= x[1], cur = k === act && o; $('tli' + k).style.color = cur ? '#fff' : o ? 'rgba(244,199,107,.9)' : 'rgba(255,255,255,.45)'; $('tld' + k).style.background = o ? '#f4c76b' : 'rgba(255,255,255,.35)'; });
  CHIPS.forEach(c => { $(c[0]).style.opacity = ease(ramp(t, c[5], c[5] + .3)) * (1 - ease(ramp(t, c[6] - .3, c[6]))); });
  $('note').style.opacity = 0;
}
