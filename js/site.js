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
// headings speak in two voices: the last word is in the second typeface
const two = (s) => { const w = s.split(' '), z = w.pop(); return `<b>${w.join(' ')}</b> <i>${z}</i>`; };
const ARROW = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10 10 2M3.500 2H10v6.500" fill="none" stroke="currentColor" stroke-width="1.800"/></svg>';

/* ---------- drawings ---------- */
const ROOFS = {
  tank: '<path d="M12 26V13h9v13M26 26V11h9v15" fill="#2a2150"/><path d="M12 13h9M26 11h9" stroke="#5b4c92" stroke-width="2"/><path d="M70 26V12M70 14l7-5M70 18l-6-5" stroke="#2a2150" stroke-width="1.4"/>',
  dish: '<path d="M18 26v-8" stroke="#2a2150" stroke-width="1.6"/><path d="M10 10a10 10 0 0 0 15 10z" fill="#efe8fa"/><path d="M18 15l6-6" stroke="#2a2150"/><path d="M62 26V12h10v14M76 26V14h9v12" fill="#2a2150"/>',
  solar: '<path d="M14 26l7-13h26l-7 13z" fill="#25488f"/><path d="M23 26l7-13M32 26l7-13M17.500 19.500h26" stroke="#a9c4ff" stroke-width=".7"/><path d="M68 26V11h10v15" fill="#2a2150"/>',
  laundry: '<path d="M10 26V9M88 26V9" stroke="#2a2150" stroke-width="1.6"/><path d="M10 10Q49 16 88 10" stroke="#fff" stroke-width=".6" fill="none"/><path d="M20 12l10 .9v9H20zM56 13.500l9-.4v11h-9z" fill="#fff"/><path d="M34 13.200l14 .6v7H34z" fill="#e8505b"/><path d="M70 12.500l9-.8v8h-9z" fill="#2ec4b6"/>',
  none: '',
};
const roof = (k) => `<svg class="roof" viewBox="0 0 100 26" preserveAspectRatio="none" fill="none" aria-hidden="true">${ROOFS[k]}</svg>`;
const uppers = (s) => [0, 1, 2, 3, 4].map((k) => `<i class="${(s * 7 + k * 5) % 3 === 0 ? 'on' : ''} ${(s + k) % 4 === 1 ? 'ac' : ''}"></i>`).join('');
const lamp = '<svg class="lamp" viewBox="0 0 60 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="M30 300V24q0-14 14-14h8" fill="none" stroke="#2a1d57" stroke-width="6"/><path d="M40 12h20l-4 9H44z" fill="#ffe7a8"/><circle cx="50" cy="22" r="26" fill="#ffd166" opacity=".28"/></svg>';

function shop(p, i) {
  const pic = (k, alt) => `<img src="img/${p.id}-${k}.webp" alt="${alt}" ${i > 1 ? 'loading="lazy"' : ''} decoding="async">`;
  const a = p.link ? `a href="${p.link}" target="_blank" rel="noopener" tabindex="-1"` : 'span';
  const z = p.link ? 'a' : 'span';
  const bars = [30, 62, 48, 72, 55, 68, 40, 64, 34, 52].map((h, k) => `<b style="--h:${h};--k:${k}"></b>`).join('');
  const win = p.id === 'sound' ? `<div class="eq">${bars}</div>` : pic('w', t(p.title));
  const door = p.id === 'map' ? '' : `<${a} class="door">${p.id === 'sound' ? '<div class="wood"></div>' : pic('d', '')}</${z}>`;
  return `<article class="stop ${p.id === 'map' ? 'board' : ''}" style="--i:${i};--c:${p.color};--wall:${p.wall}">
    ${lamp}
    <div class="bld"><div class="shell">${roof(p.roof)}<div class="upper">${uppers(i)}</div>
      <div class="sign" style="font-family:'${p.font}',Alexandria">${t(p.sign)}</div>${p.id === 'map' ? '<div style="height:5cqw"></div>' : '<div class="awn"></div>'}
      <div class="front"><${a} class="win">${win}</${z}>${door}</div></div><div class="pool"></div></div>
    <div class="txt"><p class="num"><b dir="ltr">${i + 1} / ${PROJECTS.length}</b>${t(p.who)}</p><h2>${t(p.title)}</h2><p class="what">${t(p.text)}</p><p class="tech">${p.tech.split(', ').map((x) => `<span dir="ltr">${x}</span>`).join('')}</p>
      ${p.link ? `<a class="btn" href="${p.link}" target="_blank" rel="noopener">${t(p.open)}${ARROW}</a>` : ''}</div>
  </article>`;
}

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
  $('lang').textContent = L ? 'العربية' : 'English';
  $('lang').lang = L ? 'ar' : 'en';
  $('track').innerHTML = PROJECTS.map(shop).join('');
  $('stops').setAttribute('aria-label', t(TEXT.stops));
  $('stops').innerHTML = PROJECTS.map((p, i) => `<button type="button" data-i="${i}" aria-label="${t(p.title)}" title="${t(p.title)}"></button>`).join('');
  $('wall').innerHTML = Array.from({ length: 8 }, (_, k) => `<button type="button" style="--r:${[-2, 1.5, -1, 2.2, -1.6, 1, -2.4, 1.8][k]}deg"><img src="img/jamra-${k + 1}.webp" alt="${t(TEXT.poster)} ${k + 1}" loading="lazy"></button>`).join('');
  $('story').innerHTML = STORY.map((s) => `<p>${t(s)}</p>`).join('');
  $('facts').innerHTML = FACTS.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('');
  $('tools').innerHTML = TOOLS.map(([a, b]) => `<li><b>${t(a)}</b><span ${Array.isArray(b) ? '' : 'dir="ltr"'}>${t(b)}</span></li>`).join('');
  $('empty').innerHTML = `<div class="shell" style="--c:#2ec4b6;--wall:#a183c4">${roof('laundry')}<div class="upper">${uppers(2)}</div><div class="sign" style="font-family:Lalezar">${t(TEXT.emptySign)}</div><div class="awn"></div><div class="front"><span class="win"><svg viewBox="0 0 120 200"><path d="M60 4 104 44 60 98 16 44Z" fill="#ffd166"/><path d="M60 4 104 44H60Z" fill="#e8505b"/><path d="M60 98 16 44h44Z" fill="#2ec4b6"/><path d="M60 98C40 120 82 134 58 156S66 186 52 198" fill="none" stroke="#2a1d57" stroke-width="2"/></svg></span><span class="door"><div class="wood"></div></span></div></div>`;
  for (const k of ['prev', 'next']) $(k).setAttribute('aria-label', t(TEXT[k]));
  $('close').textContent = t(TEXT.close);
  power(allOn);
  measure();
}

