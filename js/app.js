/* ==========================================================================
   Style By Ohenewah — Interactive Storefront Logic
   ========================================================================== */

(function () {
  const DATA = window.SBO_DATA;
  const STORAGE_KEYS = {
    currency: 'sbo_currency',
    cart: 'sbo_cart_v1',
    wishlist: 'sbo_wishlist_v1'
  };

  const state = {
    currency: localStorage.getItem(STORAGE_KEYS.currency) || 'GHS',
    activeCategory: 'All',
    sortBy: 'featured',
    heroIndex: 0,
    heroTimer: null,
    activeProduct: null,
    pdpFitMode: 'standard',
    pdpSize: 'M',
    cart: safeParse(localStorage.getItem(STORAGE_KEYS.cart), []),
    wishlist: safeParse(localStorage.getItem(STORAGE_KEYS.wishlist), [])
  };

  function safeParse(str, fallback) {
    try {
      return str ? JSON.parse(str) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEYS.currency, state.currency);
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart));
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(state.wishlist));
  }

  function formatPrice(priceGHS) {
    const cfg = DATA.currencies[state.currency] || DATA.currencies.GHS;
    const raw = priceGHS * cfg.rate;
    const formatted = cfg.decimals === 0
      ? Math.round(raw).toLocaleString('en-US')
      : raw.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return `${cfg.symbol}${formatted} ${cfg.code}`;
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* --------------------------------------------------------------------------
     Header Scroll, Mega Menu & Mobile Drawer
     -------------------------------------------------------------------------- */
  function initHeader() {
    const header = document.getElementById('site-header');
    const backTop = document.getElementById('back-to-top');
    const megaTrigger = document.getElementById('nav-shop-trigger');
    const megaMenu = document.getElementById('mega-menu');

    const onScroll = () => {
      const scrolled = window.scrollY > 56;
      header.classList.toggle('scrolled', scrolled);
      if (backTop) backTop.classList.toggle('visible', window.scrollY > 500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backTop) {
      backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    if (megaTrigger && megaMenu) {
      let closeTimeout;
      const openMega = () => {
        clearTimeout(closeTimeout);
        megaMenu.classList.add('open');
        header.classList.add('menu-open');
      };
      const closeMega = () => {
        closeTimeout = setTimeout(() => {
          megaMenu.classList.remove('open');
          header.classList.remove('menu-open');
        }, 160);
      };
      megaTrigger.addEventListener('mouseenter', openMega);
      megaTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        megaMenu.classList.contains('open') ? closeMega() : openMega();
      });
      megaMenu.addEventListener('mouseenter', openMega);
      megaTrigger.addEventListener('mouseleave', closeMega);
      megaMenu.addEventListener('mouseleave', closeMega);
    }

    document.querySelectorAll('[data-filter-jump]').forEach((el) => {
      el.addEventListener('click', () => {
        const cat = el.getAttribute('data-filter-jump');
        closeAllOverlays();
        setCategory(cat);
        document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    document.getElementById('mobile-menu-open')?.addEventListener('click', () => openDrawer('mobile-drawer'));
    document.getElementById('mobile-menu-close')?.addEventListener('click', closeAllOverlays);
  }

  /* --------------------------------------------------------------------------
     Hero Slideshow
     -------------------------------------------------------------------------- */
  function renderHero() {
    const container = document.getElementById('hero-slides');
    const dotsWrap = document.getElementById('hero-dots');
    if (!container || !dotsWrap) return;

    container.innerHTML = DATA.heroSlides.map((slide, idx) => `
      <div class="hero-slide ${idx === state.heroIndex ? 'active' : ''}" data-slide="${idx}">
        <img src="${slide.image}" alt="${slide.alt}" />
        <div class="hero-scrim"></div>
        <div class="hero-content">
          <p class="hero-eyebrow">${slide.eyebrow}</p>
          <h1 class="hero-title">${slide.title}</h1>
          <button type="button" class="editorial-link" data-hero-action="${idx}">${slide.cta}</button>
        </div>
      </div>
    `).join('');

    dotsWrap.innerHTML = DATA.heroSlides.map((_, idx) => `
      <button type="button" class="hero-dot ${idx === state.heroIndex ? 'active' : ''}" aria-label="Slide ${idx + 1}" data-dot="${idx}"></button>
    `).join('');

    container.querySelectorAll('[data-hero-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slide = DATA.heroSlides[Number(btn.dataset.heroAction)];
        if (slide.actionType === 'filter') {
          setCategory(slide.actionTarget);
          document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
        } else if (slide.actionType === 'modal' && slide.actionTarget === 'bespoke') {
          openBespokeModal();
        }
      });
    });

    dotsWrap.querySelectorAll('[data-dot]').forEach((dot) => {
      dot.addEventListener('click', () => {
        goToSlide(Number(dot.dataset.dot));
        restartHeroTimer();
      });
    });

    restartHeroTimer();
  }

  function goToSlide(idx) {
    state.heroIndex = (idx + DATA.heroSlides.length) % DATA.heroSlides.length;
    document.querySelectorAll('.hero-slide').forEach((el, i) => el.classList.toggle('active', i === state.heroIndex));
    document.querySelectorAll('.hero-dot').forEach((el, i) => el.classList.toggle('active', i === state.heroIndex));
  }

  function restartHeroTimer() {
    clearInterval(state.heroTimer);
    state.heroTimer = setInterval(() => goToSlide(state.heroIndex + 1), 6000);
  }

  /* --------------------------------------------------------------------------
     Currency Switcher
     -------------------------------------------------------------------------- */
  function initCurrencySwitcher() {
    const syncButtons = () => {
      document.querySelectorAll('[data-currency]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.currency === state.currency);
      });
    };

    document.querySelectorAll('[data-currency]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.currency = btn.dataset.currency;
        saveState();
        syncButtons();
        renderProducts();
        renderBag();
        renderWishlist();
        if (state.activeProduct) updatePdpPrice();
        showToast(`Prices updated to ${state.currency}`);
      });
    });

    syncButtons();
  }

  /* --------------------------------------------------------------------------
     Product Catalog Grid, Filtering & Sorting
     -------------------------------------------------------------------------- */
  function setCategory(category) {
    state.activeCategory = category || 'All';
    document.querySelectorAll('[data-category-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.categoryTab === state.activeCategory);
    });
    renderProducts();
  }

  function getFilteredProducts() {
    let items = DATA.products.filter((p) => {
      if (state.activeCategory === 'All') return true;
      return p.tags.includes(state.activeCategory) || p.category === state.activeCategory;
    });

    if (state.sortBy === 'price-asc') {
      items = [...items].sort((a, b) => a.priceGHS - b.priceGHS);
    } else if (state.sortBy === 'price-desc') {
      items = [...items].sort((a, b) => b.priceGHS - a.priceGHS);
    }
    return items;
  }

  function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    const items = getFilteredProducts();
    grid.innerHTML = items.map((p) => {
      const wished = state.wishlist.includes(p.id);
      return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="product-media" data-open-pdp="${p.id}">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
            <span class="product-badge ${p.badgeType === 'bespoke' ? 'bespoke-badge' : ''}">${p.badge}</span>
            <div class="product-card-actions">
              <button type="button" class="card-icon-action ${wished ? 'wishlisted' : ''}" data-toggle-wish="${p.id}" aria-label="Save ${p.name} to wishlist">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="${wished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>
            <button type="button" class="quick-add-bar" data-open-pdp="${p.id}">Select Size / Custom Fit</button>
          </div>
          <div class="product-info">
            <span class="product-category">${p.category}</span>
            <h3 class="product-title" data-open-pdp="${p.id}">${p.name}</h3>
            <div class="product-price-row">
              <span class="product-price tabular-nums">${formatPrice(p.priceGHS)}</span>
              <span class="product-fit-note">RTW · Custom Fit</span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-pdp]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-toggle-wish]')) return;
        openPdpModal(el.dataset.openPdp);
      });
    });

    grid.querySelectorAll('[data-toggle-wish]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(btn.dataset.toggleWish);
      });
    });
  }

  function initShopControls() {
    document.querySelectorAll('[data-category-tab]').forEach((btn) => {
      btn.addEventListener('click', () => setCategory(btn.dataset.categoryTab));
    });
    document.getElementById('shop-sort')?.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderProducts();
    });
  }

  /* --------------------------------------------------------------------------
     6 Official Services Matrix
     -------------------------------------------------------------------------- */
  function renderServices() {
    const grid = document.getElementById('services-grid');
    if (!grid) return;

    grid.innerHTML = DATA.services.map((svc) => `
      <div class="service-cell">
        <div>
          <span class="service-num">${svc.num}</span>
          <h4>${svc.title}</h4>
          <p>${svc.desc}</p>
        </div>
        <button type="button" class="service-cell-cta" data-book-service="${svc.title}">Book Service →</button>
      </div>
    `).join('');

    grid.querySelectorAll('[data-book-service]').forEach((btn) => {
      btn.addEventListener('click', () => openBespokeModal(btn.dataset.bookService));
    });
  }

  /* --------------------------------------------------------------------------
     Product Detail Modal (PDP) with Standard vs Custom Measurements
     -------------------------------------------------------------------------- */
  function openPdpModal(productId) {
    const product = DATA.products.find((p) => p.id === productId);
    if (!product) return;
    state.activeProduct = product;
    state.pdpFitMode = 'standard';
    state.pdpSize = 'M';

    document.getElementById('pdp-img').src = product.image;
    document.getElementById('pdp-img').alt = product.name;
    document.getElementById('pdp-category').textContent = product.category;
    document.getElementById('pdp-title').textContent = product.name;
    document.getElementById('pdp-desc').textContent = product.description;
    document.getElementById('pdp-fabric').textContent = product.fabric;
    document.getElementById('pdp-leadtime').textContent = product.leadTime;
    updatePdpPrice();

    const sizePills = document.getElementById('pdp-size-pills');
    sizePills.innerHTML = product.sizes.map((sz) => `
      <button type="button" class="size-pill ${sz === state.pdpSize ? 'active' : ''}" data-pdp-size="${sz}">${sz}</button>
    `).join('');

    sizePills.querySelectorAll('[data-pdp-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.pdpSize = btn.dataset.pdpSize;
        sizePills.querySelectorAll('.size-pill').forEach((b) => b.classList.toggle('active', b.dataset.pdpSize === state.pdpSize));
      });
    });

    const sizeChartBody = document.getElementById('pdp-size-chart-body');
    sizeChartBody.innerHTML = DATA.sizeChart.map((row) => `
      <tr><td>${row.size}</td><td>${row.bust}</td><td>${row.waist}</td><td>${row.hips}</td></tr>
    `).join('');

    setPdpFitMode('standard');
    openModal('pdp-modal');
  }

  function updatePdpPrice() {
    if (!state.activeProduct) return;
    document.getElementById('pdp-price').textContent = formatPrice(state.activeProduct.priceGHS);
  }

  function setPdpFitMode(mode) {
    state.pdpFitMode = mode;
    document.querySelectorAll('[data-fit-mode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.fitMode === mode);
    });
    document.getElementById('pdp-standard-wrap').style.display = mode === 'standard' ? 'block' : 'none';
    document.getElementById('pdp-custom-wrap').style.display = mode === 'custom' ? 'block' : 'none';
  }

  function collectPdpSelection() {
    const p = state.activeProduct;
    if (!p) return null;
    if (state.pdpFitMode === 'standard') {
      return {
        productId: p.id,
        name: p.name,
        priceGHS: p.priceGHS,
        image: p.image,
        fitLabel: `Standard ${state.pdpSize}`,
        qty: 1
      };
    }
    const bust = document.getElementById('m-bust').value.trim() || 'TBA';
    const waist = document.getElementById('m-waist').value.trim() || 'TBA';
    const hips = document.getElementById('m-hips').value.trim() || 'TBA';
    const length = document.getElementById('m-length').value.trim() || 'Standard';
    return {
      productId: p.id,
      name: p.name,
      priceGHS: p.priceGHS,
      image: p.image,
      fitLabel: `Custom Fit (B:${bust}", W:${waist}", H:${hips}", L:${length}")`,
      qty: 1
    };
  }

  function initPdpEvents() {
    document.querySelectorAll('[data-fit-mode]').forEach((btn) => {
      btn.addEventListener('click', () => setPdpFitMode(btn.dataset.fitMode));
    });

    document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        trigger.closest('.accordion-item')?.classList.toggle('open');
      });
    });

    document.getElementById('pdp-add-bag')?.addEventListener('click', () => {
      const sel = collectPdpSelection();
      if (!sel) return;
      addToCart(sel);
      closeAllOverlays();
      openDrawer('bag-drawer');
    });

    document.getElementById('pdp-whatsapp-order')?.addEventListener('click', () => {
      const sel = collectPdpSelection();
      if (!sel) return;
      const msg = `Hello Style By Ohenewah! I would like to order:\n• ${sel.name}\n• Fit: ${sel.fitLabel}\n• Listed Price: ${formatPrice(sel.priceGHS)}\n\nPlease confirm availability & delivery details.`;
      window.open(`https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }

  /* --------------------------------------------------------------------------
     Shopping Bag & Wishlist
     -------------------------------------------------------------------------- */
  function addToCart(item) {
    const existing = state.cart.find((c) => c.productId === item.productId && c.fitLabel === item.fitLabel);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push(item);
    }
    saveState();
    renderBag();
    showToast(`${item.name} added to bag`);
  }

  function updateBagCounts() {
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('[data-bag-count]').forEach((el) => {
      el.textContent = count;
    });
    document.querySelectorAll('[data-wish-count]').forEach((el) => {
      el.textContent = state.wishlist.length;
    });
  }

  function renderBag() {
    updateBagCounts();
    const list = document.getElementById('bag-items');
    const subtotalEl = document.getElementById('bag-subtotal');
    if (!list || !subtotalEl) return;

    if (state.cart.length === 0) {
      list.innerHTML = `<p style="padding:36px 0;color:var(--ink-muted);text-align:center;">Your shopping bag is empty. Explore Ready-to-Wear or book a bespoke fitting.</p>`;
      subtotalEl.textContent = formatPrice(0);
      return;
    }

    let totalGHS = 0;
    list.innerHTML = state.cart.map((item, idx) => {
      totalGHS += item.priceGHS * item.qty;
      return `
        <div class="drawer-item">
          <img src="${item.image}" alt="${item.name}" />
          <div style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
            <div>
              <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;">${item.name}</div>
              <div style="font-size:11px;color:var(--ink-muted);margin-top:2px;">${item.fitLabel}</div>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div class="qty-box">
                <button type="button" data-qty-dec="${idx}" aria-label="Decrease quantity">−</button>
                <span class="tabular-nums">${item.qty}</span>
                <button type="button" data-qty-inc="${idx}" aria-label="Increase quantity">+</button>
              </div>
              <span class="tabular-nums" style="font-size:13px;font-weight:600;">${formatPrice(item.priceGHS * item.qty)}</span>
            </div>
            <button type="button" data-remove-bag="${idx}" style="align-self:flex-start;font-size:10px;text-transform:uppercase;letter-spacing:0.1em;color:var(--burgundy);text-decoration:underline;">Remove</button>
          </div>
        </div>
      `;
    }).join('');

    subtotalEl.textContent = formatPrice(totalGHS);

    list.querySelectorAll('[data-qty-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.qtyDec);
        if (state.cart[i].qty > 1) state.cart[i].qty -= 1;
        else state.cart.splice(i, 1);
        saveState();
        renderBag();
      });
    });

    list.querySelectorAll('[data-qty-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.qtyInc);
        state.cart[i].qty += 1;
        saveState();
        renderBag();
      });
    });

    list.querySelectorAll('[data-remove-bag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cart.splice(Number(btn.dataset.removeBag), 1);
        saveState();
        renderBag();
      });
    });
  }

  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    if (idx === -1) {
      state.wishlist.push(productId);
      showToast('Saved to Wishlist');
    } else {
      state.wishlist.splice(idx, 1);
      showToast('Removed from Wishlist');
    }
    saveState();
    renderProducts();
    renderWishlist();
  }

  function renderWishlist() {
    updateBagCounts();
    const list = document.getElementById('wishlist-items');
    if (!list) return;

    if (state.wishlist.length === 0) {
      list.innerHTML = `<p style="padding:36px 0;color:var(--ink-muted);text-align:center;">No saved pieces yet. Tap the heart icon on any garment to curate your favorites.</p>`;
      return;
    }

    const items = state.wishlist
      .map((id) => DATA.products.find((p) => p.id === id))
      .filter(Boolean);

    list.innerHTML = items.map((p) => `
      <div class="drawer-item">
        <img src="${p.image}" alt="${p.name}" />
        <div style="display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
          <div>
            <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;">${p.name}</div>
            <div class="tabular-nums" style="font-size:12px;color:var(--burgundy);margin-top:3px;">${formatPrice(p.priceGHS)}</div>
          </div>
          <div style="display:flex;gap:10px;">
            <button type="button" class="btn-primary" style="padding:8px 12px;font-size:10px;" data-wish-pdp="${p.id}">Select Fit</button>
            <button type="button" data-wish-remove="${p.id}" style="font-size:10px;text-transform:uppercase;letter-spacing:0.1em;text-decoration:underline;">Remove</button>
          </div>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('[data-wish-pdp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeAllOverlays();
        openPdpModal(btn.dataset.wishPdp);
      });
    });

    list.querySelectorAll('[data-wish-remove]').forEach((btn) => {
      btn.addEventListener('click', () => toggleWishlist(btn.dataset.wishRemove));
    });
  }

  /* --------------------------------------------------------------------------
     Bag Checkout Actions (WhatsApp Summary + Paystack/MoMo Demo)
     -------------------------------------------------------------------------- */
  function initBagActions() {
    document.getElementById('bag-whatsapp-btn')?.addEventListener('click', () => {
      if (state.cart.length === 0) {
        showToast('Your bag is empty');
        return;
      }
      const totalGHS = state.cart.reduce((sum, i) => sum + i.priceGHS * i.qty, 0);
      const lines = state.cart.map((i) => `• ${i.qty}x ${i.name} (${i.fitLabel}) — ${formatPrice(i.priceGHS * i.qty)}`).join('\n');
      const msg = `Hello Style By Ohenewah! I'd like to place an order:\n${lines}\n\nEstimated Total: ${formatPrice(totalGHS)}\nPlease share payment & delivery steps.`;
      window.open(`https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });

    document.getElementById('bag-checkout-demo-btn')?.addEventListener('click', () => {
      if (state.cart.length === 0) {
        showToast('Add an item to preview checkout');
        return;
      }
      const totalGHS = state.cart.reduce((sum, i) => sum + i.priceGHS * i.qty, 0);
      document.getElementById('checkout-total-label').textContent = formatPrice(totalGHS);
      document.getElementById('checkout-success').style.display = 'none';
      document.getElementById('checkout-form').style.display = 'block';
      closeAllOverlays();
      openModal('checkout-modal');
    });

    document.getElementById('checkout-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('checkout-form').style.display = 'none';
      document.getElementById('checkout-success').style.display = 'block';
      state.cart = [];
      saveState();
      renderBag();
    });
  }

  /* --------------------------------------------------------------------------
     Bespoke & Personal Styling Modal
     -------------------------------------------------------------------------- */
  function openBespokeModal(preselectedService) {
    const svcSelect = document.getElementById('bespoke-service');
    if (svcSelect && preselectedService) {
      svcSelect.value = preselectedService;
    }
    document.getElementById('bespoke-success').style.display = 'none';
    document.getElementById('bespoke-form').style.display = 'grid';
    openModal('bespoke-modal');
  }

  function initBespokeForm() {
    document.querySelectorAll('[data-open-bespoke]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        closeAllOverlays();
        openBespokeModal(el.dataset.openBespoke || 'Bespoke');
      });
    });

    document.getElementById('bespoke-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('b-name').value.trim();
      const service = document.getElementById('bespoke-service').value;
      const mode = document.querySelector('input[name="consult-mode"]:checked')?.value || 'In-Studio (Dansoman)';
      const date = document.getElementById('b-date').value || 'Flexible';
      const notes = document.getElementById('b-notes').value.trim();

      const msg = `Hello Style By Ohenewah! Consultation Request:\n• Client: ${name}\n• Service: ${service}\n• Format: ${mode}\n• Preferred Date: ${date}\n• Notes: ${notes || 'None'}`;
      document.getElementById('bespoke-wa-confirm').href = `https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      document.getElementById('bespoke-form').style.display = 'none';
      document.getElementById('bespoke-success').style.display = 'block';
    });
  }

  /* --------------------------------------------------------------------------
     Search Overlay, Studio Modal & Newsletter
     -------------------------------------------------------------------------- */
  function initSearchAndUtilities() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    const renderSearch = (q) => {
      const term = q.trim().toLowerCase();
      const matches = term
        ? DATA.products.filter((p) =>
            p.name.toLowerCase().includes(term) ||
            p.category.toLowerCase().includes(term) ||
            p.fabric.toLowerCase().includes(term)
          )
        : DATA.products.slice(0, 4);

      if (matches.length === 0) {
        searchResults.innerHTML = `<p style="color:var(--ink-muted);padding:18px 0;">No pieces matched "${q}". Try Ankara, Kente, Peplum, or Gingham.</p>`;
        return;
      }

      searchResults.innerHTML = matches.map((p) => `
        <div class="drawer-item" style="cursor:pointer;" data-search-pick="${p.id}">
          <img src="${p.image}" alt="${p.name}" />
          <div>
            <div style="font-size:11px;color:var(--ink-muted);text-transform:uppercase;letter-spacing:0.1em;">${p.category}</div>
            <div style="font-size:13px;font-weight:600;text-transform:uppercase;margin:3px 0;">${p.name}</div>
            <div class="tabular-nums" style="font-size:13px;color:var(--burgundy);">${formatPrice(p.priceGHS)}</div>
          </div>
        </div>
      `).join('');

      searchResults.querySelectorAll('[data-search-pick]').forEach((row) => {
        row.addEventListener('click', () => {
          closeAllOverlays();
          openPdpModal(row.dataset.searchPick);
        });
      });
    };

    document.querySelectorAll('[data-open-search]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeAllOverlays();
        renderSearch(searchInput.value || '');
        openModal('search-modal');
        setTimeout(() => searchInput?.focus(), 80);
      });
    });

    searchInput?.addEventListener('input', (e) => renderSearch(e.target.value));

    document.querySelectorAll('[data-open-bag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeAllOverlays();
        renderBag();
        openDrawer('bag-drawer');
      });
    });

    document.querySelectorAll('[data-open-wishlist]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeAllOverlays();
        renderWishlist();
        openDrawer('wishlist-drawer');
      });
    });

    document.querySelectorAll('[data-copy-gps]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigator.clipboard?.writeText('GA-537-3440').catch(() => {});
        showToast('Copied GPS: GA-537-3440');
      });
    });

    document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletter-email');
      const status = document.getElementById('newsletter-status');
      if (input.value.trim()) {
        status.textContent = `Thank you — ${input.value.trim()} is on the list for SBO drops & Accra pop-ups.`;
        input.value = '';
      }
    });
  }

  /* --------------------------------------------------------------------------
     Overlay Helpers
     -------------------------------------------------------------------------- */
  function openDrawer(id) {
    document.getElementById('overlay-backdrop')?.classList.add('open');
    document.getElementById(id)?.classList.add('open');
  }

  function openModal(id) {
    document.getElementById('overlay-backdrop')?.classList.add('open');
    document.getElementById(id)?.classList.add('open');
  }

  function closeAllOverlays() {
    document.getElementById('overlay-backdrop')?.classList.remove('open');
    document.querySelectorAll('.drawer.open, .modal.open').forEach((el) => el.classList.remove('open'));
  }

  function initOverlays() {
    document.getElementById('overlay-backdrop')?.addEventListener('click', closeAllOverlays);
    document.querySelectorAll('[data-close-overlay]').forEach((btn) => {
      btn.addEventListener('click', closeAllOverlays);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });
  }

  /* --------------------------------------------------------------------------
     Boot
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    renderHero();
    initCurrencySwitcher();
    initShopControls();
    renderProducts();
    renderServices();
    initPdpEvents();
    initBagActions();
    initBespokeForm();
    initSearchAndUtilities();
    initOverlays();
    renderBag();
    renderWishlist();
  });
})();
