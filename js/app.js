/* The Scholium: Cally Howell's portfolio. Plain JavaScript, no build step. */
'use strict';

const GH = 'https://github.com/TheScholium/';
const PROJECTS = [
  { name: 'Kairos', nova: true, kind: 'Nova · Web app', col: [255, 214, 140], d: .56, arm: 0, off: .12, img: 'img/kairos.webp',
    desc: 'A cosmic pixel focus timer and task planner made for ADHD brains. Each focus block pulls matter into a star; when it ends, the star ignites and joins your galaxy.',
    links: [['Open the app', 'https://thescholium.github.io/Kairos/'], ['Source', GH + 'Kairos']] },
  { name: 'Musubi', nova: true, kind: 'Nova · Zettelkasten', col: [126, 222, 204], d: .74, arm: 1, off: -.1, img: 'img/musubi.webp',
    desc: 'An offline note platform for mathematics, physics and philosophy in one HTML file. Live TeX, numbered theorems and arguments, linked notes and flashcards.',
    links: [['Open Musubi', 'https://thescholium.github.io/musubi/'], ['Source', GH + 'musubi']] },
  { name: 'Archive', nova: true, kind: 'Nova · Supernote → Obsidian', col: [255, 238, 205], d: .44, arm: 2, off: .08, img: '',
    desc: 'Lasso handwriting on the Supernote, type a title, and it becomes its own Obsidian note: the ink at the top, the notebook and page in its properties.',
    links: [['Download', GH + 'archive/releases/latest'], ['Source', GH + 'archive']] },
  { name: 'Mathdown', nova: true, kind: 'Nova · Supernote plugin', col: [168, 196, 255], d: .86, arm: 2, off: -.06, img: 'img/mathdown.webp',
    desc: 'A Markdown editor with offline LaTeX for the Supernote. It reads Obsidian-flavoured Markdown and puts rendered formulas onto your handwritten page.',
    links: [['Download', GH + 'mathdown/releases/latest'], ['Source', GH + 'mathdown']] },
  { name: 'Klangfiguren', nova: true, kind: 'Nova · Physics in sound', col: [255, 168, 120], d: .66, arm: 0, off: -.16, img: 'img/klang.webp',
    desc: 'Sound figures in sand, liquid and light. Any audio drives a simulated Chladni plate, a Faraday-wave surface or a stereo light beam, solved live in the browser with WebGL 2.',
    links: [] },
  { name: 'Istari', kind: 'Cluster · Obsidian theme', col: [221, 189, 94], d: .34, arm: 1, off: .16, img: 'img/istari.webp',
    desc: 'A dark Obsidian theme set like an old maths book, with theorem and proof callouts.',
    links: [['See it', 'https://thescholium.github.io/istari'], ['Source', GH + 'istari']] },
  { name: 'The Folio', kind: 'Cluster · Planner', col: [255, 196, 170], d: .64, arm: 2, off: .14, img: 'img/folio.webp',
    desc: 'A whole academic year in one hyperlinked PDF for e-ink tablets. Build yours in the browser.',
    links: [['Build one', 'https://thescholium.github.io/scholium-folio/'], ['Source', GH + 'scholium-folio']] },
  { name: 'Scholium Plot', kind: 'Cluster · Supernote plugin', col: [150, 210, 255], d: .82, arm: 0, off: -.02, img: 'img/plot.webp',
    desc: 'Draws graphs onto a Supernote page as real pen strokes, from typed or handwritten equations.',
    links: [['Try it', 'https://thescholium.github.io/scholium-plot/'], ['Source', GH + 'scholium-plot']] },
  { name: 'Istari Companion', kind: 'Cluster · Obsidian plugin', col: [214, 170, 214], d: .52, arm: 1, off: -.14, img: 'img/companion.webp',
    desc: 'Moves footnotes into the margin and builds a glossary from your definition callouts.',
    links: [['Source', GH + 'istari-companion']] },
  { name: 'Ephemeris', kind: 'Cluster · Tasks', col: [255, 150, 190], d: .28, arm: 0, off: -.12, img: '',
    desc: 'A task manager that keeps a planned date and a due date, on Mac, iPhone and Supernote, with offline-first sync.',
    links: [['Source', GH + 'ephemeris']] },
  { name: 'Study templates', kind: 'Cluster · Templates', col: [230, 222, 200], d: .92, arm: 1, off: .06, img: 'img/templates.webp',
    desc: 'Openly licensed Supernote pages: the Blurt, the Error Log, the Time Trial, the Exam Plan and more.',
    links: [['Browse', 'https://thescholium.github.io/scholium'], ['Source', GH + 'scholium']] },
];
const EVENTS = [
  { when: 'Until June 2025', kind: 'Education', tint: '#ddbd5e', title: 'South Mecklenburg High School', where: 'Charlotte, NC',
    text: 'Graduated with a 4.65 weighted GPA. Thirteen AP courses, dual-enrolment calculus, linear algebra and calculus-based physics. School nominee for the Morehead-Cain, Levine, Jefferson and Robertson scholarships.' },
  { when: 'High school', kind: 'Research', tint: '#7edecc', title: 'Radiation resistance in Aspergillus niger', where: 'Independent research',
    text: 'Designed and ran experiments that compared everyday strains with extremophile strains, with researchers at UNC Charlotte and Central Piedmont.' },
  { when: 'Nov 2023 – Aug 2025', kind: 'Work', tint: '#a8c4ff', title: 'Barista', where: 'Starbucks, Charlotte',
    text: 'Twenty to twenty-five hours a week through the last two years of school.' },
  { when: 'Summer 2024', kind: 'Teaching', tint: '#ffc4aa', title: 'Camp counsellor and rock climbing instructor', where: 'YMCA Camp Seafarer, Arapahoe, NC',
    text: 'Full time for the summer.' },
  { when: 'Aug 2025 – May 2029', kind: 'Education', tint: '#ddbd5e', title: 'Physics and mathematics', where: 'University of North Carolina at Chapel Hill',
    text: 'Double major. Coursework includes numerical techniques in Python (PHYS 331), linear algebra and proof-based mathematics.' },
  { when: 'Aug 2025 – now', kind: 'Work', tint: '#a8c4ff', title: 'Laboratory prep assistant', where: 'Morehead Chemistry Laboratories',
    text: 'Sixteen to twenty hours a week preparing the teaching laboratories.' },
  { when: 'Jan 2026 – now', kind: 'Teaching', tint: '#ffc4aa', title: 'Teaching assistant and studio lead', where: 'UNC Physics and Astronomy',
    text: 'PHYS 118 and 119. Instruct and mentor 45 students in a collaborative studio.' },
  { when: 'Now', kind: 'Research', tint: '#7edecc', title: 'Undergraduate research assistant', where: 'UNC Fluid Dynamics Lab, Dr. Camassa',
    text: 'A towed cylinder and its vortex street: experimental design, image analysis in Python and MATLAB, and a simulation to compare with the measurements.' },
  { when: 'Fall 2026', kind: 'Research', tint: '#7edecc', title: 'Directed Reading Program', where: 'UNC Mathematics, mentor Josh Mott',
    text: 'Differential geometry toward general relativity, from Lee’s Riemannian Manifolds.' },
  { when: '17 Nov 2026', kind: 'Talk', tint: '#e6a090', title: 'Noether’s theorem for geodesics', where: 'Directed Reading Program presentation',
    text: 'A special case of Noether’s theorem: every symmetry of the metric, a Killing field K, gives a quantity g(K, γ′) that stays constant along every geodesic γ. Energy and angular momentum in general relativity come from this.' },
];

