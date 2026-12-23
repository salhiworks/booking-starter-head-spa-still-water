/**
 * Live water over a photograph. The picture itself is the texture: rings leave the point where the thread
 * lands, bend what is under them and catch the light, and the thread keeps falling. It starts nothing it
 * cannot do well: a software renderer, a slow machine, `prefers-reduced-motion` or a missing WebGL leaves
 * the photograph as it is, which is complete on its own.
 */
export interface WaterOptions {
  /** Where the thread lands, in the picture's own 0–1 coordinates. */
  at: readonly [number, number];
  /** The part of the picture that is not water (hands, hair): still at the first point, moving at the second. */
  still?: { axis: 'x' | 'y'; from: number; to: number };
  /** Seconds between two rings. */
  pace: number;
  /** How high the rings are. */
  strength: number;
  /** How close together the crests of a ring are; 1 suits a picture seen about 1,400 px wide. */
  fine?: number;
}

const RINGS = 12;

const VERTEX = 'attribute vec2 p; varying vec2 v; void main(){ v = vec2(p.x, 1.0 - p.y); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }';

const FRAGMENT = `
precision highp float;
varying vec2 v;
uniform sampler2D photo;
uniform vec4 fit;            // offset.xy, scale.xy: the canvas in the picture's coordinates (object-fit: cover)
uniform float ratio;         // the picture's width / height
uniform vec2 at;
uniform vec3 still;          // axis, from, to
uniform float time;
uniform float fine;
uniform vec4 ring[${RINGS}]; // x, y, age (s), strength
void main() {
  vec2 uv = fit.xy + v * fit.zw;
  float along = still.x < 0.5 ? uv.x : uv.y;
  float wet = still.x < -0.5 ? 1.0 : smoothstep(still.y, still.z, along);
  vec2 slope = vec2(0.0);
  for (int i = 0; i < ${RINGS}; i++) {
    vec4 r = ring[i];
    if (r.w <= 0.0) continue;
    vec2 d = (uv - r.xy) * vec2(ratio, 1.18);
    float far = length(d) + 1e-4;
    float front = 0.012 + r.z * 0.085 / sqrt(fine);
    float behind = front - far;
    float body = smoothstep(-0.012, 0.010, behind) * exp(-max(behind, 0.0) * 17.0 * sqrt(fine));
    float fade = exp(-r.z * 0.52) * smoothstep(0.0, 0.7, r.z) / (0.55 + far * 2.2);
    slope += d / far * cos(behind * 168.0 * fine) * body * fade * r.w;
  }
  // a slow breath over the whole surface, so the light on it is never quite still
  slope += 0.05 * vec2(sin(uv.y * 19.0 + time * 0.55 + uv.x * 7.0), cos(uv.x * 23.0 - time * 0.43 + uv.y * 5.0));
  slope *= wet;
  vec2 bend = slope * vec2(0.0062 / ratio * 1.6, 0.0062);
  vec3 c = texture2D(photo, uv + bend).rgb;
  // the thread: two copies of itself sliding down, so its beads fall without a seam
  float thread = (1.0 - smoothstep(0.004, 0.0085, abs(uv.x - at.x - 0.0035 * (1.0 - uv.y / at.y)))) * step(uv.y, at.y - 0.02);
  if (thread > 0.0) {
    float a = fract(time * 0.9), b = fract(time * 0.9 + 0.5);
    vec3 one = texture2D(photo, uv - vec2(0.0, 0.075 * a)).rgb;
    vec3 two = texture2D(photo, uv - vec2(0.0, 0.075 * b)).rgb;
    c = mix(c, mix(one, two, abs(1.0 - 2.0 * a)), thread * step(0.075, uv.y));
  }
  float lit = dot(slope, normalize(vec2(-0.62, -0.78)));
  c *= 1.0 + 0.55 * lit;
  c += vec3(0.80, 0.90, 0.86) * (pow(max(lit, 0.0), 2.0) * 0.42 + max(lit, 0.0) * 0.035);
  gl_FragColor = vec4(c, 1.0);
}`;

function program(gl: WebGLRenderingContext): WebGLProgram | null {
  const p = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
}

