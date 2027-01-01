import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { ChevronLeft, ChevronRight, Volume2, VolumeX, ArrowUpRight } from 'lucide-react';

const UNBOXING_ITEMS = [
  {
    productId: 'voeux-x80-dual-knob',
    shortTitle: 'X80 Diamond 10.1" Dual Knob',
    subtitle: '4GB + 64GB • Dual Rotary Knobs • IPS Display',
    videoSrc: '/videos/voeux_x80_dual_knob_unboxing.mp4',
    posterSrc: '/images/voeux_x80_stereo.jpg',
  },
  {
    productId: 'voeux-carbon-black-ts7-4-64',
    shortTitle: 'Carbon Black TS7 9" QLED',
    subtitle: '4GB + 64GB • QLED Display • AHD Camera Included',
    videoSrc: '/videos/voeux_ts7_9inch_unboxing.mp4',
    posterSrc: '/images/voeux_ts7_9inch_hero.jpg',
  },
  {
    productId: 'voeux-single-knob-piano-4-64',
    shortTitle: 'Single Knob Piano Series',
    subtitle: '4GB + 64GB • Tactile Rotary Knob & Piano Keys',
    videoSrc: '/videos/voeux_single_knob_piano_unboxing.mp4',
    posterSrc: '/images/voeux_single_knob_piano_stereo.png',
  },
  {
    productId: 'voeux-hyperdrive-lite-9',
    shortTitle: 'Dual Knob Piano 10.1" QLED',
    subtitle: '4GB + 64GB • Dual Knobs & Piano Buttons • AHD Camera',
    videoSrc: '/videos/voeux_dual_knob_piano_unboxing.mp4',
    posterSrc: '/images/voeux_dual_knob_piano_hero.jpg',
  },
];

/**
 * UnboxingVideosCarousel
 * - Mobile & Tablet (< 1024px):
 *     Only 1 active video in full focus front-and-center, with the other 2 videos
 *     tucked behind it in a 3D circular orbit. Swiping left/right rotates the
 *     videos infinitely in a circle.
 * - Desktop (>= 1024px):
 *     All 3 videos visible simultaneously in a 3D circular stage (Left, Center
 *     spotlight, Right) and swipeable via trackpad horizontal swipe, mouse drag,
 *     or clicking side cards.
 * - Swipe Arrows Animation:
 *     Appears automatically when the section scrolls into view, animates to
 *     cue swiping, and smoothly fades out & disappears (or hides immediately on first swipe).
 */
