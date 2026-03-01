/* ═══════════════════════════════════════
   GOLD — main.js v4
   Minimal Vintage · Clean & Fluid
═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar scroll state ── */
  const navbar = document.getElementById('navbar');
  const upBtn  = document.getElementById('upBtn');

  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 60);
    upBtn?.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  upBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ── Mobile menu ── */
  const hbg    = document.getElementById('hbg');
  const mobNav = document.getElementById('mobNav');

  hbg?.addEventListener('click', () => {
    const open = mobNav?.classList.toggle('open');
    const spans = hbg.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'rotate(45deg) translate(4.5px, 4.5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(4.5px, -4.5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  document.addEventListener('click', (e) => {
    if (mobNav?.classList.contains('open')
      && !mobNav.contains(e.target)
      && !hbg?.contains(e.target)) {
      mobNav.classList.remove('open');
      hbg?.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  /* ── Search overlay ── */
  const searchOverlay = document.getElementById('searchOverlay');

  document.querySelectorAll('.search-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      searchOverlay?.classList.add('open');
      setTimeout(() => searchOverlay?.querySelector('input')?.focus(), 120);
    });
  });

  document.querySelector('.search-close')?.addEventListener('click', () => {
    searchOverlay?.classList.remove('open');
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') searchOverlay?.classList.remove('open');
  });

  /* ── HERO SLIDESHOW ── */
  const slides   = document.querySelectorAll('.hslide');
  const dots     = document.querySelectorAll('.sdot');
  const progBar  = document.getElementById('progBar');
  const counter  = document.getElementById('slideCounter');

  let current  = 0;
  let progVal  = 0;
  let progInt  = null;
  const DURATION = 4500; // ms per slide
  const TICK     = 50;   // progress update interval ms

  function goSlide(n) {
    slides[current]?.classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current]?.classList.add('active');
    dots[current]?.classList.add('active');
    if (counter) counter.textContent = String(current + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
    resetProgress();
  }

  function resetProgress() {
    progVal = 0;
    if (progBar) progBar.style.width = '0%';
    clearInterval(progInt);
    progInt = setInterval(() => {
      progVal += (TICK / DURATION) * 100;
      if (progBar) progBar.style.width = progVal + '%';
      if (progVal >= 100) {
        goSlide(current + 1);
      }
    }, TICK);
  }

  // Dot clicks
  dots.forEach((dot, i) => dot.addEventListener('click', () => goSlide(i)));

  // Start
  if (slides.length) resetProgress();

  /* ── Smooth scroll for hero "Explorer" btn ── */
  document.querySelector('.js-scroll-cats')?.addEventListener('click', e => {
    const target = document.getElementById('categories');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });

  /* ── Filter tabs ── */
  document.querySelectorAll('.fb').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.fb').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  /* ── Cart ── */
  let cartCount = 3;
  const cBadge = document.getElementById('cBadge');

  document.querySelectorAll('.padd').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      cartCount++;
      if (cBadge) cBadge.textContent = cartCount;
      cBadge?.classList.add('pop');
      setTimeout(() => cBadge?.classList.remove('pop'), 350);
      showToast(`${btn.dataset.p || 'Produit'} ajouté au panier`);
    });
  });

  /* ── Favorites ── */
  document.querySelectorAll('.pfav').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      btn.classList.toggle('liked');
      btn.innerHTML = btn.classList.contains('liked') ? '♥' : '♡';
      showToast(btn.classList.contains('liked') ? 'Ajouté aux favoris' : 'Retiré des favoris');
    });
  });

  /* ── HIW Tabs ── */
  const hiwSteps = document.getElementById('hiwSteps');
  const buy = [
    { n: '01', icon: 'fa-search',    t: 'Découvrez',        d: 'Parcourez des milliers de vinyles, cassettes, instruments et posters sélectionnés par nos vendeurs experts.' },
    { n: '02', icon: 'fa-shield-alt',t: 'Achetez en confiance', d: 'Chaque produit est authentifié et certifié. Paiement sécurisé, protection acheteur garantie.' },
    { n: '03', icon: 'fa-box-open',  t: 'Recevez & Profitez',d: 'Livraison soigneuse avec emballage protecteur. Retours gratuits sous 30 jours.' }
  ];
  const sell = [
    { n: '01', icon: 'fa-user-plus',       t: 'Créez votre profil',     d: 'Inscrivez-vous gratuitement en quelques minutes. Ajoutez votre bio et votre expertise musicale.' },
    { n: '02', icon: 'fa-camera',           t: 'Publiez vos produits',   d: 'Photographiez, décrivez et fixez vos prix. Nos outils vous aident à estimer la valeur de chaque pièce.' },
    { n: '03', icon: 'fa-money-bill-wave',  t: 'Encaissez vos gains',    d: 'Recevez vos paiements directement. Commission 8% seulement, retraits instantanés.' }
  ];

  function renderHIW(steps) {
    if (!hiwSteps) return;
    hiwSteps.innerHTML = '';
    steps.forEach((s, i) => {
      const el = document.createElement('div');
      el.className = 'hiw-step reveal';
      el.innerHTML = `
        <div class="step-num">${s.n}</div>
        <div class="step-icon"><i class="fas ${s.icon}"></i></div>
        <div class="step-title">${s.t}</div>
        <p class="step-desc">${s.d}</p>
      `;
      hiwSteps.appendChild(el);
      setTimeout(() => el.classList.add('in'), 60 + i * 100);
    });
  }
  renderHIW(buy);

  document.querySelectorAll('.ht').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.ht').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderHIW(tab.dataset.m === 'sell' ? sell : buy);
    });
  });

  /* ── Stats counter ── */
  function animStat(el, to) {
    let cur = 0;
    const step = to / 65;
    const sfx = el.dataset.sfx || '';
    const span = el.querySelector('.cv');
    if (!span) return;
    const t = setInterval(() => {
      cur = Math.min(cur + step, to);
      span.textContent = Math.round(cur).toLocaleString('fr-FR');
      if (cur >= to) clearInterval(t);
    }, 20);
  }

  const statsObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('[data-to]').forEach(el => animStat(el, +el.dataset.to));
      statsObs.unobserve(e.target);
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.stats-row').forEach(el => statsObs.observe(el));

  /* ── Scroll reveal ── */
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        revObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.pcard, .ccard, .tcard, .scard').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 4) * 0.07 + 's';
    // Immediately reveal elements already visible on page load
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      setTimeout(() => el.classList.add('in'), 100 + (i % 4) * 70);
    } else {
      revObs.observe(el);
    }
  });

  /* ── Ticker clone ── */
  const ticker = document.getElementById('tickerInner');
  if (ticker) ticker.appendChild(ticker.cloneNode(true));

  /* ── Toast ── */
  function showToast(msg) {
    const toast = document.getElementById('toast');
    const tmsg  = document.getElementById('tmsg');
    if (!toast || !tmsg) return;
    tmsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('show'), 3000);
  }

});