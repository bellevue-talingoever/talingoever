// Interactie voor Stoeterij Haalstra.
// Bron voor js/main.min.js — opnieuw bouwen: zie README.md
import Lenis from 'lenis';
import { startScene } from './scene3d.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const PAARDEN = window.PAARDEN || [];
const INFO = window.STOETERIJ || {};
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Hulpjes ---------- */
const STATUS = { 'te-koop': 'Te koop', verkocht: 'Verkocht', eigen: 'Eigen stal' };
const CAT = { hengst: 'Hengst', merrie: 'Merrie', jong: 'Jong paard' };

function datum(d) {
  if (!d) return '';
  return new Date(d + 'T12:00:00').toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
}
function leeftijd(d) {
  if (!d) return '';
  const b = new Date(d), n = new Date();
  let j = n.getFullYear() - b.getFullYear();
  if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) j--;
  return j < 1 ? 'veulen' : `${j} jaar`;
}
const naamVan = (x) => (typeof x === 'string' ? x : x?.naam || '');
const vindPaard = (naam) => PAARDEN.find((p) => p.naam === naam);
function paardLink(naam) {
  const p = vindPaard(naam);
  return p ? `<a href="paard.html#${encodeURIComponent(p.id)}">${esc(naam)}</a>` : esc(naam);
}
function img(src, alt, cls = '') {
  return `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" onerror="this.closest('.ph')?.classList.add('no-photo');this.remove()">`;
}

const BEGRIP = window.BEGRIPPEN || {};
function term(woord, label = woord) {
  const key = Object.keys(BEGRIP).find((k) => String(woord).includes(k));
  return key ? `<span class="tip" tabindex="0" data-tip="${esc(BEGRIP[key])}">${esc(label)}</span>` : esc(label);
}

/* ---------- Informatieblokken ---------- */
function renderInfo() {
  const fill = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };
  fill('#timeline', (window.GESCHIEDENIS || []).map((g) => `<li class="reveal"><b>${esc(g.jaar)}</b><p>${esc(g.tekst)}</p></li>`).join(''));
  fill('#kenmerken', (window.KENMERKEN || []).map((k) => `<li class="reveal">${esc(k)}</li>`).join(''));
  fill('#flips', Object.entries(BEGRIP).map(([k, v]) => `
    <button class="flip reveal" aria-label="${esc(k)}: ${esc(v)}"><span class="flip-in">
      <span class="flip-front">${esc(k)}</span><span class="flip-back">${esc(v)}</span>
    </span></button>`).join(''));
  fill('#gezond', (window.GEZOND || []).map((g) => `<div class="reveal"><b>${esc(g.groot)}</b><span>${esc(g.klein)}</span><p>${esc(g.tekst)}</p></div>`).join(''));
  const nu = new Date().getMonth() + 1;
  const MND = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
  fill('#year-strip', MND.map((m, i) => {
    const ev = (window.FOKJAAR || []).find((e) => e.maand === i + 1);
    return `<div class="month${ev ? ' has' : ''}${i + 1 === nu ? ' now' : ''}" style="--i:${i}"><small>${m}</small>${ev ? `<b>${esc(ev.titel)}</b><span>${esc(ev.tekst)}</span>` : ''}</div>`;
  }).join(''));
  fill('#koop-steps', (window.KOOPSTAPPEN || []).map((k, i) => `<li class="reveal"><b>${i + 1}</b><h3>${esc(k.titel)}</h3><p>${esc(k.tekst)}</p></li>`).join(''));
  fill('#faq', (window.FAQ || []).map((f) => `<details class="reveal"><summary>${esc(f.v)}</summary><p>${esc(f.a)}</p></details>`).join(''));
  $$('.flip').forEach((f) => f.addEventListener('click', () => f.classList.toggle('flipped')));
}

