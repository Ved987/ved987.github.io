const { animate, stagger } = anime;
const $ = s => document.querySelector(s);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const chips = (a, c = '') => `<div class="chips ${c}">${a.map(x => `<b>${x}</b>`).join('')}</div>`;

/* ================= content (edit here) ================= */
// [placeholder] texts are temporary; replace each d with your real details.
const EX = [
  { n: 'MFA', d: 'Rolled out multi-factor authentication across the organization to increase accountability and reduce insider threats.', t: [
    { n: 'FortiAuthenticator', d: '[placeholder] Set up FortiAuthenticator as the central authentication server for the MFA rollout, enrolling users and enforcing a second factor on access.' }] },
  { n: 'SD-WAN', d: 'Deployed SD-WAN to 750+ branches on FortiGate firewalls, giving the client network redundancy and fine-grained bandwidth control.', t: [
    { n: 'FortiGate', d: '[placeholder] Configured FortiGate firewalls as the SD-WAN edge devices at branch sites, including WAN links, health checks and traffic steering.' },
    { n: 'SD-WAN', d: '[placeholder] Defined SD-WAN rules and performance SLAs so traffic fails over between links and bandwidth is shared fairly across branches.' }] },
  { n: 'Central mgmt', d: 'Set up centralized management and monitoring for all 750 branch firewalls from one console.', t: [
    { n: 'FortiManager', d: '[placeholder] Used FortiManager to push policies and monitor all 750 branch firewalls from a single console.' }] },
  { n: 'AD hardening', d: 'Remediated 50+ vulnerable points in Windows Active Directory found with Mandiant, lowering the overall risk score.', t: [
    { n: 'Mandiant', d: '[placeholder] Ran Mandiant assessments to find vulnerable Active Directory points and tracked each one through remediation.' },
    { n: 'Active Directory', d: '[placeholder] Fixed misconfigurations in Windows Active Directory to reduce the overall risk score.' }] },
  { n: 'Endpoints', d: 'Deployed FortiClient EMS to 1,500+ endpoints for endpoint security, vulnerability scanning, ZTNA and patching.', t: [
    { n: 'FortiClient EMS', d: '[placeholder] Deployed FortiClient EMS to 1,500+ endpoints for endpoint security, vulnerability scanning and patching.' },
    { n: 'ZTNA', d: '[placeholder] Applied ZTNA policies so access is granted per user and device posture.' }] }
];
const ico = p => `<svg viewBox="0 0 24 24">${p}</svg>`;
const S = [
  { t: 'About', i: ico('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),
    v: () => `<h3>Focus areas</h3>${chips(['Identity & access management', 'MFA', 'Endpoint security', 'SD-WAN & firewalls', 'Active Directory security'], 'big')}`,
    run: () => animate('.chips b', { opacity: [0, 1], y: [14, 0], delay: stagger(90), duration: 500 }),
    log: ['# About', "I'm a cybersecurity engineer who likes building secure, resilient enterprise environments. I started in network and identity security at Bits and Byte IT Consultancy and I'm now pursuing my M.S. in Cybersecurity at Stevens Institute of Technology."] },
  { t: 'Experience', i: ico('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3"/>'),
    v: () => `<svg id="web" viewBox="0 0 520 320" role="img" aria-label="Network of work areas and the tools used">${web()}</svg>`,
    run: runWeb,
    log: ['# Experience', 'Associate Technical Consultant, Network and Security. Bits and Byte IT Consultancy, Bengaluru. Jan 2024 to Aug 2026.', 'Hover or tap a node in the graph to see what I did and which tools I used.', 'Earlier: Python Developer (freelance internship), Feb to May 2022. Back-tested 10+ trading strategies with pandas and built a BeautifulSoup scraper that generated intraday buy/sell signals.'] },
  { t: 'Projects', i: ico('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'),
    v: () => `<div class="cols">
      <div class="card"><h3>Morse Cloak</h3><span class="sub">Jun to Sep 2023</span><div class="viz"><div class="pipe"><b>Morse code</b><b>Hashing</b><b>Text hiding</b><b>LSB steganography</b></div></div>${chips(['Python', 'Tkinter', 'MySQL'])}</div>
      <div class="card"><h3>Sentinel Edge</h3><span class="sub">Jun to Sep 2022</span><div class="viz"><svg viewBox="0 0 300 160">${star()}</svg></div>${chips(['FWaaS', 'ZTNA', 'SD-WAN', 'Cloud security'])}</div></div>`,
    run() {
      animate('.pipe b', { opacity: [.3, 1], scale: [1, 1.05], delay: stagger(380), duration: 520, loop: true, alternate: true });
      animate('.sl', { opacity: [.15, 1], delay: stagger(220), duration: 700, loop: true, alternate: true });
      animate('#hub', { r: [13, 19], duration: 900, loop: true, alternate: true });
    },
    log: ['# Morse Cloak', 'A four-layer encryption pipeline. Your message passes through Morse encoding, hashing and text hiding, then is embedded inside an image with LSB steganography.', '# Sentinel Edge', 'Research on moving a traditional office to work-from-home safely. Compared 5+ SASE architectures; every user connects through one secure edge.'] },
  { t: 'Skills', i: ico('<rect x="6" y="6" width="12" height="12"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'),
    v: () => `<h3>Network and security</h3>${chips(['Firewalls', 'Switches', 'Identity and Access Management', 'MFA', 'Endpoint Detection and Response', 'Endpoint Management', 'Network Access Control', 'Active Directory'])}
      <h3>Tools</h3>${chips(['FortiGate', 'FortiAuthenticator', 'FortiManager', 'FortiEMS', 'FortiNAC', 'CrowdStrike Falcon', 'Genian NAC', 'Mandiant'])}
      <h3>Programming</h3>${chips(['Python', 'Java', 'DBMS'])}`,
    run: () => animate('.chips b', { opacity: [0, 1], y: [10, 0], delay: stagger(25), duration: 400 }),
    log: ['# Certifications', 'AWS Cloud Practitioner', 'Fortinet NSE 5: FortiManager Administrator', 'Fortinet NSE 1 and 2: Certified Fundamentals Cybersecurity'] },
  { t: 'Education', i: ico('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>'),
    v: () => `<h3>Stevens Institute of Technology</h3><p>Master of Science, Cybersecurity. Hoboken, New Jersey. Expected May 2028.</p>
      <h3>Vellore Institute of Technology</h3><p>Bachelor of Technology, Cybersecurity and Digital Forensics. Bhopal, Madhya Pradesh. May 2024. GPA 8.3 / 10.</p>
      <h3>Certifications</h3><ul><li>AWS Cloud Practitioner</li><li>Fortinet NSE 5: FortiManager Administrator</li><li>Fortinet NSE 1 and 2: Certified Fundamentals Cybersecurity</li></ul>`,
    run: () => animate('#view h3, #view p, #view li', { opacity: [0, 1], x: [-20, 0], delay: stagger(110), duration: 500 }),
    log: ['# Education', 'Currently studying cybersecurity at Stevens. Previously a B.Tech in Cybersecurity and Digital Forensics at VIT Bhopal.', '# Certifications', 'AWS Cloud Practitioner, Fortinet NSE 5 (FortiManager Administrator), and Fortinet NSE 1 and 2 (Certified Fundamentals Cybersecurity).'] },
  { t: 'Leadership', i: ico('<path d="M5 21V4M5 4h13l-3 4 3 4H5"/>'),
    v: () => `<ul><li><b>Student Representative</b>, Cybersecurity Department, VIT</li><li><b>Head of Department, Powertrain</b>, E-BAJA Team</li><li><b>Co-lead, Event Management</b>, D2C Igniters</li><li><b>Volunteer</b>, AI Conclave</li></ul>`,
    run: () => animate('#view li', { opacity: [0, 1], x: [-20, 0], delay: stagger(140), duration: 500 }),
    log: ['# Leadership', 'Represented the cybersecurity department in student governance, led the powertrain group for the E-BAJA engineering competition, and co-led event management for D2C Igniters.'] }
];
const HOME = ['# Identity confirmed', 'Vedanshu Sharma', "Master's student in Cybersecurity at Stevens and a Fortinet-certified engineer. Rolled out SD-WAN to 750+ branches, enforced MFA company-wide and reduced Active Directory risk.", 'Location: New Jersey, USA', 'Select a node to explore. Contact links are in the top bar.'];

/* ================= graph builders ================= */
function web() {
  const C = [260, 160]; let e = '', n = '';
  EX.forEach((b, i) => {
    const a = (-90 + 72 * i) * Math.PI / 180, bx = C[0] + 110 * Math.cos(a), by = C[1] + 62 * Math.sin(a);
    e += `<line class="ed" data-b="${i}" pathLength="1" stroke-dasharray="1" x1="${C[0]}" y1="${C[1]}" x2="${bx}" y2="${by}"/>`;
    let k = '';
    b.t.forEach((t, j) => {
      const a2 = a + (j - (b.t.length - 1) / 2) * .36, cx = C[0] + 215 * Math.cos(a2), cy = C[1] + 128 * Math.sin(a2);
      e += `<line class="ed" data-b="${i}" data-j="${j}" pathLength="1" stroke-dasharray="1" x1="${bx}" y1="${by}" x2="${cx}" y2="${cy}"/>`;
      k += `<g class="tool" data-i="${i}" data-j="${j}" tabindex="0"><circle class="hit" cx="${cx}" cy="${cy}" r="20"/><circle cx="${cx}" cy="${cy}" r="7"/><text x="${cx}" y="${cy + 18}">${t.n}</text></g>`;
    });
    n += `<g class="br1" data-i="${i}" tabindex="0"><circle class="hit" cx="${bx}" cy="${by}" r="26"/><circle cx="${bx}" cy="${by}" r="15"/><text x="${bx}" y="${by + 27}">${b.n}</text></g>${k}`;
  });
  return e + n + `<circle cx="260" cy="160" r="30"/><text x="260" y="158">Bits &amp;</text><text x="260" y="170">Byte</text>`;
}
function star() {
  let s = '';
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3, x = 150 + 105 * Math.cos(a), y = 80 + 58 * Math.sin(a);
    s += `<line class="sl" x1="150" y1="80" x2="${x}" y2="${y}" stroke="#19e3ff"/><circle cx="${x}" cy="${y}" r="6" fill="#07121a" stroke="#7dffb2"/>`;
  }
  return s + `<circle id="hub" cx="150" cy="80" r="13" fill="#07121a" stroke="#19e3ff"/><text x="150" y="84" fill="#d6e6ee" font-size="9" text-anchor="middle" font-family="IBM Plex Mono">SASE</text>`;
}
function runWeb() {
  const edges = [...document.querySelectorAll('#web .ed')];
  animate('#web .ed', { strokeDashoffset: [1, 0], delay: stagger(60), duration: 600 });
  animate('#web circle, #web text', { opacity: [0, 1], delay: stagger(25, { start: 250 }), duration: 400 });
  const ripple = g => {
    const c = g.querySelector('circle:not(.hit)'), r0 = +c.getAttribute('r'), r = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    r.setAttribute('cx', c.getAttribute('cx')); r.setAttribute('cy', c.getAttribute('cy')); r.setAttribute('class', 'rip');
    g.ownerSVGElement.appendChild(r);
    animate(r, { r: [r0, r0 + 24], opacity: [.9, 0], duration: 750, ease: 'outQuad', onComplete: () => r.remove() });
  };
  const show = (g, i, j) => {
    const o = EX[i], t = j === null ? null : o.t[j];
    type(t ? [`# ${o.n} > ${t.n}`, t.d] : ['# ' + o.n, o.d, 'Tools: ' + o.t.map(x => x.n).join(', ')]);
    edges.forEach(l => l.classList.toggle('on', +l.dataset.b === i && (j === null || l.dataset.j === undefined || +l.dataset.j === j)));
    ripple(g);
  };
  document.querySelectorAll('#web .br1, #web .tool').forEach(g => {
    const i = +g.dataset.i, j = g.dataset.j === undefined ? null : +g.dataset.j;
    ['mouseenter', 'focus', 'click'].forEach(ev => g.addEventListener(ev, () => show(g, i, j)));
  });
}

