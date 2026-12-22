// Mobiel menu
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
menu.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

// Filter paarden te koop
const chips = document.querySelectorAll('.chip');
const sales = document.querySelectorAll('.sale');
chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.classList.toggle('is-active', c === chip));
    const f = chip.dataset.filter;
    sales.forEach((s) => { s.hidden = f !== 'alle' && s.dataset.cat !== f; });
  });
});

// Contactformulier: opent het e-mailprogramma met een ingevuld bericht
const form = document.getElementById('contact-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = new FormData(form);
  const subject = `${d.get('onderwerp')} — ${d.get('naam')}`;
  const body = `${d.get('bericht')}\n\n${d.get('naam')}\n${d.get('email')}`;
  window.location.href = `mailto:info@example.nl?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  form.querySelector('.form-note').textContent = 'Uw e-mailprogramma wordt geopend om het bericht te versturen.';
});

document.getElementById('year').textContent = new Date().getFullYear();
