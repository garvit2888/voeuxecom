import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * ProductImageGallery
 * - Constant responsive viewport height so mixed-aspect-ratio product images
 *   NEVER cause vertical layout shifts (page jumping up and down).
 * - Native 1:1 touch & trackpad horizontal swipe (CSS scroll-snap) + desktop
 *   mouse drag-to-swipe + Left/Right arrow controls + keyboard ArrowLeft/ArrowRight.
 * - Horizontal-only thumbnail auto-centering (never triggers vertical window scroll).
 */
export const ProductImageGallery = ({
  images = [],
  alt = 'Product image',
  outOfStock = false,
  badge = null,
  compact = false,
  activeIndex: controlledIndex,
  onIndexChange,
  onImageClick,
}) => {
  const gallery = useMemo(() => {
    const valid = (Array.isArray(images) ? images : []).filter(Boolean);
    return valid.length > 0 ? valid : [''];
  }, [images]);

  const [internalIndex, setInternalIndex] = useState(0);
  const activeIdx =
    typeof controlledIndex === 'number'
      ? Math.min(Math.max(0, controlledIndex), gallery.length - 1)
      : Math.min(internalIndex, gallery.length - 1);

  const trackRef = useRef(null);
  const thumbStripRef = useRef(null);
  const programmaticTimerRef = useRef(null);
  const isProgrammaticRef = useRef(false);
  const mouseDragRef = useRef({
    active: false,
    startX: 0,
    deltaX: 0,
    moved: false,
  });

  const setActive = useCallback(
    (nextIdx) => {
      setInternalIndex(nextIdx);
      if (onIndexChange) {
        onIndexChange(nextIdx, gallery[nextIdx]);
      }
    },
    [gallery, onIndexChange]
  );

  // Center active thumbnail horizontally ONLY (never scroll window vertically)
  useEffect(() => {
    const strip = thumbStripRef.current;
    if (!strip || gallery.length <= 1) return;
    const activeBtn = strip.children[activeIdx];
    if (!activeBtn) return;
    const targetLeft =
      activeBtn.offsetLeft - strip.clientWidth / 2 + activeBtn.clientWidth / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [activeIdx, gallery.length]);

  // Reset to first slide instantly when gallery list changes (e.g., switching products)
  const galleryKey = gallery.join('|');
  useEffect(() => {
    if (programmaticTimerRef.current) {
      clearTimeout(programmaticTimerRef.current);
    }
    isProgrammaticRef.current = false;
    setInternalIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [galleryKey]);

  const goToSlide = useCallback(
    (targetIdx) => {
      if (gallery.length <= 1) return;
      const wrapped = ((targetIdx % gallery.length) + gallery.length) % gallery.length;
      setActive(wrapped);

      const el = trackRef.current;
      if (el && el.clientWidth > 0) {
        isProgrammaticRef.current = true;
        if (programmaticTimerRef.current) {
          clearTimeout(programmaticTimerRef.current);
        }
        el.scrollTo({
          left: wrapped * el.clientWidth,
          behavior: 'smooth',
        });
        programmaticTimerRef.current = setTimeout(() => {
          isProgrammaticRef.current = false;
        }, 420);
      }
    },
    [gallery.length, setActive]
  );

  // Keep slide position aligned if controlledIndex changes externally (e.g., from zoom modal)
  useEffect(() => {
    if (typeof controlledIndex !== 'number') return;
    const el = trackRef.current;
    if (!el || el.clientWidth <= 0) return;
    const currentSlide = Math.round(el.scrollLeft / el.clientWidth);
    if (currentSlide !== activeIdx && !isProgrammaticRef.current) {
      el.scrollTo({
        left: activeIdx * el.clientWidth,
        behavior: 'auto',
      });
    }
  }, [controlledIndex, activeIdx]);

  // Re-align scrollLeft on window resize so slides never sit half-way between snap points
  useEffect(() => {
    const handleResize = () => {
      const el = trackRef.current;
      if (!el || el.clientWidth <= 0) return;
      el.scrollTo({
        left: activeIdx * el.clientWidth,
        behavior: 'auto',
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeIdx]);

  // Sync active index while swiping on touchscreens or laptop trackpads
  const handleScroll = () => {
    if (isProgrammaticRef.current) return;
    const el = trackRef.current;
    if (!el || el.clientWidth <= 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx >= 0 && idx < gallery.length && idx !== activeIdx) {
      setActive(idx);
    }
  };

  // Desktop mouse click-and-drag swipe support
  const handleMouseDown = (e) => {
    if (gallery.length <= 1 || e.button !== 0) return;
    mouseDragRef.current = {
      active: true,
      startX: e.clientX,
      deltaX: 0,
      moved: false,
    };
  };

  const handleMouseMove = (e) => {
    if (!mouseDragRef.current.active) return;
    const dx = e.clientX - mouseDragRef.current.startX;
    mouseDragRef.current.deltaX = dx;
    if (Math.abs(dx) > 8) {
      mouseDragRef.current.moved = true;
    }
  };

  const handleMouseUp = () => {
    if (!mouseDragRef.current.active) return;
    const { deltaX, moved } = mouseDragRef.current;
    mouseDragRef.current.active = false;

    if (moved && Math.abs(deltaX) > 40) {
      if (deltaX < 0) {
        goToSlide(activeIdx + 1);
      } else {
        goToSlide(activeIdx - 1);
      }
      // Clear moved flag on next tick so click handler doesn't open zoom
      setTimeout(() => {
        mouseDragRef.current.moved = false;
      }, 60);
    } else {
      setTimeout(() => {
        mouseDragRef.current.moved = false;
      }, 0);
    }
  };

  const handleSlideClick = () => {
    if (mouseDragRef.current.moved) return;
    if (onImageClick) {
      onImageClick(gallery[activeIdx], activeIdx);
    }
  };

  const viewportHeightClass = compact
    ? 'h-[280px] sm:h-[360px] lg:h-[400px]'
    : 'h-[350px] sm:h-[450px] md:h-[520px] lg:h-[580px] xl:h-[640px]';

  return (
    <div className="w-full flex flex-col justify-start select-none">
      {/* Constant-Height Main Image Viewport — Zero Vertical Layout Shift */}
      <div
        className={`relative w-full ${viewportHeightClass} bg-white overflow-hidden group`}
      >
        {/* Optional Top-Left Badge (Out of Stock or Bundle Offer) */}
        {outOfStock ? (
          <span className="absolute top-4 left-4 sm:top-6 sm:left-8 z-20 bg-black text-white text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] px-3.5 py-1.5 pointer-events-none">
            OUT OF STOCK
          </span>
        ) : (
          badge
        )}

        {/* Horizontal Swipeable Scroll-Snap Track */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onClick={handleSlideClick}
          style={{ WebkitOverflowScrolling: 'touch' }}
          className={`flex w-full h-full overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
            gallery.length > 1
              ? 'cursor-grab active:cursor-grabbing'
              : 'cursor-pointer'
          }`}
        >
          {gallery.map((imgSrc, idx) => (
            <div
              key={`${imgSrc}-${idx}`}
              className="w-full h-full shrink-0 snap-center snap-always flex items-center justify-center p-3 sm:p-5"
            >
              <img
                src={imgSrc}
                alt={`${alt} - View ${idx + 1}`}
                draggable={false}
                className={`w-full h-full max-w-full max-h-full object-contain mx-auto block pointer-events-none ${
                  outOfStock ? 'grayscale contrast-105 opacity-80' : ''
                }`}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </div>
          ))}
        </div>

        {/* Left & Right Navigation Arrows (Mobile, Tablet & Desktop) */}
        {gallery.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goToSlide(activeIdx - 1);
              }}
              aria-label="Previous product image"
              className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/85 hover:bg-white text-gray-800 border border-gray-200/90 shadow-sm flex items-center justify-center transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goToSlide(activeIdx + 1);
              }}
              aria-label="Next product image"
              className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/85 hover:bg-white text-gray-800 border border-gray-200/90 shadow-sm flex items-center justify-center transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Minimal Slide Dots Indicator */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-xs pointer-events-none">
              {gallery.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeIdx === idx ? 'w-5 bg-[#3B429F]' : 'w-1.5 bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Synced Thumbnail Strip */}
      {gallery.length > 1 && (
        <div
          ref={thumbStripRef}
          className="flex items-center gap-3 overflow-x-auto pb-1 pt-4 px-4 sm:px-6 lg:px-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {gallery.map((img, idx) => (
            <button
              key={`${img}-thumb-${idx}`}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`View image ${idx + 1}`}
              className={`w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-2xl overflow-hidden transition shrink-0 p-1 bg-white cursor-pointer border-2 ${
                activeIdx === idx
                  ? 'border-[#3B429F]'
                  : 'border-gray-200 opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={img}
                alt={`${alt} thumbnail ${idx + 1}`}
                draggable={false}
                className={`w-full h-full object-contain rounded-xl ${
                  outOfStock ? 'grayscale opacity-80' : ''
                }`}
                loading="lazy"
                decoding="async"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
