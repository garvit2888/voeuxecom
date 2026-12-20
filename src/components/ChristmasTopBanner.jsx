import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { ChevronDown, Copy, Check, ArrowRight } from 'lucide-react';
import { EoyCountdownTimer } from './EoyCountdownTimer';
import { isEoySaleActive } from '../utils/eoySale';

/**
 * Festive Christmas Tree SVG with glowing star topper & staggered blinking fairy lights
 */
const ChristmasTreeIcon = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="xmasTreeGrad" x1="60" y1="20" x2="60" y2="128" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#16A34A" />
        <stop offset="55%" stopColor="#15803D" />
        <stop offset="100%" stopColor="#064E3B" />
      </linearGradient>
      <radialGradient id="xmasStarGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FEF08A" stopOpacity="1" />
        <stop offset="60%" stopColor="#FACC15" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Subtle glow behind top star */}
    <circle cx="60" cy="17" r="14" fill="url(#xmasStarGlow)" className="xmas-blink-a" />

    {/* Glowing Star Topper */}
    <path
      d="M60 4 L63.4 12.2 L72.3 13 L65.5 18.8 L67.6 27.5 L60 22.8 L52.4 27.5 L54.5 18.8 L47.7 13 L56.6 12.2 Z"
      fill="#FDE047"
      stroke="#FEF9C3"
      strokeWidth="0.9"
    />

    {/* Layered Pine Tiers */}
    <path d="M60 22 L38 56 L82 56 Z" fill="url(#xmasTreeGrad)" stroke="#22C55E" strokeOpacity="0.35" strokeWidth="1" />
    <path d="M60 42 L28 88 L92 88 Z" fill="url(#xmasTreeGrad)" stroke="#22C55E" strokeOpacity="0.35" strokeWidth="1" />
    <path d="M60 66 L18 122 L102 122 Z" fill="url(#xmasTreeGrad)" stroke="#22C55E" strokeOpacity="0.35" strokeWidth="1" />

    {/* Subtle Garland Sweeps */}
    <path d="M43 52 Q60 60 77 52" stroke="#FDE68A" strokeOpacity="0.4" strokeWidth="1.2" fill="none" />
    <path d="M33 83 Q60 94 87 83" stroke="#FDE68A" strokeOpacity="0.4" strokeWidth="1.2" fill="none" />
    <path d="M24 115 Q60 127 96 115" stroke="#FDE68A" strokeOpacity="0.4" strokeWidth="1.2" fill="none" />

    {/* Tree Trunk */}
    <rect x="52" y="122" width="16" height="20" rx="2" fill="#78350F" stroke="#92400E" strokeWidth="1" />

    {/* Blinking Fairy Lights — Group A (Crimson Red) */}
    <g className="xmas-blink-a">
      <circle cx="53" cy="44" r="3.1" fill="#EF4444" />
      <circle cx="72" cy="70" r="3.4" fill="#EF4444" />
      <circle cx="42" cy="102" r="3.6" fill="#EF4444" />
      <circle cx="82" cy="112" r="3.4" fill="#EF4444" />
    </g>

    {/* Blinking Fairy Lights — Group B (Warm Gold) */}
    <g className="xmas-blink-b">
      <circle cx="67" cy="48" r="3.1" fill="#FACC15" />
      <circle cx="47" cy="74" r="3.4" fill="#FACC15" />
      <circle cx="62" cy="96" r="3.6" fill="#FACC15" />
      <circle cx="31" cy="114" r="3.4" fill="#FACC15" />
    </g>

    {/* Blinking Fairy Lights — Group C (Icy Blue / White) */}
    <g className="xmas-blink-c">
      <circle cx="60" cy="62" r="3.2" fill="#7DD3FC" />
      <circle cx="80" cy="84" r="3.3" fill="#FFFFFF" />
      <circle cx="52" cy="112" r="3.5" fill="#7DD3FC" />
      <circle cx="74" cy="102" r="3.2" fill="#FFFFFF" />
    </g>
  </svg>
);

/**
 * Full-Screen VOEUX® Christmas End of Year Sale Banner
 * Follows the exact full-viewport luxury black aesthetic used during Diwali,
 * flanked by Christmas trees with blinking fairy lights, copyable VOEUXEOY10 code,
 * and mobile-safe scroll CTA.
 */