/* ================= terminal log ================= */
const logEl = $('#log'); let tok = 0;
const add = (t, c) => { const p = document.createElement('p'); p.textContent = t; if (c) p.className = c; logEl.appendChild(p); logEl.scrollTop = 1e9; };
async function type(lines) {
  const my = ++tok; logEl.innerHTML = '';
  for (const l of lines) {
    const h = l[0] === '#', t = h ? l.slice(1).trim() : l, p = document.createElement('p');
    if (h) p.className = 'h'; logEl.appendChild(p);
    for (const ch of t) { if (my !== tok) return; p.textContent += ch; if (!reduce) await sleep(6); }
    logEl.scrollTop = 1e9;
  }
}

/* ================= clock, static & glitch on the camera feed ================= */
const clock = () => $('#clock').textContent = new Date().toLocaleString('sv');
clock(); setInterval(clock, 1000);
if (!reduce) {
  const nz = $('#noise'), nc = nz.getContext('2d'), im = nc.createImageData(110, 110);
  setInterval(() => { const d = im.data; for (let i = 0; i < d.length; i += 4) { d[i] = d[i + 1] = d[i + 2] = Math.random() * 255; d[i + 3] = 255; } nc.putImageData(im, 0, 0); }, 90);
  (function burst() {
    setTimeout(() => {
      nz.style.opacity = .6; $('#cam').classList.add('glitch');
      setTimeout(() => { nz.style.opacity = ''; $('#cam').classList.remove('glitch'); }, 120 + Math.random() * 180);
      burst();
    }, 1800 + Math.random() * 3500);
  })();
}

