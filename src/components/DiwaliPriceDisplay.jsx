import React, { useState, useEffect } from 'react';
import { getEoyPricing, getEoySalePhase } from '../utils/eoySale';

/**
 * DiwaliPriceDisplay Component (Now powering VOEUX® End of Year 10% OFF Sale)
 * - Puts a clean animated cut line across the current regular price and shows
 *   the after-10%-off price right next to it across mobile, tablet, and desktop.
 * - Watches the live New Year countdown every second; the instant the countdown
 *   finishes at 2027-01-01 00:00:00 IST, all prices automatically revert to original.
 */
export const DiwaliPriceDisplay = ({
  product,
  overridePrice = null,
  overrideMrp = null,
  size = 'md', // 'sm' | 'md' | 'lg'
  showBadge = true,
  theme = 'light', // 'light' | 'dark'
}) => {
  const [isCutAnimated, setIsCutAnimated] = useState(false);
  const [salePhase, setSalePhase] = useState(() => getEoySalePhase());

  useEffect(() => {
    const check = () => setSalePhase(getEoySalePhase());
    check();
    const interval = setInterval(check, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setIsCutAnimated(false);
    const timer = setTimeout(() => {
      setIsCutAnimated(true);
    }, 240);
    return () => clearTimeout(timer);
  }, [product?.id, overridePrice, salePhase]);

  const pricing = getEoyPricing(product, overridePrice, salePhase);
  const regularPrice = pricing.regularPrice;
  const mrp = overrideMrp !== null ? Number(overrideMrp) : pricing.mrp;
  const salePrice = pricing.salePrice;
  const hasDiscount = pricing.hasSaleDiscount;
  const isDark = theme === 'dark';

  const sizeClasses = {
    sm: {
      mrp: 'text-[10px] text-gray-400',
      cutRegular: 'text-xs sm:text-sm font-semibold',
      sale: 'text-base sm:text-xl font-black',
      note: 'text-[10px]',
    },
    md: {
      mrp: 'text-xs text-gray-400',
      cutRegular: 'text-sm sm:text-base font-semibold',
      sale: 'text-xl sm:text-2xl font-black',
      note: 'text-[11px]',
    },
    lg: {
      mrp: 'text-xs sm:text-sm text-gray-400',
      cutRegular: 'text-base sm:text-xl font-semibold',
      sale: 'text-2xl sm:text-4xl font-black',
      note: 'text-xs',
    },
  }[size] || {
    mrp: 'text-xs text-gray-400',
    cutRegular: 'text-sm sm:text-base font-semibold',
    sale: 'text-xl sm:text-2xl font-black',
    note: 'text-[11px]',
  };

  // Normal price display (when End of Year countdown has finished, or for non-10%-off items)
  if (!hasDiscount) {
    return (
      <div className="flex flex-col space-y-0.5 text-left">
        <div className="flex items-baseline gap-2.5 flex-wrap">
          {isDark ? (
            <span className={`${sizeClasses.sale} shiny-price-white tracking-tight`}>
              ₹{regularPrice.toLocaleString('en-IN')}
            </span>
          ) : (
            <span className={`${sizeClasses.sale} text-gray-900 tracking-tight`}>
              ₹{regularPrice.toLocaleString('en-IN')}
            </span>
          )}
          {mrp > regularPrice && (
            <span className={`${sizeClasses.mrp} ${isDark ? 'text-gray-400 font-semibold' : ''} line-through`}>
              MRP ₹{mrp.toLocaleString('en-IN')}
            </span>
          )}
        </div>
      </div>
    );
  }

  // End of Year Sale Active: Current Price with Cut + 10%-Off Price Next to It
  return (
    <div className="flex flex-col space-y-1 text-left">
      <div className="flex items-baseline gap-2.5 sm:gap-3 flex-wrap">
        {/* 1. Current Price with Cut Line */}
        <span
          className={`${sizeClasses.cutRegular} relative inline-block transition-colors duration-500 ${
            isDark ? 'text-gray-400' : 'text-gray-400'
          }`}
        >
          ₹{regularPrice.toLocaleString('en-IN')}
          <span
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-red-600 rounded-full transition-all duration-500 ease-out pointer-events-none"
            style={{ width: isCutAnimated ? '100%' : '0%' }}
          />
        </span>

        {/* 2. Price Next to It After 10% OFF Discount */}
        {isDark ? (
          <span className={`${sizeClasses.sale} shiny-price-white tracking-tight`}>
            ₹{salePrice.toLocaleString('en-IN')}
          </span>
        ) : (
          <span className={`${sizeClasses.sale} text-gray-900 tracking-tight`}>
            ₹{salePrice.toLocaleString('en-IN')}
          </span>
        )}

        {/* Subtle Editorial Discount Indicator (10% OFF · VOEUXEOY10 till midnight -> 15% OFF · VOEUXEOY15 on 28th Dec) */}
        {showBadge && pricing.badgeText && (
          <span
            className={`${sizeClasses.note} font-semibold tracking-wide ${
              isDark ? 'text-amber-300' : 'text-red-600'
            }`}
          >
            {pricing.badgeText}
          </span>
        )}
      </div>

      {mrp > regularPrice && (
        <span className={`${sizeClasses.mrp} line-through block`}>
          MRP ₹{mrp.toLocaleString('en-IN')}
        </span>
      )}
    </div>
  );
};