/* ---------- Kaart ---------- */
function kaart(p) {
  const foto = p.fotos?.[0];
  const badges = [
    p.status !== 'eigen' ? `<span class="badge badge-${p.status}">${STATUS[p.status]}</span>` : '',
    p.voorbeeld ? '<span class="badge badge-voorbeeld">Voorbeeld</span>' : '',
  ].join('');
  return `
  <a class="horse-card tilt reveal" data-cat="${esc(p.categorie)}" href="paard.html#${encodeURIComponent(p.id)}">
    <div class="ph ${foto ? '' : 'no-photo'}">${foto ? img(foto, p.naam) : ''}<div class="badges">${badges}</div></div>
    <div class="hc-body">
      <p class="hc-meta">${esc(CAT[p.categorie] || p.geslacht)} · ${esc(p.geboortedatum?.slice(0, 4))}${p.predicaten?.length ? ' · ' + esc(p.predicaten.join(', ')) : ''}</p>
      <h3>${esc(p.naam)}</h3>
      <p class="hc-ped">${esc(naamVan(p.stamboom?.vader))} <span>×</span> ${esc(naamVan(p.stamboom?.moeder))}</p>
      <p class="hc-text">${esc(p.korte)}</p>
      <span class="hc-more">${p.prijs && p.status === 'te-koop' ? `<b>${esc(p.prijs)}</b>` : ''}Bekijk paard <i>→</i></span>
    </div>
    <span class="glare" aria-hidden="true"></span>
  </a>`;
}

function renderHome() {
  const grid = $('#horse-grid');
  const sale = $('#sale-grid');
  if (grid) grid.innerHTML = PAARDEN.filter((p) => p.status !== 'verkocht').map(kaart).join('');
  if (sale) {
    const tk = PAARDEN.filter((p) => p.status === 'te-koop');
    sale.innerHTML = tk.length ? tk.map(kaart).join('') : '<p class="muted">Op dit moment hebben we geen paarden te koop. Neem gerust contact op voor toekomstige veulens.</p>';
  }
  $$('.chip').forEach((chip) => chip.addEventListener('click', () => {
    $$('.chip').forEach((c) => c.classList.toggle('is-active', c === chip));
    const f = chip.dataset.filter;
    $$('#horse-grid .horse-card').forEach((c, i) => {
      const show = f === 'alle' || c.dataset.cat === f;
      c.classList.toggle('is-hidden', !show);
      if (show) { c.classList.remove('in'); setTimeout(() => c.classList.add('in'), 40 + i * 50); }
    });
  }));
  const actief = PAARDEN.filter((p) => p.status !== 'verkocht');
  const set = (sel, n) => { const el = $(sel); if (el) el.dataset.count = n; };
  set('[data-stat="paarden"]', actief.length);
  set('[data-stat="ster"]', actief.filter((p) => p.predicaten?.includes('Ster')).length);
  set('[data-stat="jong"]', actief.filter((p) => p.categorie === 'jong').length);
  const contact = $('.contact address');
  if (contact && (INFO.telefoon || INFO.email)) {
    contact.insertAdjacentHTML('beforeend',
      (INFO.telefoon ? `<br><br><a href="tel:${esc(INFO.telefoon.replace(/\s/g, ''))}">${esc(INFO.telefoon)}</a>` : '') +
      (INFO.email ? `<br><a href="mailto:${esc(INFO.email)}">${esc(INFO.email)}</a>` : ''));
  }
}

/* ---------- Detailpagina ---------- */
function stamboom(p) {
  const s = p.stamboom || {};
  const kol = (x) => (typeof x === 'object' && x ? x : { naam: x });
  const v = kol(s.vader), m = kol(s.moeder);
  const gen2 = [kol(v.vader), kol(v.moeder), kol(m.vader), kol(m.moeder)];
  const gen3 = gen2.flatMap((g) => [g.vader, g.moeder]);
  const cel = (n, sex, i) => `<div class="ped-cell ${sex}" style="--i:${i}">${n ? paardLink(naamVan(n)) : '<span class="muted">onbekend</span>'}</div>`;
  return `
  <div class="pedigree reveal">
    <div class="ped-col">${cel(v, 'm', 0)}${cel(m, 'f', 1)}</div>
    <div class="ped-col">${gen2.map((g, i) => cel(g, i % 2 ? 'f' : 'm', 2 + i)).join('')}</div>
    <div class="ped-col">${gen3.map((g, i) => cel(g, i % 2 ? 'f' : 'm', 6 + i)).join('')}</div>
  </div>`;
}