export const ChristmasTopBanner = () => {
  const { setActivePage, addToast } = useShop();
  const [copied, setCopied] = useState(false);
  const [saleActive, setSaleActive] = useState(() => isEoySaleActive());

  useEffect(() => {
    const check = () => setSaleActive(isEoySaleActive());
    const interval = setInterval(check, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!saleActive) return null;

  const handleCopyCode = () => {
    try {
      navigator.clipboard?.writeText('VOEUXEOY10');
    } catch (e) {}
    setCopied(true);
    addToast('Code VOEUXEOY10 copied! Apply at checkout for 10% OFF across Android Players, Audio & Combo Bundles.', 'success');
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
    <section className="relative w-full min-h-[calc(100dvh-30px)] lg:min-h-[calc(100dvh-92px)] bg-black text-white flex flex-col justify-between items-center px-3 sm:px-6 md:px-10 pt-10 sm:pt-12 lg:pt-8 pb-2 overflow-hidden select-none">
      <style>{`
        @keyframes xmasTwinkleA {
          0%, 100% { opacity: 1; filter: drop-shadow(0 0 6px rgba(239, 68, 68, 0.95)); }
          50% { opacity: 0.25; filter: none; }
        }
        @keyframes xmasTwinkleB {
          0%, 100% { opacity: 0.25; filter: none; }
          50% { opacity: 1; filter: drop-shadow(0 0 7px rgba(250, 204, 21, 0.95)); }
        }
        @keyframes xmasTwinkleC {
          0%, 100% { opacity: 0.85; filter: drop-shadow(0 0 6px rgba(125, 211, 252, 0.95)); }
          35% { opacity: 0.2; filter: none; }
          70% { opacity: 1; filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.95)); }
        }
        .xmas-blink-a { animation: xmasTwinkleA 1.4s ease-in-out infinite; }
        .xmas-blink-b { animation: xmasTwinkleB 1.7s ease-in-out infinite; }
        .xmas-blink-c { animation: xmasTwinkleC 2.1s ease-in-out infinite; }
      `}</style>

      {/* Subtle Luxury Festive Winter + Crimson Ambient Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/25 via-slate-950/60 to-black pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[88vw] sm:w-[70vw] h-[52vh] bg-sky-300/10 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none" />

      {/* Main Centered Editorial Content */}
      <div className="container mx-auto px-3 sm:px-6 relative z-10 flex-1 flex flex-col items-center justify-center gap-6 sm:gap-8 lg:gap-10 my-auto w-full max-w-6xl">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-3 text-[10px] sm:text-xs uppercase tracking-[0.32em] text-red-400 font-semibold">
          <span className="w-6 h-[1px] bg-red-500/70" />
          <span>VOEUX® &bull; END OF YEAR SALE</span>
          <span className="w-6 h-[1px] bg-red-500/70" />
        </div>

        {/* Massive iPhone-Wallpaper Scale Headline on Mobile/Tablet + Flanking Blinking Christmas Trees */}
        <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-5 sm:gap-7 lg:gap-10 px-1 sm:px-2">
          {/* Left Tree (Desktop) */}
          <div className="hidden lg:flex shrink-0 items-center justify-center filter drop-shadow-[0_0_22px_rgba(34,197,94,0.35)]">
            <ChristmasTreeIcon className="w-36 h-44" />
          </div>

          <h1 className="w-full lg:flex-1 text-center text-[19vw] sm:text-[14vw] md:text-[12.5vw] lg:text-7xl xl:text-8xl font-black tracking-[-0.04em] lg:tracking-tight uppercase bg-clip-text text-transparent bg-gradient-to-b from-white via-slate-100 to-sky-200 drop-shadow-[0_8px_45px_rgba(220,38,38,0.45)] leading-[0.86] lg:leading-[1.05] transform scale-y-[1.35] sm:scale-y-[1.25] lg:scale-y-100 origin-center my-8 sm:my-10 lg:my-0">
            <span className="block lg:inline">VOEUX </span>
            <span className="block lg:inline">END OF </span>
            <span className="block lg:inline">YEAR </span>
            <span className="block lg:inline">SALE</span>
          </h1>

          {/* Right Tree (Desktop) */}
          <div className="hidden lg:flex shrink-0 items-center justify-center filter drop-shadow-[0_0_22px_rgba(34,197,94,0.35)]">
            <ChristmasTreeIcon className="w-36 h-44" />
          </div>

          {/* Twin Blinking Christmas Trees Row (Mobile & Tablet — keeps headline massive edge-to-edge) */}
          <div className="flex lg:hidden items-center justify-center gap-10 sm:gap-14 pt-1">
            <div className="filter drop-shadow-[0_0_20px_rgba(34,197,94,0.4)]">
              <ChristmasTreeIcon className="w-16 h-20 sm:w-24 sm:h-28" />
            </div>
            <div className="filter drop-shadow-[0_0_20px_rgba(34,197,94,0.4)]">
              <ChristmasTreeIcon className="w-16 h-20 sm:w-24 sm:h-28" />
            </div>
          </div>
        </div>

        {/* Live New Year Countdown Timer (Mobile, Tablet & Desktop) */}
        <div className="w-full max-w-md sm:max-w-xl flex flex-col items-center justify-center pt-1 sm:pt-2">
          <EoyCountdownTimer onExpire={() => setSaleActive(false)} />
        </div>

        {/* Copyable Code Pill + Shop CTA (Desktop Only — removed on Mobile & Tablet) */}
        <div className="hidden lg:flex flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center justify-center gap-3 px-6 py-3.5 border border-red-500/60 bg-red-950/40 hover:bg-red-900/50 text-white transition-all cursor-pointer"
          >
            <span className="text-[11px] uppercase tracking-[0.22em] text-red-200">CODE:</span>
            <span className="text-base font-black tracking-[0.2em] text-white">VOEUXEOY10</span>
            {copied ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4 text-red-300" />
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
      </div>

      {/* Scroll Down Indicator (Safely above mobile & tablet floating bottom capsule bar) */}
      <div className="relative z-10 pb-24 lg:pb-6 pt-2">
        <button
          type="button"
          onClick={scrollToContent}
          className="flex flex-col items-center gap-1.5 text-sky-200/80 hover:text-white transition-colors cursor-pointer group animate-bounce"
          aria-label="Scroll down to explore offers"
        >
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors">
            Explore Offers
          </span>
          <ChevronDown className="w-4 h-4 sm:w-6 sm:h-6 text-red-400" />
        </button>
      </div>
    </section>
  );
};
