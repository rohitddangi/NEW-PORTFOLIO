import React, { useEffect, useRef } from 'react';
import './Background.css';

/* ─── Config ─────────────────────────────────────────────────────────────── */
const DOT_COUNT    = 70;
const MIN_R        = 1.2;
const MAX_R        = 2.6;
const MIN_SPEED    = 0.06;
const MAX_SPEED    = 0.22;
const GLOW_RATIO   = 7;
const MS_PER_FRAME = 1000 / 60;

/* Gold / Champagne palette — matches CSS vars */
const COLORS = [
  [240, 213, 158],
  [223, 186, 115],
  [197, 160,  89],
  [255, 232, 160],
  [210, 175, 100],
  [180, 145,  75],
];

const rand = (a, b) => a + Math.random() * (b - a);

/**
 * Pre-render dot + glow onto a tiny hidden <canvas> element (sprite cache).
 * Called ONCE per dot at init — drawImage reuse is ~10x faster than
 * per-frame radial gradient creation.
 */
function buildSprite(r, col) {
  const glowR = Math.ceil(r * GLOW_RATIO);
  const size  = glowR * 2 + 2;
  const cx    = size / 2;
  const [rv, g, b] = col;

  // Use a regular <canvas> element for compatibility (no OffscreenCanvas)
  const oc  = document.createElement('canvas');
  oc.width  = size;
  oc.height = size;
  const octx = oc.getContext('2d');

  // Soft glow
  const grad = octx.createRadialGradient(cx, cx, 0, cx, cx, glowR);
  grad.addColorStop(0,    `rgba(${rv},${g},${b},0.55)`);
  grad.addColorStop(0.35, `rgba(${rv},${g},${b},0.18)`);
  grad.addColorStop(0.65, `rgba(${rv},${g},${b},0.05)`);
  grad.addColorStop(1,    `rgba(${rv},${g},${b},0)`);
  octx.beginPath();
  octx.arc(cx, cx, glowR, 0, Math.PI * 2);
  octx.fillStyle = grad;
  octx.fill();

  // Bright core dot
  octx.beginPath();
  octx.arc(cx, cx, r, 0, Math.PI * 2);
  octx.fillStyle = `rgba(${rv},${g},${b},0.95)`;
  octx.fill();

  return { oc, size };
}

function makeDot(W, H) {
  const col   = COLORS[Math.floor(Math.random() * COLORS.length)];
  const r     = rand(MIN_R, MAX_R);
  const angle = Math.random() * Math.PI * 2;
  const speed = rand(MIN_SPEED, MAX_SPEED);

  return {
    x:            Math.random() * W,
    y:            Math.random() * H,
    vx:           Math.cos(angle) * speed,
    vy:           Math.sin(angle) * speed,
    sprite:       buildSprite(r, col),
    phase:        Math.random() * Math.PI * 2,
    twinkleSpeed: rand(0.3, 0.9),
    baseAlpha:    rand(0.5, 1.0),
  };
}

/* ─── Component ──────────────────────────────────────────────────────────── */
export default function Background() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    let W = 0, H = 0;
    let dots    = [];
    let raf     = null;
    let running = true;
    let lastT   = 0;

    function resize() {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }

    function init() {
      resize();
      dots = Array.from({ length: DOT_COUNT }, () => makeDot(W, H));
    }

    function loop(t) {
      if (!running) return;
      raf = requestAnimationFrame(loop);

      if (lastT === 0) lastT = t;
      const dt = Math.min((t - lastT) / MS_PER_FRAME, 3);
      lastT = t;

      /* solid black clear */
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, W, H);

      const pad = MAX_R * GLOW_RATIO + 2;

      for (const d of dots) {
        /* gentle twinkle */
        const alpha = d.baseAlpha *
          (0.68 + 0.32 * Math.sin(t * 0.001 * d.twinkleSpeed + d.phase));

        const { oc, size } = d.sprite;
        ctx.globalAlpha = alpha;
        ctx.drawImage(oc, d.x - size / 2, d.y - size / 2, size, size);
        ctx.globalAlpha = 1;

        /* dt-scaled movement — smooth on any frame rate */
        d.x += d.vx * dt;
        d.y += d.vy * dt;

        /* seamless wrap */
        if (d.x < -pad)    d.x = W + pad;
        if (d.x > W + pad) d.x = -pad;
        if (d.y < -pad)    d.y = H + pad;
        if (d.y > H + pad) d.y = -pad;
      }
    }

    init();
    raf = requestAnimationFrame(loop);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="canvas-container">
      <canvas ref={canvasRef} className="canvas-element" />
      <div className="gold-glow-accent glow-top-left" />
      <div className="gold-glow-accent glow-bottom-right" />
      <div className="background-overlay" />
    </div>
  );
}
