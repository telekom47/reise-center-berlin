/* ===== HEADER SCROLL ===== */
const header = document.getElementById('header');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 50);
  backToTop.classList.toggle('visible', y > 400);
});

/* ===== MOBILE MENU ===== */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  nav.classList.toggle('open');
  burger.classList.toggle('active');
});

nav.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.classList.remove('active');
  });
});

/* ===== HERO SLIDER ===== */
const slides = document.querySelectorAll('.hero__slide');
let current = 0;

function nextSlide() {
  slides[current].classList.remove('active');
  current = (current + 1) % slides.length;
  slides[current].classList.add('active');
}

setInterval(nextSlide, 5000);

/* ===== SCROLL REVEAL ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ===== COUNTDOWN TIMERS ===== */
function createCountdown(elementId, hoursFromNow) {
  const el = document.getElementById(elementId);
  if (!el) return;

  const end = new Date(Date.now() + hoursFromNow * 3600 * 1000);

  function update() {
    const diff = end - Date.now();
    if (diff <= 0) { el.textContent = 'Angebot abgelaufen'; return; }
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    el.textContent = `⏱ Noch ${h}h ${m}m ${s}s gültig`;
  }

  update();
  setInterval(update, 1000);
}

createCountdown('countdown1', 47);
createCountdown('countdown2', 23);
createCountdown('countdown3', 72);

/* ===== MODAL ===== */
const modalOverlay = document.getElementById('modalOverlay');
const modalDest = document.getElementById('modalDest');

function openModal(dest) {
  modalDest.textContent = dest;
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ===== SEARCH FORM ===== */
function handleSearch(e) {
  e.preventDefault();
  const dest = e.target.destination.value;
  if (!dest) {
    alert('Bitte wählen Sie ein Reiseziel aus.');
    return;
  }
  openModal(dest || 'Ihr Traumziel');
}

/* ===== BOOKING FORM ===== */
function handleBooking(e) {
  e.preventDefault();
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');

  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Wird gesendet...';
  btn.disabled = true;

  setTimeout(() => {
    form.querySelectorAll('input:not([type="checkbox"]), select, textarea').forEach(el => el.value = '');
    success.classList.add('show');
    btn.textContent = 'Kostenlose Beratung anfragen ✈';
    btn.disabled = false;
    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1200);
}

/* ===== SMOOTH ANCHOR SCROLL WITH OFFSET ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 76;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  });
});

/* ===== SET MIN DATE FOR DATE INPUTS ===== */
const today = new Date().toISOString().split('T')[0];
document.querySelectorAll('input[type="date"]').forEach(input => {
  input.min = today;
});
