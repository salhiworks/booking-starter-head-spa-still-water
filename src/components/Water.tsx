import { useEffect, useRef } from 'react';
import { runWater } from '../lib/water';
import type { WaterOptions } from '../lib/water';

/**
 * The live surface of a photograph of water: put it in the same box as its <Photo>, after it.
 * `views` holds one setting per crop of the picture (matched by the file name the browser chose), so a
 * photograph the owner uploads instead is simply shown as it is.
 */
export function Water({ views }: { views: Readonly<Record<string, WaterOptions>> }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = ref.current?.parentElement;
    const img = box?.querySelector('img');
    if (!box || !img || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let stop: (() => void) | null = null;
    let running = '';
    const start = () => {
      const name = /\/photos\/([a-z-]+)-\d+\.\w+$/.exec(img.currentSrc)?.[1] ?? '';
      const key = name && img.currentSrc;
      if (key === running || !img.naturalWidth) return;
      stop?.();
      stop = null;
      running = key;
      box.querySelector('canvas')?.remove();
      if (!views[name]) return;
      const canvas = document.createElement('canvas');
      canvas.className = 'water__live';
      canvas.setAttribute('aria-hidden', 'true');
      box.append(canvas);
      stop = runWater(canvas, img, box.closest('section') ?? box, views[name]);
      if (!stop) canvas.remove();
    };
    // After the page has settled: the photograph is the first screen, the water is what it does next.
    const later = window.setTimeout(() => {
      if (img.complete) start();
      img.addEventListener('load', start);
    }, 600);
    return () => {
      window.clearTimeout(later);
      img.removeEventListener('load', start);
      stop?.();
      box.querySelector('canvas')?.remove();
    };
  }, [views]);

  return <span ref={ref} hidden />;
}
