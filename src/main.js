import { HOST, HERO, TICKER, STATS, HOSTS, PHOTO_ROWS, PHOTOS, CLIPS, ACTING } from './data.js?v=20261130-3';

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const img = (id) => `img/${id}.webp`;
const thumb = (id) => `img/thumb/${id}.webp`;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const saveData = !!navigator.connection?.saveData;
const phone = matchMedia('(max-width: 759px)');

const waLink = (what) => `https://wa.me/${HOST.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi Prathu, I'd like to book you to host ${what}. Date: , City: `)}`;
const WA = waLink('an event');

const ICON = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2a8.6 8.6 0 0 0-7.4 13l-1.2 4.4 4.5-1.2A8.6 8.6 0 1 0 12 3.2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8.3c.3-.6.6-.6.9-.6h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2 0 .5-.1.6l-.6.7c-.1.2-.2.3 0 .6.5.9 1.4 1.8 2.4 2.3.3.2.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.3.4.5 0 .5-.2 1.2-.7 1.6-.6.5-1.5.7-2.5.4-1.6-.5-3.1-1.5-4.3-2.9-1-1.2-1.6-2.4-1.7-3.4 0-.8.2-1.5.5-2.1Z" fill="currentColor"/></svg>',
  call: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h2.6l1.4 4.1-2 1.4a12 12 0 0 0 6.4 6.4l1.4-2 4.1 1.4v2.6a2 2 0 0 1-2.1 2A16.6 16.6 0 0 1 4.6 5.6a2 2 0 0 1 2-2.1Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/></svg>',
};

// ---------- text ----------
const binds = { line: HOST.line, tagline: HOST.tagline, intro: HOST.intro, base: HOST.base, 'acting-note': ACTING.note };
document.querySelectorAll('[data-bind]').forEach((el) => (el.textContent = binds[el.dataset.bind] ?? ''));
['#hero-book', '#bar-book', '#fab'].forEach((s) => ($(s).href = WA));
$('#fab').innerHTML = ICON.wa;
$('#acting-site').href = ACTING.site;

// ---------- hero video: sound on ----------
// Browsers never let a page start sound on its own, so: try to play WITH sound; if the browser
// says no, play muted and switch the sound on at the visitor's first tap, click or key press
// anywhere on the page. A mute button stays (auto-playing sound must be stoppable), and the
// video pauses when scrolled away or when the tab is hidden, so sound never plays in the background.
const hero = $('#hero'), hv = $('#hero-video'), hs = $('#hero-sound'), hsLabel = hs.querySelector('span');
$('#hero-poster').src = HERO.poster;
$('#hero-ambient').src = HERO.ambient;
let heroLoaded = false, userMuted = false;
const clipPlaying = () => [...document.querySelectorAll('.clip video')].some((v) => !v.paused);
// is the hero really on screen right now? (measured, so a stale observer reading can't block playback)
const heroOnScreen = () => { const r = hero.getBoundingClientRect(), h = innerHeight || document.documentElement.clientHeight; return r.bottom > h * 0.15 && r.top < h * 0.85; };
const canPlay = () => heroOnScreen() && !clipPlaying() && document.visibilityState === 'visible';

function loadHero(thenPlay = true) {
  if (heroLoaded) return;
  heroLoaded = true;
  hv.addEventListener('loadedmetadata', () => {
    try { hv.currentTime = HERO.start; } catch {}
    if (thenPlay) playHero();
  }, { once: true });
  hv.src = HERO.src;
}
// soundBlocked: the browser refused sound, so stay muted until the visitor taps. Without this,
// a second start attempt would un-mute the playing video and the browser would pause it.
let soundBlocked = false, starting = false;
function playHero() {
  if (!canPlay() || !hv.paused || starting) return; // already playing, or a start is in progress
  starting = true;
  hv.muted = userMuted || soundBlocked;
  hv.play().then(() => { starting = false; }, () => {
    if (hv.muted) { starting = false; setSoundLabel(); armSound(); return; } // even muted autoplay refused (iPhone Low Power Mode, some in-app browsers): the first tap starts it
    soundBlocked = true;                           // sound refused: play muted for now…
    hv.muted = true;
    hv.play().catch(() => setSoundLabel()).finally(() => { starting = false; });
    armSound();                                    // …and turn it on at the first interaction
  });
}
// the first tap / click / key anywhere turns the sound on (those count as permission for audio)
const SOUND_EVENTS = ['pointerup', 'touchend', 'click', 'keydown'];
function armSound() {
  if (armSound.on) return;
  armSound.on = true;
  SOUND_EVENTS.forEach((t) => addEventListener(t, soundOnFirstTouch, true));
}
function soundOnFirstTouch(e) {
  if (e.target.closest?.('#hero-sound')) return;   // the mute button handles itself
  armSound.on = false;
  SOUND_EVENTS.forEach((t) => removeEventListener(t, soundOnFirstTouch, true));
  soundBlocked = false;                            // a real tap: the browser now allows sound
  if (userMuted) return;
  if (!heroLoaded) loadHero(false);                // reduced motion / data saver: the video waits for this tap
  hv.muted = false;
  if (hv.paused && canPlay()) hv.play().catch(() => {});
  setSoundLabel();
}
function setSoundLabel() {
  hs.setAttribute('aria-pressed', String(!hv.muted && !hv.paused));
  hsLabel.textContent = hv.paused ? 'Play video' : hv.muted ? 'Sound on' : 'Mute';
}
hv.addEventListener('playing', () => { hv.classList.add('is-on'); setSoundLabel(); });
hv.addEventListener('pause', setSoundLabel);
hv.addEventListener('volumechange', setSoundLabel);
hv.addEventListener('timeupdate', () => { if (hv.currentTime >= HERO.loopTo) hv.currentTime = HERO.loopFrom; });
hv.addEventListener('ended', () => { hv.currentTime = HERO.loopFrom; hv.play().catch(() => {}); });
// the button: mute / unmute (play() must run inside the tap itself, or iPhones won't allow sound)
hs.addEventListener('click', () => {
  if (!heroLoaded) loadHero(false);
  if (hv.paused || hv.muted) { userMuted = false; soundBlocked = false; hv.muted = false; hv.play().catch(() => {}); }
  else { userMuted = true; hv.muted = true; }
  setSoundLabel();
});
if (reduce || saveData) { hsLabel.textContent = 'Play video'; armSound(); } // reduced motion / data saver: no autoplay; the first tap starts it
else loadHero(true);
// pause when scrolled away or the tab is hidden; resume (with sound) when back
new IntersectionObserver(([e]) => {
  if (!heroLoaded) return;
  if (e.isIntersecting) playHero(); else hv.pause();
}, { threshold: 0.15 }).observe(hero);
document.addEventListener('visibilitychange', () => {
  if (!heroLoaded) return;
  if (document.visibilityState === 'hidden') hv.pause(); else playHero();
});

// ---------- top bar + floating button ----------
const bar = $('#bar'), fab = $('#fab');
let lastY = scrollY, bookInView = false;
function onScroll() {
  const y = scrollY, heroH = hero.offsetHeight;
  bar.classList.toggle('is-top', y < heroH - 90);
  bar.classList.toggle('is-hidden', y > heroH && y > lastY + 2);
  if (y < lastY - 2) bar.classList.remove('is-hidden');
  fab.classList.toggle('is-hidden', y < heroH * 0.7 || bookInView);
  lastY = y;
}
addEventListener('scroll', onScroll, { passive: true });
new IntersectionObserver(([e]) => { bookInView = e.isIntersecting; onScroll(); }, { threshold: 0.2 }).observe($('#book'));
onScroll();

// ---------- ticker ----------
const tick = TICKER.map((t) => `<span>${esc(t)}</span>`).join('');
$('#ticker').innerHTML = tick + tick;
requestAnimationFrame(() => $('#ticker').style.setProperty('--tdur', `${Math.max(26, Math.round($('#ticker').scrollWidth / 2 / 50))}s`));

// ---------- stats: count up once ----------
$('#stats').innerHTML = STATS.map((s) => `
  <div class="stat"><div class="stat__n" data-n="${s.n}" data-suffix="${s.suffix}" aria-label="${s.n}${s.suffix}">${reduce ? s.n + s.suffix : '0' + s.suffix}</div>
  <div class="stat__label">${esc(s.label)}</div><div class="stat__sub">${esc(s.sub)}</div></div>`).join('');
if (!reduce) {
  new IntersectionObserver((es, o) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    o.disconnect();
    e.target.querySelectorAll('[data-n]').forEach((el) => {
      const n = +el.dataset.n, sfx = el.dataset.suffix, t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / 1200);
        el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + sfx;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }), { threshold: 0.35 }).observe($('#stats'));
}

// ---------- "He'll run your room": photo grid ----------
$('#hostgrid').innerHTML = HOSTS.map((h) => `
  <a class="host${h.size ? ' host--' + h.size : ''}" href="#book">
    <img src="${img(h.photo)}" alt="" loading="lazy" decoding="async" style="object-position:${h.pos}" />
    <div class="host__body"><h3 class="host__title">${esc(h.title)}</h3><p class="host__line">${esc(h.line)}</p></div>
  </a>`).join('');

// ---------- on stage: two sliding rows ----------
// Tiles get their size from CSS (fixed height + aspect ratio), so the loop length is known
// before any photo loads. The loop length is the distance between the two copies of the set.
let base = 0;
const rows = [...document.querySelectorAll('.marquee__row')].map((el, r) => {
  const items = PHOTO_ROWS[r], start = base;
  base += items.length;
  const set = (copy) => `<div class="marquee__set"${copy ? ' aria-hidden="true"' : ''}>${items.map((p, i) =>
    `<button type="button" class="tile${p.v ? ' tile--v' : ''}" data-i="${start + i}"${copy ? ' tabindex="-1"' : ''} aria-label="Open photo ${start + i + 1} of ${PHOTOS.length}"><img data-src="${thumb(p.id)}" alt="" draggable="false" decoding="async" /></button>`).join('')}</div>`;
  el.innerHTML = `<div class="marquee__track">${set(false)}${set(true)}</div>`;
  return { el, track: el.firstElementChild, dir: +el.dataset.dir, x: 0, v: 0, period: 1, drag: null, moved: false, hover: false, last: -1e9, visible: false };
});
function measure() { rows.forEach((o) => { const s = o.track.children; o.period = Math.max(1, s[1].offsetLeft - s[0].offsetLeft); }); }
measure();
addEventListener('resize', measure);
// load the photos as the section comes near
new IntersectionObserver(([e], o) => {
  if (!e.isIntersecting) return;
  o.disconnect();
  document.querySelectorAll('.marquee img[data-src]').forEach((im) => { im.src = im.dataset.src; im.removeAttribute('data-src'); });
}, { rootMargin: '700px 0px' }).observe($('#marquee'));

const speed = () => (reduce ? 0 : phone.matches ? 22 : 32); // px per second
rows.forEach((o) => {
  const el = o.el;
  new IntersectionObserver(([e]) => (o.visible = e.isIntersecting)).observe(el);
  el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') o.hover = true; });
  el.addEventListener('pointerleave', () => { o.hover = false; });
  el.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    o.drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, start: o.x, lastX: e.clientX, lastT: performance.now(), on: false };
    o.moved = false;
  });
  el.addEventListener('pointermove', (e) => {
    const d = o.drag;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x0, dy = e.clientY - d.y0;
    if (!d.on) {
      if (Math.abs(dx) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) { o.drag = null; return; } // vertical: let the page scroll
      d.on = true; o.moved = true; o.v = 0;
      try { el.setPointerCapture(e.pointerId); } catch {}
      el.classList.add('is-dragging');
    }
    const now = performance.now(), dt = Math.max(1, now - d.lastT);
    o.v = (-(e.clientX - d.lastX) / dt) * 1000;
    d.lastX = e.clientX; d.lastT = now;
    o.x = d.start - dx; o.last = now;
  });
  const end = (e) => { if (!o.drag || o.drag.id !== e.pointerId) return; o.drag = null; o.last = performance.now(); el.classList.remove('is-dragging'); };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('click', (e) => { if (o.moved) { e.stopPropagation(); e.preventDefault(); o.moved = false; } }, true);
  el.addEventListener('wheel', (e) => {
    const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
    if (!dx) return;
    e.preventDefault(); o.x += dx; o.v = 0; o.last = performance.now();
  }, { passive: false });
  el.addEventListener('focusin', (e) => { // keyboard: bring the focused photo into view
    const b = e.target.closest('.tile'); if (!b) return;
    el.scrollLeft = 0; o.x = Math.max(0, b.offsetLeft - 16); o.v = 0; o.last = performance.now();
  });
});
let gT = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - gT) / 1000);
  gT = now;
  const locked = document.body.classList.contains('is-locked');
  for (const o of rows) {
    if (!o.drag?.on && !locked) {
      const target = now - o.last > 1800 && !o.hover ? speed() * o.dir : 0;
      if (now - o.last < 1800 && Math.abs(o.v) > 1) o.v *= Math.pow(0.03, dt); // glide after a swipe
      else o.v += (target - o.v) * Math.min(1, dt * 2.5);                      // ease back into auto-play
      o.x += o.v * dt;
    }
    o.x = ((o.x % o.period) + o.period) % o.period;
    if (o.visible) o.track.style.transform = `translate3d(${-o.x}px,0,0)`;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ---------- photo viewer ----------
const viewer = $('#viewer'), vImg = $('#v-img'), vCount = $('#v-count');
let at = 0, lastFocus = null;
function show(k) { at = (k + PHOTOS.length) % PHOTOS.length; vImg.src = img(PHOTOS[at]); vImg.alt = `Prathu on stage, photo ${at + 1}`; vCount.textContent = `${at + 1} / ${PHOTOS.length}`; }
function openViewer(i) { lastFocus = document.activeElement; viewer.hidden = false; document.body.classList.add('is-locked'); show(i); $('#v-close').focus(); }
function closeViewer() { viewer.hidden = true; document.body.classList.remove('is-locked'); lastFocus?.focus(); }
$('#marquee').addEventListener('click', (e) => { const b = e.target.closest('.tile[data-i]'); if (b) openViewer(+b.dataset.i); });
$('#v-close').addEventListener('click', closeViewer);
$('#v-prev').addEventListener('click', () => show(at - 1));
$('#v-next').addEventListener('click', () => show(at + 1));
viewer.addEventListener('click', (e) => { if (e.target === viewer) closeViewer(); });
addEventListener('keydown', (e) => {
  if (viewer.hidden) return;
  if (e.key === 'Escape') closeViewer();
  if (e.key === 'ArrowLeft') show(at - 1);
  if (e.key === 'ArrowRight') show(at + 1);
  if (e.key === 'Tab') { // keep focus inside the viewer
    const f = [...viewer.querySelectorAll('button')], i = f.indexOf(document.activeElement);
    e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  }
});
let vsx = null;
viewer.addEventListener('pointerdown', (e) => (vsx = e.clientX));
viewer.addEventListener('pointerup', (e) => { if (vsx == null) return; const dx = e.clientX - vsx; vsx = null; if (Math.abs(dx) > 40) show(at + (dx < 0 ? 1 : -1)); });

// ---------- watch: one clip plays at a time ----------
$('#clips').innerHTML = CLIPS.map((c) => `
  <div class="clip">
    <video preload="none" playsinline poster="${c.poster}" data-src="${c.src}"></video>
    <button class="clip__play" type="button" aria-label="Play: ${esc(c.label)}"><i></i></button>
    <span class="clip__label">${esc(c.label)}</span>
  </div>`).join('');
const clipVideos = [...document.querySelectorAll('.clip video')];
$('#clips').addEventListener('click', (e) => {
  const btn = e.target.closest('.clip__play'); if (!btn) return;
  const card = btn.closest('.clip'), v = card.querySelector('video');
  if (!v.src) v.src = v.dataset.src;
  v.controls = true;
  card.classList.add('is-playing');
  v.play().catch(() => {});
});
clipVideos.forEach((v) => v.addEventListener('play', () => {
  clipVideos.forEach((o) => { if (o !== v) o.pause(); });
  hv.pause();
}));

// ---------- on screen ----------
$('#films').innerHTML = ACTING.films.map((f) => {
  const art = f.poster
    ? `<img src="${img(f.poster)}" alt="${esc(f.title)} poster" loading="lazy" />`
    : `<span class="film__ph"><b>${esc(f.title)}</b><small>${esc(f.meta)}</small></span>`;
  const tag = f.tag ? `<span class="film__tag">${esc(f.tag)}</span>` : '';
  return `<article class="film"><div class="film__art">${art}${tag}</div><h3>${esc(f.title)}</h3><p>${esc(f.meta)}</p></article>`;
}).join('');

// ---------- booking ----------
const ways = [
  { icon: ICON.wa, label: 'WhatsApp', value: HOST.phoneLabel, href: WA, ext: true, main: true },
  { icon: ICON.call, label: 'Call', value: HOST.phoneLabel, href: `tel:${HOST.phone}` },
  { icon: ICON.mail, label: 'Email', value: HOST.email, href: `mailto:${HOST.email}?subject=${encodeURIComponent('Booking enquiry for Prathu')}` },
  { icon: ICON.ig, label: 'Instagram', value: `${HOST.handle}, ${HOST.followers} followers`, href: HOST.instagram, ext: true },
];
$('#ways').innerHTML = ways.map((w) => `<li><a class="way${w.main ? ' way--main' : ''}" href="${w.href}"${w.ext ? ' target="_blank" rel="noopener"' : ''}>${w.icon}<span><b>${esc(w.label)}</b><small>${esc(w.value)}</small></span><i aria-hidden="true">›</i></a></li>`).join('');

const details = [
  'Prathu (Prathosh), anchor and host, Chennai',
  `WhatsApp / Call: ${HOST.phoneLabel}`,
  `Email: ${HOST.email}`,
  `Instagram: ${HOST.instagram}`,
].join('\n');
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('is-on');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('is-on'), 2200);
}
$('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(details); toast('Contact details copied'); }
  catch { toast('Copy isn’t allowed in this browser. Long-press the details above instead.'); }
});
