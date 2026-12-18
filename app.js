/**
 * UNIVERSAL RESTAURANT & SALES TEMPLATE — İnteraktiv Satış, Səbət və Admin Panel Sistemi
 * Qeyd: Demo rejimində işləyir, real sifariş və ödəniş qəbul etmir.
 */

(function () {
  'use strict';

  const DEFAULTS = window.TEMPLATE_DEFAULTS;
  const STORAGE_KEYS = {
    BRAND: 'utpl_brand_v1',
    CATEGORIES: 'utpl_categories_v1',
    PRODUCTS: 'utpl_products_v1',
    PROMOS: 'utpl_promos_v1',
    CART: 'utpl_cart_v1',
    FAVS: 'utpl_favs_v1',
    ACTIVE_PROMO: 'utpl_active_promo_v1',
    ORDERS: 'utpl_demo_orders_v1'
  };

  const DEFAULT_SVG_LOGO = `
    <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="goldGrad" x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#f7e29c" />
          <stop offset="50%" stop-color="#d4af37" />
          <stop offset="100%" stop-color="#9e761d" />
        </linearGradient>
        <linearGradient id="purpleGrad" x1="10" y1="8" x2="34" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#a855f7" />
          <stop offset="100%" stop-color="#6d28d9" />
        </linearGradient>
      </defs>
      <polygon points="22,2 40,12 40,32 22,42 4,32 4,12" stroke="url(#goldGrad)" stroke-width="1.8" fill="rgba(18, 14, 28, 0.9)" />
      <polygon points="22,7 35,14.5 35,29.5 22,37 9,29.5 9,14.5" stroke="url(#purpleGrad)" stroke-width="1" stroke-opacity="0.7" fill="none" />
      <path d="M22 14L29 22L22 30L15 22L22 14Z" stroke="url(#goldGrad)" stroke-width="1.8" fill="rgba(212, 175, 55, 0.14)" />
    </svg>
  `;

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : deepClone(fallback);
    } catch {
      return deepClone(fallback);
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      showToast('Yaddaş limiti doldu — daha kiçik şəkil seçin');
    }
  }

  // Application State
  const state = {
    brand: { ...deepClone(DEFAULTS.brand), ...loadJSON(STORAGE_KEYS.BRAND, {}) },
    categories: loadJSON(STORAGE_KEYS.CATEGORIES, DEFAULTS.categories),
    products: loadJSON(STORAGE_KEYS.PRODUCTS, DEFAULTS.products),
    promoCodes: loadJSON(STORAGE_KEYS.PROMOS, DEFAULTS.promoCodes),
    cart: loadJSON(STORAGE_KEYS.CART, []),
    favorites: loadJSON(STORAGE_KEYS.FAVS, []),
    activePromo: loadJSON(STORAGE_KEYS.ACTIVE_PROMO, null),
    orders: loadJSON(STORAGE_KEYS.ORDERS, []),

    activeCategory: 'all',
    searchQuery: '',
    sortBy: 'featured',
    onlyFavorites: false,
    activeTrackerTimer: null,
    tempProductImage: '',
    tempLogoImage: ''
  };

  // DOM References
  const el = {
    header: document.getElementById('siteHeader'),
    headerLogoEmblem: document.getElementById('headerLogoEmblem'),
    headerBrandName: document.getElementById('headerBrandName'),
    headerTagline: document.getElementById('headerTagline'),
    footerBrandName: document.getElementById('footerBrandName'),
    footerDesc: document.getElementById('footerDesc'),
    footerContactList: document.getElementById('footerContactList'),
    footerPromosContainer: document.getElementById('footerPromosContainer'),
    footerCopyright: document.getElementById('footerCopyright'),

    heroEyebrowText: document.getElementById('heroEyebrowText'),
    heroTitleText: document.getElementById('heroTitleText'),
    heroSubtitleText: document.getElementById('heroSubtitleText'),
    heroMetricProducts: document.getElementById('heroMetricProducts'),
    heroMetricCategories: document.getElementById('heroMetricCategories'),
    heroVisualContainer: document.getElementById('heroVisualContainer'),
    bannerDeliveryHeadline: document.getElementById('bannerDeliveryHeadline'),
    bannerSubtext: document.getElementById('bannerSubtext'),

    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileNavDrawer: document.getElementById('mobileNavDrawer'),
    categoriesBar: document.getElementById('categoriesBar'),
    productsGrid: document.getElementById('productsGrid'),
    emptyCatalogState: document.getElementById('emptyCatalogState'),
    emptyMenuState: document.getElementById('emptyMenuState'),
    emptyAddProductBtn: document.getElementById('emptyAddProductBtn'),
    searchInput: document.getElementById('searchInput'),
    sortSelect: document.getElementById('sortSelect'),
    favFilterToggle: document.getElementById('favFilterToggle'),
    favCountBadge: document.getElementById('favCountBadge'),
    filterStatusBar: document.getElementById('filterStatusBar'),
    filterStatusText: document.getElementById('filterStatusText'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),

    // Cart Drawer
    openCartBtn: document.getElementById('openCartBtn'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    cartBackdrop: document.getElementById('cartBackdrop'),
    cartDrawer: document.getElementById('cartDrawer'),
    cartCount: document.getElementById('cartCount'),
    cartSubtitle: document.getElementById('cartSubtitle'),
    clearCartBtn: document.getElementById('clearCartBtn'),
    cartItemsContainer: document.getElementById('cartItemsContainer'),
    cartFooter: document.getElementById('cartFooter'),
    deliveryProgressText: document.getElementById('deliveryProgressText'),
    deliveryProgressFill: document.getElementById('deliveryProgressFill'),
    promoForm: document.getElementById('promoForm'),
    promoInput: document.getElementById('promoInput'),
    promoFeedback: document.getElementById('promoFeedback'),
    subtotalValue: document.getElementById('subtotalValue'),
    discountRow: document.getElementById('discountRow'),
    appliedPromoLabel: document.getElementById('appliedPromoLabel'),
    discountValue: document.getElementById('discountValue'),
    deliveryValue: document.getElementById('deliveryValue'),
    grandTotalValue: document.getElementById('grandTotalValue'),
    proceedCheckoutBtn: document.getElementById('proceedCheckoutBtn'),

    // Mobile Cart Bar
    mobileCartBar: document.getElementById('mobileCartBar'),
    mobileCartCount: document.getElementById('mobileCartCount'),
    mobileCartTotal: document.getElementById('mobileCartTotal'),
    mobileCartOpenBtn: document.getElementById('mobileCartOpenBtn'),

    // Dish Modal
    dishModalBackdrop: document.getElementById('dishModalBackdrop'),
    closeDishModalBtn: document.getElementById('closeDishModalBtn'),
    dishModalBody: document.getElementById('dishModalBody'),

    // Checkout Modal
    checkoutModalBackdrop: document.getElementById('checkoutModalBackdrop'),
    closeCheckoutModalBtn: document.getElementById('closeCheckoutModalBtn'),
    checkoutFormView: document.getElementById('checkoutFormView'),
    orderSuccessView: document.getElementById('orderSuccessView'),
    checkoutForm: document.getElementById('checkoutForm'),
    addressGroup: document.getElementById('addressGroup'),
    pickupNotice: document.getElementById('pickupNotice'),
    pickupAddressBanner: document.getElementById('pickupAddressBanner'),
    checkoutItemsCount: document.getElementById('checkoutItemsCount'),
    checkoutTotalDisplay: document.getElementById('checkoutTotalDisplay'),
    confirmedOrderId: document.getElementById('confirmedOrderId'),
    confirmedOrderSubtitle: document.getElementById('confirmedOrderSubtitle'),
    orderTrackerSteps: document.getElementById('orderTrackerSteps'),
    confirmedOrderDetails: document.getElementById('confirmedOrderDetails'),
    continueShoppingBtn: document.getElementById('continueShoppingBtn'),
    viewHistoryFromSuccessBtn: document.getElementById('viewHistoryFromSuccessBtn'),

    // Orders History Modal
    openOrdersBtn: document.getElementById('openOrdersBtn'),
    activeOrderDot: document.getElementById('activeOrderDot'),
    ordersModalBackdrop: document.getElementById('ordersModalBackdrop'),
    closeOrdersModalBtn: document.getElementById('closeOrdersModalBtn'),
    ordersHistoryList: document.getElementById('ordersHistoryList'),

    // Admin Modal
    openAdminBtn: document.getElementById('openAdminBtn'),
    mobileAdminTrigger: document.getElementById('mobileAdminTrigger'),
    footerAdminBtn: document.getElementById('footerAdminBtn'),
    adminModalBackdrop: document.getElementById('adminModalBackdrop'),
    closeAdminModalBtn: document.getElementById('closeAdminModalBtn'),
    adminTabs: document.querySelectorAll('[data-admin-tab]'),
    adminTabProducts: document.getElementById('adminTabProducts'),
    adminTabBranding: document.getElementById('adminTabBranding'),
    adminTabCatalog: document.getElementById('adminTabCatalog'),
    adminTabSystem: document.getElementById('adminTabSystem'),

    // Admin Product Form
    adminProductForm: document.getElementById('adminProductForm'),
    adminProductFormTitle: document.getElementById('adminProductFormTitle'),
    cancelEditProductBtn: document.getElementById('cancelEditProductBtn'),
    prodEditId: document.getElementById('prodEditId'),
    prodName: document.getElementById('prodName'),
    prodCategory: document.getElementById('prodCategory'),
    prodPrice: document.getElementById('prodPrice'),
    prodWeight: document.getElementById('prodWeight'),
    prodPrepTime: document.getElementById('prodPrepTime'),
    prodBadge: document.getElementById('prodBadge'),
    prodCalories: document.getElementById('prodCalories'),
    prodDescription: document.getElementById('prodDescription'),
    prodOptionLabel: document.getElementById('prodOptionLabel'),
    prodOptions: document.getElementById('prodOptions'),
    prodImageFile: document.getElementById('prodImageFile'),
    prodImageUrl: document.getElementById('prodImageUrl'),
    prodImagePreviewWrap: document.getElementById('prodImagePreviewWrap'),
    prodImagePreview: document.getElementById('prodImagePreview'),
    clearProdImageBtn: document.getElementById('clearProdImageBtn'),
    prodHeroFeatured: document.getElementById('prodHeroFeatured'),
    saveProductBtn: document.getElementById('saveProductBtn'),
    adminProductsCount: document.getElementById('adminProductsCount'),
    adminProductsList: document.getElementById('adminProductsList'),

    // Admin Branding Form
    adminBrandingForm: document.getElementById('adminBrandingForm'),
    cfgRestaurantName: document.getElementById('cfgRestaurantName'),
    cfgTagline: document.getElementById('cfgTagline'),
    cfgLogoFile: document.getElementById('cfgLogoFile'),
    cfgLogoUrl: document.getElementById('cfgLogoUrl'),
    cfgLogoPreviewWrap: document.getElementById('cfgLogoPreviewWrap'),
    cfgLogoPreview: document.getElementById('cfgLogoPreview'),
    resetLogoBtn: document.getElementById('resetLogoBtn'),
    cfgHeroTitle: document.getElementById('cfgHeroTitle'),
    cfgHeroEyebrow: document.getElementById('cfgHeroEyebrow'),
    cfgHeroSubtitle: document.getElementById('cfgHeroSubtitle'),
    cfgPhone: document.getElementById('cfgPhone'),
    cfgEmail: document.getElementById('cfgEmail'),
    cfgAddress: document.getElementById('cfgAddress'),
    cfgWorkingHours: document.getElementById('cfgWorkingHours'),
    cfgDeliveryFee: document.getElementById('cfgDeliveryFee'),
    cfgFreeThreshold: document.getElementById('cfgFreeThreshold'),

    // Admin Categories & Promos & System
    adminCategoryForm: document.getElementById('adminCategoryForm'),
    catIconInput: document.getElementById('catIconInput'),
    catNameInput: document.getElementById('catNameInput'),
    adminCategoriesList: document.getElementById('adminCategoriesList'),
    adminPromoForm: document.getElementById('adminPromoForm'),
    promoCodeInput: document.getElementById('promoCodeInput'),
    promoPercentInput: document.getElementById('promoPercentInput'),
    adminPromosList: document.getElementById('adminPromosList'),
    adminOrdersCount: document.getElementById('adminOrdersCount'),
    adminOrdersList: document.getElementById('adminOrdersList'),
    clearAdminOrdersBtn: document.getElementById('clearAdminOrdersBtn'),
    exportTemplateBtn: document.getElementById('exportTemplateBtn'),
    importTemplateInput: document.getElementById('importTemplateInput'),
    resetTemplateBtn: document.getElementById('resetTemplateBtn'),

    heroOrderBtn: document.getElementById('heroOrderBtn'),
    bannerOrderBtn: document.getElementById('bannerOrderBtn'),
    toastContainer: document.getElementById('toastContainer')
  };

  /* ----------------------------------------------------------
     Utilities
     ---------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatAZN(amount) {
    return `${Number(amount || 0).toFixed(2)} ₼`;
  }

  function getProductById(id) {
    return state.products.find((p) => p.id === id);
  }

  function getCategoryName(catId) {
    const found = state.categories.find((c) => c.id === catId);
    return found ? found.name : 'Digər';
  }

  function formatBrandHtml(name) {
    const clean = (name || 'RESTORANINIZ').trim();
    const parts = clean.split(/\s+/);
    if (parts.length <= 1) {
      return escapeHtml(clean);
    }
    const last = parts.pop();
    return `${escapeHtml(parts.join(' '))} <span class="gold-accent">${escapeHtml(last)}</span>`;
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    el.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-6px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 2600);
  }

  function compressImageFile(file, maxSize, callback) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        callback(canvas.toDataURL(outputType, 0.84));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  /* ----------------------------------------------------------
     Branding, Logo & Contact Rendering
     ---------------------------------------------------------- */
  function renderBranding() {
    const b = state.brand;
    const brandName = b.restaurantName || 'RESTORANINIZ';

    document.title = `${brandName} — ${b.heroTitle || 'Dadın yeni ünvanı'}`;
    el.headerBrandName.innerHTML = formatBrandHtml(brandName);
    el.footerBrandName.innerHTML = formatBrandHtml(brandName);
    el.headerTagline.textContent = b.tagline || '';

    if (b.logoImage) {
      el.headerLogoEmblem.innerHTML = `<img src="${escapeHtml(b.logoImage)}" alt="${escapeHtml(brandName)}" />`;
    } else {
      el.headerLogoEmblem.innerHTML = DEFAULT_SVG_LOGO;
    }

    el.heroEyebrowText.textContent = b.heroEyebrow || 'Onlayn Menyu & Sürətli Sifariş';
    el.heroTitleText.textContent = b.heroTitle || 'Dadın yeni ünvanı';
    el.heroSubtitleText.textContent = b.heroSubtitle || '';

    el.heroMetricProducts.textContent = state.products.length;
    el.heroMetricCategories.textContent = Math.max(0, state.categories.length - 1);

    // Delivery Banner
    const threshold = Number(b.freeDeliveryThreshold || 0);
    el.bannerDeliveryHeadline.textContent =
      threshold > 0
        ? `${formatAZN(threshold)} və yuxarı sifarişlərdə çatdırılma pulsuzdur`
        : 'Bütün sifarişlərdə pulsuz çatdırılma';

    // Pickup banner inside checkout
    el.pickupAddressBanner.innerHTML = b.address
      ? `📍 Təhvil nöqtəsi: <strong>${escapeHtml(b.address)}</strong>`
      : '📍 Təhvil nöqtəsi: <strong>Ünvan Admin Paneldən əlavə edilə bilər</strong>';

    // Footer contact list (zero hardcoded client data)
    const contactItems = [];
    if (b.workingHours) contactItems.push(`<li>🕒 ${escapeHtml(b.workingHours)}</li>`);
    if (b.address) contactItems.push(`<li>📍 ${escapeHtml(b.address)}</li>`);
    if (b.phone) contactItems.push(`<li>📞 ${escapeHtml(b.phone)}</li>`);
    if (b.email) contactItems.push(`<li>✉️ ${escapeHtml(b.email)}</li>`);

    if (contactItems.length === 0) {
      el.footerContactList.innerHTML =
        '<li style="color: var(--text-muted);">Əlaqə məlumatları Admin Paneldən əlavə edilir</li>';
    } else {
      el.footerContactList.innerHTML = contactItems.join('');
    }

    // Footer promos
    const promoList = Object.values(state.promoCodes);
    if (promoList.length === 0) {
      el.footerPromosContainer.innerHTML =
        '<p class="footer-promo-note">Aktiv promokod əlavə edilməyib.</p>';
    } else {
      el.footerPromosContainer.innerHTML = `
        <p class="footer-promo-note">Səbətdə tətbiq edin:</p>
        <div class="promo-chips-row">
          ${promoList
            .map(
              (p) =>
                `<button type="button" class="mini-code-pill" data-promo="${escapeHtml(p.code)}">${escapeHtml(p.code)} (-${p.discountPercent}%)</button>`
            )
            .join('')}
        </div>
      `;
    }

    el.footerCopyright.textContent = `© ${new Date().getFullYear()} ${brandName}. Bütün hüquqlar qorunur.`;
  }

  function renderHeroVisual() {
    const heroProduct =
      state.products.find((p) => p.isHeroFeatured) || state.products[0] || null;
    const promoList = Object.values(state.promoCodes);
    const firstPromo = promoList[0] || null;

    if (!heroProduct) {
      el.heroVisualContainer.innerHTML = `
        <div class="hero-glow-ring" aria-hidden="true"></div>
        <article class="hero-showcase-card">
          <div class="hero-empty-showcase">
            <div class="hero-empty-icon">✦</div>
            <h3>Vitrin Hazırdır</h3>
            <p>Sayt yeni müştəriyə təhvil üçün təmizdir. İlk məhsulunuzu Admin Paneldən əlavə edin.</p>
            <button type="button" class="btn btn-gold btn-sm" id="heroEmptyAdminBtn">
              ⚙️ Admin Paneli Aç
            </button>
          </div>
        </article>
      `;
      const btn = document.getElementById('heroEmptyAdminBtn');
      if (btn) btn.addEventListener('click', () => openAdminModal('products'));
      return;
    }

    const catLabel = getCategoryName(heroProduct.category);
    el.heroVisualContainer.innerHTML = `
      <div class="hero-glow-ring" aria-hidden="true"></div>
      <article class="hero-showcase-card">
        <div class="showcase-badge">${escapeHtml(heroProduct.badge || 'Seçilmiş Məhsul')}</div>
        <div class="showcase-image-wrap">
          ${
            heroProduct.image
              ? `<img src="${escapeHtml(heroProduct.image)}" alt="${escapeHtml(heroProduct.name)}" class="showcase-image" loading="eager" />`
              : `<div class="product-placeholder-media">🍽️</div>`
          }
        </div>
        <div class="showcase-info">
          <div>
            <span class="showcase-category">${escapeHtml(catLabel)}</span>
            <h2 class="showcase-name">${escapeHtml(heroProduct.name)}</h2>
          </div>
          <div class="showcase-action-row">
            <span class="showcase-price">${formatAZN(heroProduct.price)}</span>
            <button type="button" class="btn-mini-gold" data-quick-add="${escapeHtml(heroProduct.id)}">
              + Səbətə at
            </button>
          </div>
        </div>
      </article>
      ${
        firstPromo
          ? `
            <div class="floating-promo-chip" data-promo="${escapeHtml(firstPromo.code)}" title="Kodu tətbiq et">
              <span class="chip-icon">✦</span>
              <div class="chip-text">
                <span class="chip-title">${firstPromo.discountPercent}% endirim fürsəti</span>
                <span class="chip-code">Kod: <strong>${escapeHtml(firstPromo.code)}</strong></span>
              </div>
            </div>
          `
          : ''
      }
    `;
  }

  /* ----------------------------------------------------------
     Categories & Menu Rendering
     ---------------------------------------------------------- */
  function renderCategories() {
    el.categoriesBar.innerHTML = state.categories
      .map((cat) => {
        const count =
          cat.id === 'all'
            ? state.products.length
            : state.products.filter((p) => p.category === cat.id).length;
        const activeClass = state.activeCategory === cat.id ? 'active' : '';
        return `
          <button
            type="button"
            class="category-pill ${activeClass}"
            data-category="${escapeHtml(cat.id)}"
            role="tab"
            aria-selected="${state.activeCategory === cat.id}"
          >
            <span>${escapeHtml(cat.icon || '✦')}</span>
            <span>${escapeHtml(cat.name)}</span>
            <span class="category-count">${count}</span>
          </button>
        `;
      })
      .join('');
  }

  function getFilteredProducts() {
    let items = [...state.products];

    if (state.activeCategory !== 'all') {
      items = items.filter((p) => p.category === state.activeCategory);
    }

    if (state.onlyFavorites) {
      items = items.filter((p) => state.favorites.includes(p.id));
    }

    const q = state.searchQuery.trim().toLowerCase();
    if (q) {
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.description || '').toLowerCase().includes(q) ||
          getCategoryName(p.category).toLowerCase().includes(q)
      );
    }

    switch (state.sortBy) {
      case 'price-asc':
        items.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        items.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        items.sort((a, b) => (b.rating || 5) - (a.rating || 5));
        break;
      default:
        items.sort((a, b) => (b.isHeroFeatured ? 1 : 0) - (a.isHeroFeatured ? 1 : 0));
    }

    return items;
  }

  function getProductCartQty(productId) {
    return state.cart
      .filter((item) => item.productId === productId)
      .reduce((sum, item) => sum + item.qty, 0);
  }

  function renderProducts() {
    if (state.products.length === 0) {
      el.productsGrid.innerHTML = '';
      el.filterStatusBar.classList.add('hidden');
      el.emptyMenuState.classList.add('hidden');
      el.emptyCatalogState.classList.remove('hidden');
      return;
    }

    el.emptyCatalogState.classList.add('hidden');
    const items = getFilteredProducts();

    if (state.onlyFavorites || state.searchQuery.trim()) {
      el.filterStatusBar.classList.remove('hidden');
      const parts = [];
      if (state.onlyFavorites) parts.push('Sevimlilər');
      if (state.searchQuery.trim()) parts.push(`Axtarış: "${state.searchQuery.trim()}"`);
      el.filterStatusText.textContent = `Aktiv filtr (${items.length} nəticə): ${parts.join(' • ')}`;
    } else {
      el.filterStatusBar.classList.add('hidden');
    }

    if (items.length === 0) {
      el.productsGrid.innerHTML = '';
      el.emptyMenuState.classList.remove('hidden');
      return;
    }

    el.emptyMenuState.classList.add('hidden');
    el.productsGrid.innerHTML = items
      .map((item) => {
        const isFav = state.favorites.includes(item.id);
        const qtyInCart = getProductCartQty(item.id);
        const catLabel = getCategoryName(item.category);
        const metaSpecs = [item.weight, item.calories].filter(Boolean).join(' • ');

        return `
          <article class="product-card" data-product-id="${escapeHtml(item.id)}">
            <div class="card-media" data-open-product="${escapeHtml(item.id)}">
              ${item.badge ? `<span class="card-badge">${escapeHtml(item.badge)}</span>` : ''}
              <button
                type="button"
                class="fav-btn ${isFav ? 'active' : ''}"
                data-toggle-fav="${escapeHtml(item.id)}"
                aria-label="Sevimlilərə əlavə et"
                aria-pressed="${isFav}"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                  <path d="M12 21s-7-4.5-9.2-8.6C1 9 2.6 5 6.4 4.3c2.2-.4 4.3.6 5.6 2.3 1.3-1.7 3.4-2.7 5.6-2.3 3.8.7 5.4 4.7 3.6 8.1C19 16.5 12 21 12 21z" />
                </svg>
              </button>
              ${
                item.image
                  ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" />`
                  : `<div class="product-placeholder-media">🍽️</div>`
              }
              <div class="card-meta-overlay">
                <span>${item.prepTime ? `⏱ ${escapeHtml(item.prepTime)}` : ''}</span>
                <span class="card-rating">★ ${(item.rating || 5.0).toFixed(1)}</span>
              </div>
            </div>

            <div class="card-body">
              <span class="card-category-label">${escapeHtml(catLabel)}</span>
              <h3 class="card-title" data-open-product="${escapeHtml(item.id)}">${escapeHtml(item.name)}</h3>
              <p class="card-desc">${escapeHtml(item.description || 'Təsvir əlavə edilməyib.')}</p>

              <div class="card-footer">
                <div class="card-price-block">
                  <span class="card-price">${formatAZN(item.price)}</span>
                  ${metaSpecs ? `<span class="card-weight">${escapeHtml(metaSpecs)}</span>` : ''}
                </div>

                ${
                  qtyInCart > 0
                    ? `
                      <div class="qty-stepper" aria-label="Miqdar tənzimləmə">
                        <button type="button" class="qty-btn" data-card-dec="${escapeHtml(item.id)}" aria-label="Azalt">−</button>
                        <span class="qty-value">${qtyInCart}</span>
                        <button type="button" class="qty-btn" data-card-inc="${escapeHtml(item.id)}" aria-label="Artır">+</button>
                      </div>
                    `
                    : `
                      <button type="button" class="add-cart-btn" data-add-product="${escapeHtml(item.id)}">
                        <span>+ Səbətə at</span>
                      </button>
                    `
                }
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ----------------------------------------------------------
     Cart Logic & Totals
     ---------------------------------------------------------- */
  function calculateTotals() {
    const subtotal = state.cart.reduce((sum, item) => {
      const prod = getProductById(item.productId);
      return prod ? sum + prod.price * item.qty : sum;
    }, 0);

    const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);

    let discountAmount = 0;
    const promo = state.activePromo ? state.promoCodes[state.activePromo] : null;
    if (promo && subtotal > 0) {
      discountAmount = (subtotal * promo.discountPercent) / 100;
    }

    const afterDiscount = Math.max(0, subtotal - discountAmount);
    const freeThreshold = Number(state.brand.freeDeliveryThreshold || 0);
    const standardFee = Number(state.brand.deliveryFee || 0);
    const deliveryFee =
      totalItems === 0 || (freeThreshold > 0 && afterDiscount >= freeThreshold) || standardFee === 0
        ? 0
        : standardFee;
    const grandTotal = afterDiscount + deliveryFee;

    return {
      totalItems,
      subtotal,
      discountAmount,
      deliveryFee,
      grandTotal,
      promo,
      freeThreshold,
      remainingForFree: Math.max(0, freeThreshold - afterDiscount)
    };
  }

  function addToCart(productId, optionText = null, quantity = 1) {
    const prod = getProductById(productId);
    if (!prod) return;

    const chosenOption =
      optionText || (prod.options && prod.options.length > 0 ? prod.options[0] : 'Standart');
    const existing = state.cart.find(
      (item) => item.productId === productId && item.option === chosenOption
    );

    if (existing) {
      existing.qty += quantity;
    } else {
      state.cart.push({
        key: `${productId}__${chosenOption}`,
        productId,
        option: chosenOption,
        qty: quantity
      });
    }

    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderProducts();
    renderCart();
    bumpCartBadge();
    showToast(`"${prod.name}" səbətə əlavə edildi`);
  }

  function updateCartItemQty(itemKey, delta) {
    const idx = state.cart.findIndex((i) => i.key === itemKey);
    if (idx === -1) return;

    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }

    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderProducts();
    renderCart();
  }

  function adjustLatestProductQty(productId, delta) {
    const matching = state.cart.filter((i) => i.productId === productId);
    if (matching.length === 0) return;
    const target = matching[matching.length - 1];
    updateCartItemQty(target.key, delta);
  }

  function removeCartItem(itemKey) {
    state.cart = state.cart.filter((i) => i.key !== itemKey);
    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderProducts();
    renderCart();
  }

  function clearCart() {
    state.cart = [];
    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderProducts();
    renderCart();
    showToast('Səbət təmizləndi');
  }

  function bumpCartBadge() {
    el.cartCount.classList.remove('bump');
    void el.cartCount.offsetWidth;
    el.cartCount.classList.add('bump');
  }

  function renderCart() {
    // Clean orphaned cart items if a product was deleted in Admin
    state.cart = state.cart.filter((item) => Boolean(getProductById(item.productId)));
    saveJSON(STORAGE_KEYS.CART, state.cart);

    const totals = calculateTotals();
    el.cartCount.textContent = totals.totalItems;
    el.cartSubtitle.textContent = `${totals.totalItems} məhsul seçilib`;

    if (totals.totalItems > 0) {
      el.mobileCartBar.classList.remove('hidden');
      el.mobileCartCount.textContent = `${totals.totalItems} məhsul`;
      el.mobileCartTotal.textContent = formatAZN(totals.grandTotal);
    } else {
      el.mobileCartBar.classList.add('hidden');
    }

    const threshold = totals.freeThreshold;
    if (threshold <= 0) {
      el.deliveryProgressFill.style.width = '100%';
      el.deliveryProgressText.innerHTML = '✦ Bütün sifarişlərdə <strong>Pulsuz çatdırılma</strong> aktivdir';
    } else {
      const progressPct = Math.min(100, (totals.subtotal / threshold) * 100);
      el.deliveryProgressFill.style.width = `${progressPct}%`;
      if (totals.totalItems === 0) {
        el.deliveryProgressText.textContent = `Pulsuz çatdırılma üçün ${formatAZN(threshold)} və üzəri sifariş edin`;
      } else if (totals.remainingForFree === 0) {
        el.deliveryProgressText.innerHTML = '✦ Təbriklər! <strong>Pulsuz çatdırılma</strong> aktivdir';
      } else {
        el.deliveryProgressText.innerHTML = `Pulsuz çatdırılma üçün daha <strong>${formatAZN(totals.remainingForFree)}</strong> əlavə edin`;
      }
    }

    if (state.cart.length === 0) {
      el.clearCartBtn.classList.add('hidden');
      el.cartFooter.classList.add('hidden');
      el.cartItemsContainer.innerHTML = `
        <div class="cart-empty-box">
          <div class="cart-empty-icon">🛍️</div>
          <h3>Səbətiniz hazırda boşdur</h3>
          <p>Menyudan məhsulları seçib səbətinizə əlavə edin.</p>
          <button type="button" class="btn btn-outline-purple btn-sm" id="emptyCartBrowseBtn">Menyuya bax</button>
        </div>
      `;
      const browseBtn = document.getElementById('emptyCartBrowseBtn');
      if (browseBtn) {
        browseBtn.addEventListener('click', () => {
          closeCartDrawer();
          document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
        });
      }
      return;
    }

    el.clearCartBtn.classList.remove('hidden');
    el.cartFooter.classList.remove('hidden');

    el.cartItemsContainer.innerHTML = state.cart
      .map((item) => {
        const prod = getProductById(item.productId);
        if (!prod) return '';
        return `
          <div class="cart-item">
            ${
              prod.image
                ? `<img src="${escapeHtml(prod.image)}" alt="${escapeHtml(prod.name)}" />`
                : `<div class="admin-item-thumb">🍽️</div>`
            }
            <div class="cart-item-info">
              <div class="cart-item-top">
                <div>
                  <h4 class="cart-item-title">${escapeHtml(prod.name)}</h4>
                  <span class="cart-item-option">${escapeHtml(item.option)}</span>
                </div>
                <button type="button" class="remove-item-btn" data-remove-key="${escapeHtml(item.key)}" aria-label="Sil">✕</button>
              </div>
              <div class="cart-item-bottom">
                <span class="cart-item-price">${formatAZN(prod.price * item.qty)}</span>
                <div class="qty-stepper">
                  <button type="button" class="qty-btn" data-cart-dec="${escapeHtml(item.key)}" aria-label="Azalt">−</button>
                  <span class="qty-value">${item.qty}</span>
                  <button type="button" class="qty-btn" data-cart-inc="${escapeHtml(item.key)}" aria-label="Artır">+</button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    el.subtotalValue.textContent = formatAZN(totals.subtotal);
    if (totals.promo && totals.discountAmount > 0) {
      el.discountRow.classList.remove('hidden');
      el.appliedPromoLabel.textContent = totals.promo.code;
      el.discountValue.textContent = `-${formatAZN(totals.discountAmount)}`;
    } else {
      el.discountRow.classList.add('hidden');
    }

    el.deliveryValue.textContent =
      totals.deliveryFee === 0 ? 'Pulsuz' : formatAZN(totals.deliveryFee);
    el.grandTotalValue.textContent = formatAZN(totals.grandTotal);
  }

  /* ----------------------------------------------------------
     Promo Codes
     ---------------------------------------------------------- */
  function applyPromoCode(rawCode) {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      state.activePromo = null;
      saveJSON(STORAGE_KEYS.ACTIVE_PROMO, null);
      el.promoFeedback.classList.add('hidden');
      renderCart();
      return;
    }

    const found = state.promoCodes[code];
    el.promoFeedback.classList.remove('hidden', 'ok', 'err');

    if (found) {
      state.activePromo = found.code;
      saveJSON(STORAGE_KEYS.ACTIVE_PROMO, found.code);
      el.promoInput.value = found.code;
      el.promoFeedback.classList.add('ok');
      el.promoFeedback.textContent = `✓ "${found.code}" tətbiq edildi — ${found.discountPercent}% endirim`;
      showToast(`${found.code} promokodu aktivləşdirildi!`);
    } else {
      el.promoFeedback.classList.add('err');
      el.promoFeedback.textContent = 'Bu promokod aktiv deyil.';
    }

    renderCart();
  }

  /* ----------------------------------------------------------
     Favorites
     ---------------------------------------------------------- */
  function updateFavUI() {
    state.favorites = state.favorites.filter((id) => Boolean(getProductById(id)));
    saveJSON(STORAGE_KEYS.FAVS, state.favorites);
    const count = state.favorites.length;
    el.favCountBadge.textContent = count;
    el.favCountBadge.classList.toggle('hidden', count === 0);
    el.favFilterToggle.setAttribute('aria-pressed', String(state.onlyFavorites));
  }

  function toggleFavorite(productId) {
    const idx = state.favorites.indexOf(productId);
    const prod = getProductById(productId);
    if (idx === -1) {
      state.favorites.push(productId);
      if (prod) showToast(`"${prod.name}" sevimlilərə əlavə edildi`);
    } else {
      state.favorites.splice(idx, 1);
    }
    updateFavUI();
    renderProducts();
  }

  /* ----------------------------------------------------------
     Overlays: Cart, Dish Detail, Checkout, Orders
     ---------------------------------------------------------- */
  function openCartDrawer() {
    el.cartBackdrop.classList.remove('hidden');
    el.cartDrawer.classList.add('open');
    el.cartDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    el.cartBackdrop.classList.add('hidden');
    el.cartDrawer.classList.remove('open');
    el.cartDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openProductModal(productId) {
    const prod = getProductById(productId);
    if (!prod) return;

    const options = prod.options && prod.options.length > 0 ? prod.options : ['Standart'];
    let selectedOption = options[0];
    let modalQty = 1;

    el.dishModalBody.innerHTML = `
      <div class="dish-modal-grid">
        ${
          prod.image
            ? `<img src="${escapeHtml(prod.image)}" alt="${escapeHtml(prod.name)}" class="dish-modal-img" />`
            : `<div class="dish-modal-img product-placeholder-media">🍽️</div>`
        }
        <div class="dish-modal-details">
          <span class="card-category-label">${escapeHtml(getCategoryName(prod.category))}</span>
          <h3 id="dishModalTitle">${escapeHtml(prod.name)}</h3>
          <p class="dish-modal-desc">${escapeHtml(prod.description || 'Təsvir əlavə edilməyib.')}</p>

          <div class="dish-specs">
            <span class="spec-chip">★ ${(prod.rating || 5.0).toFixed(1)}</span>
            ${prod.prepTime ? `<span class="spec-chip">⏱ ${escapeHtml(prod.prepTime)}</span>` : ''}
            ${prod.weight ? `<span class="spec-chip">⚖️ ${escapeHtml(prod.weight)}</span>` : ''}
            ${prod.calories ? `<span class="spec-chip">🔥 ${escapeHtml(prod.calories)}</span>` : ''}
          </div>

          <span class="option-group-label">${escapeHtml(prod.optionLabel || 'Seçim')}</span>
          <div class="option-pills" id="modalOptionPills">
            ${options
              .map(
                (opt, i) => `
                  <button type="button" class="option-pill ${i === 0 ? 'selected' : ''}" data-opt="${escapeHtml(opt)}">
                    ${escapeHtml(opt)}
                  </button>
                `
              )
              .join('')}
          </div>

          <div class="card-footer">
            <div class="qty-stepper">
              <button type="button" class="qty-btn" id="modalQtyDec">−</button>
              <span class="qty-value" id="modalQtyVal">1</span>
              <button type="button" class="qty-btn" id="modalQtyInc">+</button>
            </div>
            <button type="button" class="btn btn-gold btn-sm" id="modalAddBtn">
              Səbətə at • ${formatAZN(prod.price)}
            </button>
          </div>
        </div>
      </div>
    `;

    const pills = el.dishModalBody.querySelectorAll('.option-pill');
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('selected'));
        pill.classList.add('selected');
        selectedOption = pill.dataset.opt;
      });
    });

    const qtyVal = document.getElementById('modalQtyVal');
    const modalAddBtn = document.getElementById('modalAddBtn');
    const refreshBtnPrice = () => {
      qtyVal.textContent = modalQty;
      modalAddBtn.textContent = `Səbətə at • ${formatAZN(prod.price * modalQty)}`;
    };

    document.getElementById('modalQtyDec').addEventListener('click', () => {
      if (modalQty > 1) {
        modalQty -= 1;
        refreshBtnPrice();
      }
    });

    document.getElementById('modalQtyInc').addEventListener('click', () => {
      modalQty += 1;
      refreshBtnPrice();
    });

    modalAddBtn.addEventListener('click', () => {
      addToCart(prod.id, selectedOption, modalQty);
      closeProductModal();
    });

    el.dishModalBackdrop.classList.remove('hidden');
    el.dishModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    el.dishModalBackdrop.classList.add('hidden');
    el.dishModalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* ----------------------------------------------------------
     Demo Checkout & Order Tracker (No Real Payment/Orders)
     ---------------------------------------------------------- */
  function openCheckoutModal() {
    const totals = calculateTotals();
    if (totals.totalItems === 0) {
      showToast('Demo sifariş üçün əvvəlcə səbətə məhsul əlavə edin');
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
      return;
    }

    closeCartDrawer();
    el.checkoutFormView.classList.remove('hidden');
    el.orderSuccessView.classList.add('hidden');
    el.checkoutItemsCount.textContent = totals.totalItems;
    el.checkoutTotalDisplay.textContent = formatAZN(totals.grandTotal);

    clearCheckoutErrors();
    el.checkoutModalBackdrop.classList.remove('hidden');
    el.checkoutModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCheckoutModal() {
    el.checkoutModalBackdrop.classList.add('hidden');
    el.checkoutModalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function clearCheckoutErrors() {
    document.getElementById('errCustomerName').textContent = '';
    document.getElementById('errCustomerPhone').textContent = '';
    document.getElementById('errCustomerAddress').textContent = '';
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();
    clearCheckoutErrors();

    const formData = new FormData(el.checkoutForm);
    const deliveryType = formData.get('deliveryType');
    const name = String(formData.get('customerName') || '').trim();
    const phone = String(formData.get('customerPhone') || '').trim();
    const address = String(formData.get('customerAddress') || '').trim();
    const paymentMethod = String(formData.get('paymentMethod') || 'Nağd (Demo)');
    const note = String(formData.get('orderNote') || '').trim();

    let isValid = true;
    if (name.length < 2) {
      document.getElementById('errCustomerName').textContent = 'Zəhmət olmasa ad və soyadınızı daxil edin.';
      isValid = false;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 9) {
      document.getElementById('errCustomerPhone').textContent = 'Düzgün əlaqə nömrəsi daxil edin.';
      isValid = false;
    }

    if (deliveryType === 'delivery' && address.length < 5) {
      document.getElementById('errCustomerAddress').textContent = 'Çatdırılma ünvanını qeyd edin.';
      isValid = false;
    }

    if (!isValid) return;

    const totals = calculateTotals();
    const orderId = `DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
    const pickupAddr = state.brand.address ? `Özün götür (${state.brand.address})` : 'Özün götür';

    const orderRecord = {
      id: orderId,
      isDemo: true,
      createdAt: new Date().toLocaleString('az-AZ', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      customerName: name,
      customerPhone: phone,
      deliveryType,
      address: deliveryType === 'delivery' ? address : pickupAddr,
      paymentMethod,
      note,
      total: totals.grandTotal,
      items: state.cart.map((item) => {
        const p = getProductById(item.productId);
        return {
          name: p ? p.name : item.productId,
          option: item.option,
          qty: item.qty,
          price: p ? p.price * item.qty : 0
        };
      })
    };

    state.orders.unshift(orderRecord);
    saveJSON(STORAGE_KEYS.ORDERS, state.orders);
    updateOrdersDot();

    // Clear cart & form values after demo simulation
    state.cart = [];
    state.activePromo = null;
    saveJSON(STORAGE_KEYS.CART, state.cart);
    saveJSON(STORAGE_KEYS.ACTIVE_PROMO, null);
    el.promoInput.value = '';
    el.promoFeedback.classList.add('hidden');
    el.checkoutForm.reset();
    el.addressGroup.classList.remove('hidden');
    el.pickupNotice.classList.add('hidden');

    renderProducts();
    renderCart();
    renderAdminOrders();
    showOrderSuccess(orderRecord);
  }

  function showOrderSuccess(order) {
    el.checkoutFormView.classList.add('hidden');
    el.orderSuccessView.classList.remove('hidden');

    el.confirmedOrderId.textContent = `#${order.id}`;
    el.confirmedOrderDetails.innerHTML = `
      <div><strong>Rejim:</strong> Demo Simulyasiya (Real ödəniş/sifariş deyil)</div>
      <div><strong>Müştəri:</strong> ${escapeHtml(order.customerName)} (${escapeHtml(order.customerPhone)})</div>
      <div><strong>Ünvan:</strong> ${escapeHtml(order.address)}</div>
      <div><strong>Ödəniş:</strong> ${escapeHtml(order.paymentMethod)}</div>
      <div><strong>Tərkib:</strong> ${order.items.map((i) => `${i.qty}× ${escapeHtml(i.name)}`).join(', ')}</div>
      <div><strong>Hesablanan məbləğ:</strong> <span class="gold-accent">${formatAZN(order.total)}</span></div>
    `;

    startSimulatedTracker();
    showToast(`Demo sifariş (#${order.id}) simulyasiya edildi`);
  }

  function startSimulatedTracker() {
    if (state.activeTrackerTimer) {
      clearInterval(state.activeTrackerTimer);
    }

    let currentStep = 0;
    const steps = el.orderTrackerSteps.querySelectorAll('.tracker-step');

    const paintSteps = () => {
      steps.forEach((stepEl, idx) => {
        stepEl.classList.toggle('done', idx < currentStep);
        stepEl.classList.toggle('active', idx === currentStep);
      });
    };

    paintSteps();
    state.activeTrackerTimer = setInterval(() => {
      if (currentStep < 3) {
        currentStep += 1;
        paintSteps();
      } else {
        clearInterval(state.activeTrackerTimer);
      }
    }, 3200);
  }

  function updateOrdersDot() {
    el.activeOrderDot.classList.toggle('hidden', state.orders.length === 0);
  }

  function openOrdersModal() {
    if (state.orders.length === 0) {
      el.ordersHistoryList.innerHTML = `
        <div class="cart-empty-box">
          <div class="cart-empty-icon">📜</div>
          <h3>Sifarişlər boşdur</h3>
          <p>Hələ heç bir demo sifariş yaradılmayıb.</p>
        </div>
      `;
    } else {
      el.ordersHistoryList.innerHTML = state.orders
        .map(
          (o) => `
            <div class="history-card">
              <div class="history-card-top">
                <strong>#${escapeHtml(o.id)} • ${escapeHtml(o.createdAt)}</strong>
                <span class="history-status">Demo</span>
              </div>
              <div class="history-items">
                ${o.items.map((i) => `${i.qty}× ${escapeHtml(i.name)} (${escapeHtml(i.option)})`).join(' • ')}
              </div>
              <div class="history-bottom">
                <span>${escapeHtml(o.address)}</span>
                <strong>${formatAZN(o.total)}</strong>
              </div>
            </div>
          `
        )
        .join('');
    }

    el.ordersModalBackdrop.classList.remove('hidden');
    el.ordersModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeOrdersModal() {
    el.ordersModalBackdrop.classList.add('hidden');
    el.ordersModalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* ----------------------------------------------------------
     ADMIN PANEL (Products, Branding, Categories, Promos, Reset)
     ---------------------------------------------------------- */
  function openAdminModal(initialTab = 'products') {
    switchAdminTab(initialTab);
    populateAdminProductCategories();
    populateAdminBrandingForm();
    renderAdminProducts();
    renderAdminCategories();
    renderAdminPromos();
    renderAdminOrders();

    el.adminModalBackdrop.classList.remove('hidden');
    el.adminModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeAdminModal() {
    el.adminModalBackdrop.classList.add('hidden');
    el.adminModalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function switchAdminTab(tabName) {
    el.adminTabs.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.adminTab === tabName);
    });
    el.adminTabProducts.classList.toggle('hidden', tabName !== 'products');
    el.adminTabBranding.classList.toggle('hidden', tabName !== 'branding');
    el.adminTabCatalog.classList.toggle('hidden', tabName !== 'catalog');
    el.adminTabSystem.classList.toggle('hidden', tabName !== 'system');
  }

  function populateAdminProductCategories() {
    const selectable = state.categories.filter((c) => c.id !== 'all');
    el.prodCategory.innerHTML = selectable
      .map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.icon)} ${escapeHtml(c.name)}</option>`)
      .join('');
  }

  function setProductPreviewImage(src) {
    state.tempProductImage = src || '';
    if (src) {
      el.prodImagePreview.src = src;
      el.prodImagePreviewWrap.classList.remove('hidden');
    } else {
      el.prodImagePreview.src = '';
      el.prodImagePreviewWrap.classList.add('hidden');
    }
  }

  function resetAdminProductForm() {
    el.adminProductForm.reset();
    el.prodEditId.value = '';
    el.adminProductFormTitle.textContent = 'Yeni Məhsul Əlavə Et';
    el.saveProductBtn.innerHTML = '<span>+ Məhsulu Əlavə Et</span>';
    el.cancelEditProductBtn.classList.add('hidden');
    setProductPreviewImage('');
  }

  function handleAdminProductSubmit(e) {
    e.preventDefault();
    const editId = el.prodEditId.value;
    const name = el.prodName.value.trim();
    const category = el.prodCategory.value;
    const price = parseFloat(el.prodPrice.value);

    if (!name || Number.isNaN(price) || price <= 0) {
      showToast('Məhsul adı və düzgün qiymət daxil edin');
      return;
    }

    const optionsRaw = el.prodOptions.value.trim();
    const options = optionsRaw
      ? optionsRaw.split(',').map((s) => s.trim()).filter(Boolean)
      : ['Standart'];
    const imageVal = state.tempProductImage || el.prodImageUrl.value.trim();
    const isHero = el.prodHeroFeatured.checked;

    if (isHero) {
      state.products.forEach((p) => {
        p.isHeroFeatured = false;
      });
    }

    const payload = {
      id: editId || `prod_${Date.now()}`,
      name,
      category,
      price,
      weight: el.prodWeight.value.trim(),
      prepTime: el.prodPrepTime.value.trim(),
      badge: el.prodBadge.value.trim(),
      calories: el.prodCalories.value.trim(),
      description: el.prodDescription.value.trim(),
      optionLabel: el.prodOptionLabel.value.trim() || 'Seçim',
      options,
      image: imageVal,
      rating: 5.0,
      isHeroFeatured: isHero
    };

    if (editId) {
      const idx = state.products.findIndex((p) => p.id === editId);
      if (idx !== -1) {
        payload.rating = state.products[idx].rating || 5.0;
        state.products[idx] = payload;
      }
      showToast(`"${name}" yeniləndi`);
    } else {
      state.products.push(payload);
      showToast(`"${name}" menyuya əlavə edildi`);
    }

    saveJSON(STORAGE_KEYS.PRODUCTS, state.products);
    resetAdminProductForm();
    refreshAllUI();
  }

  function startEditProduct(productId) {
    const p = getProductById(productId);
    if (!p) return;

    el.prodEditId.value = p.id;
    el.prodName.value = p.name;
    el.prodCategory.value = p.category;
    el.prodPrice.value = p.price;
    el.prodWeight.value = p.weight || '';
    el.prodPrepTime.value = p.prepTime || '';
    el.prodBadge.value = p.badge || '';
    el.prodCalories.value = p.calories || '';
    el.prodDescription.value = p.description || '';
    el.prodOptionLabel.value = p.optionLabel || '';
    el.prodOptions.value = (p.options || []).join(', ');
    el.prodHeroFeatured.checked = Boolean(p.isHeroFeatured);

    if (p.image && !p.image.startsWith('data:')) {
      el.prodImageUrl.value = p.image;
    } else {
      el.prodImageUrl.value = '';
    }
    setProductPreviewImage(p.image || '');

    el.adminProductFormTitle.textContent = `Redaktə: ${p.name}`;
    el.saveProductBtn.innerHTML = '<span>Dəyişikliyi Yadda Saxla</span>';
    el.cancelEditProductBtn.classList.remove('hidden');
    el.adminModalBackdrop.querySelector('.admin-modal').scrollTo({ top: 0, behavior: 'smooth' });
  }

  function deleteProduct(productId) {
    state.products = state.products.filter((p) => p.id !== productId);
    saveJSON(STORAGE_KEYS.PRODUCTS, state.products);
    if (el.prodEditId.value === productId) resetAdminProductForm();
    refreshAllUI();
    showToast('Məhsul silindi');
  }

  function toggleHeroProduct(productId) {
    state.products.forEach((p) => {
      p.isHeroFeatured = p.id === productId ? !p.isHeroFeatured : false;
    });
    saveJSON(STORAGE_KEYS.PRODUCTS, state.products);
    refreshAllUI();
  }

  function renderAdminProducts() {
    el.adminProductsCount.textContent = state.products.length;
    if (state.products.length === 0) {
      el.adminProductsList.innerHTML =
        '<p class="admin-help-text">Hələ heç bir məhsul əlavə edilməyib.</p>';
      return;
    }

    el.adminProductsList.innerHTML = state.products
      .map(
        (p) => `
          <div class="admin-item-row">
            <div class="admin-item-main">
              ${
                p.image
                  ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" class="admin-item-thumb" />`
                  : `<div class="admin-item-thumb">🍽️</div>`
              }
              <div class="admin-item-meta">
                <h4>${escapeHtml(p.name)} ${p.isHeroFeatured ? '★' : ''}</h4>
                <span>${escapeHtml(getCategoryName(p.category))} • ${formatAZN(p.price)}</span>
              </div>
            </div>
            <div class="admin-item-actions">
              <button type="button" class="mini-action-btn" data-admin-hero="${escapeHtml(p.id)}" title="Hero vitrininə qoy">
                ${p.isHeroFeatured ? '★ Hero' : '☆ Hero et'}
              </button>
              <button type="button" class="mini-action-btn" data-admin-edit="${escapeHtml(p.id)}">Redaktə</button>
              <button type="button" class="mini-action-btn danger" data-admin-del="${escapeHtml(p.id)}">Sil</button>
            </div>
          </div>
        `
      )
      .join('');
  }

  function populateAdminBrandingForm() {
    const b = state.brand;
    el.cfgRestaurantName.value = b.restaurantName || '';
    el.cfgTagline.value = b.tagline || '';
    el.cfgHeroTitle.value = b.heroTitle || '';
    el.cfgHeroEyebrow.value = b.heroEyebrow || '';
    el.cfgHeroSubtitle.value = b.heroSubtitle || '';
    el.cfgPhone.value = b.phone || '';
    el.cfgEmail.value = b.email || '';
    el.cfgAddress.value = b.address || '';
    el.cfgWorkingHours.value = b.workingHours || '';
    el.cfgDeliveryFee.value = b.deliveryFee ?? 4;
    el.cfgFreeThreshold.value = b.freeDeliveryThreshold ?? 50;

    state.tempLogoImage = b.logoImage || '';
    el.cfgLogoUrl.value = b.logoImage && !b.logoImage.startsWith('data:') ? b.logoImage : '';
    if (b.logoImage) {
      el.cfgLogoPreview.src = b.logoImage;
      el.cfgLogoPreviewWrap.classList.remove('hidden');
    } else {
      el.cfgLogoPreviewWrap.classList.add('hidden');
    }
  }

  function handleAdminBrandingSubmit(e) {
    e.preventDefault();
    const logoVal = state.tempLogoImage || el.cfgLogoUrl.value.trim();

    state.brand = {
      restaurantName: el.cfgRestaurantName.value.trim() || 'RESTORANINIZ',
      tagline: el.cfgTagline.value.trim(),
      logoImage: logoVal,
      heroTitle: el.cfgHeroTitle.value.trim() || 'Dadın yeni ünvanı',
      heroEyebrow: el.cfgHeroEyebrow.value.trim(),
      heroSubtitle: el.cfgHeroSubtitle.value.trim(),
      phone: el.cfgPhone.value.trim(),
      email: el.cfgEmail.value.trim(),
      address: el.cfgAddress.value.trim(),
      workingHours: el.cfgWorkingHours.value.trim(),
      deliveryFee: Math.max(0, parseFloat(el.cfgDeliveryFee.value) || 0),
      freeDeliveryThreshold: Math.max(0, parseFloat(el.cfgFreeThreshold.value) || 0)
    };

    saveJSON(STORAGE_KEYS.BRAND, state.brand);
    refreshAllUI();
    showToast('Restoran adı, loqo və əlaqə məlumatları yeniləndi');
  }

  function renderAdminCategories() {
    el.adminCategoriesList.innerHTML = state.categories
      .map(
        (c) => `
          <span class="admin-chip">
            <span>${escapeHtml(c.icon)} ${escapeHtml(c.name)}</span>
            ${
              c.id !== 'all'
                ? `<button type="button" data-del-cat="${escapeHtml(c.id)}" aria-label="Sil">✕</button>`
                : ''
            }
          </span>
        `
      )
      .join('');
  }

  function renderAdminPromos() {
    const list = Object.values(state.promoCodes);
    if (list.length === 0) {
      el.adminPromosList.innerHTML =
        '<p class="admin-help-text">Aktiv promokod yoxdur.</p>';
      return;
    }

    el.adminPromosList.innerHTML = list
      .map(
        (p) => `
          <span class="admin-chip">
            <span>${escapeHtml(p.code)} (-${p.discountPercent}%)</span>
            <button type="button" data-del-promo="${escapeHtml(p.code)}" aria-label="Sil">✕</button>
          </span>
        `
      )
      .join('');
  }

  function renderAdminOrders() {
    el.adminOrdersCount.textContent = state.orders.length;
    if (state.orders.length === 0) {
      el.adminOrdersList.innerHTML =
        '<p class="admin-help-text">Sifarişlər boşdur.</p>';
      return;
    }

    el.adminOrdersList.innerHTML = state.orders
      .map(
        (o) => `
          <div class="admin-item-row">
            <div class="admin-item-meta">
              <h4>#${escapeHtml(o.id)} • ${escapeHtml(o.customerName)} (${escapeHtml(o.customerPhone)})</h4>
              <span>${escapeHtml(o.createdAt)} • ${escapeHtml(o.address)} • ${formatAZN(o.total)}</span>
            </div>
          </div>
        `
      )
      .join('');
  }

  function exportTemplateJSON() {
    const bundle = {
      brand: state.brand,
      categories: state.categories,
      products: state.products,
      promoCodes: state.promoCodes
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'restoran-sablon-yedek.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Şablon JSON faylı ixrac edildi');
  }

  function importTemplateJSON(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (parsed.brand) state.brand = { ...deepClone(DEFAULTS.brand), ...parsed.brand };
        if (Array.isArray(parsed.categories)) state.categories = parsed.categories;
        if (Array.isArray(parsed.products)) state.products = parsed.products;
        if (parsed.promoCodes && typeof parsed.promoCodes === 'object') {
          state.promoCodes = parsed.promoCodes;
        }
        saveJSON(STORAGE_KEYS.BRAND, state.brand);
        saveJSON(STORAGE_KEYS.CATEGORIES, state.categories);
        saveJSON(STORAGE_KEYS.PRODUCTS, state.products);
        saveJSON(STORAGE_KEYS.PROMOS, state.promoCodes);
        populateAdminProductCategories();
        populateAdminBrandingForm();
        refreshAllUI();
        showToast('Şablon məlumatları uğurla idxal edildi');
      } catch {
        showToast('JSON faylı oxunmadı və ya formatı yanlışdır');
      }
    };
    reader.readAsText(file);
  }

  function resetToHandoverDefaults() {
    if (!window.confirm('Bütün məhsullar, demo sifarişlər, səbət və parametrlər silinəcək. Davam edilsin?')) {
      return;
    }

    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    state.brand = deepClone(DEFAULTS.brand);
    state.categories = deepClone(DEFAULTS.categories);
    state.products = [];
    state.promoCodes = {};
    state.cart = [];
    state.favorites = [];
    state.activePromo = null;
    state.orders = [];
    state.activeCategory = 'all';
    state.onlyFavorites = false;
    state.searchQuery = '';
    el.searchInput.value = '';

    resetAdminProductForm();
    populateAdminProductCategories();
    populateAdminBrandingForm();
    refreshAllUI();
    showToast('Sayt təmiz təhvil vəziyyətinə qaytarıldı');
  }

  function refreshAllUI() {
    renderBranding();
    renderHeroVisual();
    renderCategories();
    updateFavUI();
    updateOrdersDot();
    renderProducts();
    renderCart();
    renderAdminProducts();
    renderAdminCategories();
    renderAdminPromos();
    renderAdminOrders();
  }

  /* ----------------------------------------------------------
     Event Bindings
     ---------------------------------------------------------- */
  function bindEvents() {
    window.addEventListener('scroll', () => {
      el.header.classList.toggle('scrolled', window.scrollY > 24);
    });

    // Mobile nav toggle
    el.mobileMenuBtn.addEventListener('click', () => {
      const open = el.mobileNavDrawer.classList.toggle('open');
      el.mobileMenuBtn.setAttribute('aria-expanded', String(open));
      el.mobileNavDrawer.setAttribute('aria-hidden', String(!open));
    });

    el.mobileNavDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        el.mobileNavDrawer.classList.remove('open');
        el.mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Category tabs
    el.categoriesBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-category]');
      if (!btn) return;
      state.activeCategory = btn.dataset.category;
      renderCategories();
      renderProducts();
    });

    // Search & Sort
    el.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderProducts();
    });

    el.sortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderProducts();
    });

    // Favorites filter
    el.favFilterToggle.addEventListener('click', () => {
      state.onlyFavorites = !state.onlyFavorites;
      updateFavUI();
      renderProducts();
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    });

    const resetAllFilters = () => {
      state.activeCategory = 'all';
      state.onlyFavorites = false;
      state.searchQuery = '';
      el.searchInput.value = '';
      updateFavUI();
      renderCategories();
      renderProducts();
    };

    el.resetFiltersBtn.addEventListener('click', resetAllFilters);
    el.clearSearchBtn.addEventListener('click', resetAllFilters);

    // Product Grid Delegation
    el.productsGrid.addEventListener('click', (e) => {
      const favBtn = e.target.closest('[data-toggle-fav]');
      if (favBtn) {
        toggleFavorite(favBtn.dataset.toggleFav);
        return;
      }

      const addBtn = e.target.closest('[data-add-product]');
      if (addBtn) {
        addToCart(addBtn.dataset.addProduct);
        return;
      }

      const incBtn = e.target.closest('[data-card-inc]');
      if (incBtn) {
        adjustLatestProductQty(incBtn.dataset.cardInc, 1);
        return;
      }

      const decBtn = e.target.closest('[data-card-dec]');
      if (decBtn) {
        adjustLatestProductQty(decBtn.dataset.cardDec, -1);
        return;
      }

      const openTarget = e.target.closest('[data-open-product]');
      if (openTarget) {
        openProductModal(openTarget.dataset.openProduct);
      }
    });

    // Hero dynamic action delegation
    el.heroVisualContainer.addEventListener('click', (e) => {
      const quickAdd = e.target.closest('[data-quick-add]');
      if (quickAdd) {
        addToCart(quickAdd.dataset.quickAdd);
        return;
      }
      const promoBtn = e.target.closest('[data-promo]');
      if (promoBtn) {
        applyPromoCode(promoBtn.dataset.promo);
        openCartDrawer();
      }
    });

    el.footerPromosContainer.addEventListener('click', (e) => {
      const promoBtn = e.target.closest('[data-promo]');
      if (promoBtn) {
        applyPromoCode(promoBtn.dataset.promo);
        openCartDrawer();
      }
    });

    // Cart Drawer Events
    el.openCartBtn.addEventListener('click', openCartDrawer);
    el.mobileCartOpenBtn.addEventListener('click', openCartDrawer);
    el.closeCartBtn.addEventListener('click', closeCartDrawer);
    el.cartBackdrop.addEventListener('click', closeCartDrawer);
    el.clearCartBtn.addEventListener('click', clearCart);

    el.cartItemsContainer.addEventListener('click', (e) => {
      const inc = e.target.closest('[data-cart-inc]');
      if (inc) {
        updateCartItemQty(inc.dataset.cartInc, 1);
        return;
      }
      const dec = e.target.closest('[data-cart-dec]');
      if (dec) {
        updateCartItemQty(dec.dataset.cartDec, -1);
        return;
      }
      const rem = e.target.closest('[data-remove-key]');
      if (rem) {
        removeCartItem(rem.dataset.removeKey);
      }
    });

    el.promoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      applyPromoCode(el.promoInput.value);
    });

    // Checkout & Modals
    el.proceedCheckoutBtn.addEventListener('click', openCheckoutModal);
    el.heroOrderBtn.addEventListener('click', openCheckoutModal);
    el.bannerOrderBtn.addEventListener('click', openCheckoutModal);

    el.closeDishModalBtn.addEventListener('click', closeProductModal);
    el.dishModalBackdrop.addEventListener('click', (e) => {
      if (e.target === el.dishModalBackdrop) closeProductModal();
    });

    el.closeCheckoutModalBtn.addEventListener('click', closeCheckoutModal);
    el.checkoutModalBackdrop.addEventListener('click', (e) => {
      if (e.target === el.checkoutModalBackdrop) closeCheckoutModal();
    });

    el.checkoutForm.querySelectorAll('input[name="deliveryType"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        const isDelivery = e.target.value === 'delivery';
        el.addressGroup.classList.toggle('hidden', !isDelivery);
        el.pickupNotice.classList.toggle('hidden', isDelivery);
      });
    });

    el.checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    el.continueShoppingBtn.addEventListener('click', closeCheckoutModal);
    el.viewHistoryFromSuccessBtn.addEventListener('click', () => {
      closeCheckoutModal();
      openOrdersModal();
    });

    // Orders History Modal
    el.openOrdersBtn.addEventListener('click', openOrdersModal);
    el.closeOrdersModalBtn.addEventListener('click', closeOrdersModal);
    el.ordersModalBackdrop.addEventListener('click', (e) => {
      if (e.target === el.ordersModalBackdrop) closeOrdersModal();
    });

    // Admin Modal Triggers
    el.openAdminBtn.addEventListener('click', () => openAdminModal('products'));
    el.footerAdminBtn.addEventListener('click', () => openAdminModal('products'));
    el.emptyAddProductBtn.addEventListener('click', () => openAdminModal('products'));
    el.mobileAdminTrigger.addEventListener('click', () => {
      el.mobileNavDrawer.classList.remove('open');
      openAdminModal('products');
    });

    el.closeAdminModalBtn.addEventListener('click', closeAdminModal);
    el.adminModalBackdrop.addEventListener('click', (e) => {
      if (e.target === el.adminModalBackdrop) closeAdminModal();
    });

    el.adminTabs.forEach((tab) => {
      tab.addEventListener('click', () => switchAdminTab(tab.dataset.adminTab));
    });

    // Admin Product Events
    el.prodImageFile.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      compressImageFile(file, 720, (dataUrl) => {
        el.prodImageUrl.value = '';
        setProductPreviewImage(dataUrl);
      });
    });

    el.prodImageUrl.addEventListener('input', (e) => {
      const url = e.target.value.trim();
      setProductPreviewImage(url);
    });

    el.clearProdImageBtn.addEventListener('click', () => {
      el.prodImageFile.value = '';
      el.prodImageUrl.value = '';
      setProductPreviewImage('');
    });

    el.cancelEditProductBtn.addEventListener('click', resetAdminProductForm);
    el.adminProductForm.addEventListener('submit', handleAdminProductSubmit);

    el.adminProductsList.addEventListener('click', (e) => {
      const heroBtn = e.target.closest('[data-admin-hero]');
      if (heroBtn) {
        toggleHeroProduct(heroBtn.dataset.adminHero);
        return;
      }
      const editBtn = e.target.closest('[data-admin-edit]');
      if (editBtn) {
        startEditProduct(editBtn.dataset.adminEdit);
        return;
      }
      const delBtn = e.target.closest('[data-admin-del]');
      if (delBtn) {
        deleteProduct(delBtn.dataset.adminDel);
      }
    });

    // Admin Branding Events
    el.cfgLogoFile.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      compressImageFile(file, 240, (dataUrl) => {
        state.tempLogoImage = dataUrl;
        el.cfgLogoUrl.value = '';
        el.cfgLogoPreview.src = dataUrl;
        el.cfgLogoPreviewWrap.classList.remove('hidden');
      });
    });

    el.cfgLogoUrl.addEventListener('input', (e) => {
      const url = e.target.value.trim();
      state.tempLogoImage = url;
      if (url) {
        el.cfgLogoPreview.src = url;
        el.cfgLogoPreviewWrap.classList.remove('hidden');
      } else {
        el.cfgLogoPreviewWrap.classList.add('hidden');
      }
    });

    el.resetLogoBtn.addEventListener('click', () => {
      state.tempLogoImage = '';
      el.cfgLogoFile.value = '';
      el.cfgLogoUrl.value = '';
      el.cfgLogoPreviewWrap.classList.add('hidden');
    });

    el.adminBrandingForm.addEventListener('submit', handleAdminBrandingSubmit);

    // Admin Categories & Promos
    el.adminCategoryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const icon = el.catIconInput.value.trim() || '🍽️';
      const name = el.catNameInput.value.trim();
      if (!name) return;

      const id = `cat_${Date.now()}`;
      state.categories.push({ id, name, icon });
      saveJSON(STORAGE_KEYS.CATEGORIES, state.categories);
      el.catNameInput.value = '';
      populateAdminProductCategories();
      refreshAllUI();
      showToast(`"${name}" kateqoriyası əlavə edildi`);
    });

    el.adminCategoriesList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del-cat]');
      if (!btn) return;
      const catId = btn.dataset.delCat;
      state.categories = state.categories.filter((c) => c.id !== catId);
      if (state.activeCategory === catId) state.activeCategory = 'all';
      saveJSON(STORAGE_KEYS.CATEGORIES, state.categories);
      populateAdminProductCategories();
      refreshAllUI();
    });

    el.adminPromoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = el.promoCodeInput.value.trim().toUpperCase();
      const percent = parseInt(el.promoPercentInput.value, 10);
      if (!code || Number.isNaN(percent) || percent < 1 || percent > 90) {
        showToast('Kod və 1-90 arası endirim faizi daxil edin');
        return;
      }
      state.promoCodes[code] = { code, discountPercent: percent };
      saveJSON(STORAGE_KEYS.PROMOS, state.promoCodes);
      el.adminPromoForm.reset();
      refreshAllUI();
      showToast(`Promokod "${code}" əlavə edildi`);
    });

    el.adminPromosList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del-promo]');
      if (!btn) return;
      const code = btn.dataset.delPromo;
      delete state.promoCodes[code];
      if (state.activePromo === code) {
        state.activePromo = null;
        saveJSON(STORAGE_KEYS.ACTIVE_PROMO, null);
      }
      saveJSON(STORAGE_KEYS.PROMOS, state.promoCodes);
      refreshAllUI();
    });

    // Admin System Actions
    el.clearAdminOrdersBtn.addEventListener('click', () => {
      state.orders = [];
      saveJSON(STORAGE_KEYS.ORDERS, []);
      refreshAllUI();
      showToast('Demo sifariş tarixçəsi təmizləndi');
    });

    el.exportTemplateBtn.addEventListener('click', exportTemplateJSON);
    el.importTemplateInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) importTemplateJSON(file);
      e.target.value = '';
    });
    el.resetTemplateBtn.addEventListener('click', resetToHandoverDefaults);

    // Escape closes active overlays
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCartDrawer();
        closeProductModal();
        closeCheckoutModal();
        closeOrdersModal();
        closeAdminModal();
      }
    });
  }

  /* ----------------------------------------------------------
     Initialize App
     ---------------------------------------------------------- */
  function init() {
    if (state.activePromo && state.promoCodes[state.activePromo]) {
      el.promoInput.value = state.activePromo;
      el.promoFeedback.classList.remove('hidden');
      el.promoFeedback.classList.add('ok');
      el.promoFeedback.textContent = `✓ "${state.activePromo}" tətbiq edilib`;
    }
    refreshAllUI();
    bindEvents();
  }

  init();
})();
