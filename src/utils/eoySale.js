/**
 * eoySale.js
 * Central configuration & helpers for VOEUX® End of Year Sale.
 *
 * - Counts down to New Year's Midnight (1st Jan 2027, 12:00:00 AM IST).
 * - Automatically reverts all prices across the website back to original
 *   the instant the countdown finishes.
 * - 10% OFF eligible categories:
 *    1) Car Android Multimedia Players ('android-players')
 *    2) Underseat Subwoofer ('subwoofers')
 *    3) 160W Separable Soundbar ('speakers-soundbars')
 *    4) 6" & 6.5" Coaxial Car Speakers ('car-speakers')
 */

export const EOY_SALE_CONFIG = {
  // Ends at New Year's Midnight: Jan 1, 2027 00:00:00 IST
  endDateMs: new Date('2027-01-01T00:00:00+05:30').getTime(),
  couponCode: 'VOEUXEOY10',
  discountPercent: 0.10,
};

export const isEoySaleActive = () => {
  if (typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('eoysale') === 'off') return false;
      if (params.get('eoysale') === 'active') return true;
    } catch (e) {}
  }
  return Date.now() < EOY_SALE_CONFIG.endDateMs;
};

export const isEoyEligibleProduct = (product) => {
  if (!product) return false;
  if (product.isBundle || product.category === 'bundles' || String(product.id || '').includes('bundle')) {
    return false;
  }
  const cat = String(product.category || '').toLowerCase();
  const id = String(product.id || '').toLowerCase();

  return (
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

export const getEoyPricing = (product, overrideRegularPrice = null, saleActiveOverride = null) => {
  const regularPrice =
    overrideRegularPrice !== null ? Number(overrideRegularPrice) : Number(product?.price || 0);
  const mrp = Number(product?.originalPrice || regularPrice);
  const active = saleActiveOverride !== null ? saleActiveOverride : isEoySaleActive();
  const eligible = isEoyEligibleProduct(product);

  if (!active || !eligible || regularPrice <= 0) {
    return {
      regularPrice,
      mrp,
      salePrice: regularPrice,
      discountAmount: 0,
      hasSaleDiscount: false,
    };
  }

  const discountAmount = Math.round(regularPrice * EOY_SALE_CONFIG.discountPercent);
  const salePrice = Math.max(0, regularPrice - discountAmount);

  return {
    regularPrice,
    mrp,
    salePrice,
    discountAmount,
    hasSaleDiscount: discountAmount > 0,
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
