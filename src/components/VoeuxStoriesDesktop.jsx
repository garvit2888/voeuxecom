import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Pause,
  Play,
  BadgeCheck,
  ArrowUpRight,
} from 'lucide-react';

const VOEUX_STORIES = [
  {
    id: 'story-x80',
    productId: 'voeux-x80-dual-knob',
    title: 'X80 Diamond 10.1" Dual Knob',
    tag: 'Unboxing • 4GB + 64GB',
    videoSrc: '/videos/voeux_x80_dual_knob_unboxing.mp4',
    posterSrc: '/images/voeux_x80_stereo.jpg',
  },
  {
    id: 'story-ts7',
    productId: 'voeux-carbon-black-ts7-4-64',
    title: 'Carbon Black TS7 9" QLED',
    tag: 'Unboxing • AHD Camera Included',
    videoSrc: '/videos/voeux_ts7_9inch_unboxing.mp4',
    posterSrc: '/images/voeux_ts7_9inch_hero.jpg',
  },
  {
    id: 'story-single-knob',
    productId: 'voeux-single-knob-piano-4-64',
    title: 'Single Knob Piano Series',
    tag: 'Unboxing • Rotary Knob & Piano Keys',
    videoSrc: '/videos/voeux_single_knob_piano_unboxing.mp4',
    posterSrc: '/images/voeux_single_knob_piano_stereo.png',
  },
  {
    id: 'story-dual-knob-piano',
    productId: 'voeux-hyperdrive-lite-9',
    title: 'Dual Knob Piano 10.1" QLED',
    tag: 'Unboxing • Back in Stock',
    videoSrc: '/videos/voeux_dual_knob_piano_unboxing.mp4',
    posterSrc: '/images/voeux_dual_knob_piano_hero.jpg',
  },
];

/**
 * VoeuxStoriesDesktop
 * Desktop-only Instagram-Stories-style VOEUX® circle placed beside the Search icon
 * on the top navigation bar, opening a fullscreen Instagram Web Stories experience
 * with segmented progress bars, auto-advance, tap/arrow navigation, sound & pause controls,
 * side preview cards, and direct "View Product" CTA.
 */