function video(v) {
  if (v.type === 'youtube') return `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${esc(v.id)}" title="${esc(v.titel || 'Video')}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
  if (v.type === 'mp4') return `<div class="video"><video src="${esc(v.src)}" controls playsinline preload="metadata"></video></div>`;
  return '';
}

function renderHorse() {
  const id = decodeURIComponent(location.hash.slice(1)) || new URLSearchParams(location.search).get('id');
  const i = Math.max(0, PAARDEN.findIndex((p) => p.id === id));
  const p = PAARDEN[i];
  const root = $('#horse');
  if (!p) { root.innerHTML = '<section class="section"><h1>Paard niet gevonden</h1><a href="index.html#paarden">Terug naar het overzicht</a></section>'; return; }
  document.title = `${p.naam} — Stoeterij Haalstra`;

  const vader = naamVan(p.stamboom?.vader), moeder = naamVan(p.stamboom?.moeder);
  const mv = naamVan(p.stamboom?.moeder?.vader);
  const rij = (k, v) => (v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : '');
  const nakomelingen = PAARDEN.filter((x) => naamVan(x.stamboom?.vader) === p.naam || naamVan(x.stamboom?.moeder) === p.naam);
  const prev = PAARDEN[(i - 1 + PAARDEN.length) % PAARDEN.length], next = PAARDEN[(i + 1) % PAARDEN.length];
  const fotos = p.fotos || [];

  root.innerHTML = `
  <section class="detail-hero">
    <canvas class="hero-canvas" aria-hidden="true"></canvas>
    <div class="detail-grid">
      <div class="detail-photo tilt reveal">
        <div class="ph ${fotos[0] ? '' : 'no-photo'}">${fotos[0] ? img(fotos[0], p.naam) : ''}</div>
        <span class="glare" aria-hidden="true"></span>
      </div>
      <div class="detail-intro">
        <a class="back reveal" href="index.html#paarden">← Alle paarden</a>
        <p class="eyebrow reveal">${esc(CAT[p.categorie] || '')} · ${esc(p.ras)}</p>
        <h1 class="reveal">${esc(p.naam)}</h1>
        <p class="detail-ped reveal">${paardLink(vader)} <span>×</span> ${paardLink(moeder)}${mv ? ` <small>(mv. ${paardLink(mv)})</small>` : ''}</p>
        <div class="badges static reveal">
          ${(p.predicaten || []).map((x) => `<span class="badge badge-pred">${term(x)}</span>`).join('')}
          <span class="badge badge-${p.status}">${STATUS[p.status] || ''}</span>
          ${p.voorbeeld ? '<span class="badge badge-voorbeeld">Voorbeeldpaard</span>' : ''}
        </div>
        <div class="quick reveal">
          <div><b>${esc(leeftijd(p.geboortedatum))}</b><span>leeftijd</span></div>
          <div><b>${esc(p.stokmaat || '—')}</b><span>stokmaat</span></div>
          <div><b>${esc(p.kleur || '—')}</b><span>kleur</span></div>
        </div>
        ${p.status === 'te-koop' ? `<a class="btn btn-primary magnetic reveal" href="index.html#contact">${p.prijs ? esc(p.prijs) + ' · ' : ''}Informeer naar ${esc(p.naam.split(' ')[0])}</a>` : ''}
      </div>
    </div>
  </section>

  <section class="section detail-body">
    <div class="detail-cols">
      <div>
        <p class="eyebrow reveal">Over ${esc(p.naam.split(' ')[0])}</p>
        <p class="lead reveal">${esc(p.beschrijving)}</p>
        ${p.sport ? `<p class="reveal muted"><b>Sport / opleiding:</b> ${esc(p.sport)}</p>` : ''}
        ${p.keuringen?.length ? `
        <h2 class="h3 reveal">Keuringen</h2>
        <ul class="keuringen">${p.keuringen.map((k) => `<li class="reveal"><time>${esc(k.jaar)}</time><span>${term(k.titel)}</span><b>${esc(k.resultaat)}</b></li>`).join('')}</ul>` : ''}
      </div>
      <dl class="facts reveal tilt">
        <h2 class="h3">Fokgegevens</h2>
        ${rij('Naam', esc(p.naam))}
        ${rij('Geboortedatum', esc(datum(p.geboortedatum)))}
        ${rij('Geslacht', esc(p.geslacht))}
        ${rij('Ras', esc(p.ras))}
        ${rij('Stamboek', term(p.stamboek, p.stamboek))}
        ${rij('Predicaten', (p.predicaten || []).map((x) => term(x)).join(', '))}
        ${rij('Kleur', esc(p.kleur))}
        ${rij('Stokmaat', esc(p.stokmaat))}
        ${rij('Vader', paardLink(vader))}
        ${rij('Moeder', paardLink(moeder))}
        ${rij('Moedersvader', paardLink(mv))}
        ${rij(term('Inteelt'), esc(p.inteelt))}
        ${rij(term('UELN'), esc(p.ueln))}
        ${rij('Chipnummer', esc(p.chip))}
        ${rij('Fokker', esc(p.fokker))}
        ${rij('Eigenaar', esc(p.eigenaar))}
      </dl>
    </div>
  </section>

  <section class="section">
    <p class="eyebrow reveal">Afstamming</p>
    <h2 class="reveal">Stamboom <em>in drie generaties</em></h2>
    ${stamboom(p)}
  </section>

  <section class="section">
    <p class="eyebrow reveal">Galerij</p>
    <h2 class="reveal">Foto's</h2>
    ${fotos.length ? `<div class="gallery">${fotos.map((f, n) => `<button class="ph g-item reveal tilt" data-n="${n}" aria-label="Foto ${n + 1} vergroten">${img(f, `${p.naam}, foto ${n + 1}`)}<span class="glare" aria-hidden="true"></span></button>`).join('')}</div>` : '<p class="muted reveal">Foto\'s volgen binnenkort.</p>'}
    ${p.voorbeeld ? '<p class="credit">Tijdelijke foto\'s: Wikimedia Commons (vrije licentie).</p>' : ''}
  </section>

  <section class="section">
    <p class="eyebrow reveal">In beweging</p>
    <h2 class="reveal">Video's</h2>
    ${p.videos?.length ? `<div class="videos">${p.videos.map(video).join('')}</div>` : '<div class="video-empty reveal"><span class="play" aria-hidden="true"></span><p>Video\'s van ' + esc(p.naam.split(' ')[0]) + ' volgen binnenkort.</p></div>'}
  </section>

  ${nakomelingen.length ? `
  <section class="section">
    <p class="eyebrow reveal">Nakomelingen</p>
    <h2 class="reveal">Familie <em>op stal</em></h2>
    <div class="horse-grid">${nakomelingen.map(kaart).join('')}</div>
  </section>` : ''}

  <nav class="pager section" aria-label="Andere paarden">
    <a href="paard.html#${encodeURIComponent(prev.id)}" class="reveal"><small>← Vorige</small>${esc(prev.naam)}</a>
    <a href="paard.html#${encodeURIComponent(next.id)}" class="reveal"><small>Volgende →</small>${esc(next.naam)}</a>
  </nav>`;

  // Lightbox
  const lb = $('#lightbox'), lbImg = $('img', lb);
  let cur = 0;
  const show = (n) => { cur = (n + fotos.length) % fotos.length; lbImg.src = fotos[cur]; lbImg.alt = `${p.naam}, foto ${cur + 1}`; };
  const open = (n) => { show(n); lb.hidden = false; requestAnimationFrame(() => lb.classList.add('open')); $('.lb-close', lb).focus(); };
  const close = () => { lb.classList.remove('open'); setTimeout(() => (lb.hidden = true), 300); };
  $$('.g-item').forEach((b) => b.addEventListener('click', () => open(+b.dataset.n)));
  $('.lb-close', lb).addEventListener('click', close);
  $('.lb-prev', lb).addEventListener('click', () => show(cur - 1));
  $('.lb-next', lb).addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
}

/* ---------- Effecten ---------- */
function reveals() {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach((el) => {
    const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
    el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 8) * 70}ms`);
    io.observe(el);
  });
}

