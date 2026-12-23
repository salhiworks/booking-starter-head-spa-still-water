import { useEffect, useRef } from 'react';
import { drawThread } from '../lib/thread';

/**
 * A stretch of the water that falls through the page. CSS gives it its place and its height; the water falls
 * the first time it is seen and lands on whatever starts under it. With reduced motion it is drawn, still.
 */
export function Thread({ className = '', rings = true }: { className?: string; rings?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = ref.current;
    const canvas = box?.querySelector('canvas');
    const g = canvas?.getContext('2d');
    if (!box || !canvas || !g) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const BELOW = 20; // room under the landing for the near half of the rings
    let [width, fall, frame, before, time, tip, speed, landed] = [0, 0, 0, 0, 7.3, 0, 260, -1];

    const paint = () => {
      g.clearRect(0, 0, width, fall + BELOW);
      drawThread(g, width, fall, still ? { time, tip: fall, landed: 3.6, rings } : { time, tip, landed, rings });
    };
    const size = () => {
      const r = box.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      [width, fall] = [r.width, r.height];
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round((fall + BELOW) * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    };
    const tick = (now: number) => {
      const dt = before ? Math.min((now - before) / 1000, 0.05) : 0;
      before = now;
      time += dt;
      if (tip < fall) {
        speed += 900 * dt;
        tip += speed * dt;
      } else landed = landed < 0 ? 0 : landed + dt;
      paint();
      frame = requestAnimationFrame(tick);
    };
    const ro = new ResizeObserver(size);
    ro.observe(box);
    if (still) return () => ro.disconnect();

    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      before = 0;
      if (e.isIntersecting) frame = requestAnimationFrame(tick);
    });
    io.observe(box);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
    };
  }, [rings]);

  return (
    <span ref={ref} className={`thread ${className}`} aria-hidden="true">
      <canvas />
    </span>
  );
}
