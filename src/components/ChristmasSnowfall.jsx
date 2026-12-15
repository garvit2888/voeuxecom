import React, { useEffect, useRef, useState } from 'react';

/**
 * ChristmasSnowfall
 * Gentle, hardware-accelerated 60fps snowfall overlay that plays for 15 seconds
 * when the website loads, then fades out smoothly. Strictly pointer-events-none
 * so it never interferes with clicks, scrolling, or checkout.
 */
export const ChristmasSnowfall = ({ durationMs = 15000 }) => {
  const canvasRef = useRef(null);
  const [visible, setVisible] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setFadingOut(true);
    }, Math.max(1000, durationMs - 1400));

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, durationMs);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [durationMs]);

  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    const flakeCount = width < 640 ? 50 : width < 1024 ? 80 : 115;

    const flakes = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height - height * 0.25,
      r: Math.random() * 2.8 + 1.1,
      speedY: Math.random() * 1.15 + 0.45,
      speedX: (Math.random() - 0.5) * 0.6,
      driftPhase: Math.random() * Math.PI * 2,
      driftSpeed: Math.random() * 0.018 + 0.008,
      opacity: Math.random() * 0.55 + 0.35,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.driftPhase += f.driftSpeed;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.driftPhase) * 0.45;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity.toFixed(2)})`;
        ctx.shadowColor = 'rgba(186, 230, 253, 0.7)';
        ctx.shadowBlur = f.r > 2.4 ? 6 : 2;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`fixed inset-0 w-full h-full pointer-events-none z-[9998] transition-opacity duration-[1400ms] ease-out ${
        fadingOut ? 'opacity-0' : 'opacity-100'
      }`}
    />
  );
};

