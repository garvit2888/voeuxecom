import React, { useState, useEffect } from 'react';
import { EOY_SALE_CONFIG, isEoySaleActive } from '../utils/eoySale';
import { Clock } from 'lucide-react';

/**
 * EoyCountdownTimer
 * Follows the exact VOEUX Diwali Countdown clock-tile aesthetic,
 * counting down live to New Year's Midnight (Jan 1, 2027 00:00:00 IST)
 * across mobile, tablet/iPad, and desktop.
 */
export const EoyCountdownTimer = ({ onExpire }) => {
  const targetDate = EOY_SALE_CONFIG.endDateMs;
  const [timeLeft, setTimeLeft] = useState(() => targetDate - Date.now());
  const [active, setActive] = useState(() => isEoySaleActive());

  useEffect(() => {
    const update = () => {
      const remaining = targetDate - Date.now();
      setTimeLeft(remaining);
      const stillActive = isEoySaleActive() && remaining > 0;
      setActive(stillActive);
      if (!stillActive && onExpire) {
        onExpire();
      }
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetDate, onExpire]);

  if (!active || timeLeft <= 0) {
    return null;
  }

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  return (
    <div className="flex flex-col items-center justify-center w-full select-none">
      {/* Header */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-2 sm:mb-3 text-center">
        <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-400 animate-pulse" />
        <span className="text-[10px] sm:text-xs md:text-sm font-black tracking-[0.22em] text-slate-200 uppercase">
          SALE ENDS AT NEW YEAR IN
        </span>
      </div>

      {/* Countdown Clock Tiles (Days : Hours : Mins : Secs) */}
      <div className="flex justify-center items-center gap-1.5 sm:gap-3 md:gap-4 text-xl sm:text-3xl md:text-4xl font-black font-mono">
        {/* Days */}
        <div className="flex flex-col items-center bg-slate-900/95 rounded-xl sm:rounded-2xl px-2.5 sm:px-4 md:px-6 py-2 sm:py-3 shadow-2xl border border-red-500/45 min-w-[56px] sm:min-w-[80px] md:min-w-[96px]">
          <span className="text-white">{String(days).padStart(2, '0')}</span>
          <span className="text-[8px] sm:text-[10px] md:text-xs uppercase font-bold tracking-widest mt-0.5 text-slate-400">
            Days
          </span>
        </div>

        <span className="text-red-400 font-bold animate-pulse text-base sm:text-2xl">:</span>

        {/* Hours */}
        <div className="flex flex-col items-center bg-slate-900/95 rounded-xl sm:rounded-2xl px-2.5 sm:px-4 md:px-6 py-2 sm:py-3 shadow-2xl border border-red-500/45 min-w-[56px] sm:min-w-[80px] md:min-w-[96px]">
          <span className="text-white">{String(hours).padStart(2, '0')}</span>
          <span className="text-[8px] sm:text-[10px] md:text-xs uppercase font-bold tracking-widest mt-0.5 text-slate-400">
            Hours
          </span>
        </div>

        <span className="text-red-400 font-bold animate-pulse text-base sm:text-2xl">:</span>

        {/* Minutes */}
        <div className="flex flex-col items-center bg-slate-900/95 rounded-xl sm:rounded-2xl px-2.5 sm:px-4 md:px-6 py-2 sm:py-3 shadow-2xl border border-red-500/45 min-w-[56px] sm:min-w-[80px] md:min-w-[96px]">
          <span className="text-white">{String(minutes).padStart(2, '0')}</span>
          <span className="text-[8px] sm:text-[10px] md:text-xs uppercase font-bold tracking-widest mt-0.5 text-slate-400">
            Mins
          </span>
        </div>

        <span className="text-red-400 font-bold animate-pulse text-base sm:text-2xl">:</span>

        {/* Seconds */}
        <div className="flex flex-col items-center bg-slate-900/95 rounded-xl sm:rounded-2xl px-2.5 sm:px-4 md:px-6 py-2 sm:py-3 shadow-2xl border border-red-500/45 min-w-[56px] sm:min-w-[80px] md:min-w-[96px]">
          <span className="text-red-300">{String(seconds).padStart(2, '0')}</span>
          <span className="text-[8px] sm:text-[10px] md:text-xs uppercase font-bold tracking-widest mt-0.5 text-slate-400">
            Secs
          </span>
        </div>
      </div>
    </div>
  );
};
