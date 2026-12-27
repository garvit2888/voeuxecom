/**
 * eoySale.js
 * Central two-phase schedule & pricing engine for VOEUX® End of Year Sale across Desktop, Tablet & Mobile.
 *
 * Schedule (IST / +05:30):
 * 1. Phase 'eoy10' — Live Right Now Till 12:00 AM Midnight Tonight (until Dec 28, 2026 00:00:00 IST):
 *      - 10% OFF throughout website (strikethrough regular price + 10%-off price)
 *      - Valid Coupon Code: VOEUXEOY10
 *      - Homepage Countdown counts down to 12:00 AM Midnight Tonight (28th Dec 15% OFF Sale Start)
 * 2. Phase 'eoy15' — 12:00 AM Midnight Tonight Till End of 28th December (Dec 28 00:00:00 -> Dec 29 00:00:00 IST):
 *      - Automatically upgrades to 15% OFF throughout website (strikethrough regular price + 15%-off price)
 *      - Valid Coupon Code: VOEUXEOY15
 *      - Homepage Countdown counts down to End of 28th December
 * 3. Phase 'ended' — After 28th December Ends (Dec 29, 2026 00:00:00 IST onwards):
 *      - All prices & promo codes automatically revert back to original.
 */

export const EOY_SALE_CONFIG = {
  // 12:00 AM Midnight Tonight — transition point from VOEUXEOY10 (10%) to VOEUXEOY15 (15%)
  eoy15StartDateMs: new Date('2026-12-28T00:00:00+05:30').getTime(),
  // End of 28th December 2026 (29th Dec 00:00:00 IST)
  eoy15EndDateMs: new Date('2026-12-29T00:00:00+05:30').getTime(),
  // Festive 2027 firecrackers & "2027 COMING SOON" flyby active through Jan 1, 2027 00:00:00 IST
  newYearMs: new Date('2027-01-01T00:00:00+05:30').getTime(),
};

const getUrlOverride = () => {
  if (typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('eoysale'); // 'off' | 'eoy10' | 'eoy15'
    } catch (e) {}
  }
  return null;
};

/**
 * Returns current sale phase: 'eoy10' | 'eoy15' | 'ended'
 */
export const getEoySalePhase = () => {
  const override = getUrlOverride();
  if (override === 'off') return 'ended';
  if (override === 'eoy10') return 'eoy10';
  if (override === 'eoy15' || override === 'live' || override === 'active') return 'eoy15';

  const now = Date.now();
  if (now < EOY_SALE_CONFIG.eoy15StartDateMs) return 'eoy10';
  if (now < EOY_SALE_CONFIG.eoy15EndDateMs) return 'eoy15';
  return 'ended';
};

/**
 * Returns the active offer details for the current moment.
 */
export const getActiveEoyOffer = (phaseOverride = null) => {
  const phase = phaseOverride || getEoySalePhase();
  if (phase === 'eoy10') {
    return {
      phase: 'eoy10',
      active: true,
      code: 'VOEUXEOY10',
      discountPercent: 0.10,
      percentNumber: 10,
      badgeText: '10% OFF · VOEUXEOY10',
    };
  }
  if (phase === 'eoy15') {
    return {
      phase: 'eoy15',
      active: true,
      code: 'VOEUXEOY15',
      discountPercent: 0.15,
      percentNumber: 15,
      badgeText: '15% OFF · VOEUXEOY15',
    };
  }
  return {
    phase: 'ended',
    active: false,
    code: '',
    discountPercent: 0,
    percentNumber: 0,
    badgeText: '',
  };
};

export const isEoySaleActive = () => getActiveEoyOffer().active;

export const isEoyBannerActive = () => getActiveEoyOffer().active;

export const isNewYearCelebrationActive = () => {
  if (getUrlOverride() === 'off') return false;
  return Date.now() < EOY_SALE_CONFIG.newYearMs;
};

export const isEoyEligibleProduct = (product) => {
  if (!product) return false;
  const cat = String(product.category || '').toLowerCase();
  const id = String(product.id || '').toLowerCase();

  return (
    Boolean(product.isBundle) ||
    cat === 'bundles' ||
    id.includes('bundle') ||
    cat === 'android-players' ||
    cat === 'subwoofers' ||
    cat === 'speakers-soundbars' ||
    cat === 'car-speakers' ||
    id.includes('voeux-x80') ||
    id.includes('ts7') ||
    id.includes('piano') ||
    id.includes('underseat') ||
    id.includes('soundbar') ||
    id.includes('svx001') ||
    id.includes('svx005')
  );
};

export const getEoyPricing = (product, overrideRegularPrice = null, phaseOrActiveOverride = null) => {
  const regularPrice =
    overrideRegularPrice !== null ? Number(overrideRegularPrice) : Number(product?.price || 0);
  const mrp = Number(product?.originalPrice || regularPrice);

  let offer;
  if (typeof phaseOrActiveOverride === 'string') {
    offer = getActiveEoyOffer(phaseOrActiveOverride);
  } else if (phaseOrActiveOverride === false) {
    offer = getActiveEoyOffer('ended');
  } else {
    offer = getActiveEoyOffer();
  }

  const eligible = isEoyEligibleProduct(product);

  if (!offer.active || !eligible || regularPrice <= 0) {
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

  const discountAmount = Math.round(regularPrice * offer.discountPercent);
  const salePrice = Math.max(0, regularPrice - discountAmount);

  return {
    regularPrice,
    mrp,
    salePrice,
    discountAmount,
    hasSaleDiscount: discountAmount > 0,
    badgeText: offer.badgeText,
    couponCode: offer.code,
    percentNumber: offer.percentNumber,
  };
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
