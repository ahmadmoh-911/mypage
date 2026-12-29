// Everything that moves by itself on the street: the opening, people, a cat, a taxi, the rain, and the depth.
// It only runs while the street is on screen, and not at all for people who asked for less motion.
{
const { cam, power, scene, isCalm, isDark, isInside } = window.STREET;
const root = document.documentElement;
const life = document.getElementById('life'), rain = document.getElementById('rain');

/* ---------- the opening: the name flickers on like a sign, flies to its place, and the street lights up ---------- */
const open = document.getElementById('open');
if (root.classList.contains('opening')) {
  try { sessionStorage.opened = 1; } catch { /* it will play again next time */ }
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    clearTimeout(timer);
    ['pointerdown', 'wheel', 'keydown', 'touchstart'].forEach((n) => removeEventListener(n, finish));
    const name = open.firstElementChild, text = (e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); };
    const a = text(name), b = text(document.querySelector('.intro h1'));
    name.style.transform = `translate(${b.x + b.width / 2 - a.x - a.width / 2}px,${b.y + b.height / 2 - a.y - a.height / 2}px) scale(${b.width / a.width})`;
    root.classList.add('opened');
    setTimeout(() => power(true), 350);
    setTimeout(() => root.classList.remove('opening', 'opened'), 1000);
  };
  const timer = setTimeout(finish, 2000);
  ['pointerdown', 'wheel', 'keydown', 'touchstart'].forEach((n) => addEventListener(n, finish, { passive: true }));
}

