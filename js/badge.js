// The ID badge that hangs from the top on a strap: pull it, throw it, spin it. A click turns it over.
{
const { cam, isCalm } = window.STREET;
const box = document.getElementById('badge'), card = box.querySelector('button'), clasp = box.querySelector('.clasp'), shade = box.querySelector('.shade'), strap = [document.getElementById('s0'), document.getElementById('s1')];

let W, H, ax, L, w, h, gap, hook; // screen, where the strap is tied, its length, the card, how far apart the two straps start, the metal clasp
let x, y, vx = 0, vy = 0, a = 0, va = 0, r = 0, vr = 0; // the clip on top of the card, its lean, its turn (radians, degrees)
let side = 0, hold = null, raf = 0, last = 0, spare = 0, air = 0;
const G = 2400, K = 190; // weight, and how springy the strap is
const lim = (v, m) => Math.max(-m, Math.min(m, v));

function fit() {
  W = box.clientWidth; H = box.clientHeight; w = card.offsetWidth / 2; h = card.offsetHeight / 2; // drawn at double size, so the print stays sharp
  const css = getComputedStyle(box), at = parseFloat(css.getPropertyValue('--at')) / 100;
  ax = W * (document.documentElement.dir === 'rtl' ? at : 1 - at);
  L = parseFloat(css.getPropertyValue('--long')); gap = parseFloat(css.getPropertyValue('--gap')); hook = w * .27;
}
function step(dt) {
  air += dt;
  if (hold) {
    // the hand moves the card; the strap lets it go only so far
    let tx = hold.x - hold.dx, ty = hold.y - hold.dy;
    const d = Math.hypot(tx - ax, ty), far = L + Math.min(W, H) * .45;
    if (d > far) { tx = ax + (tx - ax) * far / d; ty *= far / d; }
    const e = 1 - Math.exp(-dt * 38), ox = x, oy = y;
    x += (tx - x) * e; y += (ty - y) * e;
    vx += ((x - ox) / dt - vx) * .2; vy += ((y - oy) / dt - vy) * .2;
  } else {
    const d = Math.hypot(x - ax, y) || 1, pull = d > L ? K * (d - L) : 0;
    const breeze = Math.sin(air * 1.5) * 14 * G / L; // left on its own, it sways about 14px each way
    vx += (breeze - (x - ax) / d * pull - vx * 1.5) * dt;
    vy += (G - y / d * pull - vy * 1.7) * dt;
    vx = lim(vx, 3200); vy = lim(vy, 3200);
    x += vx * dt; y += vy * dt;
    // it bounces off the edges instead of flying away
    if (y < 30) { y = 30; vy = Math.abs(vy) * .45; }
    if (x < w * .3 || x > W - w * .3) { x = x < W / 2 ? w * .3 : W - w * .3; vx *= -.5; vr += vx * .4; }
  }
  const lean = hold ? lim(-vx * .0005 - (x - ax) * .0006, .6) : -Math.atan2(x - ax, Math.max(y, L * .5));
  va += ((lean - a) * 150 - va * 8) * dt; a += va * dt;
  const rest = side + 360 * Math.round((r - side) / 360); // it always comes to rest facing you, on the side you chose
  vr += ((rest + (hold ? 0 : Math.sin(air * 1.5 - .9) * 13) - r) * (hold ? 14 : 42) - vr * (hold ? 5 : 2.6)) * dt; r += vr * dt;
}
function paint() {
  const up = isCalm() ? 0 : cam.h * (H * .5 + h); // walking down the street pulls it up and away
  const gone = up > H * .5 + h - 2;
  if (gone && box.style.visibility) return; // out of sight: nothing to draw
  box.style.visibility = gone ? 'hidden' : '';
  // the clasp swings on the strap; the card hangs from the clasp and is the only part that turns
  const swing = `translate(${x}px,${y - up}px) rotate(${a}rad)`, turn = r * Math.PI / 180;
  clasp.style.transform = `${swing} translate(-50%,-6%)`;
  card.style.transform = `${swing} translateY(${hook}px) perspective(${w * 5}px) rotateX(${lim(-vy * .009, 22)}deg) rotateY(${r}deg) scale(.5) translateX(-50%)`;
  shade.style.transform = `${swing} translate(10px,${hook + 14}px) scaleX(${Math.max(.06, Math.abs(Math.cos(turn)))}) translateX(-50%)`;
  card.style.setProperty('--dim-by', (Math.abs(Math.sin(turn)) * .42).toFixed(3));
  card.style.setProperty('--shine', `${(38 + Math.sin(turn) * 95 + a * 70).toFixed(1)}%`);
  const slack = Math.max(0, L - Math.hypot(x - ax, y)), end = y - up;
  strap.forEach((p, k) => {
    const s = k ? 1 : -1, top = ax + s * gap, foot = x + s * 3;
    p.setAttribute('d', `M${top} ${-24 - up}Q${(top + foot) / 2 + s * (2 + slack * .5)} ${(end - up) / 2 + slack * .6} ${foot} ${end + 3}`);
  });
}
let lastUp = -1, quiet = 0;
function tick(ms) {
  raf = 0;
  spare = Math.min(.05, spare + (last ? (ms - last) / 1000 : .016)); last = ms;
  for (; spare > 1 / 120; spare -= 1 / 120) step(1 / 120);
  paint();
  // out of sight and nobody scrolling: stop until the next scroll
  quiet = box.style.visibility && lastUp === cam.h ? quiet + 1 : 0;
  lastUp = cam.h;
  if (quiet > 40) { quiet = 0; last = 0; return; }
  wake();
}
function wake() { if (!raf && !document.hidden) raf = requestAnimationFrame(tick); }
function hang() { fit(); x = ax; y = L + G / K; vx = vy = va = a = 0; paint(); }

let moved = 0, dragged = false;
card.addEventListener('pointerdown', (e) => {
  if (isCalm() || e.button) return;
  const b = box.getBoundingClientRect();
  hold = { id: e.pointerId, x: e.clientX - b.x, y: e.clientY - b.y, ox: b.x, oy: b.y };
  hold.dx = hold.x - x; hold.dy = hold.y - y;
  moved = 0; dragged = false;
  card.setPointerCapture(e.pointerId); box.classList.add('held'); wake();
});
card.addEventListener('pointermove', (e) => {
  if (!hold || e.pointerId !== hold.id) return;
  const nx = e.clientX - hold.ox, ny = e.clientY - hold.oy;
  vr += (nx - hold.x) * 9; // sideways movement turns it
  moved += Math.abs(nx - hold.x) + Math.abs(ny - hold.y);
  hold.x = nx; hold.y = ny;
  if (moved > 6) dragged = true;
  wake();
});
const drop = (e) => {
  if (!hold || e.pointerId !== hold.id) return;
  hold = null; box.classList.remove('held');
  if (dragged) vr += lim(vx * .55, 1100);
  wake();
};
card.addEventListener('pointerup', drop);
card.addEventListener('pointercancel', drop);
card.addEventListener('click', () => {
  if (dragged) { dragged = false; return; }
  side = side ? 0 : 180;
  if (isCalm()) { r = side; paint(); return; }
  vr += side ? 260 : -260; vy -= 260; wake();
});
addEventListener('scroll', wake, { passive: true });
addEventListener('resize', () => { if (box.clientWidth !== W) hang(); wake(); });
new MutationObserver(() => { hang(); wake(); }).observe(document.documentElement, { attributeFilter: ['dir'] });
document.addEventListener('visibilitychange', () => { last = 0; wake(); });

hang();
if (!isCalm()) {
  // it drops in once, after the opening
  y = -h; x = ax + (document.documentElement.dir === 'rtl' ? 60 : -60); paint();
  const go = () => { last = 0; wake(); };
  if (document.documentElement.classList.contains('opening')) {
    const o = new MutationObserver(() => { if (document.documentElement.classList.contains('opened')) { o.disconnect(); setTimeout(go, 500); } });
    o.observe(document.documentElement, { attributeFilter: ['class'] });
  } else go();
}
}