function tilt() {
  if (!fine || reduced) return;
  $$('.tilt').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--rx', `${-y * 10}deg`);
      el.style.setProperty('--ry', `${x * 12}deg`);
      el.style.setProperty('--gx', `${(x + 0.5) * 100}%`);
      el.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
      el.classList.add('tilting');
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
      el.classList.remove('tilting');
    });
  });
  $$('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
  const glow = $('.cursor-glow');
  let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy;
  addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; glow.classList.add('on'); }, { passive: true });
  (function loop() {
    gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
    glow.style.transform = `translate(${gx}px, ${gy}px)`;
    requestAnimationFrame(loop);
  })();
  const logo = $('.hero-logo');
  if (logo) addEventListener('pointermove', (e) => {
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    logo.style.setProperty('--lx', `${x * 18}deg`);
    logo.style.setProperty('--ly', `${-y * 14}deg`);
  }, { passive: true });
}

function counters() {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const end = +e.target.dataset.count, suf = e.target.dataset.suffix || '';
    const t0 = performance.now(), dur = reduced ? 1 : 1600;
    (function step(t) {
      const k = Math.min((t - t0) / dur, 1), ease = 1 - Math.pow(1 - k, 4);
      e.target.textContent = Math.round(end * ease) + suf;
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach((el) => io.observe(el));
}

function nav(lenis) {
  const header = $('.nav'), toggle = $('.nav-toggle'), menu = $('#menu');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  toggle.addEventListener('click', () => {
    const open = header.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="#"]');
    if (!a) return;
    const url = new URL(a.href);
    if (url.pathname !== location.pathname) return;
    const target = url.hash && $(url.hash);
    if (!target) return;
    e.preventDefault();
    header.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
    lenis ? lenis.scrollTo(target, { offset: -70, duration: 1.4 }) : target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  });
}

function form() {
  const f = $('#contact-form');
  if (!f) return;
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(f);
    const subject = `${d.get('onderwerp')} — ${d.get('naam')}`;
    const body = `${d.get('bericht')}\n\n${d.get('naam')}\n${d.get('email')}`;
    location.href = `mailto:${INFO.email || ''}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    $('.form-note', f).textContent = 'Uw e-mailprogramma wordt geopend om het bericht te versturen.';
  });
}

/* ---------- Start ---------- */
const page = document.body.dataset.page;
if (page === 'home') { renderHome(); renderInfo(); }
if (page === 'paard') {
  renderHorse();
  addEventListener('hashchange', () => { renderHorse(); reveals(); tilt(); scrollTo(0, 0); lenis?.scrollTo(0, { immediate: true }); const c = $('.hero-canvas'); if (c) { try { startScene(c, { reduced }); } catch { c.remove(); } } });
}
$$('.year').forEach((y) => (y.textContent = new Date().getFullYear()));

let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
}
nav(lenis);
reveals();
tilt();
counters();
form();
document.body.classList.add('ready');

const canvas = $('.hero-canvas');
if (canvas) {
  try { startScene(canvas, { reduced }); } catch { canvas.remove(); }
}

// Ankers bij binnenkomst vanaf een andere pagina
if (page === 'home' && location.hash && $(location.hash)) {
  setTimeout(() => (lenis ? lenis.scrollTo($(location.hash), { offset: -70, immediate: true }) : $(location.hash).scrollIntoView()), 60);
}