export const VoeuxStoriesDesktop = ({ compactMobile = false }) => {
  const { setSelectedProductModal, productsList } = useShop();
  const catalog = productsList || PRODUCTS;

  const [isOpen, setIsOpen] = useState(false);
  const [storyIdx, setStoryIdx] = useState(0);
  const [progress, setProgress] = useState(0); // 0..100 for active segment
  const [isMuted, setIsMuted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [allSeen, setAllSeen] = useState(false);

  const videoRef = useRef(null);
  const rafRef = useRef(null);
  const holdStartRef = useRef(0);
  const touchGestureRef = useRef({
    startX: 0,
    startY: 0,
    startTime: 0,
    swiped: false,
  });

  const currentStory = VOEUX_STORIES[storyIdx] || VOEUX_STORIES[0];
  const currentProduct = catalog.find((p) => p.id === currentStory.productId);

  const closeStories = useCallback(() => {
    setIsOpen(false);
    setIsPaused(false);
    setProgress(0);
  }, []);

  const goNext = useCallback(() => {
    setProgress(0);
    setIsPaused(false);
    if (storyIdx + 1 < VOEUX_STORIES.length) {
      setStoryIdx((i) => i + 1);
    } else {
      setAllSeen(true);
      setIsOpen(false);
    }
  }, [storyIdx]);

  const goPrev = useCallback(() => {
    setProgress(0);
    setIsPaused(false);
    if (storyIdx > 0) {
      setStoryIdx((i) => i - 1);
    } else if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [storyIdx]);

  // Lock background scroll & enable keyboard navigation while open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') closeStories();
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === ' ') {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, closeStories, goNext, goPrev]);

  // Start playback when story opens or storyIdx changes
  useEffect(() => {
    if (!isOpen) return;
    const vid = videoRef.current;
    if (!vid) return;

    setProgress(0);
    vid.currentTime = 0;
    vid.muted = isMuted;

    const startPlay = async () => {
      try {
        await vid.play();
      } catch {
        // Fallback to muted playback if browser blocks unmuted start
        vid.muted = true;
        setIsMuted(true);
        vid.play().catch(() => {});
      }
    };
    startPlay();
  }, [isOpen, storyIdx]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync mute & pause toggles immediately
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !isOpen) return;
    vid.muted = isMuted;
  }, [isMuted, isOpen]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !isOpen) return;
    if (isPaused) {
      vid.pause();
    } else {
      vid.play().catch(() => {});
    }
  }, [isPaused, isOpen]);

  // Smooth 60fps segmented progress bar tracker
  useEffect(() => {
    if (!isOpen) return;
    const tick = () => {
      const vid = videoRef.current;
      if (vid && vid.duration && Number.isFinite(vid.duration) && vid.duration > 0) {
        setProgress(Math.min(100, (vid.currentTime / vid.duration) * 100));
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isOpen, storyIdx]);

  const openFromNavbar = () => {
    setStoryIdx(0);
    setProgress(0);
    setIsPaused(false);
    setIsOpen(true);
  };

  return (
    <>
      <style>{`
        @keyframes voeuxStoryRingSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .voeux-story-ring-gradient {
          background: conic-gradient(
            from 0deg,
            #F59E0B,
            #EF4444,
            #EC4899,
            #8B5CF6,
            #3B429F,
            #38BDF8,
            #F59E0B
          );
          animation: voeuxStoryRingSpin 5s linear infinite;
        }
      `}</style>

      {/* Instagram-Style VOEUX® Story Circle Button (Desktop Navbar OR Mobile Capsule Nav) */}
      <button
        type="button"
        onClick={openFromNavbar}
        title="Watch VOEUX® Unboxing Stories"
        aria-label="Watch VOEUX Unboxing Stories"
        className={`${
          compactMobile ? 'inline-flex lg:hidden' : 'hidden lg:inline-flex'
        } items-center justify-center group cursor-pointer relative focus:outline-none active:scale-95 transition-transform`}
      >
        <span
          className={`relative ${
            compactMobile ? 'w-7 h-7 p-[2px]' : 'w-9 h-9 p-[2.2px]'
          } rounded-full flex items-center justify-center overflow-hidden shadow-[0_0_14px_rgba(236,72,153,0.4)] group-hover:scale-105 transition-transform`}
        >
          {/* Animated Instagram-Style Multi-Hue Ring */}
          <span
            className={`absolute inset-0 rounded-full ${
              allSeen
                ? 'bg-gradient-to-tr from-slate-400 via-indigo-300 to-slate-300'
                : 'voeux-story-ring-gradient'
            }`}
          />
          {/* Inner Black Avatar Circle with VOEUX® Logo */}
          <span className="relative z-10 w-full h-full rounded-full bg-black border border-slate-950 flex items-center justify-center overflow-hidden px-0.5">
            <img
              src="/images/voeux_logo.png"
              alt="VOEUX Stories"
              className="w-full h-auto object-contain"
            />
          </span>
        </span>
      </button>

      {/* Fullscreen Instagram Stories Overlay (Mobile, Tablet & Desktop) */}
      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            onClick={closeStories}
            className="flex fixed inset-0 z-[200] bg-black sm:bg-black/95 backdrop-blur-md items-center justify-center select-none animate-in fade-in duration-200"
          >
            {/* Desktop Top-Left VOEUX Brand Mark & Top-Right Close Button */}
            <div className="hidden lg:flex absolute top-6 left-8 z-30 items-center gap-2.5 pointer-events-none">
              <img
                src="/images/voeux_logo.png"
                alt="VOEUX®"
                className="h-7 w-auto object-contain opacity-95"
              />
              <span className="text-[11px] uppercase tracking-[0.26em] text-white/55 font-semibold">
                Stories
              </span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeStories();
              }}
              aria-label="Close VOEUX Stories"
              className="hidden lg:flex absolute top-6 right-8 z-30 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Responsive Story Stage: Fullscreen on Mobile, Centered Card on Tablet, 3-Panel on Desktop */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full sm:w-auto h-full sm:h-auto flex items-center justify-center gap-7 xl:gap-10"
            >
              {/* Left Dimmed Previous Story Preview Card (Desktop Only) */}
              <div className="hidden lg:flex w-[175px] xl:w-[200px] justify-end">
                {storyIdx > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setProgress(0);
                      setIsPaused(false);
                      setStoryIdx(storyIdx - 1);
                    }}
                    className="group relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-slate-900 opacity-45 hover:opacity-75 scale-95 hover:scale-[0.98] transition-all cursor-pointer shadow-2xl border border-white/10"
                  >
                    <img
                      src={VOEUX_STORIES[storyIdx - 1].posterSrc}
                      alt={VOEUX_STORIES[storyIdx - 1].title}
                      className="w-full h-full object-cover brightness-75"
                    />
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-3 text-center">
                      <span className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-amber-400 via-pink-500 to-indigo-500 mb-2">
                        <span className="w-full h-full rounded-full bg-black flex items-center justify-center px-1">
                          <img src="/images/voeux_logo.png" alt="VOEUX" className="w-full h-auto object-contain" />
                        </span>
                      </span>
                      <p className="text-[11px] font-bold text-white line-clamp-2 leading-snug">
                        {VOEUX_STORIES[storyIdx - 1].title}
                      </p>
                    </div>
                  </button>
                )}
              </div>

              {/* Prev Arrow Button (Desktop) */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous story"
                className="hidden lg:flex w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white items-center justify-center transition cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* ==================== ACTIVE 9:16 INSTAGRAM STORY PLAYER ==================== */}
              <div
                onTouchStart={(e) => {
                  const t = e.touches[0];
                  if (!t) return;
                  touchGestureRef.current = {
                    startX: t.clientX,
                    startY: t.clientY,
                    startTime: Date.now(),
                    swiped: false,
                  };
                  setIsPaused(true);
                }}
                onTouchMove={(e) => {
                  const t = e.touches[0];
                  if (!t) return;
                  const dx = t.clientX - touchGestureRef.current.startX;
                  const dy = t.clientY - touchGestureRef.current.startY;
                  if (Math.abs(dx) > 28 || Math.abs(dy) > 28) {
                    touchGestureRef.current.swiped = true;
                  }
                }}
                onTouchEnd={(e) => {
                  const t = e.changedTouches[0];
                  const { startX, startY, startTime, swiped } = touchGestureRef.current;
                  const heldMs = Date.now() - startTime;
                  setIsPaused(false);
                  if (!t) return;

                  const dx = t.clientX - startX;
                  const dy = t.clientY - startY;

                  // Swipe down to close (like native Instagram mobile)
                  if (dy > 85 && Math.abs(dy) > Math.abs(dx)) {
                    touchGestureRef.current.blockClickUntil = Date.now() + 320;
                    closeStories();
                    return;
                  }
                  // Horizontal swipe left/right between stories
                  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
                    touchGestureRef.current.blockClickUntil = Date.now() + 320;
                    if (dx < 0) goNext();
                    else goPrev();
                    return;
                  }
                  // Long-press hold (> 240ms) simply resumes on finger lift without skipping
                  if (heldMs >= 240 || swiped) {
                    touchGestureRef.current.blockClickUntil = Date.now() + 320;
                    return;
                  }
                }}
                className="relative w-full h-[100dvh] sm:w-auto sm:h-[85vh] sm:max-h-[770px] sm:aspect-[9/16] sm:rounded-2xl overflow-hidden bg-black shadow-[0_25px_80px_rgba(0,0,0,0.85)] sm:border border-white/15 flex flex-col justify-between"
              >
                {/* Main Story Video */}
                <video
                  ref={videoRef}
                  key={currentStory.id}
                  src={currentStory.videoSrc}
                  poster={currentStory.posterSrc}
                  playsInline
                  preload="auto"
                  onEnded={goNext}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Top Subtle Scrim for Segmented Progress Bars & Profile Header */}
                <div className="relative z-20 pt-3 px-3.5 pb-8 bg-gradient-to-b from-black/75 via-black/35 to-transparent">
                  {/* Segmented Instagram Story Progress Bars */}
                  <div className="flex items-center gap-1.5 mb-3">
                    {VOEUX_STORIES.map((s, idx) => {
                      const fillWidth =
                        idx < storyIdx ? 100 : idx === storyIdx ? progress : 0;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            setProgress(0);
                            setIsPaused(false);
                            setStoryIdx(idx);
                          }}
                          aria-label={`Jump to story ${idx + 1}`}
                          className="flex-1 h-[3px] rounded-full bg-white/30 overflow-hidden cursor-pointer"
                        >
                          <div
                            style={{ width: `${fillWidth}%` }}
                            className="h-full bg-white rounded-full"
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Story Profile Row: VOEUX Avatar + Verified Handle + Controls */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-full p-[1.8px] bg-gradient-to-tr from-amber-400 via-pink-500 to-indigo-500 shrink-0">
                        <span className="w-full h-full rounded-full bg-black flex items-center justify-center px-0.5">
                          <img
                            src="/images/voeux_logo.png"
                            alt="VOEUX"
                            className="w-full h-auto object-contain"
                          />
                        </span>
                      </span>
                      <div className="min-w-0 text-left">
                        <div className="flex items-center gap-1">
                          <span className="text-xs font-bold text-white tracking-tight">
                            voeux_in
                          </span>
                          <BadgeCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                          <span className="text-[10px] text-white/60 ml-1">
                            {storyIdx + 1}/{VOEUX_STORIES.length}
                          </span>
                        </div>
                        <p className="text-[10px] text-white/80 truncate">
                          {currentStory.tag}
                        </p>
                      </div>
                    </div>

                    {/* Pause/Play, Mute/Unmute & Mobile Close Controls */}
                    <div
                      onTouchStart={(e) => e.stopPropagation()}
                      onTouchEnd={(e) => e.stopPropagation()}
                      className="flex items-center gap-1.5 shrink-0"
                    >
                      <button
                        type="button"
                        onClick={() => setIsPaused((p) => !p)}
                        aria-label={isPaused ? 'Play story' : 'Pause story'}
                        className="w-8 h-8 rounded-full bg-black/45 hover:bg-black/70 text-white flex items-center justify-center transition cursor-pointer"
                      >
                        {isPaused ? (
                          <Play className="w-4 h-4" />
                        ) : (
                          <Pause className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsMuted((m) => !m)}
                        aria-label={isMuted ? 'Unmute story' : 'Mute story'}
                        className="w-8 h-8 rounded-full bg-black/45 hover:bg-black/70 text-white flex items-center justify-center transition cursor-pointer"
                      >
                        {isMuted ? (
                          <VolumeX className="w-4 h-4" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                      {/* Mobile & Tablet Inline Close Button (Native Instagram App Position) */}
                      <button
                        type="button"
                        onClick={closeStories}
                        aria-label="Close story"
                        className="lg:hidden w-8 h-8 rounded-full bg-black/45 hover:bg-black/70 text-white flex items-center justify-center transition cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Invisible Instagram Left / Right Tap Zones + Hold-to-Pause */}
                <div className="relative z-10 flex-1 grid grid-cols-12">
                  <div
                    onClick={() => {
                      if ((touchGestureRef.current.blockClickUntil || 0) > Date.now()) return;
                      goPrev();
                    }}
                    className="col-span-4 h-full cursor-pointer"
                    title="Previous story"
                  />
                  <div
                    onMouseDown={() => {
                      holdStartRef.current = Date.now();
                      setIsPaused(true);
                    }}
                    onMouseUp={() => {
                      const heldMs = Date.now() - holdStartRef.current;
                      if (heldMs >= 220) {
                        setIsPaused(false);
                      }
                    }}
                    onMouseLeave={() => {
                      if (holdStartRef.current > 0 && Date.now() - holdStartRef.current >= 220) {
                        setIsPaused(false);
                      }
                      holdStartRef.current = 0;
                    }}
                    className="col-span-4 h-full cursor-pointer"
                    title="Hold to pause"
                  />
                  <div
                    onClick={() => {
                      if ((touchGestureRef.current.blockClickUntil || 0) > Date.now()) return;
                      goNext();
                    }}
                    className="col-span-4 h-full cursor-pointer"
                    title="Next story"
                  />
                </div>

                {/* Bottom Product Title & Direct "View Product" CTA Pill */}
                <div
                  onTouchStart={(e) => e.stopPropagation()}
                  onTouchEnd={(e) => e.stopPropagation()}
                  className="relative z-20 px-4 pb-6 sm:pb-4 pt-10 bg-gradient-to-t from-black/85 via-black/45 to-transparent flex flex-col items-center text-center gap-2.5"
                >
                  <p className="text-xs font-bold text-white drop-shadow">
                    {currentStory.title}
                  </p>
                  {currentProduct && (
                    <button
                      type="button"
                      onClick={() => {
                        closeStories();
                        setSelectedProductModal(currentProduct);
                      }}
                      className="w-full py-2.5 px-4 rounded-full bg-white/95 hover:bg-white text-black text-[11px] font-extrabold uppercase tracking-[0.18em] flex items-center justify-center gap-1.5 shadow-xl transition cursor-pointer"
                    >
                      <span>View Product</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Next Arrow Button (Desktop) */}
              <button
                type="button"
                onClick={goNext}
                aria-label="Next story"
                className="hidden lg:flex w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white items-center justify-center transition cursor-pointer shrink-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Right Dimmed Next Story Preview Card (Desktop Only) */}
              <div className="hidden lg:flex w-[175px] xl:w-[200px] justify-start">
                {storyIdx + 1 < VOEUX_STORIES.length && (
                  <button
                    type="button"
                    onClick={() => {
                      setProgress(0);
                      setIsPaused(false);
                      setStoryIdx(storyIdx + 1);
                    }}
                    className="group relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-slate-900 opacity-45 hover:opacity-75 scale-95 hover:scale-[0.98] transition-all cursor-pointer shadow-2xl border border-white/10"
                  >
                    <img
                      src={VOEUX_STORIES[storyIdx + 1].posterSrc}
                      alt={VOEUX_STORIES[storyIdx + 1].title}
                      className="w-full h-full object-cover brightness-75"
                    />
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-3 text-center">
                      <span className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-amber-400 via-pink-500 to-indigo-500 mb-2">
                        <span className="w-full h-full rounded-full bg-black flex items-center justify-center px-1">
                          <img src="/images/voeux_logo.png" alt="VOEUX" className="w-full h-auto object-contain" />
                        </span>
                      </span>
                      <p className="text-[11px] font-bold text-white line-clamp-2 leading-snug">
                        {VOEUX_STORIES[storyIdx + 1].title}
                      </p>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