/* ================= digital earth ================= */
const cv = $('#globe'), cx = cv.getContext('2d'), rad = Math.PI / 180, NC = [-74.5, 40.1];
const G = { lam: 160, phi: 10, lz: 0, ox: 0, oy: 0, hl: 0, ex: 0 }; let W, H, Z = 1;
const NJO = []; for (let i = 0; i < NJ.length; i += 2) NJO.push([NJ[i], NJ[i + 1]]);
const clamp = v => Math.max(0, Math.min(1, v));
const FIN = () => matchMedia('(max-width:860px)').matches ? { ox: 0, oy: -.2, lz: Math.log(.8), tx: .5, ty: .76, th: .32 } : { ox: -.2, oy: 0, lz: Math.log(.9), tx: .72, ty: .5, th: .6 };
function P(lo, la) {
  const l = (lo - G.lam) * rad, f = la * rad, f0 = G.phi * rad, R = Math.min(W, H) * .42 * Z;
  return [W / 2 + G.ox * W + R * Math.cos(f) * Math.sin(l), H / 2 + G.oy * H - R * (Math.cos(f0) * Math.sin(f) - Math.sin(f0) * Math.cos(f) * Math.cos(l)),
    Math.sin(f0) * Math.sin(f) + Math.cos(f0) * Math.cos(f) * Math.cos(l)];
}
function trace(pts, close) {
  let on = false; cx.beginPath();
  for (const [lo, la] of pts) { const [x, y, c] = P(lo, la); if (c > 0) { on ? cx.lineTo(x, y) : cx.moveTo(x, y); on = true; } else on = false; }
  if (close) cx.closePath();
}
function draw() {
  if (!W) return; Z = Math.exp(G.lz); cx.clearRect(0, 0, W, H);
  const d = devicePixelRatio || 1, R = Math.min(W, H) * .42 * Z, T = FIN(), e = G.ex, h = G.hl;
  cx.strokeStyle = 'rgba(25,227,255,.55)'; cx.lineWidth = 2 * d; cx.beginPath(); cx.arc(W / 2 + G.ox * W, H / 2 + G.oy * H, R, 0, 7); cx.stroke();
  cx.strokeStyle = 'rgba(25,227,255,.12)'; cx.lineWidth = d;
  for (let lo = -180; lo < 180; lo += 30) { trace(Array.from({ length: 31 }, (_, i) => [lo, -90 + i * 6])); cx.stroke(); }
  for (let la = -60; la <= 60; la += 30) { trace(Array.from({ length: 61 }, (_, i) => [-180 + i * 6, la])); cx.stroke(); }
  cx.fillStyle = '#19e3ff';
  for (let i = 0; i < LAND.length; i += 2) { const [x, y, c] = P(LAND[i], LAND[i + 1]); if (c > 0) { cx.globalAlpha = .25 + .75 * c; cx.fillRect(x - 1.3 * d, y - 1.3 * d, 2.6 * d, 2.6 * d); } }
  const [gx, gy, gc] = P(NC[0], NC[1]);
  if (h > 0) { /* New Jersey lights up on the globe; its dots lift away as it is extracted */
    cx.globalAlpha = h; cx.strokeStyle = '#7dffb2'; cx.lineWidth = 1.6 * d; trace(NJO, true); cx.stroke();
    cx.fillStyle = '#7dffb2'; cx.globalAlpha = h * (1 - e);
    for (let i = 0; i < NJP.length; i += 2) { const [x, y, c] = P(NJP[i], NJP[i + 1]); if (c > 0) cx.fillRect(x - 1.2 * d, y - 1.2 * d, 2.4 * d, 2.4 * d); }
  }
  if (e > 0) {
    const k = R * rad * (1 - e) + (T.th * H / 2.43) * e, cs = Math.cos(NC[1] * rad);
    const X = gx * (1 - e) + W * T.tx * e, Y = gy * (1 - e) + H * T.ty * e;
    const sx = lo => X + (lo - NC[0]) * k * cs, sy = la => Y - (la - NC[1]) * k;
    if (gc > 0) { cx.globalAlpha = e * .6; cx.strokeStyle = '#7dffb2'; cx.lineWidth = d; cx.setLineDash([6 * d, 8 * d]); cx.beginPath(); cx.moveTo(gx, gy); cx.lineTo(X, Y); cx.stroke(); cx.setLineDash([]); }
    cx.globalAlpha = e; cx.fillStyle = '#7dffb2';
    for (let i = 0; i < NJP.length; i += 2) cx.fillRect(sx(NJP[i]) - 1.5 * d, sy(NJP[i + 1]) - 1.5 * d, 3 * d, 3 * d);
    cx.beginPath(); NJO.forEach(([lo, la], i) => i ? cx.lineTo(sx(lo), sy(la)) : cx.moveTo(sx(lo), sy(la))); cx.closePath();
    cx.fillStyle = 'rgba(125,255,178,.1)'; cx.fill();
    cx.strokeStyle = '#7dffb2'; cx.lineWidth = 2.5 * d; cx.shadowColor = '#7dffb2'; cx.shadowBlur = 16 * d; cx.stroke(); cx.shadowBlur = 0;
    cx.globalAlpha = e * e; cx.fillStyle = '#7dffb2'; cx.font = `${13 * d}px "IBM Plex Mono",monospace`; cx.textAlign = 'center';
    cx.fillText('NEW JERSEY, USA', X, Y + 1.25 * k + 22 * d);
  }
  cx.globalAlpha = 1;
}
function size() { const r = cv.parentElement.getBoundingClientRect(), d = devicePixelRatio || 1; W = cv.width = r.width * d; H = cv.height = r.height * d; draw(); }
addEventListener('resize', size);