export const UnboxingVideosCarousel = ({ compact = false }) => {
  const { setSelectedProductModal, productsList } = useShop();
  const catalog = productsList || PRODUCTS;

  const [activeIdx, setActiveIdx] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [unmutedIdx, setUnmutedIdx] = useState(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [isNearView, setIsNearView] = useState(false);
  const [showSwipeHint, setShowSwipeHint] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  const sectionRef = useRef(null);
  const videoRefs = useRef([]);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    lockedAxis: null, // 'x' | 'y' | null
    currentX: 0,
    moved: false,
  });
  const wheelCooldownRef = useRef(false);
  const hintDismissedRef = useRef(false);

  // Track responsive desktop vs mobile/tablet layout
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Preload videos slightly before scrolling into view, and trigger the temporary
  // animated swipe-arrows cue the first time the user actually sees the carousel!
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsNearView(true);
      setHasEnteredView(true);
      setShowSwipeHint(true);
      return;
    }

    const nearObs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsNearView(true);
          nearObs.disconnect();
        }
      },
      { rootMargin: '320px' }
    );

    const visibleObs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEnteredView(true);
          if (!hintDismissedRef.current) {
            setShowSwipeHint(true);
          }
          visibleObs.disconnect();
        }
      },
      { threshold: 0.32 }
    );

    nearObs.observe(el);
    visibleObs.observe(el);

    return () => {
      nearObs.disconnect();
      visibleObs.disconnect();
    };
  }, []);

  // Auto-hide the swipe arrows animation after ~3.8 seconds once shown
  useEffect(() => {
    if (!showSwipeHint) return;
    const timer = setTimeout(() => {
      hintDismissedRef.current = true;
      setShowSwipeHint(false);
    }, 3800);
    return () => clearTimeout(timer);
  }, [showSwipeHint]);

  const dismissHintNow = useCallback(() => {
    if (!hintDismissedRef.current) {
      hintDismissedRef.current = true;
      setShowSwipeHint(false);
    }
  }, []);

  const getSignedCircularOffset = (idx) => {
    const n = UNBOXING_ITEMS.length;
    const rel = (idx - activeIdx + n) % n;
    // For 4 items: 0 = center front, 1 = right, 2 = back of circle, 3 -> -1 = left
    if (rel > Math.floor(n / 2)) return rel - n;
    return rel;
  };

  // Control playback: on Desktop play the 3 front-visible cards (rel in -1, 0, +1);
  // on Mobile play only the front active card (rel === 0)
  useEffect(() => {
    if (!hasEnteredView) return;
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      const n = UNBOXING_ITEMS.length;
      let rel = (idx - activeIdx + n) % n;
      if (rel > Math.floor(n / 2)) rel -= n;
      const isFrontThree = rel === -1 || rel === 0 || rel === 1;
      const shouldPlay = isDesktop ? isFrontThree : rel === 0;
      const shouldMute = unmutedIdx !== idx;
      vid.muted = shouldMute;
      if (shouldPlay) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [activeIdx, isDesktop, hasEnteredView, unmutedIdx]);

  const rotateCircle = useCallback(
    (step) => {
      dismissHintNow();
      setActiveIdx((prev) => (prev + step + UNBOXING_ITEMS.length) % UNBOXING_ITEMS.length);
      setUnmutedIdx((prev) => (prev !== null ? null : prev));
    },
    [dismissHintNow]
  );

  // Touch handlers for Mobile & Tablet 1:1 circular swipe
  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    if (!touch) return;
    dragStateRef.current = {
      active: true,
      startX: touch.clientX,
      startY: touch.clientY,
      lockedAxis: null,
      currentX: 0,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleTouchMove = (e) => {
    const st = dragStateRef.current;
    if (!st.active) return;
    const touch = e.touches[0];
    if (!touch) return;

    const dx = touch.clientX - st.startX;
    const dy = touch.clientY - st.startY;

    if (!st.lockedAxis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      st.lockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
    }

    if (st.lockedAxis === 'y') {
      // Let page scroll vertically without interference
      st.active = false;
      setIsDragging(false);
      setDragX(0);
      return;
    }

    st.moved = true;
    dismissHintNow();
    const clamped = Math.max(-170, Math.min(170, dx));
    st.currentX = clamped;
    setDragX(clamped);
  };

  const finishDrag = () => {
    const st = dragStateRef.current;
    if (!st.active) return;
    const dx = st.currentX;
    st.active = false;
    setIsDragging(false);
    setDragX(0);

    if (Math.abs(dx) > 42) {
      if (dx < 0) {
        rotateCircle(1);
      } else {
        rotateCircle(-1);
      }
    }
    setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 60);
  };

  // Mouse click-and-drag swipe for Desktop
  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      lockedAxis: 'x',
      currentX: 0,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    const st = dragStateRef.current;
    if (!st.active) return;
    const dx = e.clientX - st.startX;
    if (Math.abs(dx) > 8) {
      st.moved = true;
      dismissHintNow();
    }
    const clamped = Math.max(-190, Math.min(190, dx));
    st.currentX = clamped;
    setDragX(clamped);
  };

  // Two-finger laptop trackpad horizontal swipe support on Desktop
  const handleWheel = (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 22) {
      if (wheelCooldownRef.current) return;
      wheelCooldownRef.current = true;
      if (e.deltaX > 0) {
        rotateCircle(1);
      } else {
        rotateCircle(-1);
      }
      setTimeout(() => {
        wheelCooldownRef.current = false;
      }, 480);
    }
  };

  const dragRatio = dragX / 200; // -0.85 .. +0.85

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-white text-gray-900 overflow-hidden select-none ${
        compact ? 'py-12 sm:py-16 border-b border-gray-200' : 'py-14 sm:py-20 border-b border-gray-100'
      }`}
    >
      <style>{`
        @keyframes voeuxSwipeLeftArrow {
          0%, 100% { transform: translateX(0px); opacity: 0.45; }
          50% { transform: translateX(-10px); opacity: 1; }
        }
        @keyframes voeuxSwipeRightArrow {
          0%, 100% { transform: translateX(0px); opacity: 0.45; }
          50% { transform: translateX(10px); opacity: 1; }
        }
        @keyframes voeuxSwipePillFloat {
          0%, 100% { transform: translate(-50%, 0px); }
          50% { transform: translate(-50%, -4px); }
        }
        .voeux-swipe-arrow-l {
          animation: voeuxSwipeLeftArrow 1.05s ease-in-out infinite;
        }
        .voeux-swipe-arrow-r {
          animation: voeuxSwipeRightArrow 1.05s ease-in-out infinite;
        }
        .voeux-swipe-pill {
          animation: voeuxSwipePillFloat 1.5s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#3B429F] font-semibold mb-3">
            <span className="w-6 h-[1px] bg-[#3B429F]/60" />
            <span>OFFICIAL VOEUX® UNBOXING</span>
            <span className="w-6 h-[1px] bg-[#3B429F]/60" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-950 tracking-tight leading-tight">
            Inside the Box — Real Hardware, Unboxed
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-gray-600 leading-relaxed">
            Swipe through our flagship 9&quot; QLED, 10.1&quot; X80 Dual Knob, and Single Knob Piano Series Android Car Players straight out of the box.
          </p>
        </div>

        {/* ==================== 3D CIRCULAR SWIPE STAGE ==================== */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={finishDrag}
          onTouchCancel={finishDrag}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={finishDrag}
          onMouseLeave={finishDrag}
          onWheel={handleWheel}
          style={{ perspective: isDesktop ? '1500px' : '1100px' }}
          className="relative w-full h-[510px] sm:h-[560px] lg:h-[590px] xl:h-[620px] flex items-center justify-center cursor-grab active:cursor-grabbing"
        >
          {/* Temporary Animated Swipe Arrows Cue — Appears on View, Then Fades Out & Disappears */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-40 flex items-center justify-between px-1 sm:px-6 lg:px-10 transition-opacity duration-700 ${
              showSwipeHint ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Animated Left Double Arrows */}
            <div className="voeux-swipe-arrow-l flex items-center -space-x-2.5 bg-black/75 text-white px-2.5 py-2 rounded-full shadow-xl backdrop-blur-xs border border-white/20">
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-amber-300" />
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>

            {/* Center Floating Swipe Prompt */}
            <div className="voeux-swipe-pill absolute bottom-16 left-1/2 bg-black/80 text-white text-[10px] sm:text-xs font-bold uppercase tracking-[0.24em] px-4 py-2 rounded-full shadow-2xl backdrop-blur-xs border border-white/20 flex items-center gap-2 whitespace-nowrap">
              <ChevronLeft className="w-3.5 h-3.5 text-amber-300 voeux-swipe-arrow-l" />
              <span>Swipe to Rotate</span>
              <ChevronRight className="w-3.5 h-3.5 text-amber-300 voeux-swipe-arrow-r" />
            </div>

            {/* Animated Right Double Arrows */}
            <div className="voeux-swipe-arrow-r flex items-center -space-x-2.5 bg-black/75 text-white px-2.5 py-2 rounded-full shadow-xl backdrop-blur-xs border border-white/20">
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-amber-300" />
            </div>
          </div>

          {/* 4 Video Cards Positioned on a Continuous 360° 3D Circular Orbit */}
          {UNBOXING_ITEMS.map((item, idx) => {
            const rel = getSignedCircularOffset(idx); // -1, 0, +1, or 2 (back of circle)
            const isCenter = rel === 0;
            const isBack = Math.abs(rel) >= 2;
            const matchedProduct = catalog.find((p) => p.id === item.productId);
            const isUnmuted = unmutedIdx === idx;

            let transformStr;
            let zIndex;
            let cardOpacity;
            let filterStr = 'none';

            if (isDesktop) {
              // Desktop: 3 videos visible in front at once (-1 Left, 0 Center, +1 Right);
              // 4th video sits tucked behind at the back of the 3D circle (rel === 2)
              const baseSpread =
                typeof window !== 'undefined' && window.innerWidth >= 1280 ? 360 : 310;
              if (rel === 0) {
                const tx = dragX * 0.65;
                const ry = -dragRatio * 10;
                const sc = 1 - Math.min(0.06, Math.abs(dragRatio) * 0.06);
                transformStr = `translate3d(${tx}px, -6px, 0px) rotateY(${ry}deg) scale(${sc})`;
                zIndex = 30;
                cardOpacity = 1;
              } else if (rel === 1) {
                const tx = baseSpread + dragX * 0.45;
                transformStr = `translate3d(${tx}px, 12px, -95px) rotateY(-14deg) scale(0.89)`;
                zIndex = dragX < 0 ? 25 : 20;
                cardOpacity = 0.9;
              } else if (rel === -1) {
                const tx = -baseSpread + dragX * 0.45;
                transformStr = `translate3d(${tx}px, 12px, -95px) rotateY(14deg) scale(0.89)`;
                zIndex = dragX > 0 ? 25 : 20;
                cardOpacity = 0.9;
              } else {
                // Back of the 360° circle
                transformStr = `translate3d(0px, 24px, -240px) rotateY(0deg) scale(0.72)`;
                zIndex = 8;
                cardOpacity = 0;
              }
            } else {
              // Mobile & Tablet: ONLY 1 active video in front; neighbors sit tucked behind on the circular ring
              if (rel === 0) {
                const tx = dragX * 0.88;
                const ry = -dragRatio * 15;
                const rz = dragRatio * 2.5;
                const sc = 1 - Math.min(0.07, Math.abs(dragRatio) * 0.08);
                transformStr = `translate3d(${tx}px, 0px, 0px) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
                zIndex = 30;
                cardOpacity = 1;
              } else if (rel === 1) {
                const promote = dragX < 0 ? Math.min(1, Math.abs(dragRatio)) : 0;
                const tx = 36 - promote * 22;
                const tz = -115 + promote * 75;
                const sc = 0.85 + promote * 0.1;
                transformStr = `translate3d(${tx}px, ${10 - promote * 8}px, ${tz}px) rotateY(${-18 + promote * 12}deg) rotateZ(${4 - promote * 3}deg) scale(${sc})`;
                zIndex = dragX < 0 ? 24 : 15;
                cardOpacity = 0.48 + promote * 0.45;
                filterStr = `brightness(${0.55 + promote * 0.4})`;
              } else if (rel === -1) {
                const promote = dragX > 0 ? Math.min(1, Math.abs(dragRatio)) : 0;
                const tx = -36 + promote * 22;
                const tz = -115 + promote * 75;
                const sc = 0.85 + promote * 0.1;
                transformStr = `translate3d(${tx}px, ${10 - promote * 8}px, ${tz}px) rotateY(${18 - promote * 12}deg) rotateZ(${-4 + promote * 3}deg) scale(${sc})`;
                zIndex = dragX > 0 ? 24 : 15;
                cardOpacity = 0.48 + promote * 0.45;
                filterStr = `brightness(${0.55 + promote * 0.4})`;
              } else {
                // Back of the 360° circle
                transformStr = `translate3d(0px, 18px, -210px) rotateY(0deg) scale(0.74)`;
                zIndex = 5;
                cardOpacity = 0;
              }
            }

            return (
              <div
                key={item.productId}
                onClick={() => {
                  if (dragStateRef.current.moved || isBack) return;
                  if (!isCenter) {
                    rotateCircle(rel);
                  }
                }}
                style={{
                  transform: transformStr,
                  zIndex,
                  opacity: cardOpacity,
                  filter: filterStr,
                  pointerEvents: isBack ? 'none' : 'auto',
                  transition: isDragging
                    ? 'none'
                    : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, filter 420ms ease',
                }}
                className="absolute w-[252px] sm:w-[285px] lg:w-[278px] xl:w-[305px] flex flex-col items-center"
              >
                {/* 9:16 Vertical Video Frame */}
                <div
                  className={`relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-black transition-shadow duration-500 ${
                    isCenter
                      ? 'shadow-[0_24px_60px_rgba(15,23,42,0.32)] ring-1 ring-gray-900/10'
                      : 'shadow-xl'
                  }`}
                >
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    src={isNearView ? item.videoSrc : undefined}
                    poster={item.posterSrc}
                    autoPlay={isDesktop || isCenter}
                    loop
                    muted={!isUnmuted}
                    playsInline
                    preload={isNearView ? (isDesktop || isCenter ? 'auto' : 'metadata') : 'none'}
                    onEnded={(e) => {
                      e.currentTarget.currentTime = 0;
                      e.currentTarget.play().catch(() => {});
                    }}
                    className="w-full h-full object-cover block pointer-events-none"
                  />

                  {/* Sound Toggle (Visible on Front Card on Mobile, or Front 3 on Desktop) */}
                  {!isBack && (isCenter || isDesktop) && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setUnmutedIdx((prev) => (prev === idx ? null : idx));
                      }}
                      aria-label={isUnmuted ? 'Mute unboxing video' : 'Unmute unboxing video'}
                      className="absolute bottom-3 right-3 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/65 hover:bg-black/85 text-white border border-white/20 backdrop-blur-xs flex items-center justify-center transition cursor-pointer"
                    >
                      {isUnmuted ? (
                        <Volume2 className="w-4 h-4 text-amber-300" />
                      ) : (
                        <VolumeX className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>

                {/* Clean Unboxed Label & Direct Product Link Below Card */}
                <div
                  className={`mt-3.5 text-center transition-opacity duration-300 ${
                    !isDesktop && !isCenter ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                >
                  <h3 className="text-sm sm:text-base font-extrabold text-gray-950 leading-snug">
                    {item.shortTitle}
                  </h3>
                  <p className="text-[11px] text-gray-500 mt-0.5">{item.subtitle}</p>
                  {matchedProduct && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (dragStateRef.current.moved) return;
                        setSelectedProductModal(matchedProduct);
                      }}
                      className="mt-1.5 inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-[#3B429F] hover:text-black font-bold transition-colors cursor-pointer"
                    >
                      <span>View Product</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Minimal Circular Orbit Dots */}
        <div className="flex items-center justify-center gap-2 mt-2">
          {UNBOXING_ITEMS.map((item, idx) => (
            <button
              key={item.productId}
              type="button"
              onClick={() => {
                dismissHintNow();
                setActiveIdx(idx);
              }}
              aria-label={`Focus ${item.shortTitle} unboxing video`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIdx === idx ? 'w-7 bg-[#3B429F]' : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

