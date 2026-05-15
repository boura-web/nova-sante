/* ==========================================================================
   NOVA SANTÉ — Script principal
   Rôle : menu mobile, animations légères, comptage des chiffres clés
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 1. MENU MOBILE (burger) ----------------------------------- */
  const toggle = document.querySelector('.nav__toggle');
  const navList = document.querySelector('.nav__list');

  if (toggle && navList) {
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('is-open');
      navList.classList.toggle('is-open');

      // Bloque le scroll du body quand le menu est ouvert
      document.body.style.overflow = navList.classList.contains('is-open') ? 'hidden' : '';
    });

    // Ferme le menu quand on clique sur un lien
    navList.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('is-open');
        navList.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- 2. ANNÉE DYNAMIQUE DANS LE FOOTER ------------------------- */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- 3. ANIMATION AU SCROLL DES CHIFFRES CLÉS ------------------ */
  // Compte les chiffres clés quand ils entrent dans la zone visible
  const statNumbers = document.querySelectorAll('.stat__number[data-target]');

  if (statNumbers.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateNumber(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => observer.observe(el));
  }

  function animateNumber(el) {
    const target = parseInt(el.dataset.target, 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1500; // ms
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      // Easing pour rendre la fin plus douce
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = prefix + value.toLocaleString('fr-FR') + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

});