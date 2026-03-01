/* ═══════════════════════════════════════
   CATALOGUE.JS — RetroWave v2
   Filter · Sort · View Toggle · Search
═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────────
     PRODUCT DATA
  ───────────────────────────────── */
  const products = [
    { id:1, name:'Led Zeppelin IV', artist:'Led Zeppelin', cat:'vinyles', price:89.99, oldPrice:110, year:1971, emoji:'🎵', badge:'rare', condition:'excellent', rating:5, seller:{init:'JP',name:'Jean-Pierre',rating:4.9}, desc:'Édition originale UK Atlantic 1971. Pressage exceptionnel, pochette en très bon état.' },
    { id:2, name:'The Wall', artist:'Pink Floyd', cat:'vinyles', price:74.00, oldPrice:null, year:1979, emoji:'🌊', badge:'new', condition:'parfait', rating:5, seller:{init:'ML',name:'Marie-L.',rating:5.0}, desc:'Double vinyle 180g repress. Son cristallin, l\'album définitif du rock progressif.' },
    { id:3, name:'Thriller', artist:'Michael Jackson', cat:'cassettes', price:21.00, oldPrice:30, year:1982, emoji:'🎤', badge:'sale', condition:'bon', rating:4, seller:{init:'TK',name:'TomKaz',rating:4.7}, desc:'Cassette originale Epic Records 1982. Vintage Walkman compatible. Incontournable.' },
    { id:4, name:'Fender Stratocaster \'65', artist:'Instrument vintage', cat:'instruments', price:1240.00, oldPrice:null, year:1965, emoji:'🎸', badge:'rare', condition:'excellent', rating:5, seller:{init:'RA',name:'RétroArt',rating:4.8}, desc:'Strat sunburst 3-tone, hardware original. Certificat d\'authenticité fourni.' },
    { id:5, name:'Kind of Blue', artist:'Miles Davis', cat:'vinyles', price:55.00, oldPrice:70, year:1959, emoji:'🎺', badge:'rare', condition:'excellent', rating:5, seller:{init:'SB',name:'SoundBox',rating:4.9}, desc:'Pressage Columbia 6-eye 1959. Le jazz dans toute sa splendeur. Indispensable.' },
    { id:6, name:'Abbey Road', artist:'The Beatles', cat:'vinyles', price:64.00, oldPrice:null, year:1969, emoji:'🎼', badge:'new', condition:'parfait', rating:5, seller:{init:'VM',name:'VinyMania',rating:5.0}, desc:'Réédition Apple Records. Masterisé pour le vinyle par Miles Showell.' },
    { id:7, name:'Nevermind', artist:'Nirvana', cat:'vinyles', price:48.00, oldPrice:60, year:1991, emoji:'🐟', badge:null, condition:'bon', rating:4, seller:{init:'GR',name:'GrooveRoom',rating:4.6}, desc:'Pressage DGC Records. La révolution grunge en vinyle. Excellent état général.' },
    { id:8, name:'Dictaphone vintage', artist:'Instrument années 70', cat:'instruments', price:180.00, oldPrice:220, year:1975, emoji:'📻', badge:'rare', condition:'bon', rating:4, seller:{init:'AT',name:'AtelierTon',rating:4.5}, desc:'Magnétophone à cassette portatif Grundig. Fonctionne parfaitement, collection.' },
    { id:9, name:'Cassette vierge TDK SA', artist:'Collection 80s', cat:'cassettes', price:15.00, oldPrice:null, year:1985, emoji:'📼', badge:null, condition:'parfait', rating:5, seller:{init:'CS',name:'CassoStore',rating:4.8}, desc:'Lot de 10 cassettes vierges TDK SA 90. Jamais utilisées, packaging original.' },
    { id:10, name:'Pink Floyd Poster', artist:'The Wall Tour 1980', cat:'posters', price:35.00, oldPrice:50, year:1980, emoji:'🖼️', badge:'rare', condition:'bon', rating:4, seller:{init:'AP',name:'ArtPoster',rating:4.7}, desc:'Affiche de concert originale 60x90cm. Légère usure aux coins, encadrement conseillé.' },
    { id:11, name:'Dark Side of the Moon', artist:'Pink Floyd', cat:'vinyles', price:95.00, oldPrice:120, year:1973, emoji:'🌑', badge:'rare', condition:'excellent', rating:5, seller:{init:'JP',name:'Jean-Pierre',rating:4.9}, desc:'Pressage MFSL Ultradisc. Housse en parfait état. La Rolls-Royce du vinyle.' },
    { id:12, name:'Jimi Hendrix Experience', artist:'Woodstock Live', cat:'posters', price:45.00, oldPrice:null, year:1969, emoji:'🎯', badge:'new', condition:'parfait', rating:5, seller:{init:'AP',name:'ArtPoster',rating:4.7}, desc:'Reproduction haute qualité lithographie sur papier 300g. Format 50x70cm.' },
    { id:13, name:'Gibson Les Paul Standard', artist:'Instrument vintage', cat:'instruments', price:3200.00, oldPrice:3800, year:1968, emoji:'🎸', badge:'rare', condition:'excellent', rating:5, seller:{init:'LG',name:'LuthierG.',rating:5.0}, desc:'Corps en acajou d\'origine, micros PAF. Une pièce de collection exceptionnelle.' },
    { id:14, name:'Michael Jackson — Bad', artist:'Michael Jackson', cat:'cassettes', price:18.00, oldPrice:25, year:1987, emoji:'🕺', badge:null, condition:'bon', rating:4, seller:{init:'TK',name:'TomKaz',rating:4.7}, desc:'Cassette Epic originale 1987. Sound Quality impeccable. Jaquette intacte.' },
    { id:15, name:'Rolling Stones Poster', artist:'Sticky Fingers Tour', cat:'posters', price:28.00, oldPrice:null, year:1971, emoji:'👄', badge:null, condition:'bon', rating:3, seller:{init:'AP',name:'ArtPoster',rating:4.7}, desc:'Affiche de tournée américaine 1971. Document historique d\'une époque iconique.' },
    { id:16, name:'Rumours', artist:'Fleetwood Mac', cat:'vinyles', price:42.00, oldPrice:55, year:1977, emoji:'☁️', badge:null, condition:'excellent', rating:5, seller:{init:'VM',name:'VinyMania',rating:5.0}, desc:'Warner Bros pressage UK 1977. La production impeccable de Richard Dashut.' },
  ];

  let filtered = [...products];
  let currentView = 'grid';
  let currentPage = 1;
  const perPage = 9;

  /* active filters state */
  let activeFilters = {
    cats: [],
    conditions: [],
    minPrice: 0,
    maxPrice: 5000,
    minRating: 0,
    search: ''
  };

  /* ─────────────────────────────────
     RENDER PRODUCTS
  ───────────────────────────────── */
  function renderProducts() {
    const gridContainer = document.getElementById('products-grid');
    const listContainer = document.getElementById('products-list');
    const noResults = document.getElementById('no-results');
    const countEl = document.getElementById('result-count');

    if (!gridContainer) return;

    const start = (currentPage - 1) * perPage;
    const pageItems = filtered.slice(start, start + perPage);

    if (countEl) countEl.innerHTML = `<strong>${filtered.length}</strong> produits trouvés`;

    if (filtered.length === 0) {
      gridContainer.innerHTML = '';
      if (listContainer) listContainer.innerHTML = '';
      noResults?.classList.add('show');
      return;
    }
    noResults?.classList.remove('show');

    // GRID
    gridContainer.innerHTML = pageItems.map((p, i) => `
      <article class="prod-card-catalogue" style="animation-delay:${i * 0.06}s">
        <div class="pcc-thumb">
          <div class="prod-thumb-img">${p.emoji}</div>
          <div class="pcc-badges">
            ${p.badge === 'rare' ? '<span class="prod-badge b-rare">Rare</span>' : ''}
            ${p.badge === 'new' ? '<span class="prod-badge b-new">Nouveau</span>' : ''}
            ${p.badge === 'sale' ? '<span class="prod-badge b-sale">Promo</span>' : ''}
          </div>
          <button class="pcc-heart heart-btn" data-id="${p.id}" aria-label="Favoris">♡</button>
          <button class="quick-add-cat add-cart-btn" data-id="${p.id}" data-name="${p.name}">
            <i class="fas fa-plus"></i> Ajouter au panier
          </button>
        </div>
        <div class="pcc-info">
          <div class="pcc-seller">
            <div class="pcc-seller-dot">${p.seller.init}</div>
            <span class="pcc-seller-name">${p.seller.name}</span>
            <span class="pcc-seller-rating"><i class="fas fa-star" style="font-size:.6rem"></i> ${p.seller.rating}</span>
          </div>
          <div class="pcc-meta">${p.cat === 'vinyles' ? 'Vinyle' : p.cat === 'cassettes' ? 'Cassette' : p.cat === 'instruments' ? 'Instrument' : 'Poster'} · ${p.year}</div>
          <div class="pcc-name">${p.name}</div>
          <div class="pcc-artist">${p.artist}</div>
          <div class="pcc-footer">
            <div>
              <span class="pcc-price">${p.price.toFixed(2).replace('.', ',')} €</span>
              ${p.oldPrice ? `<span class="pcc-old">${p.oldPrice} €</span>` : ''}
            </div>
            <div class="pcc-stars">${'★'.repeat(p.rating)}${'☆'.repeat(5-p.rating)}</div>
          </div>
        </div>
      </article>
    `).join('');

    // LIST
    if (listContainer) {
      listContainer.innerHTML = pageItems.map((p) => `
        <article class="prod-card-list">
          <div class="pcl-thumb">${p.emoji}</div>
          <div class="pcl-body">
            <div class="pcl-badges">
              ${p.badge === 'rare' ? '<span class="prod-badge b-rare">Rare</span>' : ''}
              ${p.badge === 'new' ? '<span class="prod-badge b-new">Nouveau</span>' : ''}
              ${p.badge === 'sale' ? '<span class="prod-badge b-sale">Promo</span>' : ''}
            </div>
            <div class="pcl-meta">${p.cat} · ${p.year} · ${p.condition}</div>
            <div class="pcl-name">${p.name}</div>
            <div class="pcl-artist">${p.artist}</div>
            <div class="pcl-desc">${p.desc}</div>
            <div class="pcl-seller">
              <div class="pcl-seller-dot">${p.seller.init}</div>
              <span>${p.seller.name} · ⭐ ${p.seller.rating}</span>
            </div>
          </div>
          <div class="pcl-action">
            <div>
              <div class="pcl-price">${p.price.toFixed(2).replace('.', ',')} €</div>
              ${p.oldPrice ? `<div class="pcl-old">${p.oldPrice} €</div>` : ''}
            </div>
            <div style="display:flex;gap:8px;align-items:center">
              <button class="pcl-heart heart-btn" data-id="${p.id}">♡</button>
              <button class="pcl-btn add-cart-btn" data-id="${p.id}" data-name="${p.name}">
                <i class="fas fa-plus"></i> Panier
              </button>
            </div>
            <a href="product.html?id=${p.id}" style="font-size:.75rem;color:var(--amber);text-align:center">Voir détails →</a>
          </div>
        </article>
      `).join('');
    }

    renderPagination();
    bindCardEvents();
    revealCards();
  }

  /* ─────────────────────────────────
     CARD EVENTS
  ───────────────────────────────── */
  let cartCount = 3;
  const cartBadge = document.querySelector('.cart-badge');

  function bindCardEvents() {
    // Add to cart
    document.querySelectorAll('.add-cart-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        cartCount++;
        if (cartBadge) cartBadge.textContent = cartCount;
        showToast(`🎵 "${btn.dataset.name}" ajouté au panier !`);
      });
    });

    // Heart
    document.querySelectorAll('.heart-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.classList.toggle('liked');
        btn.textContent = btn.classList.contains('liked') ? '♥' : '♡';
        showToast(btn.classList.contains('liked') ? '♥ Ajouté aux favoris' : 'Retiré des favoris');
      });
    });

    // Card click → product page
    document.querySelectorAll('.prod-card-catalogue, .prod-card-list').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        window.location.href = 'product.html';
      });
      card.style.cursor = 'pointer';
    });
  }

  /* ─────────────────────────────────
     APPLY FILTERS
  ───────────────────────────────── */
  function applyFilters() {
    filtered = products.filter(p => {
      const catOk = activeFilters.cats.length === 0 || activeFilters.cats.includes(p.cat);
      const condOk = activeFilters.conditions.length === 0 || activeFilters.conditions.includes(p.condition);
      const priceOk = p.price >= activeFilters.minPrice && p.price <= activeFilters.maxPrice;
      const ratingOk = p.rating >= activeFilters.minRating;
      const searchOk = activeFilters.search === '' ||
        p.name.toLowerCase().includes(activeFilters.search) ||
        p.artist.toLowerCase().includes(activeFilters.search);
      return catOk && condOk && priceOk && ratingOk && searchOk;
    });
    currentPage = 1;
    renderProducts();
    renderActiveFilterTags();
  }

  /* ─────────────────────────────────
     SORT
  ───────────────────────────────── */
  document.getElementById('sort-select')?.addEventListener('change', (e) => {
    const val = e.target.value;
    if (val === 'price-asc') filtered.sort((a,b) => a.price - b.price);
    else if (val === 'price-desc') filtered.sort((a,b) => b.price - a.price);
    else if (val === 'newest') filtered.sort((a,b) => b.year - a.year);
    else if (val === 'oldest') filtered.sort((a,b) => a.year - b.year);
    else if (val === 'rating') filtered.sort((a,b) => b.rating - a.rating);
    else filtered = [...products].filter(p => filtered.some(f => f.id === p.id));
    currentPage = 1;
    renderProducts();
  });

  /* ─────────────────────────────────
     CATEGORY TABS (top bar)
  ───────────────────────────────── */
  document.querySelectorAll('.cat-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.cat;
      if (cat === 'all') {
        activeFilters.cats = [];
      } else {
        activeFilters.cats = [cat];
        // Sync sidebar checkboxes
        document.querySelectorAll('.cat-checkbox').forEach(cb => {
          cb.checked = cb.value === cat;
          const label = cb.closest('.filter-option');
          if (label) {
            const check = label.querySelector('.custom-check');
            if (check) check.textContent = cb.checked ? '✓' : '';
          }
        });
      }
      applyFilters();
    });
  });

  /* ─────────────────────────────────
     SIDEBAR CHECKBOXES (Categories)
  ───────────────────────────────── */
  document.querySelectorAll('.cat-checkbox').forEach(cb => {
    cb.addEventListener('change', () => {
      const check = cb.closest('.filter-option')?.querySelector('.custom-check');
      if (check) check.textContent = cb.checked ? '✓' : '';

      activeFilters.cats = [...document.querySelectorAll('.cat-checkbox:checked')].map(c => c.value);
      applyFilters();
    });
  });

  /* Condition buttons */
  document.querySelectorAll('.condition-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      activeFilters.conditions = [...document.querySelectorAll('.condition-btn.active')].map(b => b.dataset.val);
      applyFilters();
    });
  });

  /* Rating filter */
  document.querySelectorAll('.rating-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.rating-opt').forEach(o => o.style.background = '');
      opt.style.background = 'var(--parchment)';
      activeFilters.minRating = parseInt(opt.dataset.rating);
      applyFilters();
    });
  });

  /* Search in sidebar */
  document.getElementById('filter-search')?.addEventListener('input', (e) => {
    activeFilters.search = e.target.value.toLowerCase().trim();
    applyFilters();
  });

  /* Price range slider */
  const priceSlider = document.getElementById('price-max');
  const priceDisplay = document.getElementById('price-max-display');
  priceSlider?.addEventListener('input', () => {
    const val = parseInt(priceSlider.value);
    activeFilters.maxPrice = val;
    if (priceDisplay) priceDisplay.textContent = val.toLocaleString('fr-FR') + ' €';
    const pct = (val / 5000) * 100;
    const fill = document.querySelector('.range-fill');
    if (fill) fill.style.right = (100 - pct) + '%';
    applyFilters();
  });

  /* Clear all filters */
  document.getElementById('clear-filters')?.addEventListener('click', () => {
    activeFilters = { cats: [], conditions: [], minPrice: 0, maxPrice: 5000, minRating: 0, search: '' };
    document.querySelectorAll('.cat-checkbox').forEach(cb => {
      cb.checked = false;
      const check = cb.closest('.filter-option')?.querySelector('.custom-check');
      if (check) check.textContent = '';
    });
    document.querySelectorAll('.condition-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.rating-opt').forEach(o => o.style.background = '');
    document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
    document.querySelector('.cat-tab[data-cat="all"]')?.classList.add('active');
    if (priceSlider) { priceSlider.value = 5000; }
    if (priceDisplay) priceDisplay.textContent = '5 000 €';
    const fill = document.querySelector('.range-fill');
    if (fill) fill.style.right = '0%';
    const searchEl = document.getElementById('filter-search');
    if (searchEl) searchEl.value = '';
    filtered = [...products];
    currentPage = 1;
    renderProducts();
    renderActiveFilterTags();
  });

  /* ─────────────────────────────────
     ACTIVE FILTER TAGS
  ───────────────────────────────── */
  function renderActiveFilterTags() {
    const container = document.getElementById('active-filters-row');
    if (!container) return;
    const tags = [];
    activeFilters.cats.forEach(c => tags.push({ label: c, key: 'cat', val: c }));
    activeFilters.conditions.forEach(c => tags.push({ label: 'État: ' + c, key: 'cond', val: c }));
    if (activeFilters.minRating > 0) tags.push({ label: '⭐ ' + activeFilters.minRating + '+', key: 'rating', val: activeFilters.minRating });
    if (activeFilters.maxPrice < 5000) tags.push({ label: '≤ ' + activeFilters.maxPrice + ' €', key: 'price', val: activeFilters.maxPrice });
    if (activeFilters.search) tags.push({ label: '"' + activeFilters.search + '"', key: 'search', val: '' });

    container.innerHTML = tags.length > 0
      ? tags.map(t => `<span class="active-filter-tag">${t.label} <button onclick="removeFilter('${t.key}','${t.val}')">×</button></span>`).join('')
        + `<button class="clear-all-btn" id="clear-filters" onclick="clearAllFilters()"><i class="fas fa-times"></i> Tout effacer</button>`
      : '';
  }

  window.removeFilter = (key, val) => {
    if (key === 'cat') activeFilters.cats = activeFilters.cats.filter(c => c !== val);
    if (key === 'cond') activeFilters.conditions = activeFilters.conditions.filter(c => c !== val);
    if (key === 'rating') activeFilters.minRating = 0;
    if (key === 'price') activeFilters.maxPrice = 5000;
    if (key === 'search') { activeFilters.search = ''; const s = document.getElementById('filter-search'); if(s) s.value=''; }
    applyFilters();
  };
  window.clearAllFilters = () => document.getElementById('clear-filters')?.click();

  /* ─────────────────────────────────
     VIEW TOGGLE (Grid / List)
  ───────────────────────────────── */
  const gridView = document.getElementById('products-grid');
  const listView = document.getElementById('products-list');
  const btnGrid = document.getElementById('btn-grid');
  const btnList = document.getElementById('btn-list');

  btnGrid?.addEventListener('click', () => {
    currentView = 'grid';
    btnGrid.classList.add('active');
    btnList?.classList.remove('active');
    gridView?.classList.remove('list-mode');
    if (listView) listView.style.display = 'none';
    gridView?.style.removeProperty('display');
    gridView?.classList.remove('list-mode');
  });

  btnList?.addEventListener('click', () => {
    currentView = 'list';
    btnList.classList.add('active');
    btnGrid?.classList.remove('active');
    if (gridView) gridView.style.display = 'none';
    if (listView) listView.style.display = 'flex';
  });

  /* ─────────────────────────────────
     PAGINATION
  ───────────────────────────────── */
  function renderPagination() {
    const container = document.getElementById('pagination');
    if (!container) return;
    const totalPages = Math.ceil(filtered.length / perPage);
    if (totalPages <= 1) { container.innerHTML = ''; return; }

    let html = `<button class="page-btn nav-page" ${currentPage===1?'disabled':''} onclick="goPage(${currentPage-1})"><i class="fas fa-chevron-left"></i></button>`;
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 1) {
        html += `<button class="page-btn ${i===currentPage?'active':''}" onclick="goPage(${i})">${i}</button>`;
      } else if (i === currentPage - 2 || i === currentPage + 2) {
        html += `<span class="page-dots">…</span>`;
      }
    }
    html += `<button class="page-btn nav-page" ${currentPage===totalPages?'disabled':''} onclick="goPage(${currentPage+1})"><i class="fas fa-chevron-right"></i></button>`;
    container.innerHTML = html;
  }

  window.goPage = (p) => {
    currentPage = p;
    renderProducts();
    window.scrollTo({ top: 200, behavior: 'smooth' });
  };

  /* ─────────────────────────────────
     SIDEBAR COLLAPSE TOGGLES
  ───────────────────────────────── */
  document.querySelectorAll('.sidebar-header').forEach(header => {
    const toggle = header.querySelector('.sidebar-toggle');
    const body = header.nextElementSibling;
    toggle?.addEventListener('click', (e) => {
      e.stopPropagation();
      body?.classList.toggle('collapsed');
      toggle.classList.toggle('open');
      toggle.innerHTML = body?.classList.contains('collapsed')
        ? '<i class="fas fa-plus"></i>'
        : '<i class="fas fa-minus"></i>';
    });
  });

  /* ─────────────────────────────────
     REVEAL ANIMATION
  ───────────────────────────────── */
  function revealCards() {
    document.querySelectorAll('.prod-card-catalogue').forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = `opacity 0.4s ease ${i * 0.06}s, transform 0.4s ease ${i * 0.06}s`;
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 50);
    });
  }

  /* ─────────────────────────────────
     NAVBAR + MOBILE + SEARCH (shared)
  ───────────────────────────────── */
  const navbar = document.querySelector('.navbar');
  const scrollBtn = document.querySelector('.scroll-top-btn');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 40);
    scrollBtn?.classList.toggle('show', window.scrollY > 400);
  });
  scrollBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  hamburger?.addEventListener('click', () => {
    mobileNav?.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (mobileNav?.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else { spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; }); }
  });

  document.querySelectorAll('.search-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelector('.search-overlay')?.classList.add('open');
      setTimeout(() => document.querySelector('.search-wrap input')?.focus(), 100);
    });
  });
  document.querySelector('.search-close-btn')?.addEventListener('click', () => {
    document.querySelector('.search-overlay')?.classList.remove('open');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') document.querySelector('.search-overlay')?.classList.remove('open');
  });

  /* TOAST */
  function showToast(msg) {
    let t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.innerHTML = `<span class="toast-icon">✦</span>${msg}`;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 3000);
  }

  /* Ticker */
  const ti = document.querySelector('.ticker-inner');
  if (ti) ti.appendChild(ti.cloneNode(true));

  /* ─── INIT ─── */
  renderProducts();

  /* URL param: ?cat=vinyles */
  const urlCat = new URLSearchParams(window.location.search).get('cat');
  if (urlCat) {
    const tab = document.querySelector(`.cat-tab[data-cat="${urlCat}"]`);
    if (tab) tab.click();
  }
});