/** Runs until the returned function is called. `touch` is the element whose pointer disturbs the water. */
export function runWater(canvas: HTMLCanvasElement, img: HTMLImageElement, touch: HTMLElement, options: WaterOptions): (() => void) | null {
  const context = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, failIfMajorPerformanceCaveat: true, powerPreference: 'low-power' });
  if (!context) return null;
  const gl = context;
  // Some browsers do not count drawing without a graphics chip as a "caveat". It is one: it would keep the processor busy.
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  if (info && /swiftshader|llvmpipe|softpipe|basic render/i.test(String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)))) {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return null;
  }
  const prog = program(gl);
  if (!prog) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const u = (name: string) => gl.getUniformLocation(prog, name);
  const [uFit, uRatio, uAt, uStill, uTime, uRing, uFine] = ['fit', 'ratio', 'at', 'still', 'time', 'ring', 'fine'].map(u);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [k, value] of [
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
  ])
    gl.texParameteri(gl.TEXTURE_2D, k, value);
  try {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
  } catch {
    return null; // a picture from another origin
  }

  const ratio = img.naturalWidth / img.naturalHeight;
  gl.uniform1f(uRatio, ratio);
  gl.uniform2f(uAt, options.at[0], options.at[1]);
  gl.uniform3f(uStill, options.still ? (options.still.axis === 'x' ? 0 : 1) : -1, options.still?.from ?? 0, options.still?.to ?? 1);

  gl.uniform1f(uFine, options.fine ?? 1);

  const fit = { x: 0, y: 0, w: 1, h: 1 };
  let scale = Math.min(window.devicePixelRatio || 1, 1.5);
  const size = () => {
    const box = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(box.width * scale));
    canvas.height = Math.max(1, Math.round(box.height * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
    const [px, py] = getComputedStyle(img).objectPosition.split(' ').map((s) => parseFloat(s) / 100);
    const frame = box.width / box.height;
    fit.w = frame > ratio ? 1 : frame / ratio;
    fit.h = frame > ratio ? ratio / frame : 1;
    fit.x = (1 - fit.w) * (Number.isFinite(px) ? px : 0.5);
    fit.y = (1 - fit.h) * (Number.isFinite(py) ? py : 0.5);
    gl.uniform4f(uFit, fit.x, fit.y, fit.w, fit.h);
  };
  size();
  const resized = new ResizeObserver(size);
  resized.observe(canvas);

  const rings = Array.from({ length: RINGS }, () => ({ x: 0, y: 0, born: -99, strength: 0 }));
  let next = 0;
  const drop = (x: number, y: number, strength: number, now: number) => {
    rings[next] = { x, y, born: now, strength };
    next = (next + 1) % RINGS;
  };

  // A pointer moving over the water leaves small rings. Nothing depends on it, and a swipe still scrolls.
  let last = { x: 0, y: 0, t: 0 };
  let clock = 0;
  const onPointer = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    if (e.clientY < box.top || e.clientY > box.bottom) return;
    const down = e.type === 'pointerdown';
    if (!down && (e.pointerType === 'touch' || e.timeStamp - last.t < 170 || Math.hypot(e.clientX - last.x, e.clientY - last.y) < 26)) return;
    last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
    drop(fit.x + ((e.clientX - box.left) / box.width) * fit.w, fit.y + ((e.clientY - box.top) / box.height) * fit.h, down ? options.strength : options.strength * 0.8, clock);
  };
  touch.addEventListener('pointermove', onPointer, { passive: true });
  touch.addEventListener('pointerdown', onPointer, { passive: true });

  let frame = 0;
  let before = 0;
  let due = 0.2;
  let arriving = true;
  let slow = 0;
  let seen = false;
  const data = new Float32Array(RINGS * 4);
  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    const step = before ? (now - before) / 1000 : 0;
    before = now;
    // A machine that cannot keep up gets fewer pixels, then the photograph.
    if (step > 0.045 && step < 0.5) slow += 1;
    else slow = Math.max(0, slow - 0.25);
    if (slow > 14) {
      slow = 0;
      if (scale > 0.8) {
        scale = 0.75;
        size();
      } else return stop();
    }
    clock += Math.min(step, 0.05);
    if (clock >= due) {
      // The first drop after you arrive is the one you notice.
      drop(options.at[0], options.at[1], options.strength * (arriving ? 1.7 : 1), clock);
      arriving = false;
      due = clock + options.pace * (0.8 + Math.random() * 0.5);
    }
    rings.forEach((r, i) => data.set([r.x, r.y, clock - r.born, clock - r.born > 9 ? 0 : r.strength], i * 4));
    gl.uniform4fv(uRing, data);
    gl.uniform1f(uTime, clock);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (!seen) {
      seen = true;
      canvas.dataset.live = '';
    }
  };
  const run = (on: boolean) => {
    cancelAnimationFrame(frame);
    frame = 0;
    before = 0;
    if (!on) {
      arriving = true;
      due = clock + 0.35;
    } else if (!document.hidden) frame = requestAnimationFrame(draw);
  };
  let inView = false;
  const io = new IntersectionObserver(([e]) => {
    inView = e.isIntersecting;
    run(inView);
  });
  io.observe(canvas);
  const onVisibility = () => run(inView);
  document.addEventListener('visibilitychange', onVisibility);

  let stopped = false;
  function stop() {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(frame);
    io.disconnect();
    resized.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    touch.removeEventListener('pointermove', onPointer);
    touch.removeEventListener('pointerdown', onPointer);
    delete canvas.dataset.live;
  }
  return () => {
    stop();
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
}
