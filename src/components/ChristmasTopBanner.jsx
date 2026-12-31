import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { EoyCountdownTimer } from './EoyCountdownTimer';
import { isEoyBannerActive } from '../utils/eoySale';

/**
 * Full-Screen VOEUX® NEW YEAR'S EVE MEGA SALE Banner (Desktop, Tablet & Mobile)
 * - Headline: "VOEUX NEW YEAR'S EVE" in crisp white + "MEGA SALE" in metallic Golden colour.
 * - Desktop: Flanked by golden "20" on the left and "26" on the right.
 * - Mobile & Tablet: Massive iPhone-wallpaper scale headline + full golden "2026" display.
 * - Instant Flat Discounts Auto-Applied Across Website:
 *     ₹1,500 OFF Android Players, Combos & Underseat Subwoofer |
 *     ₹1,000 OFF Soundbar | ₹500 OFF Car Speakers | ₹200 OFF Car Amplifier
 */
export const ChristmasTopBanner = () => {
  const { setActivePage } = useShop();
  const [bannerActive, setBannerActive] = useState(() => isEoyBannerActive());

  useEffect(() => {
    const check = () => setBannerActive(isEoyBannerActive());
    const interval = setInterval(check, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!bannerActive) return null;

  const scrollToContent = () => {
    const heroEl = document.getElementById('hero-section');
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full min-h-[calc(100dvh-28px)] lg:min-h-[calc(100dvh-92px)] bg-black text-white flex flex-col justify-between items-center px-3 sm:px-6 md:px-10 pt-5 sm:pt-10 lg:pt-8 pb-2 overflow-hidden select-none">
      <style>{`
        @keyframes goldYearPulse {
          0%, 100% {
            filter: drop-shadow(0 0 22px rgba(250, 204, 21, 0.45)) drop-shadow(0 0 48px rgba(217, 119, 6, 0.28));
          }
          50% {
            filter: drop-shadow(0 0 34px rgba(253, 224, 71, 0.75)) drop-shadow(0 0 64px rgba(245, 158, 11, 0.42));
          }
        }
        .voeux-gold-year {
          background: linear-gradient(180deg, #FFFDF0 0%, #FDE047 32%, #F59E0B 68%, #B45309 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: goldYearPulse 2.8s ease-in-out infinite;
        }
      `}</style>

      {/* Luxury Black & Warm 24K Gold Ambient Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/25 via-slate-950/70 to-black pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[88vw] sm:w-[70vw] h-[52vh] bg-amber-400/10 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none" />

      {/* Main Centered Editorial Content */}
      <div className="container mx-auto px-2 sm:px-6 relative z-10 flex-1 flex flex-col items-center justify-center gap-4 sm:gap-7 lg:gap-8 my-auto w-full max-w-7xl">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 sm:gap-3 text-[9.5px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.32em] text-amber-300 font-semibold text-center">
          <span className="w-4 sm:w-7 h-[1px] bg-amber-400/75 shrink-0" />
          <span>VOEUX® &bull; 31ST DECEMBER SPECIAL &bull; UP TO ₹1,500 OFF</span>
          <span className="w-4 sm:w-7 h-[1px] bg-amber-400/75 shrink-0" />
        </div>

        {/* Massive Headline ("MEGA SALE" in Golden Colour) + Desktop Golden "20" | "26" & Mobile Full Golden "2026" */}
        <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-3 sm:gap-5 lg:gap-8 xl:gap-12 px-1 sm:px-2">
          {/* Left Side Golden "20" (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:flex shrink-0 flex-col items-center justify-center px-2"
          >
            <span className="voeux-gold-year text-7xl xl:text-[108px] font-black tracking-tighter leading-none">
              20
            </span>
          </div>

          {/* Central Headline — Mobile/Tablet Wallpaper Scale + Desktop Monumental Scale */}
          <h1 className="w-full lg:flex-1 text-center font-black uppercase tracking-[-0.03em] lg:tracking-tight leading-[0.92] lg:leading-[1.06] transform scale-y-[1.18] sm:scale-y-[1.15] lg:scale-y-100 origin-center my-2.5 sm:my-5 lg:my-0">
            {/* Mobile & Tablet Stacked Lines */}
            <span className="block lg:hidden text-[15.5vw] sm:text-[12vw] md:text-[10.5vw] bg-clip-text text-transparent bg-gradient-to-b from-white via-slate-50 to-slate-200 drop-shadow-[0_8px_35px_rgba(255,255,255,0.18)]">
              VOEUX
            </span>
            <span className="block lg:hidden text-[10.2vw] sm:text-[8.2vw] md:text-[7.2vw] whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-b from-white via-slate-50 to-slate-200 mt-1">
              NEW YEAR&apos;S EVE
            </span>
            <span className="block lg:hidden text-[14.2vw] sm:text-[11vw] md:text-[9.8vw] whitespace-nowrap voeux-gold-year mt-1.5">
              MEGA SALE
            </span>

            {/* Desktop Lines */}
            <span className="hidden lg:block lg:text-5xl xl:text-6xl 2xl:text-7xl bg-clip-text text-transparent bg-gradient-to-b from-white via-slate-50 to-slate-200 drop-shadow-[0_8px_35px_rgba(255,255,255,0.18)]">
              VOEUX NEW YEAR&apos;S EVE
            </span>
            <span className="hidden lg:block lg:text-6xl xl:text-7xl 2xl:text-8xl voeux-gold-year mt-1.5">
              MEGA SALE
            </span>
          </h1>

          {/* Right Side Golden "26" (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:flex shrink-0 flex-col items-center justify-center px-2"
          >
            <span className="voeux-gold-year text-7xl xl:text-[108px] font-black tracking-tighter leading-none">
              26
            </span>
          </div>

          {/* Full Golden "2026" Display (Mobile & Tablet — shows 2026 fully) */}
          <div className="flex lg:hidden items-center justify-center pt-1">
            <span className="voeux-gold-year text-5xl sm:text-7xl md:text-8xl font-black tracking-[0.14em] leading-none">
              2026
            </span>
          </div>
        </div>

        {/* Live Countdown Timer + Subtle Editorial Instant Discount Summary */}
        <div className="w-full max-w-md sm:max-w-3xl flex flex-col items-center justify-center gap-3 pt-0.5 sm:pt-1">
          <EoyCountdownTimer onExpire={() => setBannerActive(false)} />

          <p className="text-[9.5px] sm:text-xs text-center tracking-[0.12em] sm:tracking-[0.16em] uppercase text-slate-300 font-medium px-2 leading-relaxed">
            <span className="text-amber-300 font-extrabold">₹1,500 OFF</span> Android Players, Combos &amp; Subwoofer &bull;{' '}
            <span className="text-amber-300 font-extrabold">₹1,000 OFF</span> Soundbar &bull;{' '}
            <span className="text-amber-300 font-extrabold">₹500 OFF</span> Speakers &bull;{' '}
            <span className="text-amber-300 font-extrabold">₹200 OFF</span> Amplifier
          </p>
        </div>

        {/* Shop CTA (Desktop Only — kept button-free on Mobile & Tablet) */}
        <div className="hidden lg:flex flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setActivePage('android-players')}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 border border-white bg-white text-black hover:bg-[#3B429F] hover:border-[#3B429F] hover:text-white text-xs uppercase tracking-[0.22em] font-semibold transition-all cursor-pointer"
          >
            <span>Shop Android Players</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scroll Down Indicator (Safely above mobile & tablet floating bottom capsule bar) */}
      <div className="relative z-10 pb-20 sm:pb-24 lg:pb-6 pt-1">
        <button
          type="button"
          onClick={scrollToContent}
          className="flex flex-col items-center gap-1 text-amber-200/80 hover:text-white transition-colors cursor-pointer group animate-bounce"
          aria-label="Scroll down to explore offers"
        >
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors">
            Explore Offers
          </span>
          <ChevronDown className="w-4 h-4 sm:w-6 sm:h-6 text-amber-400" />
        </button>
      </div>
    </section>
  );
};
