import React, { useEffect, useState } from 'react';

/**
 * SantaSleighFlyby
 * Animated Santa Claus in a gift-filled sleigh pulled by galloping reindeer
 * (with glowing Rudolph nose & golden stardust trail) gliding left-to-right
 * across the top of the website on initial load, then repeating every 5 minutes.
 * Strictly pointer-events-none so it never interrupts browsing or checkout.
 */
export const SantaSleighFlyby = ({ intervalMs = 5 * 60 * 1000, durationMs = 10000 }) => {
  const [flightKey, setFlightKey] = useState(0);
  const [isFlying, setIsFlying] = useState(false);

  useEffect(() => {
    let hideTimer;

    const triggerFlight = () => {
      setFlightKey((k) => k + 1);
      setIsFlying(true);
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        setIsFlying(false);
      }, durationMs + 300);
    };

    // First flyby right after initial splash screen clears (~1.1s)
    const initialTimer = setTimeout(triggerFlight, 1100);

    // Repeat every 5 minutes (300,000 ms)
    const repeatInterval = setInterval(triggerFlight, intervalMs);

    return () => {
      clearTimeout(initialTimer);
      clearTimeout(hideTimer);
      clearInterval(repeatInterval);
    };
  }, [intervalMs, durationMs]);

  if (!isFlying) return null;

  return (
    <div
      key={flightKey}
      aria-hidden="true"
      className="fixed top-[36px] sm:top-[42px] lg:top-[100px] left-0 w-full h-28 sm:h-36 lg:h-44 pointer-events-none z-[9997] overflow-hidden select-none"
    >
      <style>{`
        @keyframes santaGlideAcross {
          0% {
            transform: translate3d(-440px, 18px, 0) rotate(-2deg);
            opacity: 0;
          }
          6% {
            opacity: 1;
          }
          28% {
            transform: translate3d(26vw, -6px, 0) rotate(1.5deg);
          }
          55% {
            transform: translate3d(55vw, 14px, 0) rotate(-1.5deg);
          }
          82% {
            transform: translate3d(84vw, -8px, 0) rotate(1deg);
          }
          95% {
            opacity: 1;
          }
          100% {
            transform: translate3d(calc(100vw + 120px), 6px, 0) rotate(-1deg);
            opacity: 0;
          }
        }
        @keyframes reindeerGallop {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-4px) rotate(-3deg); }
        }
        @keyframes rudolphGlow {
          0%, 100% { opacity: 1; filter: drop-shadow(0 0 6px #EF4444); }
          50% { opacity: 0.45; filter: drop-shadow(0 0 2px #EF4444); }
        }
        @keyframes stardustTwinkle {
          0%, 100% { opacity: 0.9; transform: scale(1); }
          50% { opacity: 0.25; transform: scale(0.7); }
        }
        .santa-sleigh-runner {
          animation: santaGlideAcross ${durationMs}ms linear forwards;
          will-change: transform, opacity;
        }
        .reindeer-bob-1 {
          animation: reindeerGallop 0.55s ease-in-out infinite;
          transform-origin: center;
        }
        .reindeer-bob-2 {
          animation: reindeerGallop 0.55s ease-in-out 0.25s infinite;
          transform-origin: center;
        }
        .rudolph-nose {
          animation: rudolphGlow 0.9s ease-in-out infinite;
        }
        .stardust-sparkle {
          animation: stardustTwinkle 1.1s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
      `}</style>

      <div className="santa-sleigh-runner inline-block w-[210px] sm:w-[300px] md:w-[340px] lg:w-[400px]">
        <svg
          viewBox="0 0 420 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto filter drop-shadow-[0_6px_18px_rgba(250,204,21,0.35)]"
        >
          {/* ===== GOLDEN STARDUST TRAIL ===== */}
          <g className="stardust-sparkle">
            <circle cx="14" cy="84" r="2.2" fill="#FEF08A" />
            <circle cx="30" cy="76" r="1.6" fill="#FDE047" />
            <circle cx="44" cy="88" r="2.5" fill="#FACC15" />
            <circle cx="22" cy="94" r="1.4" fill="#FFFFFF" />
            <circle cx="58" cy="80" r="1.8" fill="#FEF9C3" />
            <path d="M36 68 L37.5 72 L41.5 73.5 L37.5 75 L36 79 L34.5 75 L30.5 73.5 L34.5 72 Z" fill="#FDE047" />
          </g>

          {/* ===== WRAPPED GIFTS STACKED IN BACK OF SLEIGH ===== */}
          {/* Gift 1: Emerald Green with Gold Ribbon */}
          <rect x="66" y="42" width="22" height="22" rx="2" fill="#16A34A" stroke="#065F46" strokeWidth="1" />
          <rect x="75" y="42" width="4" height="22" fill="#FACC15" />
          <rect x="66" y="51" width="22" height="4" fill="#FACC15" />
          {/* Gift 2: Royal Blue with Silver Ribbon */}
          <rect x="83" y="34" width="18" height="22" rx="2" fill="#2563EB" stroke="#1E40AF" strokeWidth="1" />
          <rect x="90" y="34" width="3.5" height="22" fill="#E0F2FE" />
          <rect x="83" y="43" width="18" height="3.5" fill="#E0F2FE" />
          {/* Gift 3: Gold Box with Crimson Ribbon */}
          <rect x="74" y="28" width="16" height="16" rx="2" fill="#F59E0B" stroke="#B45309" strokeWidth="1" />
          <rect x="80.5" y="28" width="3" height="16" fill="#DC2626" />
          <rect x="74" y="34.5" width="16" height="3" fill="#DC2626" />
          {/* Gift Sack */}
          <ellipse cx="97" cy="54" rx="14" ry="15" fill="#92400E" />

          {/* ===== SANTA CLAUS ===== */}
          {/* Santa Torso (Red Coat + White Trim) */}
          <path d="M108 66 C108 46, 134 46, 136 66 Z" fill="#DC2626" />
          <rect x="111" y="57" width="23" height="4" fill="#111827" />
          <rect x="120" y="56.5" width="5" height="5" rx="0.8" fill="#FACC15" />
          {/* Waving Arm */}
          <path d="M130 53 L144 42" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
          <circle cx="145" cy="41" r="3.5" fill="#FFFFFF" />
          {/* Santa Head & Beard */}
          <circle cx="123" cy="39" r="8.5" fill="#FDE68A" />
          <path d="M115 40 C115 51, 133 51, 133 40 C129 44, 119 44, 115 40 Z" fill="#FFFFFF" />
          <circle cx="126.5" cy="37.5" r="1.2" fill="#1F2937" />
          {/* Santa Hat */}
          <path d="M114 35 C117 22, 131 23, 133 34 Z" fill="#DC2626" />
          <rect x="113" y="32.5" width="21" height="4" rx="2" fill="#FFFFFF" />
          <circle cx="113" cy="24" r="3.2" fill="#FFFFFF" />

          {/* ===== ORNATE RED & GOLD SLEIGH ===== */}
          {/* Sleigh Body */}
          <path
            d="M58 58 L70 82 L148 82 C160 82, 168 72, 168 60 C162 60, 158 66, 150 66 L104 66 C94 66, 84 56, 58 58 Z"
            fill="#B91C1C"
            stroke="#FACC15"
            strokeWidth="2"
          />
          {/* Decorative Gold Trim Scroll */}
          <path d="M72 74 C96 74, 126 78, 156 71" stroke="#FDE047" strokeWidth="1.8" strokeLinecap="round" />
          {/* Sleigh Runners */}
          <path
            d="M54 94 L164 94 C174 94, 182 88, 184 78"
            stroke="#FACC15"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          <line x1="84" y1="82" x2="80" y2="94" stroke="#FACC15" strokeWidth="2.5" />
          <line x1="138" y1="82" x2="142" y2="94" stroke="#FACC15" strokeWidth="2.5" />

          {/* ===== GOLDEN REINS CONNECTING SLEIGH TO REINDEER ===== */}
          <path d="M142 54 Q195 72 246 62" stroke="#FDE047" strokeWidth="1.3" strokeOpacity="0.85" fill="none" />
          <path d="M164 68 Q230 76 340 58" stroke="#FDE047" strokeWidth="1.3" strokeOpacity="0.85" fill="none" />

          {/* ===== REINDEER 2 (BACK) ===== */}
          <g className="reindeer-bob-2">
            {/* Body */}
            <ellipse cx="248" cy="64" rx="22" ry="10.5" fill="#92400E" />
            {/* Neck & Head */}
            <path d="M264 59 L276 42 L288 45 L286 52 L273 56 Z" fill="#92400E" />
            {/* Red Collar + Gold Bell */}
            <line x1="264" y1="54" x2="274" y2="60" stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="272" cy="61" r="2.2" fill="#FACC15" />
            {/* Antlers */}
            <path d="M277 42 L274 28 M274 34 L268 30 M274 31 L279 26" stroke="#D6D3D1" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M281 42 L285 28 M284 34 L290 31" stroke="#D6D3D1" strokeWidth="1.8" strokeLinecap="round" />
            {/* Tail */}
            <path d="M226 60 L220 55" stroke="#FEF3C7" strokeWidth="3" strokeLinecap="round" />
            {/* Galloping Legs */}
            <path d="M234 72 L222 88" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M242 73 L236 90" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M260 72 L274 86" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M266 70 L282 80" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
          </g>

          {/* ===== REINDEER 1 (LEAD — RUDOLPH WITH GLOWING RED NOSE) ===== */}
          <g className="reindeer-bob-1">
            {/* Body */}
            <ellipse cx="342" cy="58" rx="23" ry="11" fill="#A16207" />
            {/* Neck & Head */}
            <path d="M359 53 L372 35 L386 39 L384 46 L369 50 Z" fill="#A16207" />
            {/* Red Harness + Gold Bell */}
            <line x1="359" y1="48" x2="369" y2="54" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="367" cy="55" r="2.4" fill="#FACC15" />
            {/* Antlers */}
            <path d="M373 36 L370 20 M370 27 L363 23 M370 24 L375 18" stroke="#E7E5E4" strokeWidth="2" strokeLinecap="round" />
            <path d="M378 36 L383 21 M381 27 L388 24" stroke="#E7E5E4" strokeWidth="2" strokeLinecap="round" />
            {/* Eye */}
            <circle cx="378" cy="40" r="1.3" fill="#111827" />
            {/* Glowing Red Rudolph Nose */}
            <circle cx="387" cy="42.5" r="3.4" fill="#EF4444" className="rudolph-nose" />
            {/* Tail */}
            <path d="M319 54 L313 49" stroke="#FEF3C7" strokeWidth="3" strokeLinecap="round" />
            {/* Galloping Legs */}
            <path d="M328 66 L314 82" stroke="#854D0E" strokeWidth="3.4" strokeLinecap="round" />
            <path d="M336 67 L328 84" stroke="#854D0E" strokeWidth="3.4" strokeLinecap="round" />
            <path d="M354 66 L370 80" stroke="#854D0E" strokeWidth="3.4" strokeLinecap="round" />
            <path d="M361 63 L378 73" stroke="#854D0E" strokeWidth="3.4" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
};