/* ---------- people, a cat, a taxi ---------- */
const leg = (x, y, w, h, c) => `<g class="leg ${c}" style="transform-origin:${x}px ${y}px"><path d="M${x - w} ${y}h${w * 2}l-1 ${h * .5}h-${w * 2 - 2}z"/><g class="shin" style="transform-origin:${x}px ${y + h * .48}px"><path d="M${x - w + 1} ${y + h * .46}h${w * 2 - 2}l-1 ${h * .5}h6v3h-${w * 2 + 3}z"/></g></g>`;
const arm = (x, y, h, c) => `<g class="arm ${c}" style="transform-origin:${x}px ${y}px"><path d="M${x - 3.5} ${y}q3.500-4 7 0l1 ${h * .5} 3 ${h * .45}-5 1.500-4.500-${h * .46}z"/></g>`;
const man = (bag) => `${arm(29, 34, 42, 'b')}${leg(29, 80, 7, 66, 'b')}${leg(31, 80, 7, 66, 'f')}<circle cx="32" cy="14" r="9"/><path d="M23 13q0-11 10-11 9 0 9 7l-4-1q-6 2-9 8z"/><path d="M27 21h9v8h-9z"/><path d="M20 34q2-7 11-7 10 0 11 8l-1 47H21z"/>${bag ? '<path d="M21 33q-13 1-13 15v14q0 5 6 5h8z"/>' : ''}${arm(31, 35, 42, 'f')}`;
const woman = `<path class="hem" d="M31 26q13 2 14 22l5 92q-20 6-40 0l7-92q1-20 14-22z"/><g class="step b"><path d="M20 138h9l5 6v3H20z"/></g><g class="step f"><path d="M31 138h9l5 6v3H31z"/></g><path d="M31 3q12 0 12 13 0 8 3 14-14 8-30 1 4-6 4-14Q20 3 31 3z"/>${arm(32, 38, 44, 'f')}<path d="M37 80h13l3 17H34z"/>`;
const cat = '<path class="tail" d="M12 17Q2 14 5 2" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" style="transform-origin:12px 17px"/><g class="paw b" style="transform-origin:16px 24px"><path d="M13 22h6l-1 16h-4z"/></g><g class="paw f" style="transform-origin:22px 24px"><path d="M19 22h6l-1 16h-4z"/></g><g class="paw f" style="transform-origin:42px 24px"><path d="M39 22h6l-1 16h-4z"/></g><g class="paw b" style="transform-origin:48px 24px"><path d="M45 22h6l-1 16h-4z"/></g><path d="M10 18q3-6 12-5 12 2 22-2l1-8 5 4h5l5-4 1 9q0 7-7 9-3 7-9 7H18q-8-1-8-10z"/><circle class="eye" cx="56" cy="12" r="1.400"/>';
const taxi = `<path class="beam" d="M206 42 330 30v44L206 52z"/><path class="body" d="M6 50q0-14 14-17l30-4q14-20 34-21h42q18 1 34 21l30 4q14 3 16 17v8q0 4-6 4H12q-6 0-6-6z"/><path class="glass" d="M58 29q12-15 26-15h16v15zM106 14h20q12 1 24 15h-44z"/><path class="lampbox" d="M92 2h26v7H92z"/><path class="seam" d="M103 30v31M58 34v26M152 34v24" /><g class="wheel" style="transform-origin:46px 61px"><circle cx="46" cy="61" r="13"/><path d="M46 52v18M37 61h18"/></g><g class="wheel" style="transform-origin:168px 61px"><circle cx="168" cy="61" r="13"/><path d="M168 52v18M159 61h18"/></g><path class="head" d="M198 40h9v9h-9z"/><path class="rear" d="M6 40h6v9H6z"/>`;
const make = (cls, box, body) => {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('class', cls); s.setAttribute('viewBox', box); s.innerHTML = body;
  life.append(s); return s;
};
// at: starting place in screens; v: speed as a share of the actor's own height per second; h: height as a share of a shop
const lite = root.classList.contains('lite');
const cast = [
  { el: make('who', '0 0 60 150', man(true)), at: .15, v: .42, h: .27, low: .34, ratio: .4 },
  { el: make('who', '0 0 60 150', woman), at: 1.02, v: -.34, h: .26, low: .22, ratio: .4 },
  { el: make('who kid', '0 0 60 150', man(false)), at: 1.07, v: -.34 * 26 / 17, h: .17, low: .2, ratio: .4 },
  { el: make('who', '0 0 60 150', man(false)), at: 1.7, v: -.45, h: .275, low: .42, ratio: .4 },
  { el: make('cat', '0 0 66 40', cat), at: .62, v: 1.1, h: .055, low: .3, ratio: 1.65 },
];
if (lite) for (const a of cast.splice(1, 3)) a.el.remove(); // one walker and the cat
const car = { el: make('taxi', '0 0 330 76', taxi), t: 6, dir: 1 };

/* ---------- rain, only at night ---------- */
const g = rain.getContext('2d');
let W = 0, H = 0, road = 0, shopW = 0, drops = [], rings = [];
function fit() {
  W = scene.clientWidth; H = scene.clientHeight;
  rain.width = W; rain.height = H;
  road = scene.querySelector('.road').offsetHeight;
  shopW = scene.querySelector('.bld').offsetWidth;
  drops = Array.from({ length: Math.round(Math.min(150, W / 9)) }, () => ({ x: Math.random() * (W + 200), y: Math.random() * H, z: .4 + Math.random() * .6 }));
}
function pour(dt) {
  g.clearRect(0, 0, W, H);
  if (!isDark()) return;
  g.lineWidth = 1;
  for (const layer of [0, 1]) {
    g.strokeStyle = layer ? 'rgba(200,214,232,.26)' : 'rgba(200,214,232,.12)';
    g.beginPath();
    for (const d of drops) {
      if ((d.z > .7) !== !!layer) continue;
      d.y += dt * 900 * d.z; d.x -= dt * 130 * d.z;
      const floor = H - road * (1.05 - d.z);
      if (d.y > floor) { if (layer && Math.random() < .5) rings.push({ x: d.x, y: floor, a: 0 }); d.y = -30; d.x = Math.random() * (W + 200); }
      g.moveTo(d.x, d.y); g.lineTo(d.x + 3.2 * d.z, d.y - 22 * d.z);
    }
    g.stroke();
  }
  rings = rings.filter((r) => (r.a += dt * 2.6) < 1);
  for (const r of rings) {
    g.strokeStyle = `rgba(220,230,245,${.34 * (1 - r.a)})`;
    g.beginPath(); g.ellipse(r.x, r.y, 2 + r.a * 11, .8 + r.a * 3, 0, 0, 7); g.stroke();
  }
}

