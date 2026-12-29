{
const $ = (id) => document.getElementById(id);
const root = document.documentElement;
const params = new URLSearchParams(location.search);
let saved = null;
try { saved = localStorage.getItem('lang'); } catch { /* storage blocked: use the browser language */ }
let L = (params.get('lang') || saved || (navigator.language || 'ar')).startsWith('ar') ? 0 : 1;
let theme = params.get('theme');
try { theme = theme || localStorage.getItem('theme'); } catch { /* storage blocked: start at night */ }
root.dataset.theme = theme = theme === 'light' ? 'light' : 'dark';
const t = (v) => (Array.isArray(v) ? v[L] : v);
// each word is its own box, so a heading breaks between words only
const two = (s) => s.split(' ').map((w) => `<b>${w}</b>`).join(' ');
// a screenshot on the device it was taken on
const device = (src, alt, lazy) => { const tall = /-(d|2|3)$/.test(src); return `<span class="${tall ? 'phone' : 'lap'}"><span class="scr"><img src="img/${src}.webp" alt="${alt}" ${lazy ? 'loading="lazy"' : ''} decoding="async"></span></span>`; };
const ARROW = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10 10 2M3.500 2H10v6.500" fill="none" stroke="currentColor" stroke-width="1.800"/></svg>';

/* ---------- drawings ---------- */
const ROOFS = {
  tank: '<path d="M12 26V13h9v13M26 26V11h9v15" fill="#2a2150"/><path d="M12 13h9M26 11h9" stroke="#5b4c92" stroke-width="2"/><path d="M70 26V12M70 14l7-5M70 18l-6-5" stroke="#2a2150" stroke-width="1.4"/>',
  rooms: '<path d="M12 26V15h20v11M62 26V12h10v14M76 26V14h9v12" fill="#2a2150"/><path d="M10 15h24" stroke="#5b4c92" stroke-width="2"/>',
  solar: '<path d="M14 26l7-13h26l-7 13z" fill="#25488f"/><path d="M23 26l7-13M32 26l7-13M17.500 19.500h26" stroke="#a9c4ff" stroke-width=".7"/><path d="M68 26V11h10v15" fill="#2a2150"/>',
  laundry: '<path d="M10 26V9M88 26V9" stroke="#2a2150" stroke-width="1.6"/><path d="M10 10Q49 16 88 10" stroke="#fff" stroke-width=".6" fill="none"/><path d="M20 12l10 .9v9H20zM56 13.500l9-.4v11h-9z" fill="#fff"/><path d="M34 13.200l14 .6v7H34z" fill="#e8505b"/><path d="M70 12.500l9-.8v8h-9z" fill="#2ec4b6"/>',
  none: '',
};
const roof = (k) => `<svg class="roof" viewBox="0 0 100 26" preserveAspectRatio="none" fill="none" aria-hidden="true">${ROOFS[k]}</svg>`;
const uppers = (s) => [0, 1, 2, 3, 4].map((k) => `<i class="${(s * 7 + k * 5) % 3 === 0 ? 'on' : ''} ${(s + k) % 4 === 1 ? 'ac' : ''}"></i>`).join('');
const lamp = '<svg class="lamp" viewBox="0 0 60 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="M30 300V24q0-14 14-14h8" fill="none" stroke="#2a1d57" stroke-width="6"/><path d="M40 12h20l-4 9H44z" fill="#ffe7a8"/><circle cx="50" cy="22" r="26" fill="#ffd166" opacity=".28"/></svg>';

// one neon drawing per shop
const EMBLEMS = {
  pharmacy: '<path d="M18 4h12v14h14v12H30v14H18V30H4V18h14z"/><path d="M24 11v26M11 24h26" opacity=".55"/>',
  store: '<path d="M24 17c0-4 5-4 5-8a5 5 0 0 0-10 0"/><path d="M24 17 4 32q-2 5 3 5h34q5 0 3-5z"/>',
  beauty: '<path d="M16 24h16v19H16zM18 24v-6h12v6M20 18V9l8-5v14"/><path d="M16 31h16" opacity=".55"/>',
  sanabel: '<path d="M24 45V12"/><path d="M24 12q-5-4 0-9 5 5 0 9M24 21q-9 0-9-9 8 0 9 9 1-9 9-9 0 9-9 9M24 31q-9 0-9-9 8 0 9 9 1-9 9-9 0 9-9 9"/>',
  net: '<path d="M6 30h36v12H6z"/><path d="M13 36h.1M20 36h.1M28 36h7"/><path d="M24 30v-6"/><path class="w1" d="M18 19q6-6 12 0"/><path class="w2" d="M12.500 13q11.500-11 23 0"/>',
  sound: '<path d="M7 32v-7a17 17 0 0 1 34 0v7"/><path d="M7 28h7v15H9q-4-1-4-7t2-8zM41 28h-7v15h5q4-1 4-7t-2-8z"/>',
  laptop: '<path d="M9 8h30v23H9zM3 38h42l-4-7H7z"/><path class="tick" d="M17 19l5 5 9-10"/>',
  map: '<path d="M18 44V24h12v20zM24 24v-4"/><path d="M24 20q-8-6 0-16 8 10 0 16z"/>',
};
const emblem = (id) => `<svg class="emb ${id}" viewBox="0 0 48 48" aria-hidden="true">${EMBLEMS[id]}</svg>`;

function shop(p, i) {
  const into = `button type="button" data-in="${p.id}" tabindex="-1" aria-label="${t(TEXT.enter)}: ${t(p.title)}"`;
  const board = p.id === 'map';
  return `<article class="stop ${board ? 'board' : ''}" style="--i:${i};--c:${p.color};--wall:${p.wall}">
    ${lamp}
    <div class="bld"><div class="shell">${roof(p.roof)}<div class="upper">${uppers(i)}</div>${emblem(p.id)}
      <div class="sign" style="font-family:'${p.font}',Alexandria">${t(p.sign)}</div>${board ? '' : '<div class="awn"></div>'}
      <div class="front"><${into} class="win">${board ? `<img src="img/map-m.webp" alt="${t(p.title)}" loading="lazy" decoding="async">` : (p.win || [`${p.id}-w`, `${p.id}-d`]).map((n, k) => device(n, k ? '' : t(p.title), i > 1)).join('')}</button></div></div>
      <div class="pool"></div><div class="mirror" aria-hidden="true" style="font-family:'${p.font}',Alexandria">${t(p.sign)}</div></div>
    <div class="txt"><p class="num"><b dir="ltr">${i + 1} / ${PROJECTS.length}</b>${t(p.who)}</p><h2>${t(p.title)}</h2><p class="what">${t(p.text)}</p><p class="tech">${p.tech.split(', ').map((x) => `<span dir="ltr">${x}</span>`).join('')}</p>
      <div class="go"><button type="button" class="btn" data-in="${p.id}">${t(TEXT.enter)}${ARROW}</button><a class="btn line" href="${p.link}" target="_blank" rel="noopener">${t(p.open)}</a></div></div>
  </article>`;
}

// the last stop: a concrete wall with the Jamra posters pasted on it
const POSTERS = [[1, -3], [2, 1.5], [4, -1.2], [5, 2.6], [6, 2], [7, -2.2], [8, 1.4]]; // picture number, how crooked it hangs
const posterWall = (i) => `<article class="stop hoard" style="--i:${i};--c:#ff5a1f;--wall:#777">
    ${lamp}
    <div class="bld"><div class="shell"><div class="paste"><span class="tag">${t(['جمرة', 'Jamra'])}</span>
      <div class="sheets">${POSTERS.map(([n, r], k) => `<button type="button" data-poster="${k}" style="--r:${r}deg"><img src="img/jamra-${n}.webp" alt="${t(TEXT.poster)} ${k + 1}" loading="lazy" decoding="async"></button>`).join('')}</div></div></div><div class="pool"></div></div>
    <div class="txt"><h2>${two(t(TEXT.postersTitle))}</h2><p class="what">${t(TEXT.postersText)}</p><div class="go"><button type="button" class="btn" data-poster="0">${t(TEXT.browse)}${ARROW}</button></div></div>
  </article>`;

// far rooftops, drawn once from a fixed list so they never jump
function skyline() {
  let x = 0, d = 'M0 300', win = '';
  for (let k = 0; x < 3400; k++) {
    const w = 70 + (k * 53) % 90, h = 70 + (k * 97) % 130, y = 300 - h;
    d += `V${y}h${w * .3}v-12h${w * .16}v12h${w * .54}`;
    for (let q = 0; q < 3; q++) if ((k + q * 2) % 4 === 0) win += `<rect x="${x + 14 + q * 20}" y="${y + 22 + (q % 2) * 26}" width="9" height="12"/>`;
    if (k % 9 === 4) d += `h6V${y - 90}l8-22 8 22V${y}h6`, x += 28;
    x += w;
  }
  $('far').innerHTML = `<svg viewBox="0 0 3400 300" preserveAspectRatio="none"><path d="${d}V300Z" fill="#4e3a86"/><g fill="#ffcf7a">${win}</g></svg>`;
}

/* ---------- words ---------- */
function render() {
  root.lang = L ? 'en' : 'ar';
  root.dir = L ? 'ltr' : 'rtl';
  document.title = L ? 'Ahmed El-Masri | Portfolio' : 'أحمد المصري | أعمالي';
  document.querySelectorAll('[data-t]').forEach((e) => { e.textContent = t(TEXT[e.dataset.t]); });
  document.querySelectorAll('[data-two]').forEach((e) => { e.innerHTML = two(t(TEXT[e.dataset.two])); });
  $('band').innerHTML = BAND.map((row) => `<div>${[...row, ...row, ...row].map((w) => `<span>${t(w)}</span>`).join('')}</div>`).join('');
  $('theme').setAttribute('aria-label', t(TEXT.theme[theme]));
  $('badge').querySelector('button').setAttribute('aria-label', t(TEXT.badge));
  $('lang').textContent = L ? 'العربية' : 'English';
  $('lang').lang = L ? 'ar' : 'en';
  $('track').innerHTML = PROJECTS.map(shop).join('') + posterWall(PROJECTS.length);
  $('stops').setAttribute('aria-label', t(TEXT.stops));
  $('stops').innerHTML = [...PROJECTS, { title: TEXT.postersTitle }].map((p, i) => `<button type="button" data-i="${i}" aria-label="${t(p.title)}" title="${t(p.title)}"></button>`).join('');
  $('story').innerHTML = STORY.map((s) => `<p>${t(s)}</p>`).join('');
  $('facts').innerHTML = FACTS.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('');
  $('tools').innerHTML = TOOLS.map(([a, b]) => `<li><b>${t(a)}</b><span ${Array.isArray(b) ? '' : 'dir="ltr"'}>${t(b)}</span></li>`).join('');
  $('empty').innerHTML = `<div class="shell" style="--c:#2ec4b6;--wall:#a183c4">${roof('laundry')}<div class="upper">${uppers(2)}</div><div class="sign" style="font-family:Lalezar">${t(TEXT.emptySign)}</div><div class="awn"></div><div class="front"><span class="win"><svg viewBox="0 0 120 200"><path d="M60 4 104 44 60 98 16 44Z" fill="#ffd166"/><path d="M60 4 104 44H60Z" fill="#e8505b"/><path d="M60 98 16 44h44Z" fill="#2ec4b6"/><path d="M60 98C40 120 82 134 58 156S66 186 52 198" fill="none" stroke="#2a1d57" stroke-width="2"/></svg></span><span class="door"><div class="wood"></div></span></div></div>`;
  document.querySelector('[data-t=navDesign]').dataset.go = PROJECTS.length;
  for (const k of ['prev', 'next']) $(k).setAttribute('aria-label', t(TEXT[k]));
  $('close').textContent = t(TEXT.close);
  if (room.open) furnish(room.dataset.id);
  power(allOn);
  measure();
}

/* ---------- lights ---------- */
let allOn = !root.classList.contains('opening'); // the opening switches the street on when it ends
const seen = new Set();
function power(on) {
  allOn = on;
  if (!on) seen.clear(); // off means off: shops light again one by one as you reach them
  $('power').setAttribute('aria-pressed', on);
  $('power').querySelector('span').textContent = t((on ? TEXT.powerOff : TEXT.powerOn)[theme]);
  [...$('track').children].forEach((s, i) => setTimeout(() => s.classList.toggle('lit', allOn || calm || seen.has(i)), on ? i * 130 : 0));
}

/* ---------- walking ---------- */
const N = PROJECTS.length + 1, street = $('street'), track = $('track'), sky = document.querySelector('.sky'), intro = $('intro');
const HERO = 1.1, SEG = 1.05; // screens of scroll for the opening, and for each step between shops
const cam3 = { x: 0, s: 1, dir: 1, h: 0 }; // where the camera is, for the people and the car in life.js
const lite = root.classList.contains('lite'); // phones: same street, fewer effects (see the end of life.css)
let calm = false, then = 0, vw = 0, vh = 0, pitch = 0, cur = 0, focus = 0, wide = .42, raf = 0, last = -1;
const smooth = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

function measure() {
  calm = matchMedia('(prefers-reduced-motion:reduce)').matches || (innerHeight < 480 && innerWidth > innerHeight);
  root.classList.toggle('calm', calm);
  vw = root.clientWidth; vh = document.querySelector('.scene').clientHeight || innerHeight;
  const s = track.firstElementChild;
  pitch = s.offsetWidth; focus = pitch / 2;
  wide = vw > vh ? .4 : .58;
  street.style.height = calm ? '' : `${(HERO + (N - 1) * SEG + .5 + 1) * innerHeight}px`;
  if (calm) [...track.children].forEach((e) => e.classList.add('lit'));
  last = -1; ask();
}
const yFor = (i) => street.offsetTop + (HERO + i * SEG + .02) * innerHeight;
function draw(ms = performance.now()) {
  raf = 0;
  const dt = then ? Math.min(.1, Math.max(.008, (ms - then) / 1000)) : .016;
  then = ms;
  if (calm) return;
  const target = (scrollY - street.offsetTop) / innerHeight;
  cur += (target - cur) * (1 - Math.exp(-dt * (lite ? 16 : 10.5))); // by time, not by frame, so a slow phone does not fall behind
  if (Math.abs(target - cur) < .0008) cur = target;
  if (cur !== last) {
    last = cur;
    const h = smooth(cur / HERO), walk = Math.min(N - 1, Math.max(0, (cur - HERO) / SEG));
    const i = Math.floor(walk), cam = i + smooth((walk - i - .22) / .56); // stand still a moment at every shop
    // the opening is a wide shot of the first shops, then the camera moves in on the first one
    const s = wide + (1 - wide) * h;
    const wideCam = vw / 2 / wide - (vw > vh ? 0 : pitch * .16);
    const x = wideCam + (focus - wideCam) * h + cam * pitch;
    const dir = L ? 1 : -1;
    cam3.x = x; cam3.s = s; cam3.dir = dir; cam3.h = h;
    track.style.transform = `translateX(${dir * (vw / 2 - x * s)}px) scale(${s})`;
    $('far').style.transform = `translateX(${-(cam * vw * .22 + h * vw * .06)}px)`;
    sky.style.setProperty('--n', Math.min(1, (cam + h * .4) / (N - 1.6)).toFixed(3));
    intro.style.opacity = 1 - h * 1.9;
    intro.style.transform = `translateY(${-h * vh * .35}px) scale(${1 + h * .5})`;
    intro.style.visibility = h > .55 ? 'hidden' : '';
    if (!allOn && h < .3) seen.clear(); // back at the start, the switch and the street agree again
    const here = h > .8 ? Math.round(cam) : -1;
    [...track.children].forEach((e, j) => {
      const on = j === here && Math.abs(cam - j) < .3;
      e.classList.toggle('here', on);
      e.classList.toggle('away', Math.abs(cam - j) > (h < .98 ? 3 : 1.3)); // nobody can see it: do not draw it
      if (on && !seen.has(j)) seen.add(j);
      if (!allOn) e.classList.toggle('lit', seen.has(j));
    });
    $('stops').classList.toggle('show', here >= 0);
    [...$('stops').children].forEach((b, j) => {
      b.classList.toggle('seen', seen.has(j));
      j === here ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current');
    });
    ask();
  } else then = 0; // standing still: the next step starts fresh
}
function ask() { if (!raf) raf = requestAnimationFrame(draw); }
addEventListener('scroll', () => {
  $('top').classList.toggle('on', scrollY > innerHeight * .6);
  $('top').classList.toggle('solid', calm ? scrollY > 40 : scrollY > street.offsetTop + street.offsetHeight - innerHeight);
  last = -1; ask();
}, { passive: true });
let size = [innerWidth, innerHeight];
addEventListener('resize', () => {
  // phones change the height while the address bar hides: only a real change re-measures
  if (innerWidth === size[0] && Math.abs(innerHeight - size[1]) < 130) return;
  size = [innerWidth, innerHeight]; measure();
});
const goTo = (i) => {
  if (calm) track.children[i].scrollIntoView();
  else scrollTo({ top: yFor(i), behavior: 'smooth' });
};
$('stops').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) goTo(+b.dataset.i); });
document.querySelectorAll('[data-go]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); goTo(+a.dataset.go); }));
$('power').addEventListener('click', () => power(!allOn));

/* ---------- language ---------- */
$('lang').addEventListener('click', () => {
  L = L ? 0 : 1;
  try { localStorage.setItem('lang', L ? 'en' : 'ar'); } catch { /* not remembered, still switched */ }
  render();
});

/* ---------- posters ---------- */
const big = $('big');
let poster = 0;
function showPoster(k) {
  poster = (k + POSTERS.length) % POSTERS.length;
  const img = big.querySelector('img');
  img.src = `img/jamra-${POSTERS[poster][0]}.webp`; img.alt = `${t(TEXT.poster)} ${poster + 1}`;
  if (!big.open) big.showModal();
}
$('prev').addEventListener('click', () => showPoster(poster - 1));
$('next').addEventListener('click', () => showPoster(poster + 1));
$('close').addEventListener('click', () => big.close());
big.addEventListener('click', (e) => { if (e.target === big) big.close(); });
big.addEventListener('keydown', (e) => {
  const d = { ArrowLeft: L ? -1 : 1, ArrowRight: L ? 1 : -1 }[e.key];
  if (d) { e.preventDefault(); showPoster(poster + d); }
});
track.addEventListener('click', (e) => {
  const p = e.target.closest('[data-poster]'), d = e.target.closest('[data-in]');
  if (p) showPoster(+p.dataset.poster);
  if (d) enter(d.dataset.in);
});

/* ---------- walking into a shop: the door opens, the camera goes through it, the room appears ---------- */
const room = $('room'), scene = document.querySelector('.scene');
const at = (id) => PROJECTS.findIndex((p) => p.id === id);
function furnish(id) {
  const i = at(id), p = PROJECTS[i], r = ROOMS[id], next = PROJECTS[(i + 1) % PROJECTS.length];
  const phones = id === 'sound', [first, ...others] = r.pics, rest = phones ? r.pics : others; // SoundHub only has phone screens
  const shot = (n) => (id === 'map' ? `<figure><img src="img/${n}.webp" alt="${t(p.title)}" decoding="async"></figure>` : device(n, t(p.title)));
  room.style.cssText = `--c:${p.color}`;
  room.dataset.id = id;
  room.setAttribute('aria-label', t(p.title));
  room.innerHTML = `<div class="bar"><button type="button" class="btn line" data-leave>${t(TEXT.leave)}</button></div>
    <div class="inside">
      <header><div class="plate" style="font-family:'${p.font}',Alexandria">${emblem(id)}<h2>${t(p.sign)}</h2></div><p>${t(p.who)}</p></header>
      ${phones ? '' : `<div class="show">${shot(first)}</div>`}
      <div class="tell"><section><h3>${t(TEXT.why)}</h3><p>${t(r.why)}</p></section>
        <section><h3>${t(TEXT.does)}</h3><ul>${r.does.map((d) => `<li>${t(d)}</li>`).join('')}</ul></section></div>
      ${rest.length ? `<div class="phones${phones ? ' three' : ''}">${rest.map(shot).join('')}</div>` : ''}
      <div class="out"><a class="btn" href="${p.link}" target="_blank" rel="noopener">${t(p.open)}${ARROW}</a><button type="button" class="btn line" data-next="${next.id}">${t(TEXT.nextShop)}: ${t(next.title)}</button></div>
    </div>`;
  room.scrollTop = 0;
}
// zoom the street towards the door of shop i; back = true plays it the other way
function through(i, back) {
  const stop = track.children[i], door = stop.querySelector('.lap .scr') || stop.querySelector('.win');
  const b = door.getBoundingClientRect(), o = scene.getBoundingClientRect();
  scene.style.transformOrigin = `${b.x - o.x + b.width / 2}px ${b.y - o.y + b.height / 2}px`;
  const o1 = { duration: back ? 520 : 780, easing: back ? 'cubic-bezier(.2,.7,.2,1)' : 'cubic-bezier(.6,0,.7,.4)', direction: back ? 'reverse' : 'normal' };
  return scene.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)', offset: .35 }, { transform: 'scale(4.200)' }], o1).finished.catch(() => {});
}
let busy = false;
const mark = (id) => { try { history.pushState({ room: id }, '', id ? `#${id}` : location.pathname + location.search); } catch { /* sandboxed page: no address change */ } };
async function enter(id, quiet) {
  const i = at(id);
  if (i < 0 || busy || room.open) return;
  busy = true;
  furnish(id);
  if (!calm && !quiet) await through(i);
  document.activeElement?.blur(); // or closing would scroll the street back to the old button
  room.showModal();
  busy = false;
  if (!quiet) mark(id);
}
async function leave(quiet) {
  if (!room.open || busy) return;
  busy = true;
  const i = at(room.dataset.id);
  if (!calm) {
    // come out in front of the shop we were in, even after moving between rooms
    if (!track.children[i].classList.contains('here')) { scrollTo({ top: yFor(i), behavior: 'instant' }); cur = (scrollY - street.offsetTop) / innerHeight; last = -1; draw(); }
    await room.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180 }).finished;
  }
  room.close();
  if (!calm) await through(i, true);
  track.children[i].querySelector('.go .btn').focus({ preventScroll: true });
  busy = false;
  if (!quiet) mark('');
}
room.addEventListener('cancel', (e) => { e.preventDefault(); leave(); });
room.addEventListener('click', (e) => {
  if (e.target.closest('[data-leave]')) leave();
  const n = e.target.closest('[data-next]');
  if (n) { furnish(n.dataset.next); mark(n.dataset.next); room.querySelector('.inside').animate([{ opacity: 0, translate: `${L ? 60 : -60}px 0` }, { opacity: 1, translate: '0 0' }], { duration: calm ? 0 : 350, easing: 'ease-out' }); }
});
addEventListener('popstate', () => {
  const id = location.hash.slice(1);
  if (at(id) < 0) leave(true); else if (room.open) furnish(id); else enter(id, true);
});