const MOONS = [
  { name: 'Mathematics', kind: 'theory', type: 'ganymede', col: [197, 184, 177], r: 18, fx: .62, fy: .16,
    points: ['Differential geometry: Lee, Riemannian Manifolds (Directed Reading Program)', 'General relativity: Schutz, A First Course in General Relativity', 'Linear algebra, eigenvalue problems, proof-based courses'] },
  { name: 'Python', kind: 'computation', type: 'io', col: [232, 200, 96], r: 14, fx: .8, fy: .3,
    points: ['Numerical methods and simulation (PHYS 331)', 'Image analysis of vortices behind a towed cylinder', 'A vortex-shedding simulation to compare with experiment'] },
  { name: 'MATLAB and data', kind: 'experiment', type: 'europa', col: [239, 228, 204], r: 12, fx: .92, fy: .12,
    points: ['Experimental design and data analysis, UNC Fluid Dynamics Lab', 'Measurements checked against models'] },
  { name: 'Software', kind: 'engineering', type: 'callisto', col: [176, 150, 124], r: 15, fx: .5, fy: .4,
    points: ['TypeScript and React Native: three Supernote plugins', 'Preact web apps, a Cloudflare Worker with Web Push', 'WebGL 2 and GLSL: Klangfiguren solves plate modes live'] },
  { name: 'LaTeX and typesetting', kind: 'craft', type: 'enceladus', col: [154, 206, 208], r: 8, fx: .7, fy: .48,
    points: ['LaTeX for coursework and lab writing', 'An offline TeX renderer inside Mathdown', 'Istari: book typography for Obsidian'] },
  { name: 'Teaching', kind: 'people', type: 'titan', col: [232, 184, 120], r: 12, fx: .88, fy: .5,
    points: ['Teaching assistant and studio lead, PHYS 118 and 119', 'Instructed and mentored 45 students', 'Rock climbing instructor, YMCA Camp Seafarer'] },
  { name: 'Lab practice', kind: 'bench', type: 'mars', col: [208, 86, 58], r: 8, fx: .14, fy: .56,
    points: ['Laboratory prep, Morehead Chemistry Laboratories', 'Independent microbiology research on Aspergillus niger'] },
  { name: 'Writing and design', kind: 'communication', type: 'triton', col: [224, 184, 176], r: 10, fx: .34, fy: .52,
    points: ['Documentation and long-form essays for every project', 'A design system: Istari', 'Science communication'] },
];
/* Scroll script, in screen heights after the scene pins: */
const PH = { gal: 1.0, zoom: 2.1, near: 2.9, sky: 4.0, dive: 4.6, end: 5.3 };
const ARM = 2.0944, WIND = 2.3, SOL = { d: .6, arm: 1, off: .55 };
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const mixc = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const hex = (s) => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
function hash2(x, y) { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function noise(x, y) { const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy); const a = hash2(ix, iy), b = hash2(ix + 1, iy), c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1); return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy; }
/* Jupiter after Juno, the palette of Musubi's Jupiter theme. */
const JZ = [['#f2e8d4', '#efe4cc', '#f0e2c4'], ['#e8d8b8', '#e6d0aa', '#efe4cc'], ['#d8b88e', '#c89a6a', '#e6d0aa'], ['#b8805a', '#c89a6a', '#8a5a3c'], ['#8a5a3c', '#816245', '#5f3f2c', '#b8805a']].map((z) => z.map(hex));
const BANDS = [0, 1, 0, 2, 3, 1, 0, 2, 4, 3, 1, 0, 2, 1, 3, 4, 2, 0];
const LIMB = hex('#978a77');
function jupiter(lon, lat) {
  const warp = (noise(lon * 2.2, lat * 9 + 3) - .5) * .9 + (noise(lon * 7, lat * 30) - .5) * .35;
  const v = lat * 19 + warp * 1.7, band = BANDS[((Math.floor(v + 90)) % BANDS.length + BANDS.length) % BANDS.length], set = JZ[band];
  let c = set[Math.floor(hash2(Math.floor(lon * 30), Math.floor(lat * 90)) * set.length)];
  let dl = ((lon - 1.75) % 6.2832 + 9.4248) % 6.2832 - 3.1416;
  const e = (dl / .13) * (dl / .13) + ((lat - .52) / .032) * ((lat - .52) / .032);
  if (e < .4) c = [168, 64, 42]; else if (e < 1) c = [192, 86, 58]; else if (e < 1.7) c = [232, 176, 144];
  return c;
}
function moonAlbedo(type, u, v) {
  const n = noise(u * 3 + 7, v * 3 + 2);
  switch (type) {
    case 'io': return hash2(Math.floor(u * 9), Math.floor(v * 9)) > .9 ? [138, 90, 60] : n > .62 ? [242, 232, 160] : n < .32 ? [214, 150, 78] : [232, 200, 96];
    case 'europa': { const line = Math.abs(Math.sin(u * 5 + noise(u * 2, v * 2) * 5 + v * 3)); return line < .08 ? [168, 112, 78] : n < .3 ? [216, 200, 170] : [239, 228, 204]; }
    case 'ganymede': return n > .56 ? [197, 184, 177] : n < .3 ? [106, 95, 82] : [151, 138, 119];
    case 'callisto': return hash2(Math.floor(u * 7 + 40), Math.floor(v * 7 + 40)) > .86 ? [210, 198, 188] : n > .6 ? [128, 106, 86] : [95, 76, 60];
    case 'mars': return v < -.78 ? [239, 228, 204] : n < .38 ? [147, 62, 42] : [196, 92, 62];
    case 'titan': return mixc([214, 160, 98], [240, 196, 130], .5 + .5 * Math.sin(v * 4 + n));
    case 'enceladus': return v > .45 && Math.abs(Math.sin(u * 9)) < .14 ? [140, 196, 204] : [236, 240, 238];
    default: return v > .45 ? [242, 230, 222] : Math.abs(Math.sin(u * 3 + v * 9)) < .12 ? [168, 112, 104] : [224, 184, 176];
  }
}
function rocketMap() {
  const px = [], put = (x, y, c) => px.push([x, y, c]);
  const A = '#ebe1c8', B = '#b9ad92', G = '#c4a24d', D = '#2a251d', N = '#6b6355', F = '#8f7639';
  [1, 1, 3, 3, 3, 5, 5].forEach((wd, y) => { for (let i = 0; i < wd; i++) put(6 - (wd >> 1) + i, y, i > wd / 2 ? B : A); });
  for (let y = 7; y < 46; y++) {
    const wide = y >= 24, x0 = wide ? 3 : 4, x1 = wide ? 9 : 8;
    for (let x = x0; x <= x1; x++) {
      let c = x > 6 ? B : A;
      if (y === 8 || y === 23 || y === 36) c = G;
      if (y === 22 || (y === 24 && (x === 3 || x === 9))) c = D;
      if (y >= 11 && y <= 13 && x === 6) c = D;
      if (y >= 27 && y <= 33 && x === 5 && y % 2) c = D;
      put(x, y, c);
    }
  }
  for (let y = 37; y < 46; y++) { const ext = Math.min(2, ((y - 37) >> 2) + 1); for (let e = 1; e <= ext; e++) { put(3 - e, y, F); put(9 + e, y, F); } }
  for (let y = 46; y < 48; y++) for (let x = 4; x <= 8; x++) put(x, y, D);
  [[5, 7], [4, 8], [4, 8]].forEach(([a, b], k) => { for (let x = a; x <= b; x++) put(x, 48 + k, x === a || x === b ? '#4a443a' : N); });
  return px;
}