/* ---------- depth: the street leans a little with the mouse or the phone ---------- */
let aim = [0, 0], now = [0, 0], rest = null;
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') aim = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; }, { passive: true });
if (!lite) addEventListener('deviceorientation', (e) => {
  if (e.gamma === null || e.gamma === undefined) return;
  rest ??= [e.gamma, e.beta];
  rest = [rest[0] + (e.gamma - rest[0]) * .01, rest[1] + (e.beta - rest[1]) * .01]; // however the phone is held becomes "straight"
  const lim = (v) => Math.max(-1, Math.min(1, v));
  aim = [lim((e.gamma - rest[0]) / 18), lim((e.beta - rest[1]) / 18)];
}, { passive: true });

/* ---------- one loop for all of it ---------- */
let before = 0, onScreen = true, frame = 0, slow = 0, weak = false; // weak: a phone that cannot keep up loses the rain, not the site
function tick(ms) {
  frame = 0;
  const dt = Math.min(.05, (ms - before) / 1000 || 0);
  before = ms;
  slow = Math.max(0, slow + (dt > .034 ? 1 : -1));
  if (!weak && slow > 120) { weak = true; root.classList.add('weak'); g.clearRect(0, 0, W, H); }
  if (isCalm()) { g.clearRect(0, 0, W, H); return; }
  const size = shopW * Math.max(cam.s, .55), span = Math.max(W * 2, 1500), eye = cam.x * cam.s;
  for (const a of cast) {
    const h = size * a.h, w = h * a.ratio;
    a.x = (a.x ?? a.at * span / 2) + a.v * h * dt;
    const x = ((a.x - eye) % span + span) % span - w * 2;
    const way = Math.sign(a.v) * cam.dir;
    if (a.h0 !== h) { a.h0 = h; a.el.style.height = `${h}px`; a.el.style.bottom = `${road * a.low}px`; }
    a.el.style.transform = `translateX(${cam.dir > 0 ? x : W - x - w}px) scaleX(${way})`;
  }
  car.t -= dt;
  const cw = size * .82;
  if (car.t < 0) { car.x = car.dir > 0 ? -cw : W + cw * .2; car.t = 1e9; }
  if (car.x !== undefined) {
    car.x += car.dir * dt * cw * .95;
    car.el.style.cssText = `display:block;width:${cw}px;bottom:${road * .02}px;transform:translateX(${car.x}px) scaleX(${car.dir})`;
    if (car.x > W + cw * .2 || car.x < -cw * 1.2) { car.x = undefined; car.dir *= -1; car.t = 9 + Math.random() * 8; car.el.style.cssText = 'display:none'; }
  }
  if (!weak && !lite) pour(dt);
  const next = now.map((v, k) => v + (aim[k] - v) * .07);
  if (Math.abs(next[0] - now[0]) + Math.abs(next[1] - now[1]) > .0006) {
    now = next;
    scene.style.setProperty('--tx', now[0].toFixed(3)); scene.style.setProperty('--ty', now[1].toFixed(3));
  }
  wake();
}
function wake() { if (!frame && onScreen && !document.hidden && !isInside()) frame = requestAnimationFrame(tick); }
new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; wake(); }).observe(scene);
document.addEventListener('visibilitychange', wake);
document.getElementById('room').addEventListener('close', wake);
addEventListener('resize', () => { fit(); wake(); });
document.fonts?.ready.then(fit);
fit(); wake();
}
