/* ============================================================
   NETWAVE INGENIERÍA — Scripts principales
   Archivo: scripts.js
   ============================================================ */

// ── CURSOR PERSONALIZADO ─────────────────────────────────────
const cursor    = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

if (cursor && cursorRing) {

  // Seguir el puntero del mouse
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';

    // El anillo sigue con un leve retraso
    setTimeout(() => {
      cursorRing.style.left = e.clientX + 'px';
      cursorRing.style.top  = e.clientY + 'px';
    }, 80);
  });

  // Agrandar cursor al pasar sobre enlaces y botones
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width       = '20px';
      cursor.style.height      = '20px';
      cursorRing.style.width   = '50px';
      cursorRing.style.height  = '50px';
      cursorRing.style.borderColor = 'rgba(0,212,255,0.8)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width       = '12px';
      cursor.style.height      = '12px';
      cursorRing.style.width   = '36px';
      cursorRing.style.height  = '36px';
      cursorRing.style.borderColor = 'rgba(0,212,255,0.5)';
    });
  });
}

// ── MENÚ HAMBURGUESA (MÓVIL) ─────────────────────────────────
const menuBtn    = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
}

// Cerrar el menú móvil al hacer clic en un enlace
function closeMobile() {
  if (mobileMenu) mobileMenu.classList.remove('open');
}

// ── SCROLL REVEAL (animación de aparición al hacer scroll) ───
const reveals  = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Pequeño retraso escalonado por elemento
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => observer.observe(el));

// ── EFECTO DE SCROLL EN NAVBAR ───────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (nav) {
    nav.style.borderBottomColor = window.scrollY > 50
      ? 'rgba(0,212,255,0.25)'
      : 'rgba(0,212,255,0.15)';
  }
});