/* ---------- the empty shop opens its shutter when you reach it ---------- */
const opener = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) $('empty').classList.add('lit'); }), { threshold: .6 });
opener.observe($('empty'));

/* ---------- day and night ---------- */
$('theme').addEventListener('click', () => {
  const box = $('theme').getBoundingClientRect();
  root.style.setProperty('--sx', `${box.x + box.width / 2}px`);
  root.style.setProperty('--sy', `${box.y + box.height / 2}px`);
  const flip = () => {
    root.dataset.theme = theme = theme === 'light' ? 'dark' : 'light';
    $('theme').setAttribute('aria-label', t(TEXT.theme[theme]));
    power(allOn);
  };
  try { localStorage.setItem('theme', theme === 'light' ? 'dark' : 'light'); } catch { /* not remembered, still switched */ }
  if (document.startViewTransition && !calm) document.startViewTransition(flip); else flip();
});

/* ---------- the moving words follow the scroll ---------- */
const band = $('band');
function slideBand() {
  if (calm) return;
  const box = band.getBoundingClientRect();
  if (box.bottom < 0 || box.top > innerHeight) return;
  const p = (innerHeight - box.top) / (innerHeight + box.height), dir = L ? -1 : 1;
  [...band.children].forEach((row, k) => { row.style.transform = `translateX(${dir * (k ? 1 - p : p) * vw * .6}px)`; });
}
addEventListener('scroll', slideBand, { passive: true });

skyline();
render();
document.fonts?.ready.then(measure);
if (at(location.hash.slice(1)) >= 0) {
  const id = location.hash.slice(1);
  if (!calm) scrollTo({ top: yFor(at(id)), behavior: 'instant' });
  enter(id, true);
}
// what life.js needs to know about the street
window.STREET = { cam: cam3, power, scene, isCalm: () => calm, isDark: () => theme === 'dark', isInside: () => room.open };
}