/* ---------- lights ---------- */
let allOn = false;
const seen = new Set([0]);
function power(on) {
  allOn = on;
  $('power').setAttribute('aria-pressed', on);
  $('power').querySelector('span').textContent = t((on ? TEXT.powerOff : TEXT.powerOn)[theme]);
  [...$('track').children].forEach((s, i) => setTimeout(() => s.classList.toggle('lit', allOn || calm || seen.has(i)), on ? i * 130 : 0));
}

/* ---------- walking ---------- */
const N = PROJECTS.length, street = $('street'), track = $('track'), intro = $('intro');
const HERO = 1.1, SEG = 1.05; // screens of scroll for the opening, and for each step between shops
let calm = false, vw = 0, vh = 0, pitch = 0, cur = 0, focus = 0, wide = .42, raf = 0, last = -1;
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
function draw() {
  raf = 0;
  if (calm) return;
  const target = (scrollY - street.offsetTop) / innerHeight;
  cur += (target - cur) * .16;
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
    track.style.transform = `translateX(${dir * (vw / 2 - x * s)}px) scale(${s})`;
    $('far').style.transform = `translateX(${-(cam * vw * .22 + h * vw * .06)}px)`;
    root.style.setProperty('--n', Math.min(1, (cam + h * .4) / (N - 1.6)).toFixed(3));
    root.style.setProperty('--dash', `${dir * -cam * pitch % 96}px`);
    intro.style.opacity = 1 - h * 1.9;
    intro.style.transform = `translateY(${-h * vh * .35}px) scale(${1 + h * .5})`;
    intro.style.visibility = h > .55 ? 'hidden' : '';
    const drift = cur * 1.7, k = $('kite');
    const tall = vw < vh; // beside the text on wide screens, gone behind it on phones
    k.style.transform = `translate(${dir * (Math.sin(drift) * vw * .012 + (tall ? 0 : h * vw * .325))}px,${Math.cos(drift * 1.3) * vh * .03 - h * vh * (tall ? .1 : .29)}px) rotate(${Math.sin(drift * 1.6) * 14 + (target - cur) * 40}deg)`;
    k.style.opacity = tall ? 1 - h * 1.6 : 1;
    const here = h > .8 ? Math.round(cam) : -1;
    [...track.children].forEach((e, j) => {
      const on = j === here && Math.abs(cam - j) < .3;
      e.classList.toggle('here', on);
      if (on && !seen.has(j)) seen.add(j);
      if (seen.has(j) && !e.classList.contains('lit')) e.classList.add('lit');
    });
    $('stops').classList.toggle('show', here >= 0);
    [...$('stops').children].forEach((b, j) => {
      b.classList.toggle('seen', seen.has(j));
      j === here ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current');
    });
    ask();
  }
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
document.querySelector('[data-go]').addEventListener('click', (e) => { e.preventDefault(); goTo(0); });
$('power').addEventListener('click', () => power(!allOn));

/* ---------- language ---------- */
$('lang').addEventListener('click', () => {
  L = L ? 0 : 1;
  try { localStorage.setItem('lang', L ? 'en' : 'ar'); } catch { /* not remembered, still switched */ }
  render();
});

/* ---------- posters ---------- */
const wall = $('wall'), big = $('big');
const slide = (d) => wall.scrollBy({ left: (L ? 1 : -1) * d * Math.min(420, wall.clientWidth * .8), behavior: calm ? 'auto' : 'smooth' });
$('prev').addEventListener('click', () => slide(-1));
$('next').addEventListener('click', () => slide(1));
wall.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') { e.preventDefault(); slide(L ? -1 : 1); }
  if (e.key === 'ArrowRight') { e.preventDefault(); slide(L ? 1 : -1); }
});
wall.addEventListener('click', (e) => {
  const img = e.target.closest('button')?.querySelector('img');
  if (!img) return;
  const to = big.querySelector('img'); to.src = img.src; to.alt = img.alt; big.showModal();
});
big.addEventListener('click', () => big.close());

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
}
