import React, { useState, useEffect } from 'react';
import { EOY_SALE_CONFIG, getEoySalePhase } from '../utils/eoySale';
import { Clock } from 'lucide-react';

/**
 * EoyCountdownTimer
 * Live countdown for VOEUX® New Year's Eve Mega Sale across Mobile, Tablet & Desktop.
 * Counts down to New Year's Midnight (Jan 1, 2027 00:00:00 IST) and automatically
 * reverts all prices back to original the instant the countdown finishes.
 */
export const EoyCountdownTimer = ({ onExpire }) => {
  const computeSnapshot = () => {
    const phase = getEoySalePhase();
    if (phase !== 'live') {
      return { phase: 'ended', remaining: 0 };
    }
    return {
      phase: 'live',
      remaining: Math.max(0, EOY_SALE_CONFIG.endDateMs - Date.now()),
    };
  };

  const [snapshot, setSnapshot] = useState(computeSnapshot);

  useEffect(() => {
    const update = () => {
      const next = computeSnapshot();
      setSnapshot(next);
      if ((next.phase === 'ended' || next.remaining <= 0) && onExpire) {
        onExpire();
      }
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [onExpire]);

  if (snapshot.phase === 'ended' || snapshot.remaining <= 0) {
    return null;
  }

  const timeLeft = snapshot.remaining;
  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  return (
    <div className="flex flex-col items-center justify-center w-full select-none">
      {/* Header */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-2 sm:mb-3 text-center px-2">
        <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 animate-pulse shrink-0" />
        <span className="text-[9.5px] sm:text-xs md:text-sm font-black tracking-[0.15em] sm:tracking-[0.22em] text-amber-100 uppercase">
          NEW YEAR&apos;S EVE MEGA SALE ENDS IN
        </span>
      </div>

      {/* Countdown Clock Tiles (Days : Hours : Mins : Secs) */}
      <div className="flex justify-center items-center gap-1.5 sm:gap-3 md:gap-4 text-lg sm:text-3xl md:text-4xl font-black font-mono">
        {/* Days */}
        <div className="flex flex-col items-center bg-slate-900/95 rounded-xl sm:rounded-2xl px-2.5 sm:px-4 md:px-6 py-1.5 sm:py-3 shadow-2xl border border-amber-400/45 min-w-[52px] sm:min-w-[80px] md:min-w-[96px]">
          <span className="text-white">{String(days).padStart(2, '0')}</span>
          <span className="text-[8px] sm:text-[10px] md:text-xs uppercase font-bold tracking-widest mt-0.5 text-slate-400">
            Days
          </span>
        </div>

        <span className="text-amber-400 font-bold animate-pulse text-base sm:text-2xl">:</span>

        {/* Hours */}
        <div className="flex flex-col items-center bg-slate-900/95 rounded-xl sm:rounded-2xl px-2.5 sm:px-4 md:px-6 py-1.5 sm:py-3 shadow-2xl border border-amber-400/45 min-w-[52px] sm:min-w-[80px] md:min-w-[96px]">
          <span className="text-white">{String(hours).padStart(2, '0')}</span>
          <span className="text-[8px] sm:text-[10px] md:text-xs uppercase font-bold tracking-widest mt-0.5 text-slate-400">
            Hours
          </span>
        </div>

        <span className="text-amber-400 font-bold animate-pulse text-base sm:text-2xl">:</span>

        {/* Minutes */}
        <div className="flex flex-col items-center bg-slate-900/95 rounded-xl sm:rounded-2xl px-2.5 sm:px-4 md:px-6 py-1.5 sm:py-3 shadow-2xl border border-amber-400/45 min-w-[52px] sm:min-w-[80px] md:min-w-[96px]">
          <span className="text-white">{String(minutes).padStart(2, '0')}</span>
          <span className="text-[8px] sm:text-[10px] md:text-xs uppercase font-bold tracking-widest mt-0.5 text-slate-400">
            Mins
          </span>
        </div>

        <span className="text-amber-400 font-bold animate-pulse text-base sm:text-2xl">:</span>

        {/* Seconds */}
        <div className="flex flex-col items-center bg-slate-900/95 rounded-xl sm:rounded-2xl px-2.5 sm:px-4 md:px-6 py-1.5 sm:py-3 shadow-2xl border border-amber-400/45 min-w-[52px] sm:min-w-[80px] md:min-w-[96px]">
          <span className="text-amber-300">{String(seconds).padStart(2, '0')}</span>
          <span className="text-[8px] sm:text-[10px] md:text-xs uppercase font-bold tracking-widest mt-0.5 text-slate-400">
            Secs
          </span>
        </div>
      </div>
    </div>
  );
};
