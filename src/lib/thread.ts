/**
 * One thread of falling water, drawn on a canvas. It obeys the real thing, slowed down: it speeds up as it
 * falls, so it gets thinner; the swelling that starts as a tremble grows until it breaks into beads; and the
 * beads move apart, because each one has been falling a little longer than the next.
 */
const START = 62; // speed at the top, px per second
const GRAVITY = 40; // px per second²
const BEADS = 7.2; // per second
const WATER = '201, 210, 207';

const travel = (y: number) => (Math.sqrt(START * START + 2 * GRAVITY * y) - START) / GRAVITY;

export interface ThreadState {
  /** Seconds. */
  time: number;
  /** How far the first water has fallen, px. */
  tip: number;
  /** Seconds since it landed, or -1. */
  landed: number;
  rings: boolean;
}

export function drawThread(g: CanvasRenderingContext2D, width: number, fall: number, s: ThreadState) {
  const x = width / 2;
  const end = Math.min(s.tip, fall);
  const step = 1.5;
  for (let y = 0; y < end; y += step) {
    const thin = 2.15 * Math.pow(1 + y / 130, -0.25);
    const swell = Math.min(1.35, 0.03 * Math.exp((3.9 * y) / Math.max(fall, 360)));
    const beat = Math.cos(2 * Math.PI * BEADS * (s.time - travel(y)));
    const r = thin * Math.max(0, 1 + swell * beat) * (1 + 0.12 * swell);
    if (r < 0.12) continue;
    const at = x + 0.7 * Math.sin(y * 0.011 + s.time * 0.8);
    g.fillStyle = `rgba(${WATER}, 0.24)`;
    g.fillRect(at - r, y, r * 2, step);
    g.fillStyle = `rgba(240, 246, 243, ${(0.42 + 0.46 * Math.max(0, beat)).toFixed(2)})`;
    g.fillRect(at - r * 0.62, y, Math.max(0.7, r * 0.62), step);
  }
  if (!s.rings || s.landed < 0) return;
  g.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    const age = (s.landed - i * 1.15) % 4.6;
    if (age < 0) continue;
    const life = age / 4.6;
    const r = 3 + 74 * (1 - Math.pow(1 - life, 1.6));
    g.strokeStyle = `rgba(${WATER}, ${(0.62 * Math.pow(1 - life, 1.7)).toFixed(3)})`;
    g.beginPath();
    g.ellipse(x, fall, r, r * 0.17, 0, 0, Math.PI * 2);
    g.stroke();
  }
}
