/**
 * ============================================================================
 * ZYPTOL HOME — CART, COUPON & CHECKOUT CALCULATION ENGINE
 * ============================================================================
 * Pure state & pricing logic driven 100% by `window.ZYPTOL_CONFIG`.
 * Persists cart items, applied coupon, and selected payment method in
 * localStorage so refreshes preserve the user's checkout state.
 * ============================================================================
 */

window.ZyptolStore = (function () {
  const STORAGE_KEY = "zyptol_home_state_v1";
  const cfg = () => window.ZYPTOL_CONFIG;

  const defaultState = () => ({
    items: {}, // { [productId]: quantity }
    couponCode: null,
    paymentMethodId: cfg().commerce.paymentMethods[0]?.id || "upi"
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        items: parsed.items && typeof parsed.items === "object" ? parsed.items : {},
        couponCode: parsed.couponCode || null,
        paymentMethodId: parsed.paymentMethodId || defaultState().paymentMethodId
      };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  const listeners = new Set();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / privacy mode failures
    }
  }

  function notify() {
    save();
    listeners.forEach((fn) => fn(getSnapshot()));
  }

  function roundMoney(n) {
    return Math.round((n + Number.EPSILON) * 100) / 100;
  }

  function formatMoney(amount) {
    const { currencySymbol, locale } = cfg().commerce;
    const rounded = roundMoney(amount);
    const hasFraction = Math.abs(rounded - Math.round(rounded)) > 0.004;
    return (
      currencySymbol +
      rounded.toLocaleString(locale, {
        minimumFractionDigits: hasFraction ? 2 : 0,
        maximumFractionDigits: 2
      })
    );
  }

  function findProduct(productId) {
    return cfg().products.find((p) => p.id === productId);
  }

  function findCoupon(code) {
    if (!code) return null;
    const clean = String(code).trim().toUpperCase();
    return cfg().coupons.find((c) => c.code.toUpperCase() === clean) || null;
  }

  function getCartItems() {
    return Object.entries(state.items)
      .map(([id, qty]) => {
        const product = findProduct(id);
        if (!product || qty <= 0) return null;
        return {
          product,
          quantity: qty,
          lineTotal: roundMoney(product.price * qty)
        };
      })
      .filter(Boolean);
  }

  function calculateTotals() {
    const commerce = cfg().commerce;
    const items = getCartItems();
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = roundMoney(items.reduce((sum, item) => sum + item.lineTotal, 0));

    // Coupon validation & discount
    let appliedCoupon = null;
    let couponDiscount = 0;
    let couponNotice = null;

    if (state.couponCode) {
      const rule = findCoupon(state.couponCode);
      if (!rule) {
        state.couponCode = null;
      } else if (subtotal === 0) {
        couponNotice = `Add items to use ${rule.code}`;
      } else if (subtotal < (rule.minOrder || 0)) {
        couponNotice = `Add ${formatMoney(rule.minOrder - subtotal)} more to activate ${rule.code}`;
      } else {
        appliedCoupon = rule;
        if (rule.type === "percent") {
          const raw = subtotal * (rule.value / 100);
          couponDiscount = roundMoney(
            rule.maxDiscount ? Math.min(raw, rule.maxDiscount) : raw
          );
        } else {
          couponDiscount = roundMoney(Math.min(rule.value, subtotal));
        }
      }
    }

    const afterCoupon = roundMoney(Math.max(0, subtotal - couponDiscount));

    // Dynamic delivery calculation:
    // ₹50 delivery fee for orders below ₹1,000; Free Delivery at ₹1,000 and above.
    const thresholdBasis =
      commerce.deliveryThresholdBasis === "subtotal" ? subtotal : afterCoupon;
    const qualifiesForFreeDelivery =
      subtotal > 0 && thresholdBasis >= commerce.freeDeliveryThreshold;
    const deliveryFee =
      subtotal === 0 ? 0 : qualifiesForFreeDelivery ? 0 : commerce.deliveryFee;
    const amountForFreeDelivery = roundMoney(
      Math.max(0, commerce.freeDeliveryThreshold - thresholdBasis)
    );
    const freeDeliveryProgress =
      subtotal === 0
        ? 0
        : Math.min(100, Math.round((thresholdBasis / commerce.freeDeliveryThreshold) * 100));

    // Payment method selection:
    // Prepaid UPI (-3% discount), Cash on Delivery (0%), Credit (+6% surcharge)
    const paymentMethod =
      commerce.paymentMethods.find((m) => m.id === state.paymentMethodId) ||
      commerce.paymentMethods[0];
    const taxableBase = roundMoney(afterCoupon + deliveryFee);
    const paymentAdjustment =
      subtotal === 0 ? 0 : roundMoney(taxableBase * paymentMethod.rate);
    const grandTotal = roundMoney(Math.max(0, taxableBase + paymentAdjustment));
    const totalSavings = roundMoney(
      couponDiscount +
        (qualifiesForFreeDelivery ? commerce.deliveryFee : 0) +
        (paymentAdjustment < 0 ? Math.abs(paymentAdjustment) : 0)
    );

    return {
      items,
      itemCount,
      subtotal,
      couponCode: state.couponCode,
      appliedCoupon,
      couponDiscount,
      couponNotice,
      afterCoupon,
      deliveryFee,
      freeDeliveryThreshold: commerce.freeDeliveryThreshold,
      qualifiesForFreeDelivery,
      amountForFreeDelivery,
      freeDeliveryProgress,
      deliveryThresholdBasis: commerce.deliveryThresholdBasis,
      paymentMethod,
      paymentAdjustment,
      grandTotal,
      totalSavings
    };
  }

  function getSnapshot() {
    return {
      ...calculateTotals(),
      paymentMethodId: state.paymentMethodId
    };
  }

  function addItem(productId, qty = 1) {
    if (!findProduct(productId)) return;
    state.items[productId] = (state.items[productId] || 0) + qty;
    notify();
  }

  function addBundle(productIds = [], couponCode = null) {
    let added = 0;
    productIds.forEach((id) => {
      if (findProduct(id)) {
        state.items[id] = (state.items[id] || 0) + 1;
        added++;
      }
    });
    if (couponCode && findCoupon(couponCode)) {
      state.couponCode = couponCode.toUpperCase();
    }
    if (added > 0) notify();
    return added;
  }

  function setQuantity(productId, qty) {
    if (qty <= 0) {
      delete state.items[productId];
    } else {
      state.items[productId] = Math.min(20, qty);
    }
    notify();
  }

  function removeItem(productId) {
    delete state.items[productId];
    notify();
  }

  function clearCart() {
    state.items = {};
    state.couponCode = null;
    notify();
  }

  function applyCoupon(rawCode) {
    const code = String(rawCode || "").trim().toUpperCase();
    if (!code) {
      return { ok: false, message: "Please enter a coupon code." };
    }
    const rule = findCoupon(code);
    if (!rule) {
      return {
        ok: false,
        message: `Code "${code}" isn't valid. Try ${cfg().coupons.map((c) => c.code).join(", ")}.`
      };
    }
    const { subtotal } = calculateTotals();
    if (subtotal === 0) {
      state.couponCode = rule.code;
      notify();
      return {
        ok: true,
        message: `${rule.code} saved! Add items to apply ${rule.label}.`
      };
    }
    if (subtotal < (rule.minOrder || 0)) {
      return {
        ok: false,
        message: `${rule.code} requires a minimum order of ${formatMoney(rule.minOrder)}. Add ${formatMoney(rule.minOrder - subtotal)} more.`
      };
    }
    state.couponCode = rule.code;
    notify();
    return {
      ok: true,
      message: `${rule.code} applied — ${rule.description}.`
    };
  }

  function removeCoupon() {
    state.couponCode = null;
    notify();
  }

  function setPaymentMethod(methodId) {
    const exists = cfg().commerce.paymentMethods.some((m) => m.id === methodId);
    if (!exists) return;
    state.paymentMethodId = methodId;
    notify();
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  return {
    subscribe,
    getSnapshot,
    formatMoney,
    addItem,
    addBundle,
    setQuantity,
    removeItem,
    clearCart,
    applyCoupon,
    removeCoupon,
    setPaymentMethod
  };
})();
