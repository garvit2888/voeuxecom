import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { ChevronDown, Copy, Check, ArrowRight } from 'lucide-react';
import { EoyCountdownTimer } from './EoyCountdownTimer';
import { getActiveEoyOffer } from '../utils/eoySale';

/**
 * Full-Screen VOEUX® End of Year Sale Banner (Desktop, Tablet & Mobile)
 * - Desktop: Flanked by golden "20" on the left and "26" on the right.
 * - Mobile & Tablet: Massive iPhone-wallpaper scale headline + full golden "2026" display,
 *   proportionally tuned so the headline, "2026", countdown, active code note & scroll CTA
 *   fit cleanly on mobile screens.
 * - Live Two-Phase Schedule:
 *   * Till 12:00 AM Midnight Tonight: 10% OFF live (VOEUXEOY10) + countdown to 28th Dec 15% OFF (VOEUXEOY15).
 *   * 28th December (All Day): 15% OFF live (VOEUXEOY15) + countdown to end of 28th Dec.
 */
export const ChristmasTopBanner = () => {
  const { setActivePage, addToast } = useShop();
  const [copied, setCopied] = useState(false);
  const [offer, setOffer] = useState(() => getActiveEoyOffer());

  useEffect(() => {
    const check = () => setOffer(getActiveEoyOffer());
    const interval = setInterval(check, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!offer.active) return null;

  const isPreMidnight10 = offer.phase === 'eoy10';
  const activeCode = offer.code; // 'VOEUXEOY10' till midnight -> 'VOEUXEOY15' at 12:00 AM

  const handleCopyCode = () => {
    try {
      navigator.clipboard?.writeText(activeCode);
    } catch (e) {}
    setCopied(true);
    addToast(
      isPreMidnight10
        ? 'Code VOEUXEOY10 copied (10% OFF valid till 12 AM Midnight)! At 12 AM, use VOEUXEOY15 for 15% OFF.'
        : 'Code VOEUXEOY15 copied! Apply at checkout today (28th Dec) for 15% OFF.',
      'success'
    );
    setTimeout(() => setCopied(false), 2500);
  };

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
      <div className="container mx-auto px-2 sm:px-6 relative z-10 flex-1 flex flex-col items-center justify-center gap-4 sm:gap-7 lg:gap-9 my-auto w-full max-w-7xl">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 sm:gap-3 text-[9.5px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-amber-300 font-semibold text-center">
          <span className="w-4 sm:w-7 h-[1px] bg-amber-400/75 shrink-0" />
          <span>
            {isPreMidnight10
              ? 'VOEUX® • 10% OFF TILL 12 AM • 15% OFF ON 28TH DEC'
              : 'VOEUX® • 28TH DEC SALE LIVE • 15% OFF'}
          </span>
          <span className="w-4 sm:w-7 h-[1px] bg-amber-400/75 shrink-0" />
        </div>

        {/* Massive Headline + Desktop Golden "20" | "26" Split & Mobile/Tablet Full Golden "2026" */}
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

          <h1 className="w-full lg:flex-1 text-center text-[16.5vw] sm:text-[13.5vw] md:text-[12vw] lg:text-6xl xl:text-8xl font-black tracking-[-0.04em] lg:tracking-tight uppercase bg-clip-text text-transparent bg-gradient-to-b from-white via-amber-50 to-amber-200/90 drop-shadow-[0_8px_45px_rgba(245,158,11,0.35)] leading-[0.86] lg:leading-[1.05] transform scale-y-[1.22] sm:scale-y-[1.2] lg:scale-y-100 origin-center my-3 sm:my-6 lg:my-0">
            <span className="block lg:inline">VOEUX </span>
            <span className="block lg:inline">END OF </span>
            <span className="block lg:inline">YEAR </span>
            <span className="block lg:inline">SALE</span>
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
          <div className="flex lg:hidden items-center justify-center pt-0.5">
            <span className="voeux-gold-year text-5xl sm:text-7xl md:text-8xl font-black tracking-[0.14em] leading-none">
              2026
            </span>
          </div>
        </div>

        {/* Live Countdown Timer + Subtle Mobile Active Offer Strip (Mobile, Tablet & Desktop) */}
        <div className="w-full max-w-md sm:max-w-xl flex flex-col items-center justify-center gap-2.5 pt-0.5 sm:pt-1">
          <EoyCountdownTimer onExpire={() => setOffer(getActiveEoyOffer())} />

          {/* Clean Unboxed Active Promo Code Line for Mobile & Tablet */}
          <p className="lg:hidden text-[10px] sm:text-xs text-center tracking-[0.14em] uppercase text-slate-300 font-medium px-2 leading-relaxed">
            {isPreMidnight10 ? (
              <>
                Till 12 AM: <span className="text-amber-300 font-extrabold">VOEUXEOY10</span> (10% OFF) &bull; 28th Dec:{' '}
                <span className="text-white font-extrabold">VOEUXEOY15</span> (15% OFF)
              </>
            ) : (
              <>
                28th Dec Offer: Use Code <span className="text-amber-300 font-extrabold">VOEUXEOY15</span> for 15% OFF
              </>
            )}
          </p>
        </div>

        {/* Copyable Code Pill + Shop CTA (Desktop Only — no buttons on Mobile & Tablet) */}
        <div className="hidden lg:flex flex-col items-center justify-center gap-2.5">
          <div className="flex flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center justify-center gap-3 px-6 py-3.5 border border-amber-400/60 bg-amber-950/35 hover:bg-amber-900/45 text-white transition-all cursor-pointer"
            >
              <span className="text-[11px] uppercase tracking-[0.22em] text-amber-200">
                {isPreMidnight10 ? 'ACTIVE TILL 12 AM:' : '28TH DEC CODE:'}
              </span>
              <span className="text-base font-black tracking-[0.2em] text-amber-300">
                {activeCode}
              </span>
              {copied ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4 text-amber-300" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setActivePage('android-players')}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 border border-white bg-white text-black hover:bg-[#3B429F] hover:border-[#3B429F] hover:text-white text-xs uppercase tracking-[0.22em] font-semibold transition-all cursor-pointer"
            >
              <span>Shop Android Players</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {isPreMidnight10 && (
            <p className="text-[11px] tracking-[0.18em] uppercase text-slate-400">
              10% OFF live now with <span className="text-amber-300 font-bold">VOEUXEOY10</span> &bull; 15% OFF starts 12:00 AM Midnight (<span className="text-white font-bold">VOEUXEOY15</span>)
            </p>
          )}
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
