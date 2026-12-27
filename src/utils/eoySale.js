/**
 * eoySale.js
 * Central configuration & helpers for VOEUX® 28th December End of Year Sale (15% OFF).
 *
 * Schedule (IST / +05:30):
 * - Starts: 12:00 AM Midnight Tonight — Dec 28, 2026 00:00:00 IST
 * - Ends:   End of 28th December    — Dec 29, 2026 00:00:00 IST (Dec 28 11:59:59 PM IST)
 * - Coupon Code: VOEUXEOY15 (15% OFF, strictly non-stackable)
 * - Automatically activates 15% OFF strikethrough prices & VOEUXEOY15 at 12:00 AM Midnight,
 *   and automatically reverts all prices back to original once 28th December ends.
 */

export const EOY_SALE_CONFIG = {
  // Starts tonight at 12:00 AM Midnight (28th December 2026, 00:00:00 IST)
  startDateMs: new Date('2026-12-28T00:00:00+05:30').getTime(),
  // Ends at the end of 28th December 2026 (29th Dec 00:00:00 IST)
  endDateMs: new Date('2026-12-29T00:00:00+05:30').getTime(),
  // Festive 2027 celebration animations active until Jan 1, 2027 00:00:00 IST
  newYearMs: new Date('2027-01-01T00:00:00+05:30').getTime(),
  couponCode: 'VOEUXEOY15',
  discountPercent: 0.15,
};

const getUrlOverride = () => {
  if (typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('eoysale'); // 'off' | 'active' | 'live' | 'upcoming'
    } catch (e) {}
  }
  return null;
};

/**
 * Returns current phase of the 28th December Sale:
 * - 'upcoming': Before 12:00 AM Midnight tonight (Dec 28 00:00:00 IST) — countdown to sale start
 * - 'live':     During 28th December (00:00:00 to 23:59:59 IST) — 15% OFF & VOEUXEOY15 active
 * - 'ended':    After 28th December ends — all prices & coupons reverted to normal
 */
export const getEoySalePhase = () => {
  const override = getUrlOverride();
  if (override === 'off') return 'ended';
  if (override === 'active' || override === 'live') return 'live';
  if (override === 'upcoming') return 'upcoming';

  const now = Date.now();
  if (now < EOY_SALE_CONFIG.startDateMs) return 'upcoming';
  if (now < EOY_SALE_CONFIG.endDateMs) return 'live';
  return 'ended';
};

/**
 * True ONLY while the 15% OFF sale is live (all day 28th December from 12:00 AM Midnight).
 * Controls strikethrough 15%-off pricing & VOEUXEOY15 checkout redemption.
 */
export const isEoySaleActive = () => getEoySalePhase() === 'live';

/**
 * True both during Tonight's Pre-Midnight Countdown ('upcoming') AND all day 28th Dec ('live').
 * Controls visibility of the homepage End of Year Sale banner & announcement tickers.
 */
export const isEoyBannerActive = () => {
  const phase = getEoySalePhase();
  return phase === 'upcoming' || phase === 'live';
};

/**
 * True through New Year's Midnight (Jan 1, 2027) for 2027 firecrackers & flyby celebration.
 */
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