/* ================= boot sequence ================= */
let timers = [], done = false, ga, beam, idle = false, last = 0, dtm;
const at = (ms, f) => timers.push(setTimeout(f, ms));
const typeInto = (el, t, ms) => { el.textContent = ''; [...t].forEach((c, i) => at(i * ms, () => el.textContent += c)); };
function tick(t) { requestAnimationFrame(tick); const dt = t - last; last = t; if (idle && !document.hidden) { G.lam -= dt * .006; draw(); } }
function boot() {
  size();
  if (reduce) return finish();
  requestAnimationFrame(tick);
  $('#pts').innerHTML = Array.from({ length: 30 }, () => `<i style="left:${28 + Math.random() * 44}%;top:${22 + Math.random() * 48}%"></i>`).join('');
  beam = animate('#beam', { top: ['8%', '100%'], duration: 1300, ease: 'inOutSine', loop: true, alternate: true });
  animate('#pts i', { opacity: [0, 1], delay: stagger(90, { start: 900 }), duration: 300 });
  const T = FIN();
  ga = animate(G, {
    lam: { to: -434.4, duration: 4300, ease: 'outCubic' }, phi: { to: 40.1, duration: 4300, ease: 'inOutSine' },
    hl: { to: 1, duration: 900, delay: 3500 }, ox: { to: T.ox, duration: 1500, delay: 3600, ease: 'inOutQuart' },
    oy: { to: T.oy, duration: 1500, delay: 3600, ease: 'inOutQuart' }, lz: { to: T.lz, duration: 1500, delay: 3600, ease: 'inOutQuart' },
    ex: { to: 1, duration: 1700, delay: 5300, ease: 'inOutCubic' }, onUpdate: draw, onComplete: () => idle = true
  });
  /* location text */
  typeInto($('#h1'), 'Finding location', 55);
  at(1000, () => { let n = 0; dtm = setInterval(() => $('#h1').textContent = 'Finding location' + '.'.repeat(n++ % 4), 380); });
  at(5300, () => {
    clearInterval(dtm); const h1 = $('#h1'); h1.textContent = 'Location found'; h1.className = 'ok';
    typeInto($('#h2'), 'New Jersey, USA', 70); $('#geo').textContent = 'New Jersey, USA'; add('> region extracted: New Jersey', 'h');
  });
  [[0, '> booting surveillance console'], [800, '> acquiring subject'], [1700, '> mapping facial landmarks [68]'], [2600, '> triangulating position'], [3700, '> geo-lock: United States'], [4600, '> comparing identity database']].forEach(([ms, t]) => at(ms, () => add(t)));
  at(0, () => $('#geo').textContent = 'Rotating'); at(3500, () => $('#geo').textContent = 'Locking region');
  at(5600, () => { add('> MATCH 99.2%: Vedanshu Sharma', 'h'); $('#cs').textContent = 'Match 99.2%'; $('#cam').classList.add('done'); });
  at(8300, finish);
  $('#skip').onclick = finish;
}
function finish() {
  if (done) return; done = true; timers.forEach(clearTimeout); clearInterval(dtm);
  ga && ga.pause(); beam && beam.pause();
  if (!idle) { const T = FIN(); Object.assign(G, { lam: -434.4, phi: 40.1, lz: T.lz, ox: T.ox, oy: T.oy, hl: 1, ex: 1 }); idle = true; }
  draw();
  $('#h1').textContent = 'Location found'; $('#h1').className = 'ok'; $('#h2').textContent = 'New Jersey, USA';
  setTimeout(() => animate('#hud', { opacity: 0, duration: 800 }), 1400);
  $('#cam').classList.add('done'); $('#cs').textContent = 'Match 99.2%'; $('#geo').textContent = 'New Jersey, USA';
  $('#contact').hidden = false; cv.style.opacity = .4;
  buildNet(); type(HOME);
}

