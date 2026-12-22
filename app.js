/**
 * ============================================================================
 * ZYPTOL HOME — UI RENDERER & INTERACTION CONTROLLER
 * ============================================================================
 * Reads 100% of product names, SKUs, prices, descriptions, coupons, banners,
 * room bundles, and checkout rules from `window.ZYPTOL_CONFIG`.
 * Features:
 *   - Pixel-synced rotating Uttarakhandi Aipan Art BEHIND hero soap bottles
 *   - Interactive hero hand-wash pump hotspot with foam burst
 *   - Pure iridescent soap-bubble continuous stream band (click/hover to pop)
 *   - Scroll-triggered popping soap bubbles with sparkling burst particles
 *   - Desktop soapy cursor micro-bubble trail & click pop ring
 *   - Hand-wash pump squeeze + creamy foam squirt in cards & modal
 *   - 50/50 split Quick-View Modal: Half Product | Half Chemical Formulas & SVGs
 * ============================================================================
 */

(function () {
  const cfg = window.ZYPTOL_CONFIG;
  const store = window.ZyptolStore;
  const art = window.ZyptolArt;
  const $ = (id) => document.getElementById(id);

  let activeCategory = "all";
  let searchQuery = "";
  let sortBy = "featured";
  let activeBundleId = cfg.roomBundles[0]?.id || null;
  let toastTimer = null;
  const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

  function escapeHtml(str) {
    return String(str ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function showToast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function renderProductMedia(product) {
    if (product.image) {
      return `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.imageAlt || product.name)}" loading="lazy" />`;
    }
    return art.getProductIllustration(product);
  }

  function roundMoney(n) {
    return Math.round((n + Number.EPSILON) * 100) / 100;
  }

  /* ------------------------------------------------------------------------
     Pixel-sync Hero Aipan Art (behind bottles) & Pump Hotspot with hero photo
     ------------------------------------------------------------------------ */
  function syncHeroLayers() {
    const image = $("heroImg");
    const aipan = $("heroMandana");
    const hotspot = $("heroPumpHotspot");
    if (!image || !image.clientWidth || !image.clientHeight) return;

    // The two bottle assets share a 1344 × 756 artboard. Use the actual image
    // box here, since the mobile text panel is separate from the photograph.
    const cw = image.clientWidth;
    const ch = image.clientHeight;
    const scale = Math.max(cw / 1344, ch / 756);
    const align = parseFloat(getComputedStyle(image).objectPosition);
    const fraction = Number.isFinite(align) ? align / 100 : 0.7;
    const offsetX = image.offsetLeft + (cw - 1344 * scale) * fraction;
    const offsetY = image.offsetTop + (ch - 756 * scale) / 2;
    const x = (pixel) => (offsetX + pixel * scale).toFixed(1);
    const y = (pixel) => (offsetY + pixel * scale).toFixed(1);

    if (aipan) {
      const size = Math.min(540, Math.round(560 * scale));
      aipan.style.left = x(865) + "px";
      aipan.style.top = y(382) + "px";
      aipan.style.width = size + "px";
      aipan.style.height = size + "px";
    }
    if (hotspot) {
      hotspot.style.left = x(1058) + "px";
      hotspot.style.top = y(234) + "px";
      hotspot.dataset.spoutX = x(972);
      hotspot.dataset.spoutY = y(228);
    }
  }

  /* ------------------------------------------------------------------------
     Spark & Soap Burst Helpers
     ------------------------------------------------------------------------ */
  function spawnPopSparks(x, y, count = 8) {
    if (prefersReduced) return;
    const layer = $("cursorBubbleTrail");
    if (!layer) return;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 22 + Math.random() * 26;
      const spark = document.createElement("span");
      spark.className = "pop-spark";
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.setProperty("--sz", `${4 + Math.random() * 4.5}px`);
      spark.style.setProperty("--bx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
      spark.style.setProperty("--by", `${(Math.sin(angle) * dist).toFixed(1)}px`);
      layer.appendChild(spark);
      setTimeout(() => spark.remove(), 600);
    }
  }

  function triggerFoamBurst(container, originX, originY, direction = 1, count = 14) {
    if (!container) return;
    // Expanding soap ripple ring
    const ripple = document.createElement("span");
    ripple.className = "foam-ripple";
    ripple.style.left = `${originX}px`;
    ripple.style.top = `${originY}px`;
    container.appendChild(ripple);
    setTimeout(() => ripple.remove(), 680);

    for (let i = 0; i < count; i++) {
      const puff = document.createElement("span");
      puff.className = "foam-puff";
      const sz = 9 + Math.random() * 14;
      const spreadX = direction * (18 + Math.random() * 58);
      const spreadY = -36 + Math.random() * 38;
      puff.style.left = `${originX - sz / 2}px`;
      puff.style.top = `${originY - sz / 2}px`;
      puff.style.setProperty("--sz", `${sz.toFixed(1)}px`);
      puff.style.setProperty("--tx", `${spreadX.toFixed(1)}px`);
      puff.style.setProperty("--ty", `${spreadY.toFixed(1)}px`);
      puff.style.setProperty("--fdur", `${(0.72 + Math.random() * 0.48).toFixed(2)}s`);
      puff.style.animationDelay = `${(i * 0.028).toFixed(3)}s`;
      container.appendChild(puff);
      setTimeout(() => puff.remove(), 1350);
    }
  }

  function pumpProductElement(mediaEl) {
    if (!mediaEl) return;
    mediaEl.classList.remove("pumping");
    void mediaEl.offsetWidth;
    mediaEl.classList.add("pumping");
    const rect = mediaEl.getBoundingClientRect();
    // Spout tip of the SVG pump bottle sits roughly at (60%, 19%) of viewBox (300x320)
    const originX = rect.width * 0.61;
    const originY = rect.height * 0.21;
    triggerFoamBurst(mediaEl, originX, originY, 1, 15);
    setTimeout(() => mediaEl.classList.remove("pumping"), 480);
  }

  function pumpHeroBottle() {
    const layer = $("heroFoamLayer");
    const hotspot = $("heroPumpHotspot");
    const fg = $("heroBottlesFg");
    if (!layer || !hotspot) return;

    const spoutX = parseFloat(hotspot.dataset.spoutX) || layer.clientWidth * 0.72;
    const spoutY = parseFloat(hotspot.dataset.spoutY) || layer.clientHeight * 0.30;

    if (fg) {
      fg.classList.remove("pump-bottle-recoil");
      void fg.offsetWidth;
      fg.classList.add("pump-bottle-recoil");
    }
    triggerFoamBurst(layer, spoutX, spoutY, -1, 18);

    // Extra glossy floating bubbles escaping the hero pump
    const cardRect = layer.getBoundingClientRect();
    spawnPopSparks(cardRect.left + spoutX, cardRect.top + spoutY, 10);
    showToast("Fresh Cloud Foam pumped! Tap any hand wash to try more.");
  }

  /* ------------------------------------------------------------------------
     Pure Iridescent Soap-Bubble Stream Ad Band (Poppable!)
     ------------------------------------------------------------------------ */
  function hydrateSoapBubbleStream() {
    const fxLayer = $("soapFxLayer");
    if (!fxLayer) return;

    const total = 24;
    fxLayer.innerHTML = Array.from({ length: total }, (_, i) => {
      const sz = 16 + (i % 5) * 9 + Math.round(Math.random() * 6);
      const y = 18 + (i * 29) % 66;
      const dur = 8.5 + (i % 6) * 2.1;
      const delay = -(i * 0.85);
      const bob = 2.4 + (i % 4) * 0.65;
      const bobDelay = -(i * 0.4);
      return `<span class="stream-bubble" style="--sz:${sz}px;--y:${y}%;--dur:${dur.toFixed(2)}s;--delay:${delay.toFixed(2)}s;--bob:${bob.toFixed(2)}s;--bobDelay:${bobDelay.toFixed(2)}s" aria-hidden="true"></span>`;
    }).join("");

    fxLayer.addEventListener("pointerover", (e) => {
      const b = e.target.closest(".stream-bubble");
      if (!b || b.classList.contains("popped")) return;
      const r = b.getBoundingClientRect();
      b.classList.add("popped");
      spawnPopSparks(r.left + r.width / 2, r.top + r.height / 2, 7);
      setTimeout(() => b.classList.remove("popped"), 2800);
    });
  }

  /* ------------------------------------------------------------------------
     Scroll-Triggered Popping Soap Bubbles
     ------------------------------------------------------------------------ */
  function initScrollBubbles() {
    const layer = $("scrollBubbleLayer");
    if (!layer || prefersReduced) return;

    let lastY = window.scrollY;
    let lastSpawn = 0;

    window.addEventListener("scroll", () => {
      const now = Date.now();
      const dy = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      if (dy < 16 || now - lastSpawn < 110) return;
      lastSpawn = now;

      const count = dy > 90 ? 3 : 2;
      for (let i = 0; i < count; i++) {
        const bubble = document.createElement("span");
        bubble.className = "scroll-pop-bubble";
        const sz = 16 + Math.random() * 24;
        const side = Math.random() > 0.5
          ? 2 + Math.random() * 22
          : 74 + Math.random() * 22;
        const top = 16 + Math.random() * 72;
        bubble.style.left = `${side.toFixed(1)}%`;
        bubble.style.top = `${top.toFixed(1)}%`;
        bubble.style.setProperty("--sz", `${sz.toFixed(1)}px`);
        layer.appendChild(bubble);

        // Sparkle burst right as the bubble reaches its pop peak
        const popDelay = 760;
        const px = (side / 100) * window.innerWidth + sz / 2;
        const py = (top / 100) * window.innerHeight - 28;
        setTimeout(() => spawnPopSparks(px, py, 5), popDelay);
        setTimeout(() => bubble.remove(), 1120);
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Desktop Soapy Cursor Micro-Bubble Trail & Click Pop Ring
     ------------------------------------------------------------------------ */
  function initSoapyCursorTrail() {
    const layer = $("cursorBubbleTrail");
    if (!layer || prefersReduced) return;
    if (!window.matchMedia?.("(pointer: fine)")?.matches) return;

    let lastMove = 0;
    window.addEventListener("pointermove", (e) => {
      const now = Date.now();
      if (now - lastMove < 85) return;
      lastMove = now;

      const b = document.createElement("span");
      b.className = "cursor-bubble";
      b.style.left = `${e.clientX}px`;
      b.style.top = `${e.clientY}px`;
      b.style.setProperty("--sz", `${(6 + Math.random() * 9).toFixed(1)}px`);
      b.style.setProperty("--dx", `${(-12 + Math.random() * 24).toFixed(1)}px`);
      layer.appendChild(b);
      setTimeout(() => b.remove(), 750);
    }, { passive: true });

    window.addEventListener("pointerdown", (e) => {
      const ring = document.createElement("span");
      ring.className = "cursor-pop-ring";
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
      layer.appendChild(ring);
      setTimeout(() => ring.remove(), 460);
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Hydrate static chrome, hero, Aipan art, comparison & footer
     ------------------------------------------------------------------------ */
  function hydrateStatic() {
    document.title = `${cfg.brand.name} — ${cfg.hero.eyebrow}`;
    $("brandMark").innerHTML = art.getBrandMark();
    $("brandWord").textContent = cfg.brand.wordmark;
    $("brandSub").textContent = cfg.brand.submark;

    const ann = $("announcementBar");
    if (cfg.announcement?.enabled && cfg.announcement.text) {
      ann.textContent = cfg.announcement.text;
      ann.hidden = false;
    }

    $("heroImg").src = cfg.hero.heroImage;
    $("heroImg").alt = cfg.hero.heroImageAlt;
    $("heroMandana").innerHTML = art.getMandanaPattern("", "geru");
    $("bundleMandana").innerHTML = art.getMandanaPattern("", "line");
    $("heroEyebrow").textContent = cfg.hero.eyebrow;
    $("heroTitle").textContent = cfg.hero.title;
    $("heroDesc").textContent = cfg.hero.description;
    $("heroPrimaryCta").textContent = cfg.hero.primaryCta;
    $("heroSecondaryCta").textContent = cfg.hero.secondaryCta;

    $("heroStats").innerHTML = cfg.hero.floatingStats
      .map((s) => `<div class="hero-stat"><strong>${escapeHtml(s.value)}</strong><span>${escapeHtml(s.label)}</span></div>`)
      .join("");

    $("heroFloats").innerHTML = cfg.hero.floatingCards
      .map((c) => `<div class="glass-pill-card"><span>${escapeHtml(c.label)}</span><strong>${escapeHtml(c.value)}</strong></div>`)
      .join("");

    hydrateSoapBubbleStream();
    syncHeroLayers();
    if (typeof ResizeObserver !== "undefined" && $("heroCard")) {
      new ResizeObserver(syncHeroLayers).observe($("heroCard"));
    } else {
      window.addEventListener("resize", syncHeroLayers);
    }

    $("catalogSub").textContent = `Standard delivery ${store.formatMoney(cfg.commerce.deliveryFee)} below ${store.formatMoney(cfg.commerce.freeDeliveryThreshold)} • FREE at ${store.formatMoney(cfg.commerce.freeDeliveryThreshold)} and above.`;

    // Before / After Comparison
    $("compareEyebrow").textContent = cfg.comparison.eyebrow;
    $("compareTitle").textContent = cfg.comparison.title;
    $("compareDesc").textContent = cfg.comparison.description;
    $("wipeBeforeLabel").textContent = cfg.comparison.beforeLabel;
    $("wipeAfterLabel").textContent = cfg.comparison.afterLabel;
    $("compareStats").innerHTML = cfg.comparison.stats
      .map((st) => `<div class="compare-stat"><strong>${escapeHtml(st.value)}</strong><span>${escapeHtml(st.label)}</span></div>`)
      .join("");

    // Why cards
    $("whyGrid").innerHTML = cfg.whyUs
      .map(
        (w) => `
        <article class="why-card">
          <span class="why-num">${escapeHtml(w.tag)}</span>
          <h3>${escapeHtml(w.title)}</h3>
          <p>${escapeHtml(w.body)}</p>
        </article>`
      )
      .join("");

    // Coupons strip & drawer hints
    $("couponStripPills").innerHTML = cfg.coupons
      .map(
        (c) => `<button type="button" class="coupon-chip" data-apply-coupon="${escapeHtml(c.code)}">${escapeHtml(c.code)} • ${escapeHtml(c.label)}</button>`
      )
      .join("");

    $("drawerCouponHints").innerHTML = cfg.coupons
      .map(
        (c) => `<button type="button" class="mini-chip" data-apply-coupon="${escapeHtml(c.code)}" title="${escapeHtml(c.description)}">${escapeHtml(c.code)} (${escapeHtml(c.label)})</button>`
      )
      .join("");

    // Footer
    $("footerBrandName").textContent = cfg.brand.name;
    $("footerTagline").textContent = cfg.brand.tagline;
    $("footerEmail").textContent = cfg.brand.email;
    $("footerCities").textContent = cfg.brand.cities;
    $("footerDeliveryRule").textContent = `Delivery: ${store.formatMoney(cfg.commerce.deliveryFee)} below ${store.formatMoney(cfg.commerce.freeDeliveryThreshold)} | Free ${store.formatMoney(cfg.commerce.freeDeliveryThreshold)}+`;
    $("footerCopyright").textContent = cfg.brand.copyright;
  }

  /* ------------------------------------------------------------------------
     Category Filters, Live Search, Sort & Product Grid
     ------------------------------------------------------------------------ */
  function renderFilters() {
    $("categoryFilters").innerHTML = cfg.categories
      .map(
        (cat) => `
        <button type="button" role="tab" aria-selected="${cat.id === activeCategory}" class="filter-pill ${cat.id === activeCategory ? "active" : ""}" data-category="${escapeHtml(cat.id)}">
          ${escapeHtml(cat.label)}
        </button>`
      )
      .join("");
  }

  function getFilteredProducts() {
    const q = searchQuery.trim().toLowerCase();
    let list = cfg.products.filter((p) => {
      const catOk = activeCategory === "all" || p.category === activeCategory;
      const searchOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.scent || "").toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && searchOk;
    });

    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }

  function renderProducts(snapshot = store.getSnapshot()) {
    const qtyMap = {};
    snapshot.items.forEach((x) => { qtyMap[x.product.id] = x.quantity; });
    const list = getFilteredProducts();

    if (list.length === 0) {
      $("productGrid").innerHTML = `
        <div class="empty-search">
          <strong>No products match "${escapeHtml(searchQuery)}"</strong>
          <p style="margin:6px 0 14px;font-size:0.86rem">Try clearing your search or switching category.</p>
          <button type="button" class="btn btn-dark" id="resetFiltersBtn">Reset Filters</button>
        </div>`;
      return;
    }

    $("productGrid").innerHTML = list
      .map((p) => {
        const qty = qtyMap[p.id] || 0;
        const off = p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
        const isPump = p.shape === "pump";

        const cta =
          qty > 0
            ? `<div class="qty-inline">
                 <button type="button" data-qty-dec="${escapeHtml(p.id)}" aria-label="Decrease quantity">&minus;</button>
                 <span>${qty}</span>
                 <button type="button" data-qty-inc="${escapeHtml(p.id)}" aria-label="Increase quantity">+</button>
               </div>`
            : `<button type="button" class="add-btn" data-add="${escapeHtml(p.id)}">+ Add</button>`;

        return `
          <article class="product-card" data-sku="${escapeHtml(p.sku)}">
            <div class="product-media" data-quickview="${escapeHtml(p.id)}" data-shape="${escapeHtml(p.shape)}" title="${isPump ? "Tap to pump soap & inspect chemical lab" : "Click to inspect chemical formula lab"}">
              ${renderProductMedia(p)}
              ${p.badge ? `<span class="badge-top-left">${escapeHtml(p.badge)}</span>` : ""}
              ${off > 0 ? `<span class="badge-top-right">${off}% OFF</span>` : ""}
              ${isPump ? `<button type="button" class="pump-badge-btn" data-pump-only="${escapeHtml(p.id)}">Press to Pump</button>` : ""}
            </div>
            <div class="product-body">
              <div class="product-meta">
                <span class="scent-pill">${escapeHtml(p.scent)} • ${escapeHtml(p.volume)}</span>
                <span class="product-rating">&#9733; ${p.rating}</span>
              </div>
              <h3 class="product-title" data-quickview="${escapeHtml(p.id)}">${escapeHtml(p.name)}</h3>
              <p class="product-desc">${escapeHtml(p.description)}</p>
              <span class="card-formula-cue" data-quickview="${escapeHtml(p.id)}">Inspect Chemical Lab &rarr;</span>
              <div class="product-footer">
                <div class="price-group">
                  <span class="price-now">${store.formatMoney(p.price)}</span>
                  ${p.mrp > p.price ? `<span class="price-mrp">${store.formatMoney(p.mrp)}</span>` : ""}
                </div>
                ${cta}
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     Interactive Room Kit Builder
     ------------------------------------------------------------------------ */
  function renderBundles() {
    $("bundleTabs").innerHTML = cfg.roomBundles
      .map(
        (b) => `
        <button type="button" role="tab" aria-selected="${b.id === activeBundleId}" class="bundle-tab ${b.id === activeBundleId ? "active" : ""}" data-bundle-tab="${escapeHtml(b.id)}">
          ${escapeHtml(b.name)}
        </button>`
      )
      .join("");

    const bundle = cfg.roomBundles.find((b) => b.id === activeBundleId) || cfg.roomBundles[0];
    if (!bundle) return;

    const products = bundle.productIds
      .map((id) => cfg.products.find((p) => p.id === id))
      .filter(Boolean);

    const subtotal = roundMoney(products.reduce((s, p) => s + p.price, 0));
    const coupon = cfg.coupons.find((c) => c.code === bundle.recommendedCoupon);
    let couponOff = 0;
    if (coupon && subtotal >= (coupon.minOrder || 0)) {
      couponOff = coupon.type === "percent"
        ? roundMoney(Math.min(subtotal * (coupon.value / 100), coupon.maxDiscount || Infinity))
        : Math.min(coupon.value, subtotal);
    }
    const afterCoupon = roundMoney(Math.max(0, subtotal - couponOff));
    const basis = cfg.commerce.deliveryThresholdBasis === "subtotal" ? subtotal : afterCoupon;
    const isFree = basis >= cfg.commerce.freeDeliveryThreshold;
    const deliv = isFree ? 0 : cfg.commerce.deliveryFee;
    const upiRate = cfg.commerce.paymentMethods.find((m) => m.id === "upi")?.rate ?? -0.03;
    const upiTotal = roundMoney((afterCoupon + deliv) * (1 + upiRate));

    $("bundleStage").innerHTML = `
      <div class="bundle-items-grid">
        ${products
          .map(
            (p) => `
            <div class="bundle-mini-card">
              <div class="bundle-mini-thumb">${renderProductMedia(p)}</div>
              <h4>${escapeHtml(p.name)}</h4>
              <span>${store.formatMoney(p.price)}</span>
            </div>`
          )
          .join("")}
      </div>
      <div class="bundle-summary">
        <h3>${escapeHtml(bundle.name)}</h3>
        <p>${escapeHtml(bundle.tagline)}</p>
        <div class="bundle-calc">
          <div><span>${products.length}-Item Subtotal</span><span>${store.formatMoney(subtotal)}</span></div>
          ${couponOff > 0 ? `<div><span>Code ${escapeHtml(coupon.code)}</span><span class="hl">&minus;${store.formatMoney(couponOff)}</span></div>` : ""}
          <div><span>Delivery</span><span class="hl">${isFree ? "FREE" : store.formatMoney(deliv)}</span></div>
          <div class="final"><span>With Prepaid UPI (−3%)</span><span>${store.formatMoney(upiTotal)}</span></div>
        </div>
        <button type="button" class="btn btn-lime" style="width:100%" data-add-bundle="${escapeHtml(bundle.id)}">
          Add Full Kit to Bag &rarr;
        </button>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     Before / After Surface Wipe Slider
     ------------------------------------------------------------------------ */
  function initWipeSlider() {
    const slider = $("wipeSlider");
    const before = $("wipeBeforeLayer");
    const after = slider.querySelector(".wipe-after");
    const beforeLabel = $("wipeBeforeLabel");
    const afterLabel = $("wipeAfterLabel");
    const shine = slider.querySelector(".wipe-sparkle");
    const min = 4;
    const max = 96;
    let pointer = null;
    let position = 50;

    // Each caption belongs to its own surface. The slider clips the two surfaces,
    // so releasing the pointer never changes which caption is visible.
    function mountLabel(layer, label) {
      const [heading, ...words] = label.textContent.split(/\s*•\s*/);
      label.textContent = heading;
      if (words.length) {
        const detail = document.createElement("span");
        detail.className = "wipe-detail";
        detail.textContent = words.join(" • ");
        label.appendChild(detail);
      }
      layer.appendChild(label);
    }
    mountLabel(before, beforeLabel);
    mountLabel(after, afterLabel);

    function fitLabels() {
      const width = slider.clientWidth;
      if (!width) return;
      const left = width * position / 100;
      const right = width - left;
      // Keep a short title when space is tight. Fade only as the surface closes.
      const fade = (available, start) => String(Math.max(0, Math.min(1, (available - start) / 18)));
      const fit = (label, available) => {
        label.classList.toggle("is-compact", available < Math.max(152, width * 0.34));
        label.style.opacity = fade(available, Math.max(84, width * 0.20));
      };
      fit(beforeLabel, left);
      fit(afterLabel, right);
      shine.style.opacity = fade(right, Math.max(118, width * 0.33));
    }

    function setPercent(pct) {
      position = Math.max(min, Math.min(max, pct));
      slider.style.setProperty("--wipe-x", position + "%");
      const value = Math.round(position);
      slider.setAttribute("aria-valuenow", String(value));
      slider.setAttribute("aria-valuetext", value + "% before, " + (100 - value) + "% after");
      fitLabels();
    }

    function moveTo(clientX) {
      const rect = slider.getBoundingClientRect();
      if (rect.width) setPercent(100 * (clientX - rect.left) / rect.width);
    }

    slider.setAttribute("aria-valuemin", String(min));
    slider.setAttribute("aria-valuemax", String(max));
    setPercent(position);
    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(fitLabels).observe(slider);
    } else {
      window.addEventListener("resize", fitLabels);
    }
    slider.addEventListener("pointerdown", (e) => {
      if (pointer !== null || !e.isPrimary || e.button !== 0) return;
      pointer = e.pointerId;
      slider.setPointerCapture(pointer);
      moveTo(e.clientX);
    });
    slider.addEventListener("pointermove", (e) => {
      if (pointer === e.pointerId) moveTo(e.clientX);
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
      slider.addEventListener(type, (e) => {
        if (pointer === e.pointerId) pointer = null;
      });
    }
    window.addEventListener("blur", () => { pointer = null; });
    slider.addEventListener("keydown", (e) => {
      if (pointer !== null) return;
      switch (e.key) {
        case "Home": setPercent(min); break;
        case "End": setPercent(max); break;
        case "ArrowLeft": case "ArrowDown": setPercent(position - 5); break;
        case "ArrowRight": case "ArrowUp": setPercent(position + 5); break;
        default: return;
      }
      e.preventDefault();
    });
  }

  /* ------------------------------------------------------------------------
     Cart Drawer & Exact Checkout Breakdown
     ------------------------------------------------------------------------ */
  function renderCart(snapshot = store.getSnapshot()) {
    $("cartBadge").textContent = snapshot.itemCount;

    const mobileBar = $("mobileCartBar");
    if (snapshot.itemCount > 0) {
      mobileBar.classList.add("visible");
      $("mobileCartCount").textContent = `${snapshot.itemCount} item${snapshot.itemCount > 1 ? "s" : ""} • ${snapshot.qualifiesForFreeDelivery ? "Free Delivery" : store.formatMoney(snapshot.deliveryFee) + " delivery"}`;
      $("mobileCartTotal").textContent = `${store.formatMoney(snapshot.grandTotal)} (${snapshot.paymentMethod.shortLabel})`;
    } else {
      mobileBar.classList.remove("visible");
    }

    if (snapshot.itemCount === 0) {
      $("deliveryMeterLabel").textContent = `Free Delivery on orders ${store.formatMoney(snapshot.freeDeliveryThreshold)}+`;
      $("deliveryMeterPct").textContent = `${store.formatMoney(cfg.commerce.deliveryFee)} below`;
    } else if (snapshot.qualifiesForFreeDelivery) {
      $("deliveryMeterLabel").textContent = "FREE Delivery Unlocked!";
      $("deliveryMeterPct").textContent = "100%";
    } else {
      $("deliveryMeterLabel").textContent = `Add ${store.formatMoney(snapshot.amountForFreeDelivery)} more for Free Delivery`;
      $("deliveryMeterPct").textContent = `${snapshot.freeDeliveryProgress}%`;
    }
    $("deliveryMeterFill").style.width = `${snapshot.freeDeliveryProgress}%`;

    if (snapshot.items.length === 0) {
      $("cartItemsWrap").innerHTML = `
        <div class="empty-cart">
          <div style="width:48px;height:48px;margin:0 auto;color:var(--obsidian)">${art.getBrandMark()}</div>
          <h3>Your bag is empty</h3>
          <p>Add cleaning essentials or a Room Kit to unlock coupons and Free Delivery.</p>
          <button type="button" class="btn btn-dark" id="emptyShopBtn">Browse Products</button>
        </div>`;
      $("couponPanel").hidden = true;
      $("paymentPanel").hidden = true;
      $("placeOrderBtn").disabled = true;
    } else {
      $("cartItemsWrap").innerHTML = `
        <div class="cart-list">
          ${snapshot.items
            .map(
              ({ product, quantity, lineTotal }) => `
              <div class="cart-item">
                <div class="cart-thumb">${renderProductMedia(product)}</div>
                <div class="cart-item-info">
                  <div class="cart-item-top">
                    <span class="cart-item-name">${escapeHtml(product.name)}</span>
                    <button type="button" class="cart-remove" data-remove="${escapeHtml(product.id)}">Remove</button>
                  </div>
                  <span class="cart-item-meta">${escapeHtml(product.volume)} • ${store.formatMoney(product.price)} each</span>
                  <div class="cart-item-bottom">
                    <div class="qty-inline">
                      <button type="button" data-qty-dec="${escapeHtml(product.id)}" aria-label="Decrease quantity">&minus;</button>
                      <span>${quantity}</span>
                      <button type="button" data-qty-inc="${escapeHtml(product.id)}" aria-label="Increase quantity">+</button>
                    </div>
                    <span class="cart-line-total">${store.formatMoney(lineTotal)}</span>
                  </div>
                </div>
              </div>`
            )
            .join("")}
        </div>`;
      $("couponPanel").hidden = false;
      $("paymentPanel").hidden = false;
      $("placeOrderBtn").disabled = false;
    }

    const appliedSlot = $("couponAppliedSlot");
    if (snapshot.appliedCoupon) {
      appliedSlot.innerHTML = `
        <div class="applied-coupon-tag">
          <span>${escapeHtml(snapshot.appliedCoupon.code)} applied (&minus;${store.formatMoney(snapshot.couponDiscount)})</span>
          <button type="button" id="removeCouponBtn">Remove</button>
        </div>`;
    } else if (snapshot.couponNotice) {
      appliedSlot.innerHTML = `
        <div class="applied-coupon-tag" style="background:#fff6dc;color:#5a4100">
          <span>${escapeHtml(snapshot.couponNotice)}</span>
          <button type="button" id="removeCouponBtn">Clear</button>
        </div>`;
    } else {
      appliedSlot.innerHTML = "";
    }

    const paymentBase = roundMoney(snapshot.afterCoupon + snapshot.deliveryFee);
    $("paymentOptions").innerHTML = cfg.commerce.paymentMethods
      .map((m) => {
        const active = m.id === snapshot.paymentMethod.id;
        const delta = snapshot.itemCount > 0 ? roundMoney(paymentBase * m.rate) : 0;
        const preview =
          snapshot.itemCount === 0
            ? ""
            : delta < 0
              ? `Save ${store.formatMoney(Math.abs(delta))}`
              : delta > 0
                ? `+${store.formatMoney(delta)}`
                : "No extra charge";

        return `
          <label class="pay-option ${active ? "active" : ""}">
            <span class="pay-left">
              <input type="radio" name="paymentMethod" value="${escapeHtml(m.id)}" ${active ? "checked" : ""} />
              <span>
                <span class="pay-label">${escapeHtml(m.label)}</span>
                <span class="pay-desc">${escapeHtml(m.description)}</span>
              </span>
            </span>
            <span class="pay-right">
              <span class="pay-badge ${escapeHtml(m.badgeTone)}">${escapeHtml(m.badge)}</span>
              ${preview ? `<span class="pay-preview">${escapeHtml(preview)}</span>` : ""}
            </span>
          </label>`;
      })
      .join("");

    const rows = [
      `<div class="sum-row"><span>Items Subtotal (${snapshot.itemCount})</span><strong>${store.formatMoney(snapshot.subtotal)}</strong></div>`
    ];
    if (snapshot.couponDiscount > 0) {
      rows.push(`<div class="sum-row discount"><span>Coupon (${escapeHtml(snapshot.appliedCoupon.code)})</span><strong>&minus;${store.formatMoney(snapshot.couponDiscount)}</strong></div>`);
    }
    rows.push(
      `<div class="sum-row ${snapshot.qualifiesForFreeDelivery ? "discount" : ""}">
        <span>Delivery ${snapshot.qualifiesForFreeDelivery ? "(₹1,000+ Free)" : "(Below ₹1,000)"}</span>
        <strong>${snapshot.itemCount === 0 ? store.formatMoney(0) : snapshot.qualifiesForFreeDelivery ? "FREE" : store.formatMoney(snapshot.deliveryFee)}</strong>
      </div>`
    );
    if (snapshot.paymentAdjustment < 0) {
      rows.push(`<div class="sum-row discount"><span>${escapeHtml(snapshot.paymentMethod.label)} (3% discount)</span><strong>&minus;${store.formatMoney(Math.abs(snapshot.paymentAdjustment))}</strong></div>`);
    } else if (snapshot.paymentAdjustment > 0) {
      rows.push(`<div class="sum-row surcharge"><span>${escapeHtml(snapshot.paymentMethod.label)} (6% surcharge)</span><strong>+${store.formatMoney(snapshot.paymentAdjustment)}</strong></div>`);
    } else if (snapshot.itemCount > 0) {
      rows.push(`<div class="sum-row"><span>${escapeHtml(snapshot.paymentMethod.label)} Fee</span><strong>${store.formatMoney(0)}</strong></div>`);
    }
    rows.push(`<div class="sum-row total"><span>Total Payable</span><span>${store.formatMoney(snapshot.grandTotal)}</span></div>`);
    $("summaryRows").innerHTML = rows.join("");

    const savingsEl = $("savingsNote");
    if (snapshot.totalSavings > 0 && snapshot.itemCount > 0) {
      savingsEl.hidden = false;
      savingsEl.textContent = `You save ${store.formatMoney(snapshot.totalSavings)} on this order!`;
    } else {
      savingsEl.hidden = true;
    }

    $("placeOrderBtn").textContent =
      snapshot.itemCount > 0
        ? `Place Order • ${store.formatMoney(snapshot.grandTotal)}`
        : "Place Order";
  }

  /* ------------------------------------------------------------------------
     Drawers, Modals & 50/50 Split Chemical Formula Lab
     ------------------------------------------------------------------------ */
  function openDrawer() {
    $("cartDrawer").classList.add("open");
    $("drawerBackdrop").classList.add("open");
    $("cartDrawer").setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
  }

  function closeDrawer() {
    $("cartDrawer").classList.remove("open");
    $("drawerBackdrop").classList.remove("open");
    $("cartDrawer").setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
  }

  function openQuickView(id) {
    const p = cfg.products.find((item) => item.id === id);
    if (!p) return;

    const palette = ["#c8f169", "#28b47b", "#5cd6c8", "#f3c75c", "#9ab8ff"];
    const ingredients = p.ingredients || [];
    const radius = 37;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    const ringSegments = ingredients
      .map((ing, i) => {
        const val = parseFloat(ing.pct) || 0;
        const dash = (val / 100) * circumference;
        const seg = `<circle class="ring-seg ${i === 0 ? "active" : ""}" data-ing-idx="${i}" cx="48" cy="48" r="${radius}" stroke="${palette[i % palette.length]}" stroke-width="11" stroke-dasharray="${dash.toFixed(2)} ${circumference.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}"/>`;
        offset += dash;
        return seg;
      })
      .join("");

    // Pure Chemical Formula Tiles — NO plain ingredient names!
    const chemTiles = ingredients
      .map((ing, i) => {
        const roleCode = art.getChemRoleCode(ing.role);
        return `
        <button type="button" class="chem-tile ${i === 0 ? "active" : ""}" data-ing-idx="${i}">
          <span class="chem-tile-top">
            <span class="chem-symbol">${escapeHtml(ing.formula || "X")}</span>
            <span class="chem-dot-inline" style="background:${palette[i % palette.length]}"></span>
          </span>
          <span class="chem-meta">
            <span>${escapeHtml(roleCode)}</span>
            <em>${escapeHtml(ing.pct)}</em>
          </span>
        </button>`;
      })
      .join("");

    const first = ingredients[0];
    const isPump = p.shape === "pump";

    $("quickViewContent").innerHTML = `
      <!-- LEFT 50%: Product Studio Showcase -->
      <div class="qv-product-half">
        <div class="qv-media" id="qvMediaBox">
          <div class="qv-aipan-bg">${art.getMandanaPattern("", "line")}</div>
          ${renderProductMedia(p)}
          ${isPump ? `<button type="button" class="pump-badge-btn" id="qvPumpBtn">Press to Pump Soap</button>` : ""}
        </div>
        <div class="qv-body">
          <span class="qv-sku">${escapeHtml(p.sku)} • ${escapeHtml(p.volume)} • ${escapeHtml(p.scent)}</span>
          <h3 id="qvTitle">${escapeHtml(p.name)}</h3>
          <div class="price-group">
            <span class="price-now" style="font-size:1.35rem">${store.formatMoney(p.price)}</span>
            ${p.mrp > p.price ? `<span class="price-mrp">${store.formatMoney(p.mrp)}</span>` : ""}
            <span style="font-size:0.8rem;color:var(--muted)">&#9733; ${p.rating} (${p.reviews})</span>
          </div>
          <p style="font-size:0.84rem;color:var(--muted);line-height:1.5">${escapeHtml(p.description)}</p>
          <ul class="qv-highlights">
            ${(p.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
          <button type="button" class="btn btn-dark" data-add-qv="${escapeHtml(p.id)}">Add to Bag — ${store.formatMoney(p.price)}</button>
        </div>
      </div>

      <!-- RIGHT 50%: Pure Chemical Formula & Molecular Structure Lab -->
      <div class="qv-chem-half" id="formulaLab">
        <div class="chem-half-head">
          <span>Molecular Formula Lab</span>
          <small>Tap any formula</small>
        </div>

        ${first ? `
          <div class="chem-hero-stage">
            <div class="chem-hero-meta">
              <span class="chem-hero-role" id="chemHeroRole">${escapeHtml(art.getChemRoleCode(first.role))}</span>
              <div class="chem-hero-formula" id="chemHeroFormula">${escapeHtml(first.formula)}</div>
              <div class="chem-hero-pct" id="chemHeroPct">${escapeHtml(first.pct)} w/w</div>
            </div>
            <div class="chem-mol-frame" id="chemMolFrame">
              ${art.getMoleculeSvg(first.formula, palette[0])}
            </div>
          </div>
        ` : ""}

        <div class="chem-pill-grid">
          ${chemTiles}
        </div>

        <div class="chem-chart-row">
          <div class="chem-ring-wrap">
            <svg class="formula-ring" viewBox="0 0 96 96" aria-label="Chemical percentage chart">
              <circle cx="48" cy="48" r="${radius}" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="11"/>
              ${ringSegments}
            </svg>
            <div class="chem-ring-center">
              <strong id="ringPct">${escapeHtml(first?.pct || "100%")}</strong>
              <span id="ringFormula">${escapeHtml(first?.formula || "PURE")}</span>
            </div>
          </div>
          ${(p.freeFrom || []).length ? `
            <div class="chem-free-wrap">
              <span class="chem-free-label">0% Absent Species</span>
              <div class="chem-free-list">
                ${p.freeFrom.map((f) => `<span class="chem-free-pill">0% ${escapeHtml(art.getFreeFromSymbol(f))}</span>`).join("")}
              </div>
            </div>
          ` : ""}
        </div>
      </div>`;

    // Interactive formula selector + live SVG bond structure update
    const lab = $("formulaLab");
    if (lab) {
      const segs = lab.querySelectorAll(".ring-seg");
      const tiles = lab.querySelectorAll(".chem-tile");
      const activate = (idx) => {
        const item = ingredients[idx];
        if (!item) return;
        segs.forEach((el, j) => {
          el.classList.toggle("active", j === idx);
          el.classList.toggle("dim", j !== idx);
          el.setAttribute("stroke-width", j === idx ? "14" : "10");
        });
        tiles.forEach((el, j) => el.classList.toggle("active", j === idx));
        $("chemHeroRole").textContent = art.getChemRoleCode(item.role);
        $("chemHeroFormula").textContent = item.formula;
        $("chemHeroPct").textContent = `${item.pct} w/w`;
        $("chemMolFrame").innerHTML = art.getMoleculeSvg(item.formula, palette[idx % palette.length]);
        $("ringPct").textContent = item.pct;
        $("ringFormula").textContent = item.formula;
      };
      [...segs, ...tiles].forEach((el) => {
        const idx = Number(el.dataset.ingIdx);
        el.addEventListener("mouseenter", () => activate(idx));
        el.addEventListener("click", () => activate(idx));
      });
    }

    const qvPump = $("qvPumpBtn");
    if (qvPump) {
      qvPump.addEventListener("click", (ev) => {
        ev.stopPropagation();
        pumpProductElement($("qvMediaBox"));
      });
    }

    $("quickViewModal").classList.add("open");
    $("quickViewModal").setAttribute("aria-hidden", "false");
  }

  function closeQuickView() {
    $("quickViewModal").classList.remove("open");
    $("quickViewModal").setAttribute("aria-hidden", "true");
  }

  function showOrderConfirmation() {
    const snap = store.getSnapshot();
    if (snap.itemCount === 0) return;
    const orderId = `ZYP-${Math.floor(100000 + Math.random() * 900000)}`;
    const deliveryLine = snap.qualifiesForFreeDelivery ? "FREE" : store.formatMoney(snap.deliveryFee);

    let payLine = "";
    if (snap.paymentAdjustment < 0) {
      payLine = `<div><span>${escapeHtml(snap.paymentMethod.label)} (3% Discount)</span><strong>&minus;${store.formatMoney(Math.abs(snap.paymentAdjustment))}</strong></div>`;
    } else if (snap.paymentAdjustment > 0) {
      payLine = `<div><span>${escapeHtml(snap.paymentMethod.label)} (6% Surcharge)</span><strong>+${store.formatMoney(snap.paymentAdjustment)}</strong></div>`;
    } else {
      payLine = `<div><span>${escapeHtml(snap.paymentMethod.label)}</span><strong>${store.formatMoney(0)}</strong></div>`;
    }

    $("orderModalContent").innerHTML = `
      <div class="order-check" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </div>
      <h3 id="orderModalTitle">Order Confirmed!</h3>
      <p style="font-size:0.9rem;color:var(--muted)">Order <strong>${orderId}</strong> placed cleanly with ${escapeHtml(cfg.brand.name)}.</p>
      <div class="order-receipt">
        <div><span>Items (${snap.itemCount})</span><strong>${store.formatMoney(snap.subtotal)}</strong></div>
        ${snap.couponDiscount > 0 ? `<div><span>Coupon (${escapeHtml(snap.appliedCoupon.code)})</span><strong>&minus;${store.formatMoney(snap.couponDiscount)}</strong></div>` : ""}
        <div><span>Delivery</span><strong>${deliveryLine}</strong></div>
        ${payLine}
        <div class="rec-total"><span>Total Payable</span><span>${store.formatMoney(snap.grandTotal)}</span></div>
      </div>
      <button type="button" class="btn btn-dark" id="continueShoppingBtn">Continue Shopping</button>`;

    closeDrawer();
    $("orderModal").classList.add("open");
    $("orderModal").setAttribute("aria-hidden", "false");
    store.clearCart();
  }

  function closeOrderModal() {
    $("orderModal").classList.remove("open");
    $("orderModal").setAttribute("aria-hidden", "true");
  }

  function handleCouponApply(rawCode) {
    const res = store.applyCoupon(rawCode);
    const fb = $("couponFeedback");
    fb.textContent = res.message;
    fb.className = `coupon-feedback ${res.ok ? "ok" : "err"}`;
    if (res.ok) {
      $("couponInput").value = "";
      showToast(res.message);
    }
  }

  /* ------------------------------------------------------------------------
     Events
     ------------------------------------------------------------------------ */
  function bindEvents() {
    $("heroPumpHotspot")?.addEventListener("click", pumpHeroBottle);
    $("openCartBtn").addEventListener("click", openDrawer);
    $("mobileCartBtn").addEventListener("click", openDrawer);
    $("closeCartBtn").addEventListener("click", closeDrawer);
    $("drawerBackdrop").addEventListener("click", closeDrawer);
    $("footerOpenCart").addEventListener("click", (e) => {
      e.preventDefault();
      openDrawer();
    });

    $("closeQvBtn").addEventListener("click", closeQuickView);
    $("quickViewModal").addEventListener("click", (e) => {
      if (e.target === $("quickViewModal")) closeQuickView();
    });

    $("orderModal").addEventListener("click", (e) => {
      if (e.target === $("orderModal") || e.target.id === "continueShoppingBtn") closeOrderModal();
    });

    $("searchInput").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });

    $("sortSelect").addEventListener("change", (e) => {
      sortBy = e.target.value;
      renderProducts();
    });

    $("couponForm").addEventListener("submit", (e) => {
      e.preventDefault();
      handleCouponApply($("couponInput").value);
    });

    $("placeOrderBtn").addEventListener("click", showOrderConfirmation);

    $("paymentOptions").addEventListener("change", (e) => {
      if (e.target.name === "paymentMethod") store.setPaymentMethod(e.target.value);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawer();
        closeQuickView();
        closeOrderModal();
      }
    });

    document.addEventListener("click", (e) => {
      // Dedicated pump button on pump-bottle cards (pumps foam without immediately covering the animation)
      const pumpOnly = e.target.closest("[data-pump-only]");
      if (pumpOnly) {
        e.stopPropagation();
        pumpProductElement(pumpOnly.closest(".product-media"));
        return;
      }

      const catBtn = e.target.closest("[data-category]");
      if (catBtn) {
        activeCategory = catBtn.dataset.category;
        renderFilters();
        renderProducts();
        return;
      }

      if (e.target.id === "resetFiltersBtn") {
        activeCategory = "all";
        searchQuery = "";
        sortBy = "featured";
        $("searchInput").value = "";
        $("sortSelect").value = "featured";
        renderFilters();
        renderProducts();
        return;
      }

      const bTab = e.target.closest("[data-bundle-tab]");
      if (bTab) {
        activeBundleId = bTab.dataset.bundleTab;
        renderBundles();
        return;
      }

      const addBundleBtn = e.target.closest("[data-add-bundle]");
      if (addBundleBtn) {
        const bundle = cfg.roomBundles.find((b) => b.id === addBundleBtn.dataset.addBundle);
        if (!bundle) return;
        store.addBundle(bundle.productIds, bundle.recommendedCoupon);
        showToast(`${bundle.name} added to bag!`);
        openDrawer();
        return;
      }

      const addBtn = e.target.closest("[data-add]");
      if (addBtn) {
        const id = addBtn.dataset.add;
        const p = cfg.products.find((item) => item.id === id);
        store.addItem(id, 1);
        showToast(`${p?.name || "Item"} added to bag`);
        return;
      }

      const addQv = e.target.closest("[data-add-qv]");
      if (addQv) {
        const id = addQv.dataset.addQv;
        const p = cfg.products.find((item) => item.id === id);
        store.addItem(id, 1);
        closeQuickView();
        openDrawer();
        showToast(`${p?.name || "Item"} added to bag`);
        return;
      }

      const incBtn = e.target.closest("[data-qty-inc]");
      if (incBtn) {
        const id = incBtn.dataset.qtyInc;
        const cur = store.getSnapshot().items.find((x) => x.product.id === id)?.quantity || 0;
        store.setQuantity(id, cur + 1);
        return;
      }

      const decBtn = e.target.closest("[data-qty-dec]");
      if (decBtn) {
        const id = decBtn.dataset.qtyDec;
        const cur = store.getSnapshot().items.find((x) => x.product.id === id)?.quantity || 0;
        store.setQuantity(id, cur - 1);
        return;
      }

      const remBtn = e.target.closest("[data-remove]");
      if (remBtn) {
        store.removeItem(remBtn.dataset.remove);
        return;
      }

      const qvTrigger = e.target.closest("[data-quickview]");
      if (qvTrigger) {
        const media = qvTrigger.classList.contains("product-media") ? qvTrigger : null;
        if (media && media.dataset.shape === "pump") {
          pumpProductElement(media);
        }
        openQuickView(qvTrigger.dataset.quickview);
        return;
      }

      const couponChip = e.target.closest("[data-apply-coupon]");
      if (couponChip) {
        handleCouponApply(couponChip.dataset.applyCoupon);
        openDrawer();
        return;
      }

      if (e.target.id === "removeCouponBtn") {
        store.removeCoupon();
        $("couponFeedback").textContent = "Coupon removed.";
        $("couponFeedback").className = "coupon-feedback";
        return;
      }

      if (e.target.id === "emptyShopBtn") {
        closeDrawer();
        $("shop").scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  hydrateStatic();
  renderFilters();
  renderBundles();
  initWipeSlider();
  initScrollBubbles();
  initSoapyCursorTrail();
  const initial = store.getSnapshot();
  renderProducts(initial);
  renderCart(initial);
  bindEvents();

  store.subscribe((snap) => {
    renderProducts(snap);
    renderCart(snap);
  });
})();