const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

class App {
  constructor() {
    this.state = { sel: null, pinned: false, cx: 0, cy: 0, cw: 1200, moon: null, mPinned: false, mx: 0, my: 0, mw: 1200 };
    const r = rng(42), cols = [[170, 150, 255], [120, 170, 255], [255, 150, 200], [255, 222, 190], [235, 225, 200]];
    this.gas = [];
    for (let i = 0; i < 2200; i++) { const d = .05 + .95 * Math.pow(r(), .8); this.gas.push({ d, arm: i % 3, gs: (r() + r() + r() - 1.5) * .55, c: cols[i % 5 === 4 ? 3 : Math.floor(r() * 3)], a: .1 + .32 * r(), k: r() }); }
    this.field = []; for (let i = 0; i < 260; i++) this.field.push({ x: r(), y: r(), a: .15 + .5 * r(), ph: r() * 6.28, big: r() < .06 });
    this.haze = []; for (let i = 0; i < 26; i++) this.haze.push({ d: .18 + .78 * r(), arm: i % 3, j: (r() - .5) * .4, c: r() < .5 ? [255, 110, 170] : [70, 206, 200], s: .05 + .08 * r() });
    this.warp = []; for (let i = 0; i < 220; i++) this.warp.push({ a: r() * 6.283, z: r(), c: cols[Math.floor(r() * 5)] });
    this.rmap = rocketMap();
    this.hits = []; this.mhits = []; this.pp = 0; this.seen = {};
    this.reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    Object.assign(this, { cv: $('scene'), track: $('galaxy'), pin: $('pin'), galUI: $('gal-ui'), galLegend: $('gal-legend'), skyUI: $('sky-ui'), coreUI: $('core-ui'),
      history: $('history'), timeline: $('timeline'), spine: $('spine'), paint: $('paint'), rocket: $('rocket'), rcv: $('rocket-cv'), topCv: $('top-cv'), botCv: $('bot-cv'),
      projCard: $('proj-card'), moonCard: $('moon-card') });
    this.build();
    this.cv.addEventListener('mousemove', (e) => this.pointer(e, false));
    this.cv.addEventListener('click', (e) => this.pointer(e, true));
    this.track.addEventListener('mouseleave', () => { const st = this.state; if ((st.sel !== null && !st.pinned) || (st.moon !== null && !st.mPinned)) this.setState({ sel: st.pinned ? st.sel : null, moon: st.mPinned ? st.moon : null }); });
    const loop = (ms) => { const t = ms / 1000; this.drawCliffs(this.topCv, 'topSc', 3, .62, t); this.scene(t); this.drawRocket(t); this.drawCliffs(this.botCv, 'botSc', 11, .6, t); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
  build() {
    const chip = (list, i, name, tint, round, kind) => {
      const b = document.createElement('button'); b.className = 'chip'; b.type = 'button';
      b.innerHTML = '<i aria-hidden="true" style="width:' + (round ? 8 : 7) + 'px;height:' + (round ? 8 : 7) + 'px;' + (round ? 'border-radius:50%;' : '') + 'background:' + tint + '"></i>' + esc(name);
      const pick = (pin) => kind === 'moon' ? this.chooseMoon(i, pin) : this.choose(i, pin);
      b.addEventListener('mouseenter', () => pick(false)); b.addEventListener('focus', () => pick(false)); b.addEventListener('click', () => pick(true));
      b.dataset.kind = kind; b.dataset.i = i; list.appendChild(b);
    };
    PROJECTS.forEach((p, i) => chip($(p.nova ? 'novae' : 'clusters'), i, p.name, rgba(p.col, 1), false, 'proj'));
    MOONS.forEach((m, i) => chip($('moon-chips'), i, m.name, rgba(m.col, 1), true, 'moon'));
    $('timeline').insertAdjacentHTML('beforeend', EVENTS.map((e, i) => '<article class="ev ' + (i % 2 ? 'r' : 'l') + '"><i class="node" data-node="1" aria-hidden="true"></i>' +
      '<span class="px" style="color:' + e.tint + '">' + esc(e.when) + ' · ' + esc(e.kind) + '</span><h3>' + esc(e.title) + '</h3>' +
      '<span class="sc where">' + esc(e.where) + '</span><p>' + esc(e.text) + '</p></article>').join(''));
  }
  setState(patch) { Object.assign(this.state, patch); this.render(); }
  frameView() { return false; }
  stickyH() { return this.pin.offsetHeight || window.innerHeight || 900; }
  onScreen(el) { if (!el) return false; const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < (window.innerHeight || 900); }
  scrolled() { return clamp(-this.track.getBoundingClientRect().top / this.stickyH(), 0, PH.end); }
  choose(i, pin) { const h = this.hits.find((x) => x.i === i), cw = this.cv ? this.cv.clientWidth : 1200; this.setState({ sel: i, pinned: pin || (this.state.pinned && this.state.sel === i), cx: h ? h.x : cw / 2, cy: h ? h.y : 200, cw }); }
  chooseMoon(i, pin) { const h = this.mhits.find((x) => x.i === i), mw = this.cv ? this.cv.clientWidth : 1200; this.setState({ moon: i, mPinned: pin || (this.state.mPinned && this.state.moon === i), mx: h ? h.x : mw / 2, my: h ? h.y : 160, mw }); }
  pointer(e, tap) {
    if (!this.cv) return;
    const r = this.cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top, moons = this.mhits.length > 0, list = moons ? this.mhits : this.hits;
    let best = null, bd = 1e9; for (const h of list) { const d = Math.hypot(h.x - mx, h.y - my) - (h.rad || 0); if (d < bd) { bd = d; best = h; } }
    const near = moons ? (tap ? 30 : 16) : (tap ? 44 : 30), far = moons ? 60 : 70;
    if (moons) {
      if (best && bd < near) { if (this.state.moon !== best.i || tap) this.setState({ moon: best.i, mPinned: tap, mx: best.x, my: best.y, mw: r.width }); }
      else if ((tap || bd > far) && this.state.moon !== null && (tap || !this.state.mPinned)) this.setState({ moon: null, mPinned: false });
    } else {
      if (best && bd < near) { if (this.state.sel !== best.i || tap) this.setState({ sel: best.i, pinned: tap, cx: best.x, cy: best.y, cw: r.width }); }
      else if ((tap || bd > far) && this.state.sel !== null && (tap || !this.state.pinned)) this.setState({ sel: null, pinned: false });
    }
  }
  /* ---------- galaxy ---------- */
  galaxy(g, w, h, t, e, zoom, focus, alpha) {
    const wide = w > 420, cx = w / 2, cy = h * (wide ? .55 : .4), tilt = wide ? .52 : .7;
    const Rg = Math.min(w * (wide ? .42 : .48), h * .42 / tilt) * (.5 + .5 * e);
    const rot = (this.reduced ? 0 : t * .006) + (1 - e) * 2.2, wind = WIND * (.15 + .85 * e), spread = 1 + 2.4 * (1 - e);
    const ang = (arm, d, j) => arm * ARM + wind * Math.log(d / .05) + j;
    const raw = (d, th) => [Math.cos(th + rot) * d * Rg, Math.sin(th + rot) * d * Rg * tilt];
    const sol = raw(SOL.d, ang(SOL.arm, SOL.d, SOL.off)), fx = sol[0] * focus, fy = sol[1] * focus, ox = (w / 2 - cx) * focus, oy = (h * .45 - cy) * focus;
    const P = (d, th) => { const q = raw(d, th); return { x: cx + ox + (q[0] - fx) * zoom, y: cy + oy + (q[1] - fy) * zoom }; };
    g.globalCompositeOperation = 'lighter'; g.globalAlpha = alpha;
    g.save(); g.translate(cx + ox - fx * zoom, cy + oy - fy * zoom); g.scale(zoom, zoom * tilt);
    const core = g.createRadialGradient(0, 0, 0, 0, 0, Rg * .34);
    core.addColorStop(0, rgba([255, 228, 186], .55 * e)); core.addColorStop(.35, rgba([255, 190, 140], .16 * e)); core.addColorStop(1, 'rgba(255,170,120,0)');
    g.fillStyle = core; g.beginPath(); g.arc(0, 0, Rg * .34, 0, 7); g.fill(); g.restore();
    for (const z of this.haze) {
      const q = P(z.d, ang(z.arm, z.d, z.j * spread)), rr = z.s * Rg * zoom; if (q.x < -rr || q.x > w + rr || q.y < -rr || q.y > h + rr) continue;
      const gr = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, rr); gr.addColorStop(0, rgba(z.c, .1 * (.4 + .6 * e))); gr.addColorStop(1, rgba(z.c, 0));
      g.fillStyle = gr; g.fillRect(q.x - rr, q.y - rr, rr * 2, rr * 2);
    }
    const shown = .25 + .9 * e, sz = zoom > 6 ? 2 : 1;
    for (const q of this.gas) {
      if (q.k > shown) continue; const s = P(q.d, ang(q.arm, q.d, q.gs * (.45 + q.d * .5) * spread));
      if (s.x < 0 || s.x > w || s.y < 0 || s.y > h) continue;
      g.fillStyle = rgba(q.c, q.a); g.fillRect(Math.round(s.x), Math.round(s.y), sz, sz);
    }
    g.globalAlpha = 1;
    return { P, ang, Rg };
  }
  projects(g, w, h, t, e, alpha, zoom, focus, live) {
    const { P, ang, Rg } = this.galaxy(g, w, h, t, e, zoom, focus, alpha);
    const hits = [], u = Math.max(3, Rg * .045);
    g.globalCompositeOperation = 'lighter';
    PROJECTS.forEach((pr, i) => {
      const vis = clamp((e - .72 - i * .012) / .16, 0, 1) * alpha; if (vis <= 0) return;
      if (!this.seen[i]) this.seen[i] = t;
      const q = P(pr.d, ang(pr.arm, pr.d, pr.off)), x = Math.round(q.x), y = Math.round(q.y), on = live && this.state.sel === i;
      if (x < -40 || x > w + 40 || y < -40 || y > h + 40) return;
      if (pr.nova) {
        const fl = this.reduced ? 1 : clamp(.62 + .22 * Math.sin(t * 7.3 + i * 2.1) + .16 * Math.sin(t * 13.1 + i) + (Math.sin(t * 2.9 + i * 5) > .93 ? .5 : 0), .35, 1.4);
        const z = (on ? 7 : 5.6) * vis;
        const gl = g.createRadialGradient(x, y, 0, x, y, z * 3.4 + 1); gl.addColorStop(0, rgba(pr.col, .5 * fl * vis)); gl.addColorStop(.4, rgba(pr.col, .14 * fl * vis)); gl.addColorStop(1, rgba(pr.col, 0));
        g.fillStyle = gl; g.fillRect(x - z * 3.4, y - z * 3.4, z * 6.8, z * 6.8);
        g.fillStyle = rgba(pr.col, vis); g.fillRect(x - 1, y - 1, 3, 3); g.fillStyle = rgba([255, 255, 245], .9 * vis * Math.min(1, fl)); g.fillRect(x, y, 1, 1);
        const L = z * 3.6 * fl;
        for (let j = 2; j < L; j++) { const al = .85 * vis * Math.min(1, fl) * (1 - j / L); g.fillStyle = rgba(pr.col, al); g.fillRect(x + j, y, 1, 1); g.fillRect(x - j, y, 1, 1); g.fillRect(x, y + j, 1, 1); g.fillRect(x, y - j, 1, 1); }
        for (let j = 1; j < L * .38; j++) { const al = .5 * vis * (1 - j / (L * .38)); g.fillStyle = rgba(pr.col, al); g.fillRect(x + j, y + j, 1, 1); g.fillRect(x - j, y - j, 1, 1); g.fillRect(x + j, y - j, 1, 1); g.fillRect(x - j, y + j, 1, 1); }
      } else {
        const tw = this.reduced ? 1 : .8 + .2 * Math.sin(t * (1.2 + i * .23) + i), rr = rng(i * 97 + 5);
        g.fillStyle = rgba(pr.col, .1 * vis); g.beginPath(); g.arc(x, y, u * 1.15, 0, 7); g.fill();
        for (let n = 0; n < 28; n++) { const a = rr() * 6.283, d = u * .95 * Math.sqrt(rr()) * (rr() < .5 ? .5 : 1); g.fillStyle = rgba(pr.col, (.45 + .45 * rr()) * vis * tw); g.fillRect(Math.round(x + Math.cos(a) * d), Math.round(y + Math.sin(a) * d), 1, 1); }
      }
      const age = t - this.seen[i];
      if (age < 2.4 && !this.reduced) { const k = age / 2.4; g.strokeStyle = rgba(pr.col, .7 * (1 - k) * vis); g.lineWidth = .8; g.beginPath(); g.arc(x, y, 2 + k * 16, 0, 7); g.stroke(); }
      const pulse = this.reduced ? .5 : (t * .45 + i * .37) % 1;
      g.strokeStyle = rgba(pr.col, (on ? .8 : .28) * (1 - pulse) * vis); g.lineWidth = .6; g.beginPath(); g.arc(x, y, (pr.nova ? 9 : u * 1.4) + pulse * 6, 0, 7); g.stroke();
      if (on) { g.fillStyle = rgba(pr.col, .9); const bb = Math.round(u * 1.8) + 5; for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { g.fillRect(x + sx * bb - (sx > 0 ? 2 : 0), y + sy * bb, 3, 1); g.fillRect(x + sx * bb, y + sy * bb - (sy > 0 ? 2 : 0), 1, 3); } }
      hits.push({ i, x: x * 2, y: y * 2 });
    });
    g.globalCompositeOperation = 'source-over';
    return hits;
  }
  /* ---------- pixel buffers: sky, gas giant, moons, interior ---------- */
  buffer(g, w, h) {
    if (!this.img || this.img.width !== w || this.img.height !== h) this.img = g.createImageData(w, h);
    return this.img;
  }
  sky(d, w, h, t, twinkle) {
    d.fill(0); for (let i = 3; i < d.length; i += 4) { d[i - 3] = 8; d[i - 2] = 7; d[i - 1] = 11; d[i] = 255; }
    for (const s of this.field) { const x = Math.round(s.x * (w - 1)), y = Math.round(s.y * (h - 1)), tw = twinkle && !this.reduced ? .55 + .45 * Math.sin(t * 1.1 + s.ph) : 1, v = 60 + 180 * s.a * tw, o = (y * w + x) * 4; d[o] = v; d[o + 1] = v * .96; d[o + 2] = v * .88; }
  }
  planet(d, w, h, cx, cy, R, rot) {
    const bs = R > 160 ? 3 : R > 50 ? 2 : 1, Lx = -.5, Ly = -.55, Lz = .67;
    const x0 = Math.max(0, Math.floor(cx - R)), x1 = Math.min(w, Math.ceil(cx + R)), y0 = Math.max(0, Math.floor(cy - R)), y1 = Math.min(h, Math.ceil(cy + R));
    for (let by = y0 - (y0 % bs); by < y1; by += bs) for (let bx = x0 - (x0 % bs); bx < x1; bx += bs) {
      const px = (bx + bs / 2 - cx) / R, py = (by + bs / 2 - cy) / R, r2 = px * px + py * py; if (r2 >= 1) continue;
      const z = Math.sqrt(1 - r2);
      /* The pole leans away, just behind the top limb, so the belts curve along the horizon. */
      const slat = py * -.85 + z * -.52, lon = Math.atan2(py * -.52 + z * .85, px) + rot;
      let c = jupiter(lon, slat);
      let k = clamp(.55 + .6 * (px * Lx + py * Ly + z * Lz), .22, 1);
      k = Math.round(k * 8) / 8;
      c = [c[0] * k, c[1] * k, c[2] * k];
      if (z < .22) c = mixc(c, LIMB, (1 - z / .22) * .75);
      for (let yy = by; yy < Math.min(h, by + bs); yy++) for (let xx = bx; xx < Math.min(w, bx + bs); xx++) { if (xx < 0 || yy < 0) continue; const o = (yy * w + xx) * 4; d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; }
    }
  }
  moons(d, w, h, t, alpha, horizonAt) {
    const out = [], sc = Math.min(1.35, Math.max(.6, w / 720));
    MOONS.forEach((m, i) => {
      const R = Math.round(m.r * sc), bob = this.reduced ? 0 : Math.sin(t * .25 + i * 1.7) * 1.5;
      const mx = Math.round(m.fx * w + (this.reduced ? 0 : Math.sin(t * .04 + i) * 5)), my = Math.round(Math.min(m.fy * h, horizonAt(m.fx * w) - R - 10) + bob);
      const spin = this.reduced ? 0 : t * .05;
      for (let yy = -R; yy <= R; yy++) for (let xx = -R; xx <= R; xx++) {
        const d2 = xx * xx + yy * yy; if (d2 > R * R) continue;
        const X = mx + xx, Y = my + yy; if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
        const nz = Math.sqrt(R * R - d2) / R, nx = xx / R, ny = yy / R;
        let c = moonAlbedo(m.type, Math.atan2(nx, nz) + spin + i, ny);
        let k = clamp(.12 + .95 * (nx * -.62 + ny * -.4 + nz * .67), .08, 1.05);
        k = Math.floor(k * 5 + BAYER[((Y) & 3) * 4 + ((X) & 3)] / 16) / 5;
        if (nz < .25) k *= .7 + .3 * nz / .25;
        const o = (Y * w + X) * 4;
        d[o] = mix(d[o], c[0] * k, alpha); d[o + 1] = mix(d[o + 1], c[1] * k, alpha); d[o + 2] = mix(d[o + 2], c[2] * k, alpha);
      }
      out.push({ i, x: mx, y: my, R });
    });
    return out;
  }
  interior(d, w, h, t) {
    const bs = 3;
    for (let by = 0; by < h; by += bs) {
      const yW = (by + bs / 2 - h * .5) / h + this.depth;
      for (let bx = 0; bx < w; bx += bs) {
        const n = noise(bx * .03, yW * 8 + 3), ragged = (n - .5) * .08;
        if (yW < ragged || yW > 1 + ragged) continue;
        const vein = noise(bx * .012 + 5, yW * 14) > .72 ? .72 : 1, c = mixc([58, 36, 24], [34, 21, 14], n) ;
        const k = Math.floor((.8 + .2 * n) * vein * 5 + BAYER[((by / bs) & 3) * 4 + ((bx / bs) & 3)] / 16) / 5;
        for (let yy = by; yy < Math.min(h, by + bs); yy++) for (let xx = bx; xx < Math.min(w, bx + bs); xx++) { const o = (yy * w + xx) * 4; d[o] = c[0] * k; d[o + 1] = c[1] * k; d[o + 2] = c[2] * k; }
      }
    }
  }
  puff(g, x, y, r, a, seed) {
    const q = 3, cx = Math.round(x / q) * q, cy = Math.round(y / q) * q, R = Math.ceil(r / q) * q;
    for (let yy = -R; yy <= R; yy += q) for (let xx = -R; xx <= R; xx += q) {
      const d2 = (xx * xx + yy * yy) / (r * r); if (d2 > 1) continue;
      const sh = d2 < .35 && yy < 0 ? [244, 236, 220] : d2 < .7 ? [214, 204, 188] : [168, 158, 144];
      if (hash2(xx + seed * 31, yy + Math.floor(a * 40)) > .85 && d2 > .6) continue;
      g.fillStyle = rgba(sh, a); g.fillRect(cx + xx, cy + yy, q, q);
    }
  }
  /* ---------- cosmic cliffs (top and bottom of the page) ---------- */
  cliffs(w, h, seed, ridge) {
    const img = new ImageData(w, h), d = img.data, ry = new Float32Array(w);
    const fbm = (x, y) => .5 * noise(x, y) + .27 * noise(x * 2.1, y * 2.1) + .15 * noise(x * 4.3, y * 4.3) + .08 * noise(x * 8.7, y * 8.7);
    for (let x = 0; x < w; x++) { const u = x / w * 720; ry[x] = h * ridge + h * (.3 * (noise(u * .006 + seed, seed) - .5) + .12 * (noise(u * .022 + seed * 3, 1) - .5) + .04 * (noise(u * .09, seed) - .5)); }
    const RAMP = [[10, 5, 4], [36, 14, 7], [84, 34, 14], [140, 64, 26], [192, 104, 46], [228, 152, 84], [244, 200, 138]];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const o = (y * w + x) * 4, dy = y - ry[x], b = BAYER[(y & 3) * 4 + (x & 3)] / 16;
      let c;
      if (dy < 0) {
        const tY = y / Math.max(1, ry[x]);
        c = mixc([8, 7, 11], [12, 30, 82], sm(0, .55, tY)); c = mixc(c, [44, 98, 186], sm(.45, 1, tY) * .9);
        const neb = fbm(x * .018 + seed, y * .028 + seed);
        c = mixc(c, [80, 150, 226], clamp((neb - .48) * 1.6, 0, 1) * .5 * tY);
        if (dy > -h * .05) c = mixc(c, [170, 186, 226], (1 + dy / (h * .05)) * .4);
        const k = Math.floor((1 + (b - .5) * .12) * 12) / 12; c = [c[0] * k, c[1] * k, c[2] * k];
        const st = hash2(x + seed * 101, y + seed * 7); if (st > .994) { const v = 150 + (st - .994) * 17000; c = [Math.min(255, v * .9), Math.min(255, v * .95), Math.min(255, v)]; }
      } else {
        const depth = dy / Math.max(1, h - ry[x]), warp = (noise(x * .012, y * .012 + seed) - .5) * 3;
        let v = fbm(x * .03 + warp, y * .045 + seed) * 1.3 - depth * .75 + (dy < h * .035 ? .4 * (1 - dy / (h * .035)) : 0) - .12;
        const idx = clamp(Math.floor(v * 7 + b), 0, 6); c = RAMP[idx];
        c = mixc(c, [8, 7, 11], sm(.6, 1, depth));
        if (hash2(x + seed * 53, y + seed * 3) > .9975) c = [255, 226, 180];
      }
      d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255;
    }
    const r = rng(seed * 977), stars = [];
    for (let k = 0; k < 11; k++) { const x = r() * w, y = r() * h * (k < 8 ? ridge * .95 : 1); stars.push({ x: Math.round(x), y: Math.round(y), L: 5 + r() * (k < 3 ? 22 : 11), c: r() < .5 ? [220, 230, 255] : [255, 236, 210], ph: r() * 6.28 }); }
    return { img, stars };
  }
  drawCliffs(cv, key, seed, ridge, t) {
    if (!cv || !this.onScreen(cv)) return;
    const W = cv.clientWidth, H = cv.clientHeight; if (W < 20 || H < 20) return;
    const w = Math.round(W / 3), h = Math.round(H / 3);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const k = w + 'x' + h; if (!this[key] || this[key].k !== k) this[key] = Object.assign(this.cliffs(w, h, seed, ridge), { k });
    const g = cv.getContext('2d'), sc = this[key]; g.putImageData(sc.img, 0, 0);
    for (const st of sc.stars) {
      const tw = this.reduced ? 1 : .7 + .3 * Math.sin(t * 1.6 + st.ph), L = st.L * tw;
      g.fillStyle = rgba([255, 255, 255], .95); g.fillRect(st.x, st.y, 1, 1);
      for (const [dx, dy, f] of [[0, 1, 1], [0, -1, 1], [.866, .5, .8], [-.866, .5, .8], [.866, -.5, .8], [-.866, -.5, .8], [1, 0, .35], [-1, 0, .35]]) {
        for (let j = 1; j < L * f; j++) { g.fillStyle = rgba(st.c, .85 * (1 - j / (L * f))); g.fillRect(Math.round(st.x + dx * j), Math.round(st.y + dy * j), 1, 1); }
      }
    }
  }
  /* ---------- the one scene ---------- */
  scene(t) {
    const cv = this.cv; if (!cv || !this.onScreen(this.track)) return;
    const W = cv.clientWidth, H = cv.clientHeight; if (W < 20 || H < 20) return;
    const w = Math.round(W / 2), h = Math.round(H / 2); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const g = cv.getContext('2d'), s = this.scrolled();
    let enter = 1;
    if (!this.frameView() && this.track) { const vh = window.innerHeight || H, top = this.track.getBoundingClientRect().top; enter = clamp((vh - top) / (vh * .9), 0, 1); }
    this.pp += (enter - this.pp) * (this.reduced ? 1 : .06);
    const e = 1 - Math.pow(1 - this.pp, 3);
    const zl = sm(PH.gal, PH.zoom, s), near = sm(PH.zoom - .15, PH.near, s), dive = clamp((s - PH.sky) / (PH.dive - PH.sky), 0, 1), launch = clamp((s - PH.dive) / (PH.end - PH.dive), 0, 1);
    const liveGal = s < PH.gal + .05, liveSky = s > PH.near - .05 && s < PH.sky + .05;
    let hits = [], mh = [];
    if (s < PH.zoom - .1) {
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = '#08070b'; g.fillRect(0, 0, w, h);
      g.globalCompositeOperation = 'lighter';
      for (const st of this.field) { const tw = this.reduced ? 1 : .6 + .4 * Math.sin(t * 1.3 + st.ph); g.fillStyle = rgba([235, 225, 205], st.a * tw * (.3 + .7 * e)); g.fillRect(Math.round(st.x * w), Math.round(st.y * h), st.big ? 2 : 1, st.big ? 2 : 1); }
      const zoom = Math.exp(Math.log(140) * zl * zl), alpha = 1 - sm(.55, .95, zl);
      hits = this.projects(g, w, h, t, e, alpha, zoom, sm(0, .5, zl), liveGal);
      const warp = sm(.35, .7, zl);
      if (warp > 0) { g.globalCompositeOperation = 'lighter'; for (const st of this.warp) { const z = (st.z + t * .35 * (1 + warp * 3)) % 1, r1 = Math.pow(z, 3) * w * .9, r0 = r1 * (1 - .25 * warp); g.strokeStyle = rgba(st.c, .55 * warp * z); g.lineWidth = 1; g.beginPath(); g.moveTo(w / 2 + Math.cos(st.a) * r0, h * .45 + Math.sin(st.a) * r0); g.lineTo(w / 2 + Math.cos(st.a) * r1, h * .45 + Math.sin(st.a) * r1); g.stroke(); } g.globalCompositeOperation = 'source-over'; }
    } else {
      const img = this.buffer(g, w, h), d = img.data, rot = (this.reduced ? 0 : t * .015);
      this.sky(d, w, h, t, true);
      if (dive < .2) {
        const R = mix(4, w * 1.15, Math.pow(near, 2.6)), top = mix(h * .62, -h * .4, sm(0, .2, dive));
        const cx = w * mix(.6, .5, near), cy = mix(h * .45, top + R, sm(.3, 1, near));
        const limbY = (x) => { const dx = x - cx; return Math.abs(dx) < R ? cy - Math.sqrt(R * R - dx * dx) : h * 2; };
        this.planet(d, w, h, cx, cy, R, rot);
        const ma = sm(PH.near - .35, PH.near, s) * (1 - sm(0, .12, dive));
        if (ma > 0) mh = this.moons(d, w, h, t, ma, limbY);
      } else {
        this.depth = dive < 1 ? mix(.5, 1.3, (dive - .2) / .8) : 1.3 + sm(.3, 1, launch) * .55;
        const ia = sm(.16, .24, dive);
        if (ia < 1) { const R = w * 1.15; this.planet(d, w, h, w * .5, -h * .4 + R, R, rot); }
        this.interior(d, w, h, t);
      }
      g.putImageData(img, 0, 0);
      g.globalCompositeOperation = 'lighter';
      const sunA = sm(PH.zoom - .4, PH.zoom, s) * (1 - sm(PH.near - .2, PH.near + .3, s));
      if (sunA > 0) { const sx = w * .2, sy = h * .22, hr = h * .16; const halo = g.createRadialGradient(sx, sy, 0, sx, sy, hr); halo.addColorStop(0, rgba([255, 226, 170], .7 * sunA)); halo.addColorStop(1, 'rgba(255,170,120,0)'); g.fillStyle = halo; g.fillRect(sx - hr, sy - hr, hr * 2, hr * 2); }
      if (mh.length) for (const m of mh) { const on = this.state.moon === m.i && liveSky, pulse = this.reduced ? .5 : (t * .5 + m.i * .3) % 1; g.strokeStyle = rgba(MOONS[m.i].col, (on ? .95 : liveSky ? .3 : 0) * (1 - pulse)); g.lineWidth = .7; g.beginPath(); g.arc(m.x, m.y, m.R + 3 + pulse * 5, 0, 7); g.stroke(); }
      g.globalCompositeOperation = 'source-over';
      if (dive >= .2) {
        const deck = (1 - this.depth) * h + h * .5;
        if (deck < h) {
          const rx = this.rocketX != null ? this.rocketX / 2 : w / 2;
          g.fillStyle = '#4a3828'; g.fillRect(Math.round(rx) - 16, Math.round(deck) - 2, 32, 4); g.fillRect(Math.round(rx) - 16, Math.round(deck), 2, 18); g.fillRect(Math.round(rx) + 14, Math.round(deck), 2, 18);
          g.fillStyle = '#6b5a46'; for (let k = 0; k < 6; k++) g.fillRect(Math.round(rx) - 15 + k * 6, Math.round(deck) - 6, 2, 4);
          const ign = sm(.0, .3, launch) * (dive >= 1 ? 1 : 0);
          if (ign > 0) for (let k = 0; k < 26; k++) { const r = rng(k * 7 + 1), spreadX = (r() - .5) * w * .8 * ign, life = (t * .3 + r()) % 1; this.puff(g, rx + spreadX * life, deck + 10 + r() * 10 + life * 8, 4 + life * 18 * ign, .2 * (1 - life) * ign, k); }
        }
        this.groundY = deck * 2 + cv.getBoundingClientRect().top;
      }
    }
    this.hits = liveGal ? hits : [];
    this.mhits = liveSky ? mh.map((m) => ({ i: m.i, x: m.x * 2, y: m.y * 2, rad: m.R * 2 })) : [];
    this.phase = { s, dive, launch };
    const gal = 1 - sm(PH.gal, PH.gal + .25, s);
    if (this.galUI) { this.galUI.style.opacity = gal; this.galUI.style.visibility = gal > .02 ? 'visible' : 'hidden'; }
    if (this.galLegend) this.galLegend.style.pointerEvents = gal > .5 ? 'auto' : 'none';
    const sk = sm(PH.near - .25, PH.near, s) * (1 - sm(PH.sky - .05, PH.sky + .15, s));
    if (this.skyUI) { this.skyUI.style.opacity = sk; this.skyUI.style.pointerEvents = sk > .5 ? 'auto' : 'none'; }
    if (this.coreUI) this.coreUI.style.opacity = sm(.3, .4, dive) * (1 - sm(.75, .85, dive));
    if (!liveGal && this.state.sel !== null) this.setState({ sel: null, pinned: false });
    if (!liveSky && this.state.moon !== null) this.setState({ moon: null, mPinned: false });
  }
  /* ---------- the rocket and its trail ---------- */
  drawRocket(t) {
    const el = this.rocket, rc = this.rcv; if (!el || !rc) return;
    const vh = window.innerHeight || 900, spineR = this.spine ? this.spine.getBoundingClientRect() : null;
    this.rocketX = spineR ? spineR.left + 1 : (window.innerWidth || 1200) / 2;
    if (this.frameView()) {
      el.style.opacity = 0;
      if (this.paint && spineR) this.paint.style.height = spineR.height + 'px';
      if (this.timeline) this.timeline.querySelectorAll('[data-node]').forEach((n) => n.classList.add('lit'));
      return;
    }
    const ph = this.phase || { s: this.scrolled(), dive: 0, launch: 0 }, target = vh * .3, trackR = this.track ? this.track.getBoundingClientRect() : null, histR = this.history ? this.history.getBoundingClientRect() : null;
    let engineY = -1e4, vis = 0, lit = false, shake = 0;
    if (ph.dive > .85 && trackR && trackR.bottom > 0) {
      const attached = (this.groundY || 0) + 10, fly = sm(.3, 1, ph.launch);
      engineY = mix(attached, target, fly * fly); vis = sm(.85, .92, ph.dive); lit = ph.launch > .02; shake = ph.launch > 0 && ph.launch < .4 ? 1 : 0;
      if (ph.launch >= 1) engineY = target;
    }
    if (histR && histR.top < vh && (ph.launch >= 1 || (trackR && trackR.bottom <= vh))) { engineY = Math.min(target, histR.bottom - 420); vis = 1; lit = true; shake = 0; }
    el.style.opacity = vis;
    const jx = shake && !this.reduced ? Math.round(Math.sin(t * 60) * 1.5) : 0;
    el.style.transform = 'translate(' + Math.round(this.rocketX - 42 + jx) + 'px,' + Math.round(engineY - 160) + 'px)';
    const g = rc.getContext('2d'); g.clearRect(0, 0, 21, 91);
    if (lit) {
      const r = rng(Math.floor(t * 24)), len = 30 + Math.floor(r() * 9);
      for (let k = 0; k < len; k++) { const y = 39 - k, wd = Math.max(1, Math.round(1 + k * .12 + r() * 1.5)), heat = k / len, col = heat < .2 ? [255, 250, 230] : heat < .45 ? [255, 214, 140] : heat < .75 ? [214, 110, 60] : [140, 130, 120], a = heat < .75 ? .95 : .5 * (1 - heat); for (let x = -wd; x <= wd; x++) if (r() > heat * .55) { g.fillStyle = rgba(col, a); g.fillRect(10 + x, y, 1, 1); } }
    }
    for (const [x, y, c] of this.rmap) { g.fillStyle = c; g.fillRect(x + 4, 40 + (50 - y), 1, 1); }
    if (this.paint && spineR) this.paint.style.height = clamp(engineY - spineR.top, 0, spineR.height) + 'px';
    if (this.timeline) this.timeline.querySelectorAll('[data-node]').forEach((n) => { const rr = n.getBoundingClientRect(); n.classList.toggle('lit', rr.top + 6 < engineY); });
  }
  render() {
    const sh = this.stickyH(), cardW = 330, st = this.state;
    const pc = this.projCard, mc = this.moonCard;
    if (st.sel === null) pc.hidden = true; else {
      const p = PROJECTS[st.sel], cw = st.cw || 1200;
      let left = st.cx + 34; if (left + cardW > cw - 16) left = st.cx - 34 - cardW; left = clamp(left, 16, Math.max(16, cw - cardW - 16));
      pc.style.left = Math.round(left) + 'px'; pc.style.top = Math.round(clamp(st.cy - 140, 12, Math.max(12, sh - 440))) + 'px';
      pc.setAttribute('aria-label', p.name);
      pc.querySelector('.kind').textContent = p.kind; pc.querySelector('.kind').style.color = rgba(p.col, 1);
      const img = pc.querySelector('img'); if (p.img) { img.src = p.img; img.hidden = false; } else img.hidden = true;
      pc.querySelector('h3').textContent = p.name; pc.querySelector('p').textContent = p.desc;
      pc.querySelector('.links').innerHTML = p.links.map(([l, h]) => '<a href="' + esc(h) + '">' + esc(l) + '</a>').join('');
      pc.hidden = false;
    }
    if (st.moon === null) mc.hidden = true; else {
      const m = MOONS[st.moon], mw = st.mw || 1200;
      let ml = st.mx + 40; if (ml + cardW > mw - 16) ml = st.mx - 40 - cardW; ml = clamp(ml, 16, Math.max(16, mw - cardW - 16));
      mc.style.left = Math.round(ml) + 'px'; mc.style.top = Math.round(clamp(st.my - 60, 12, Math.max(12, sh - 360))) + 'px';
      mc.setAttribute('aria-label', m.name);
      mc.querySelector('.kind').textContent = 'Moon · ' + m.kind; mc.querySelector('.kind').style.color = rgba(m.col, 1);
      mc.querySelector('h3').textContent = m.name; mc.querySelector('ul').innerHTML = m.points.map((q) => '<li>' + esc(q) + '</li>').join('');
      mc.hidden = false;
    }
    document.querySelectorAll('.chip').forEach((b) => b.classList.toggle('on', +b.dataset.i === (b.dataset.kind === 'moon' ? st.moon : st.sel)));
  }
}

const app = new App();
document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => app.setState(b.dataset.close === 'moon' ? { moon: null, mPinned: false } : { sel: null, pinned: false })));