/* ================= network menu (docks to a rail, no close button) ================= */
const net = $('#net'), links = $('#links'), view = $('#view'), nodes = [], pos = [];
const N = () => matchMedia('(max-width:860px)').matches, core = $('#core');
const homePos = i => { const a = (-90 + 60 * i) * rad; return N() ? { x: 50 + 30 * Math.cos(a), y: 55 + 27 * Math.sin(a) } : { x: 50 + 28 * Math.cos(a), y: 50 + 33 * Math.sin(a) }; };
const dockPos = j => N() ? { x: 24 + j * 13.2, y: 13 } : { x: 5.5, y: 23.6 + j * 12.6 };
const coreHome = () => N() ? { x: 50, y: 55 } : { x: 50, y: 50 };
const coreDock = () => N() ? { x: 8, y: 13 } : { x: 5.5, y: 11 };
const pct = p => [p.x + '%', p.y + '%'];
let docked = false;
function place() {
  let ls = '';
  S.forEach((s, i) => { pos[i] = homePos(i); ls += `<line data-a="-1" data-b="${i}" x1="50" y1="${N() ? 55 : 50}" x2="${pos[i].x}" y2="${pos[i].y}"/>`; });
  S.forEach((s, i) => { const j = (i + 1) % S.length; ls += `<line data-a="${i}" data-b="${j}" x1="${pos[i].x}" y1="${pos[i].y}" x2="${pos[j].x}" y2="${pos[j].y}" opacity=".5"/>`; });
  links.innerHTML = ls;
  nodes.forEach((n, j) => { const p = docked ? dockPos(j) : pos[j]; n.style.left = p.x + '%'; n.style.top = p.y + '%'; });
  const c = docked ? coreDock() : coreHome(); core.style.left = c.x + '%'; core.style.top = c.y + '%';
}
function buildNet() {
  net.hidden = false; place();
  S.forEach((s, i) => {
    const b = document.createElement('button');
    b.className = 'node'; b.style.left = pos[i].x + '%'; b.style.top = pos[i].y + '%';
    b.setAttribute('aria-label', s.t); b.innerHTML = s.i + `<span>${s.t}</span>`;
    const hl = on => links.querySelectorAll('line').forEach(l => l.classList.toggle('on', on && !docked && (+l.dataset.a === i || +l.dataset.b === i)));
    b.onmouseenter = b.onfocus = () => hl(true); b.onmouseleave = b.onblur = () => hl(false);
    b.onclick = () => open(i);
    net.appendChild(b); nodes.push(b);
  });
  core.onclick = home;
  animate(nodes, { scale: [0, 1], opacity: [0, 1], delay: stagger(110), duration: 600, ease: 'outBack' });
  animate('#links line', { opacity: [0, 1], delay: stagger(60), duration: 600 });
  animate('#core, #title', { opacity: [0, 1], duration: 700 });
}
let homeN = 104, homeC = 150;
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
function size2(el, a, b, on) { /* a = home size, b = docked size */
  animate(el, { width: on ? [a, b] : [b, a], height: on ? [a, b] : [b, a], margin: on ? [-a / 2, -b / 2] : [-b / 2, -a / 2], duration: 800, ease: 'inOutQuart',
    onComplete: () => { if (!on) el.style.width = el.style.height = el.style.margin = ''; } });
}
function dock(on) {
  const m = $('#main'), z = N() ? cl(m.clientWidth * .132 - 6, 38, 66) : cl(m.clientHeight * .126 - 24, 44, 70);
  if (on) { homeN = nodes[0].offsetWidth; homeC = core.offsetWidth; }
  nodes.forEach((n, j) => {
    const a = pct(pos[j]), b = pct(dockPos(j));
    animate(n, { left: on ? [a[0], b[0]] : [b[0], a[0]], top: on ? [a[1], b[1]] : [b[1], a[1]], duration: 800, ease: 'inOutQuart' });
    size2(n, homeN, z, on);
  });
  const h = pct(coreHome()), d = pct(coreDock());
  animate(core, { left: on ? [h[0], d[0]] : [d[0], h[0]], top: on ? [h[1], d[1]] : [d[1], h[1]], duration: 800, ease: 'inOutQuart' });
  size2(core, homeC, z, on);
  net.classList.toggle('docked', on);
  animate('#links, #title', { opacity: on ? 0 : 1, duration: 500 });
  animate(cv, { opacity: on ? .15 : .4, duration: 800 });
}
addEventListener('resize', () => nodes.length && place());
function open(i) {
  if (!docked) { docked = true; dock(true); }
  nodes.forEach((n, j) => n.classList.toggle('act', j === i));
  view.hidden = false; view.innerHTML = S[i].v();
  animate(view, { opacity: [0, 1], duration: 450 });
  S[i].run && S[i].run(); type(S[i].log);
}
function home() {
  if (!docked) return; docked = false;
  nodes.forEach(n => n.classList.remove('act'));
  animate(view, { opacity: 0, duration: 250, onComplete: () => { view.hidden = true; view.innerHTML = ''; } });
  dock(false); type(HOME);
}
addEventListener('keydown', e => e.key === 'Escape' && home());

boot();
