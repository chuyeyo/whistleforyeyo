import { useEffect, useRef } from 'react';

// Butiran salju di satu <canvas>. Dibuat hemat:
// - Bentuk butiran digambar sekali ke kanvas kecil, lalu tinggal "dicap" (drawImage).
// - Berhenti saat tab tidak dilihat.
// - Kalau pengguna minta reduced motion, salju digambar sekali saja dan diam.

const SPRITE = 48; // resolusi gambar satu butiran

function makeSprite(core, edge) {
  const c = document.createElement('canvas');
  c.width = c.height = SPRITE;
  const g = c.getContext('2d');
  const half = SPRITE / 2;
  const grad = g.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, `rgb(${core} / 1)`);
  grad.addColorStop(0.45, `rgb(${core} / 0.9)`);
  grad.addColorStop(0.7, `rgb(${edge} / 0.35)`);
  grad.addColorStop(1, `rgb(${edge} / 0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, SPRITE, SPRITE);
  return c;
}

function readColors() {
  const css = getComputedStyle(document.documentElement);
  return {
    core: css.getPropertyValue('--snow').trim() || '255 255 255',
    edge: css.getPropertyValue('--snow-edge').trim() || '255 255 255',
  };
}

function makeFlake(w, h, anywhere) {
  const depth = Math.random(); // 0 = jauh (kecil, lambat, pudar), 1 = dekat
  return {
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : -10 - Math.random() * 40,
    size: 3 + depth * 7, // diameter, termasuk tepi yang lembut
    speed: 18 + depth * 42, // piksel per detik
    alpha: 0.45 + depth * 0.55,
    sway: 6 + Math.random() * 18,
    phase: Math.random() * Math.PI * 2,
    freq: 0.4 + Math.random() * 0.6,
  };
}

export default function Snowfall() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dark = window.matchMedia('(prefers-color-scheme: dark)');

    let w = 0;
    let h = 0;
    let flakes = [];
    let sprite = null;
    let raf = 0;
    let last = 0;

    const paintSprite = () => {
      const { core, edge } = readColors();
      sprite = makeSprite(core, edge);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Jumlah butiran mengikuti luas layar: HP sekitar 40, laptop sekitar 110.
      const count = Math.round(Math.min(130, Math.max(35, (w * h) / 13000)));
      while (flakes.length < count) flakes.push(makeFlake(w, h, true));
      flakes.length = count;
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        const x = f.x + Math.sin(t / 1000 * f.freq + f.phase) * f.sway;
        ctx.globalAlpha = f.alpha;
        ctx.drawImage(sprite, x - f.size / 2, f.y - f.size / 2, f.size, f.size);
      }
      ctx.globalAlpha = 1;
    };

    const step = (now) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0; // batasi lompatan setelah jeda
      last = now;
      const wind = Math.sin(now / 7000) * 12; // angin pelan yang berubah arah
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speed * dt;
        f.x += wind * dt * (f.size / 10); // butiran dekat lebih terbawa angin
        if (f.y - f.size > h || f.x < -40 || f.x > w + 40) flakes[i] = makeFlake(w, h, false);
      }
      draw(now);
      raf = requestAnimationFrame(step);
    };

    const start = () => {
      if (still || raf) return;
      last = 0;
      raf = requestAnimationFrame(step);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onVisibility = () => (document.hidden ? stop() : start());
    const onResize = () => {
      resize();
      if (still) draw(0);
    };
    const onScheme = () => {
      paintSprite();
      if (still) draw(0);
    };

    paintSprite();
    resize();
    if (still) draw(0);
    else start();

    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    dark.addEventListener('change', onScheme);

    return () => {
      stop();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      dark.removeEventListener('change', onScheme);
    };
  }, []);

  return <canvas ref={ref} className="snowfall" aria-hidden="true" />;
}
