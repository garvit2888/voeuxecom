import React, { useEffect, useState } from 'react';
import { isNewYearCelebrationActive } from '../utils/eoySale';

/**
 * SantaSleighFlyby (Updated post-Christmas to "2027 COMING SOON" Golden Comet Flyby)
 * Glides diagonally from bottom-left to top-right at constant linear speed (zero slowdown)
 * right after website load (~1.1s), then repeats every 5 minutes across mobile, tablet & desktop.
 * Strictly pointer-events-none so it never interrupts browsing or checkout.
 */
export const SantaSleighFlyby = ({ intervalMs = 5 * 60 * 1000, durationMs = 10000 }) => {
  const [flightKey, setFlightKey] = useState(0);
  const [isFlying, setIsFlying] = useState(false);

  useEffect(() => {
    if (!isNewYearCelebrationActive()) {
      setIsFlying(false);
      return;
    }

    let hideTimer;

    const triggerFlight = () => {
      if (!isNewYearCelebrationActive()) return;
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
      className="fixed inset-0 w-full h-full pointer-events-none z-[9997] overflow-hidden select-none"
    >
      <style>{`
        @keyframes newYearCometGlide {
          0% {
            transform: translate3d(-460px, 86vh, 0) rotate(-18deg);
          }
          100% {
            transform: translate3d(calc(100vw + 160px), -200px, 0) rotate(-18deg);
          }
        }
        @keyframes starPulse2027 {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(0.75); }
        }
        .voeux-2027-runner {
          animation: newYearCometGlide ${durationMs}ms linear forwards;
          will-change: transform;
        }
        .voeux-2027-sparkle {
          animation: starPulse2027 1s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
      `}</style>

      <div className="voeux-2027-runner inline-block w-[235px] sm:w-[320px] md:w-[370px] lg:w-[430px]">
        <svg
          viewBox="0 0 460 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto filter drop-shadow-[0_6px_22px_rgba(0,0,0,0.65)]"
        >
          <defs>
            <linearGradient id="gold2027Fill" x1="0" y1="20" x2="0" y2="85" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFDF0" />
              <stop offset="38%" stopColor="#FDE047" />
              <stop offset="75%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="cometTailGrad" x1="10" y1="56" x2="145" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FACC15" stopOpacity="0" />
              <stop offset="55%" stopColor="#FDE047" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FEF08A" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="badgeBg2027" x1="110" y1="22" x2="420" y2="88" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#090D16" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#1C1917" stopOpacity="0.92" />
            </linearGradient>
          </defs>

          {/* ===== GOLDEN COMET LIGHT STREAKS & STARDUST TRAIL ===== */}
          <path d="M8 56 L124 56" stroke="url(#cometTailGrad)" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M28 44 L118 44" stroke="url(#cometTailGrad)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M22 68 L118 68" stroke="url(#cometTailGrad)" strokeWidth="1.8" strokeLinecap="round" />

          <g className="voeux-2027-sparkle">
            <circle cx="24" cy="56" r="2.2" fill="#FEF08A" />
            <circle cx="52" cy="40" r="1.8" fill="#FDE047" />
            <circle cx="64" cy="72" r="2.4" fill="#FACC15" />
            <circle cx="88" cy="50" r="1.6" fill="#FFFFFF" />
            <path d="M42 58 L44 63 L49 65 L44 67 L42 72 L40 67 L35 65 L40 63 Z" fill="#FDE047" />
            <path d="M92 32 L93.6 36 L97.6 37.6 L93.6 39.2 L92 43.2 L90.4 39.2 L86.4 37.6 L90.4 36 Z" fill="#FEF08A" />
          </g>

          {/* ===== SLEEK OBSIDIAN & 24K GOLD AERODYNAMIC CAPSULE (Readable on Dark & Light Pages) ===== */}
          <rect
            x="112"
            y="24"
            width="308"
            height="62"
            rx="31"
            fill="url(#badgeBg2027)"
            stroke="url(#gold2027Fill)"
            strokeWidth="2"
          />

          {/* Bold Golden "2027" */}
          <text
            x="136"
            y="66"
            fill="url(#gold2027Fill)"
            fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
            fontSize="34"
            fontWeight="900"
            letterSpacing="1.5"
          >
            2027
          </text>

          {/* Subtle Golden Vertical Divider */}
          <line x1="242" y1="38" x2="242" y2="72" stroke="#FACC15" strokeOpacity="0.45" strokeWidth="1.5" />

          {/* Refined Tracked "COMING SOON" */}
          <text
            x="256"
            y="52"
            fill="#FEF08A"
            fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
            fontSize="11"
            fontWeight="800"
            letterSpacing="3.2"
          >
            COMING
          </text>
          <text
            x="256"
            y="69"
            fill="#FFFFFF"
            fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
            fontSize="13"
            fontWeight="900"
            letterSpacing="4"
          >
            SOON
          </text>

          {/* Leading Golden Shooting Star Tip */}
          <g className="voeux-2027-sparkle">
            <path
              d="M432 39 L435.5 50.5 L447 54 L435.5 57.5 L432 69 L428.5 57.5 L417 54 L428.5 50.5 Z"
              fill="#FDE047"
            />
            <circle cx="432" cy="54" r="3" fill="#FFFFFF" />
          </g>
        </svg>
      </div>
    </div>
  );
};
