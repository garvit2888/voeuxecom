/**
 * eoySale.js
 * Central configuration & instant flat-discount pricing engine for
 * VOEUX® NEW YEAR'S EVE MEGA SALE (31st December 2026 — Live Today Till Midnight).
 *
 * Instant Category Discounts (Auto-Applied Across Site, Cart & Checkout):
 *  - Android Players:     ₹1,500 OFF
 *  - Combo Bundles:       ₹1,500 OFF
 *  - Underseat Subwoofer: ₹1,500 OFF
 *  - 160W Soundbar:       ₹1,000 OFF
 *  - Car Speakers:        ₹500 OFF
 *  - Car Amplifier:       ₹200 OFF
 *
 * Automatically reverts all prices back to original at New Year's Midnight
 * (Jan 1, 2027 00:00:00 IST).
 */

export const EOY_SALE_CONFIG = {
  // Ends tonight at New Year's Midnight (Jan 1, 2027 00:00:00 IST)
  endDateMs: new Date('2027-01-01T00:00:00+05:30').getTime(),
  newYearMs: new Date('2027-01-01T00:00:00+05:30').getTime(),
};

const getUrlOverride = () => {
  if (typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('eoysale'); // 'off' | 'active' | 'live'
    } catch (e) {}
  }
  return null;
};

/**
 * Returns 'live' while New Year's Eve Mega Sale is active, or 'ended' once midnight passes.
 */
export const getEoySalePhase = () => {
  const override = getUrlOverride();
  if (override === 'off') return 'ended';
  if (override === 'active' || override === 'live') return 'live';

  return Date.now() < EOY_SALE_CONFIG.endDateMs ? 'live' : 'ended';
};

export const isEoySaleActive = () => getEoySalePhase() === 'live';

export const isEoyBannerActive = () => isEoySaleActive();

export const isNewYearCelebrationActive = () => {
  if (getUrlOverride() === 'off') return false;
  return Date.now() < EOY_SALE_CONFIG.newYearMs;
};

/**
 * Returns the exact flat rupee discount for each product category during the
 * VOEUX® New Year's Eve Mega Sale:
 *  - Combo Bundles:       ₹1,500
 *  - Android Players:     ₹1,500
 *  - Underseat Subwoofer: ₹1,500
 *  - Soundbar:            ₹1,000
 *  - Car Speakers:        ₹500
 *  - Car Amplifier:       ₹200
 */
export const getFlatMegaSaleDiscount = (product) => {
  if (!product) return 0;
  const cat = String(product.category || '').toLowerCase();
  const id = String(product.id || '').toLowerCase();
  const name = String(product.name || '').toLowerCase();

  // 1. Combo Bundles — ₹1,500 OFF (check first before player/speaker keywords)
  if (Boolean(product.isBundle) || cat === 'bundles' || id.includes('bundle')) {
    return 1500;
  }

  // 2. Android Players — ₹1,500 OFF
  if (
    cat === 'android-players' ||
    id.includes('voeux-x80') ||
    id.includes('ts7') ||
    id.includes('piano') ||
    id.includes('hyperdrive')
  ) {
    return 1500;
  }

  // 3. Underseat Subwoofer — ₹1,500 OFF
  if (
    cat === 'subwoofers' ||
    product.subcategory === 'underseat-subwoofer' ||
    id.includes('underseat') ||
    id.includes('und001')
  ) {
    return 1500;
  }

  // 4. Soundbar — ₹1,000 OFF
  if (cat === 'speakers-soundbars' || id.includes('soundbar') || name.includes('soundbar')) {
    return 1000;
  }

  // 5. Car Speakers — ₹500 OFF
  if (
    cat === 'car-speakers' ||
    id.includes('svx001') ||
    id.includes('svx005') ||
    id.includes('cs606')
  ) {
    return 500;
  }

  // 6. Car Amplifier — ₹200 OFF
  if (cat === 'amplifiers' || id.includes('amp') || name.includes('amplifier')) {
    return 200;
  }

  return 0;
};

export const isEoyEligibleProduct = (product) => getFlatMegaSaleDiscount(product) > 0;

export const getActiveEoyOffer = (phaseOverride = null) => {
  const phase = phaseOverride || getEoySalePhase();
  const active = phase === 'live';
  return {
    phase: active ? 'live' : 'ended',
    active,
    isAutoFlatSale: true,
    code: '',
    discountPercent: 0,
    percentNumber: 0,
    badgeText: active ? 'NEW YEAR’S EVE MEGA SALE' : '',
  };
};

/**
 * Returns pricing breakdown (regularPrice, mrp, salePrice, discountAmount, badgeText)
 * for product cards, detail pages, and bundle variant selectors.
 */
export const getEoyPricing = (product, overrideRegularPrice = null, phaseOrActiveOverride = null) => {
  const regularPrice =
    overrideRegularPrice !== null ? Number(overrideRegularPrice) : Number(product?.price || 0);
  const mrp = Number(product?.originalPrice || regularPrice);

  let active;
  if (typeof phaseOrActiveOverride === 'boolean') {
    active = phaseOrActiveOverride;
  } else if (typeof phaseOrActiveOverride === 'string') {
    active = phaseOrActiveOverride !== 'ended';
  } else {
    active = isEoySaleActive();
  }

  const flatOff = getFlatMegaSaleDiscount(product);

  if (!active || flatOff <= 0 || regularPrice <= 0) {
    return {
      regularPrice,
      mrp,
      salePrice: regularPrice,
      discountAmount: 0,
      hasSaleDiscount: false,
      badgeText: '',
      couponCode: '',
      percentNumber: 0,
    };
  }

  const discountAmount = Math.min(regularPrice, flatOff);
  const salePrice = Math.max(0, regularPrice - discountAmount);

  return {
    regularPrice,
    mrp,
    salePrice,
    discountAmount,
    hasSaleDiscount: discountAmount > 0,
    badgeText: `FLAT ₹${discountAmount.toLocaleString('en-IN')} OFF`,
    couponCode: '',
    percentNumber: 0,
  };
};

/**
 * Returns the live effective unit checkout price for a product in the cart.
 * Automatically applies the New Year's Eve Mega Sale flat discount while active,
 * and reverts to the original regular price the instant the countdown ends.
 */
export const getEffectiveUnitPrice = (product) => {
  if (!product) return 0;
  const { salePrice } = getEoyPricing(product);
  return salePrice;
};

export const isProductOutOfStock = (product) => {
  if (!product) return false;
  return Boolean(
    product.outOfStock ||
      product.stock === 0 ||
      product.id === 'voeux-svx001-6inch-speakers' ||
      product.id === 'voeux-hyperdrive-lite-9'
  );
};

export const isProductLowStockUrgent = (product) => {
  if (!product || isProductOutOfStock(product)) return false;
  const baseId = String(product.id || '').split('__')[0];
  return baseId === 'voeux-x80-dual-knob' || baseId === 'voeux-single-knob-piano-4-64';
};
