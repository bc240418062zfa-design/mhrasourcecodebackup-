import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useMotionValue, useSpring, useScroll, useMotionValueEvent, AnimatePresence } from 'motion/react';

/**
 * AnimationSuite v2 — all four libraries used TOTALLY, one owner per property:
 *  - PixiJS  : full hero scene (aurora nebula, 3-depth constellation, pointer
 *              magnetism, click bursts, mouse trail, rotating wireframe globe)
 *              + a second fiber-wave canvas band lower on the page.
 *  - GSAP    : pinned hero scrub timeline, horizontal-scroll showcase,
 *              section storytelling, image parallax, progress rail, marquee velocity.
 *  - Anime.js: elastic char-stagger headline + hover letter wave, counters,
 *              SVG draw-on everywhere, staggered card entrances, morphing shapes.
 *  - Motion  : route transitions, spring CTAs (plus MotionPrimitives: magnetic,
 *              tilt, reveals, scroll progress, marquee, accordion/menu springs).
 * Pixi/GSAP/Anime are dynamically imported; first paint stays light and the
 * static page is fully readable with no-JS, reduced motion, or chunk failure.
 */

const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const saveData = () =>
  typeof navigator !== 'undefined' &&
  Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

/** Motion design tokens — one language across all four engines. */
export const MOTION_TOKENS = {
  duration: { instant: 0.16, fast: 0.32, base: 0.62, slow: 0.95, epic: 1.6 },
  ease: {
    outExpo: 'outExpo', outElastic: 'outElastic(1, .68)', inOut: 'inOutQuad',
    gsapOut: 'power3.out', gsapScrub: 'none',
  },
  spring: {
    cta: { stiffness: 420, damping: 17 },
    route: { stiffness: 210, damping: 27, mass: 0.9 },
    menu: { stiffness: 320, damping: 30 },
    cursor: { stiffness: 120, damping: 22, mass: 0.6 },
  },
  intensity: { revealY: 56, cardY: 52, parallax: 7, skewMax: 2.4 },
  color: { sky: 0x38bdf8, blue: 0x60a5fa, amber: 0xf59e0b, emerald: 0x34d399, violet: 0xa78bfa },
} as const;

/* ================================================================== */
/* PixiJS — full interactive hero scene                                */
/* ================================================================== */
export const PixiHeroCanvas: React.FC = () => {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || prefersReduced() || saveData()) return;
    let destroyed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const { Application, Graphics, BlurFilter } = await import('pixi.js');
        if (destroyed) return;
        const app = new Application();
        await app.init({
          resizeTo: host,
          backgroundAlpha: 0,
          antialias: true,
          resolution: Math.min(window.devicePixelRatio || 1, 1.5),
          autoDensity: true,
        });
        if (destroyed) { app.destroy(true, { children: true }); return; }
        app.canvas.setAttribute('aria-hidden', 'true');
        app.canvas.style.cssText =
          'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
        host.appendChild(app.canvas);
        app.ticker.maxFPS = 30;

        const small = () => host.clientWidth < 640;
        const COLORS = [0x38bdf8, 0x60a5fa, 0xf59e0b, 0x34d399, 0xa78bfa];
        interface P { x: number; y: number; vx: number; vy: number; r: number; c: number; depth: number; tw: number }
        const mk = (n: number, depth: number, rMin: number, rMax: number, sp: number): P[] =>
          Array.from({ length: n }, (_, i) => ({
            x: Math.random() * host.clientWidth,
            y: Math.random() * host.clientHeight,
            vx: (Math.random() - 0.5) * sp,
            vy: (Math.random() - 0.5) * sp,
            r: rMin + Math.random() * (rMax - rMin),
            c: COLORS[i % COLORS.length],
            depth,
            tw: Math.random() * Math.PI * 2,
          }));
        const layers: P[][] = small()
          ? [mk(40, 0.3, 0.6, 1.2, 0.12), mk(30, 0.65, 1, 2, 0.25), mk(14, 1, 1.8, 3, 0.4)]
          : [mk(90, 0.3, 0.6, 1.3, 0.12), mk(64, 0.65, 1, 2.2, 0.25), mk(30, 1, 1.8, 3.4, 0.42)];
        const all = layers.flat();

        interface Burst { x: number; y: number; vx: number; vy: number; life: number; c: number }
        const bursts: Burst[] = [];
        const trail: { x: number; y: number; life: number }[] = [];
        const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
        const section = host.closest('section') ?? host;
        const onMove = (e: PointerEvent) => {
          const rect = host.getBoundingClientRect();
          pointer.tx = e.clientX - rect.left;
          pointer.ty = e.clientY - rect.top;
          trail.push({ x: pointer.tx, y: pointer.ty, life: 1 });
          if (trail.length > 42) trail.shift();
        };
        const onLeave = () => { pointer.tx = -9999; pointer.ty = -9999; };
        const onDown = (e: PointerEvent) => {
          const rect = host.getBoundingClientRect();
          const x = e.clientX - rect.left; const y = e.clientY - rect.top;
          for (let i = 0; i < 42; i++) {
            const a = (i / 42) * Math.PI * 2 + Math.random() * 0.3;
            const sp = 1.2 + Math.random() * 3.4;
            bursts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, c: COLORS[i % COLORS.length] });
          }
          ripples.push({ x, y, r: 6, life: 1 });
        };
        section.addEventListener('pointermove', onMove as EventListener);
        section.addEventListener('pointerleave', onLeave);
        section.addEventListener('pointerdown', onDown as EventListener);

        const auroraG = new Graphics();
        try { auroraG.filters = [new BlurFilter({ strength: 55, quality: 3 })]; } catch { /* unblurred fallback */ }
        app.stage.addChild(auroraG);
        const g = new Graphics();
        app.stage.addChild(g);
        const ripples: { x: number; y: number; r: number; life: number }[] = [];
        let t = 0;

        const drawGlobe = (cx: number, cy: number, R: number, rot: number) => {
          // rotating wireframe globe: latitude rings + spinning longitude ellipses
          for (let i = -3; i <= 3; i++) {
            const yy = cy + (i / 3.6) * R;
            const rr = Math.sqrt(Math.max(0, R * R - (yy - cy) * (yy - cy)));
            g.ellipse(cx, yy, rr, rr * 0.16).stroke({ width: 1, color: 0x38bdf8, alpha: 0.13 });
          }
          for (let i = 0; i < 6; i++) {
            const phase = rot + (i * Math.PI) / 6;
            const rx = Math.abs(Math.cos(phase)) * R;
            g.ellipse(cx, cy, Math.max(rx, 0.5), R).stroke({ width: 1, color: 0x60a5fa, alpha: 0.11 });
          }
          g.circle(cx, cy, R).stroke({ width: 1.2, color: 0x7dd3fc, alpha: 0.22 });
          // orbiting hub nodes
          for (let i = 0; i < 5; i++) {
            const a = rot * 1.6 + (i * Math.PI * 2) / 5;
            const nx = cx + Math.cos(a) * R * 1.12;
            const ny = cy + Math.sin(a) * R * 0.42;
            g.circle(nx, ny, 3).fill({ color: COLORS[i % COLORS.length], alpha: 0.95 });
            g.circle(nx, ny, 8).fill({ color: COLORS[i % COLORS.length], alpha: 0.14 });
          }
        };

        const draw = () => {
          t += 0.016;
          const w = host.clientWidth; const h = host.clientHeight;
          // eased pointer for buttery magnetism
          if (pointer.tx > -100) {
            if (pointer.x < -100) { pointer.x = pointer.tx; pointer.y = pointer.ty; }
            pointer.x += (pointer.tx - pointer.x) * 0.12;
            pointer.y += (pointer.ty - pointer.y) * 0.12;
          } else { pointer.x = -9999; pointer.y = -9999; }

          g.clear();
          auroraG.clear();
          // layered aurora nebula, slowly breathing (BlurFilter layer)
          const blobs: [number, number, number, number, number][] = [
            [0.82, 0.14, 0.5, 0x1d4ed8, 0.10],
            [0.1, 0.88, 0.44, 0xf59e0b, 0.05],
            [0.45, 0.55, 0.55, 0x0ea5e9, 0.045],
            [0.95, 0.8, 0.38, 0x7c3aed, 0.05],
            [0.2, 0.15, 0.34, 0x059669, 0.04],
          ];
          blobs.forEach(([fx, fy, fr, c, a], i) => {
            const bx = w * fx + Math.sin(t * 0.35 + i * 1.7) * w * 0.03;
            const by = h * fy + Math.cos(t * 0.28 + i * 2.3) * h * 0.05;
            const br = Math.min(w, h) * fr * (1 + Math.sin(t * 0.5 + i) * 0.08);
            auroraG.circle(bx, by, br).fill({ color: c, alpha: a * 1.6 });
            auroraG.circle(bx, by, br * 0.55).fill({ color: c, alpha: a * 1.4 });
          });
          if (pointer.x > -100) {
            g.circle(pointer.x, pointer.y, 170).fill({ color: 0x38bdf8, alpha: 0.08 });
            g.circle(pointer.x, pointer.y, 80).fill({ color: 0xf59e0b, alpha: 0.06 });
          }

          // wireframe globe, right side on desktop, faint centre on phone
          const gx = small() ? w * 0.5 : w * 0.79;
          const gy = small() ? h * 0.3 : h * 0.42;
          drawGlobe(gx, gy, Math.min(w, h) * (small() ? 0.34 : 0.3), t * 0.22);

          // mouse trail ribbon
          for (let i = 1; i < trail.length; i++) {
            const a = trail[i - 1]; const b = trail[i];
            g.moveTo(a.x, a.y).lineTo(b.x, b.y)
              .stroke({ width: 2.2 * b.life, color: 0xf59e0b, alpha: 0.35 * b.life });
          }
          trail.forEach((p) => { p.life -= 0.03; });
          while (trail.length && trail[0].life <= 0) trail.shift();

          // particles: drift + magnetism + twinkle, depth parallax vs pointer
          const px = pointer.x > -100 ? (pointer.x / w - 0.5) : 0;
          const py = pointer.y > -100 ? (pointer.y / h - 0.5) : 0;
          for (const p of all) {
            p.x += p.vx; p.y += p.vy;
            const dx = pointer.x - p.x; const dy = pointer.y - p.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 220 * 220 && d2 > 46 * 46) {
              const pull = 0.006 * p.depth;
              p.x += dx * pull; p.y += dy * pull;
            }
            if (p.x < -12) p.x = w + 12; else if (p.x > w + 12) p.x = -12;
            if (p.y < -12) p.y = h + 12; else if (p.y > h + 12) p.y = -12;
          }
          const LINK = small() ? 105 : 145;
          const mid = layers[1].concat(layers[2]);
          for (let i = 0; i < mid.length; i++) {
            for (let j = i + 1; j < mid.length; j++) {
              const a = mid[i]; const b = mid[j];
              const d = Math.hypot(a.x - b.x, a.y - b.y);
              if (d < LINK) {
                g.moveTo(a.x - px * 14 * a.depth, a.y - py * 14 * a.depth)
                  .lineTo(b.x - px * 14 * b.depth, b.y - py * 14 * b.depth)
                  .stroke({ width: 1, color: 0x60a5fa, alpha: 0.2 * (1 - d / LINK) });
              }
            }
            const a = mid[i];
            const pd = Math.hypot(pointer.x - a.x, pointer.y - a.y);
            if (pd < 230) {
              g.moveTo(a.x, a.y).lineTo(pointer.x, pointer.y)
                .stroke({ width: 1.1, color: 0xf59e0b, alpha: 0.42 * (1 - pd / 230) });
            }
          }
          for (const p of all) {
            const tw = 0.55 + 0.45 * Math.sin(t * 2.2 + p.tw);
            const ox = -px * 22 * p.depth; const oy = -py * 22 * p.depth;
            if (p.depth === 1) g.circle(p.x + ox, p.y + oy, p.r * 3.2).fill({ color: p.c, alpha: 0.12 * tw });
            g.circle(p.x + ox, p.y + oy, p.r).fill({ color: p.c, alpha: 0.9 * tw });
          }
          // expanding click ripple rings
          for (let i = ripples.length - 1; i >= 0; i--) {
            const rp = ripples[i];
            rp.r += 7; rp.life -= 0.02;
            if (rp.life <= 0) { ripples.splice(i, 1); continue; }
            g.circle(rp.x, rp.y, rp.r).stroke({ width: 2, color: 0x38bdf8, alpha: 0.55 * rp.life });
            g.circle(rp.x, rp.y, rp.r * 0.62).stroke({ width: 1.4, color: 0xf59e0b, alpha: 0.45 * rp.life });
          }
          // click bursts
          for (let i = bursts.length - 1; i >= 0; i--) {
            const b = bursts[i];
            b.x += b.vx; b.y += b.vy; b.vx *= 0.94; b.vy = b.vy * 0.94 + 0.03; b.life -= 0.022;
            if (b.life <= 0) { bursts.splice(i, 1); continue; }
            g.circle(b.x, b.y, 2.4 * b.life + 0.6).fill({ color: b.c, alpha: 0.95 * b.life });
          }
        };
        app.ticker.add(draw);

        const io = new IntersectionObserver(
          ([e]) => { if (e.isIntersecting && !document.hidden) app.ticker.start(); else app.ticker.stop(); },
          { threshold: 0.02 },
        );
        io.observe(host);
        const onVis = () => { if (document.hidden) app.ticker.stop(); else app.ticker.start(); };
        document.addEventListener('visibilitychange', onVis);
        cleanup = () => {
          io.disconnect();
          document.removeEventListener('visibilitychange', onVis);
          section.removeEventListener('pointermove', onMove as EventListener);
          section.removeEventListener('pointerleave', onLeave);
          section.removeEventListener('pointerdown', onDown as EventListener);
          app.destroy(true, { children: true });
        };
      } catch { /* decoration only — static hero remains */ }
    })();
    return () => { destroyed = true; cleanup?.(); };
  }, []);

  return <div ref={hostRef} aria-hidden="true" data-pixi-hero className="absolute inset-0 overflow-hidden pointer-events-none" />;
};

/* ================================================================== */
/* PixiJS — second moment: flowing optical-fiber wave band             */
/* ================================================================== */
export const PixiWaveBand: React.FC = () => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const host = hostRef.current;
    if (!host || prefersReduced() || saveData()) return;
    let destroyed = false;
    let cleanup: (() => void) | undefined;
    (async () => {
      try {
        const { Application, Graphics } = await import('pixi.js');
        if (destroyed) return;
        const app = new Application();
        await app.init({
          resizeTo: host, backgroundAlpha: 0, antialias: true,
          resolution: Math.min(window.devicePixelRatio || 1, 1.5), autoDensity: true,
        });
        if (destroyed) { app.destroy(true, { children: true }); return; }
        app.canvas.setAttribute('aria-hidden', 'true');
        app.canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
        host.appendChild(app.canvas);
        app.ticker.maxFPS = 30;
        const g = new Graphics();
        app.stage.addChild(g);
        const pointer = { x: -9999, y: -9999 };
        const parent = host.parentElement ?? host;
        const onMove = (e: PointerEvent) => {
          const r = host.getBoundingClientRect();
          pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
        };
        const onLeave = () => { pointer.x = -9999; pointer.y = -9999; };
        parent.addEventListener('pointermove', onMove as EventListener);
        parent.addEventListener('pointerleave', onLeave);
        const COLORS = [0x38bdf8, 0x60a5fa, 0xf59e0b, 0x34d399, 0xa78bfa, 0x7dd3fc];
        let t = 0;
        const draw = () => {
          t += 0.02;
          const w = host.clientWidth; const h = host.clientHeight;
          g.clear();
          for (let s = 0; s < 6; s++) {
            const baseY = h * (0.22 + s * 0.12);
            const amp = h * (0.1 + s * 0.018);
            let started = false;
            for (let x = 0; x <= w; x += 7) {
              let y = baseY
                + Math.sin(x * 0.008 + t * (1.1 + s * 0.16) + s * 1.3) * amp
                + Math.sin(x * 0.021 - t * 1.7 + s) * amp * 0.35;
              if (pointer.x > -100) {
                const d = Math.abs(x - pointer.x);
                if (d < 180) y += (pointer.y - y) * 0.35 * (1 - d / 180);
              }
              if (!started) { g.moveTo(x, y); started = true; } else g.lineTo(x, y);
            }
            g.stroke({ width: s === 2 ? 2.4 : 1.4, color: COLORS[s], alpha: 0.55 });
            // light pulse travelling along each strand
            const pulseX = ((t * 90 * (1 + s * 0.22) + s * 260) % (w + 120)) - 60;
            const pulseY = baseY
              + Math.sin(pulseX * 0.008 + t * (1.1 + s * 0.16) + s * 1.3) * amp
              + Math.sin(pulseX * 0.021 - t * 1.7 + s) * amp * 0.35;
            g.circle(pulseX, pulseY, 4).fill({ color: COLORS[s], alpha: 0.95 });
            g.circle(pulseX, pulseY, 11).fill({ color: COLORS[s], alpha: 0.18 });
          }
        };
        app.ticker.add(draw);
        const io = new IntersectionObserver(
          ([e]) => { if (e.isIntersecting && !document.hidden) app.ticker.start(); else app.ticker.stop(); },
          { threshold: 0.02 },
        );
        io.observe(host);
        const onVis = () => { if (document.hidden) app.ticker.stop(); else app.ticker.start(); };
        document.addEventListener('visibilitychange', onVis);
        cleanup = () => {
          io.disconnect();
          document.removeEventListener('visibilitychange', onVis);
          parent.removeEventListener('pointermove', onMove as EventListener);
          parent.removeEventListener('pointerleave', onLeave);
          app.destroy(true, { children: true });
        };
      } catch { /* decoration only */ }
    })();
    return () => { destroyed = true; cleanup?.(); };
  }, []);
  return <div ref={hostRef} aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none" />;
};

/* ================================================================== */
/* Anime.js — elastic char-stagger headline + hover letter wave        */
/* ================================================================== */
export const AnimeHeadline: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const shouldReduce = useReducedMotion();
  const [revealed, setRevealed] = useState(false);
  const animating = useRef(false);

  const playWave = async (elastic: boolean) => {
    if (!ref.current || animating.current) return;
    try {
      const { animate, stagger } = await import('animejs');
      const chars = ref.current.querySelectorAll('[data-anime-char]');
      animating.current = true;
      animate(chars, {
        translateY: elastic ? ['115%', '0%'] : [0, -14, 0],
        rotate: elastic ? [7, 0] : [0, -4, 0],
        scale: elastic ? [0.6, 1] : [1, 1.12, 1],
        opacity: elastic ? [0, 1] : 1,
        duration: elastic ? 1150 : 620,
        delay: stagger(elastic ? 26 : 18, { from: 'first' }),
        ease: elastic ? 'outElastic(1, .62)' : 'outBack(2.2)',
        onComplete: () => { animating.current = false; },
      });
    } catch { animating.current = false; setRevealed(true); }
  };

  useEffect(() => {
    if (shouldReduce) { setRevealed(true); return; }
    const safety = window.setTimeout(() => setRevealed(true), 1400);
    const kick = window.setTimeout(() => { setRevealed(true); void playWave(true); }, 60);
    return () => { window.clearTimeout(safety); window.clearTimeout(kick); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldReduce]);

  if (shouldReduce) return <h1 className={className}>{text}</h1>;

  return (
    <h1
      ref={ref}
      className={className}
      aria-label={text}
      onPointerEnter={() => void playWave(false)}
    >
      {text.split(' ').map((word, wi) => (
        <React.Fragment key={wi}>
          <span aria-hidden="true" className="inline-block whitespace-nowrap">
            {word.split('').map((ch, ci) => (
              <span key={ci} className="inline-block overflow-visible align-bottom">
                <span
                  data-anime-char
                  className="inline-block will-change-transform"
                  style={{ opacity: revealed ? undefined : 0 }}
                >
                  {ch}
                </span>
              </span>
            ))}
          </span>
          {wi < text.split(' ').length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </h1>
  );
};

/* ================================================================== */
/* Anime.js — telemetry counter (elastic settle)                       */
/* ================================================================== */
interface AnimeCounterProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}
export const AnimeCounter: React.FC<AnimeCounterProps> = ({
  target, decimals = 0, prefix = '', suffix = '', className = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(target);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) { setValue(target); return; }
    let cancelled = false;
    const io = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      try {
        const { animate } = await import('animejs');
        if (cancelled) return;
        const state = { v: 0 };
        animate(state, {
          v: target, duration: 1900, ease: 'outExpo',
          onUpdate: () => { if (!cancelled) setValue(state.v); },
          onComplete: () => { if (!cancelled) setValue(target); },
        });
        animate(el, { scale: [0.82, 1.06, 1], duration: 1900, ease: 'outElastic(1, .7)' });
      } catch { setValue(target); }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => { cancelled = true; io.disconnect(); };
  }, [target]);
  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString();
  return (
    <span ref={ref} className={`inline-block tabular-nums will-change-transform ${className}`}>
      {prefix}{formatted}{suffix}
    </span>
  );
};

/* ================================================================== */
/* Anime.js — morphing gradient shapes floating in the hero            */
/* ================================================================== */
export const AnimeMorphShapes: React.FC = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (prefersReduced() || !ref.current) return;
    let cancelled = false;
    let anim: { revert: () => void } | undefined;
    (async () => {
      try {
        const { animate, stagger } = await import('animejs');
        if (cancelled || !ref.current) return;
        const shapes = ref.current.querySelectorAll('[data-morph]');
        anim = animate(shapes, {
          rotate: [0, 360],
          scale: [1, 1.35, 0.85, 1],
          translateX: (_el: Element, i: number) => [0, (i % 2 ? -34 : 34), 0],
          translateY: (_el: Element, i: number) => [0, (i % 3 ? 26 : -30), 0],
          borderRadius: ['42% 58% 63% 37% / 45% 42% 58% 55%', '63% 37% 42% 58% / 37% 63% 45% 55%', '42% 58% 63% 37% / 45% 42% 58% 55%'],
          duration: 9000,
          delay: stagger(700),
          ease: 'inOutSine',
          loop: true,
        });
      } catch { /* static shapes remain */ }
    })();
    return () => { cancelled = true; anim?.revert(); };
  }, []);
  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      <div data-morph className="absolute -top-16 right-[6%] w-56 h-56 bg-gradient-to-br from-sky-500/25 to-violet-500/20 blur-2xl" style={{ borderRadius: '42% 58% 63% 37% / 45% 42% 58% 55%' }} />
      <div data-morph className="absolute bottom-[8%] left-[3%] w-44 h-44 bg-gradient-to-br from-amber-400/20 to-rose-500/15 blur-2xl" style={{ borderRadius: '63% 37% 42% 58% / 37% 63% 45% 55%' }} />
      <div data-morph className="absolute top-[38%] left-[44%] w-32 h-32 bg-gradient-to-br from-emerald-400/18 to-sky-500/18 blur-xl hidden lg:block" style={{ borderRadius: '50% 50% 38% 62% / 58% 42% 58% 42%' }} />
      <div data-morph className="absolute top-[10%] left-[8%] w-20 h-20 border-2 border-sky-400/30 hidden sm:block" style={{ borderRadius: '38% 62% 55% 45% / 48% 40% 60% 52%' }} />
      <div data-morph className="absolute bottom-[22%] right-[16%] w-14 h-14 border-2 border-amber-400/40 hidden sm:block" style={{ borderRadius: '58% 42% 40% 60% / 45% 58% 42% 55%' }} />
    </div>
  );
};

/* ================================================================== */
/* Anime.js — SVG draw-on + staggered card entrances, every section    */
/* ================================================================== */
export const AnimeDrawOnView: React.FC = () => {
  useEffect(() => {
    if (prefersReduced()) return;
    let cancelled = false;
    const observers: IntersectionObserver[] = [];

    (async () => {
      try {
        const { animate, createDrawable, stagger } = await import('animejs');
        if (cancelled) return;

        // Every SVG path on the page draws itself in when seen.
        document.querySelectorAll<SVGPathElement>('[data-anime-draw]').forEach((path) => {
          if (path.closest('[data-no-anime]')) return;
          const io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) return;
            io.disconnect();
            try {
              animate(createDrawable([path]), {
                draw: ['0 0', '0 1'], duration: 1500, ease: 'inOutQuad',
              });
            } catch { /* path already visible */ }
          }, { threshold: 0.3 });
          io.observe(path);
          observers.push(io);
        });

        // Card grids cascade in with elastic stagger (Anime owns cards;
        // GSAP owns sections/headings/images — no property fights).
        document.querySelectorAll<HTMLElement>('section .grid').forEach((grid) => {
          const cards = Array.from(grid.children).filter(
            (el): el is HTMLElement => el instanceof HTMLElement && el.offsetHeight > 60,
          );
          if (cards.length < 2 || cards.length > 24) return;
          if (grid.closest('[data-hscroll], form, [data-hero], [data-motion-grid]')) return;
          const io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) return;
            io.disconnect();
            animate(cards, {
              translateY: [56, 0],
              rotate: [1.6, 0],
              scale: [0.94, 1],
              opacity: [0, 1],
              duration: 950,
              delay: stagger(85, { grid: undefined, from: 'first' }),
              ease: 'outElastic(1, .78)',
            });
          }, { threshold: 0.12 });
          io.observe(grid);
          observers.push(io);
        });
      } catch { /* static page remains */ }
    })();
    return () => { cancelled = true; observers.forEach((o) => o.disconnect()); };
  }, []);
  return null;
};

/* ================================================================== */
/* GSAP + ScrollTrigger — pinned hero, horizontal showcase, story      */
/* ================================================================== */
export const GsapScrollStory: React.FC = () => {
  useEffect(() => {
    if (prefersReduced()) return;
    let cancelled = false;
    let revert: (() => void) | undefined;
    const cleanups: (() => void)[] = [];

    (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }, { Draggable }, { Observer }, { ScrambleTextPlugin }] =
          await Promise.all([
            import('gsap'),
            import('gsap/ScrollTrigger'),
            import('gsap/Draggable'),
            import('gsap/Observer'),
            import('gsap/ScrambleTextPlugin'),
          ]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger, Draggable, Observer, ScrambleTextPlugin);
        const mm = gsap.matchMedia();

        const ctx = gsap.context(() => {
          /* ---- Pinned hero intro (desktop): scroll scrubs the hero away ---- */
          mm.add('(min-width: 1024px)', () => {
            const hero = document.querySelector<HTMLElement>('[data-hero]');
            if (!hero) return;
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: hero, start: 'top top', end: '+=75%',
                scrub: 1, pin: true, pinType: 'transform', anticipatePin: 1,
              },
            });
            tl.to('[data-hero-content]', { yPercent: -14, scale: 0.94, opacity: 0.12, ease: 'none' }, 0)
              .to('[data-pixi-hero]', { scale: 1.22, opacity: 0.35, ease: 'none' }, 0)
              .to('[data-hero-dock]', { y: 70, opacity: 0, ease: 'none' }, 0)
              .to('[data-hero-frame]', { yPercent: 10, rotate: 1.6, ease: 'none' }, 0);
          });

          /* ---- Horizontal-scroll showcase (desktop; stacked on phone) ---- */
          mm.add('(min-width: 1024px)', () => {
            const wrap = document.querySelector<HTMLElement>('[data-hscroll]');
            const track = document.querySelector<HTMLElement>('[data-hscroll-track]');
            if (!wrap || !track) return;
            track.style.flexWrap = 'nowrap';
            track.style.width = 'max-content';
            const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);
            gsap.to(track, {
              x: () => -dist(),
              ease: 'none',
              scrollTrigger: {
                trigger: wrap, start: 'top top', end: () => `+=${dist()}`,
                scrub: 1, pin: true, pinType: 'transform', anticipatePin: 1, invalidateOnRefresh: true,
              },
            });
            gsap.to('[data-hscroll-progress]', {
              scaleX: 1, ease: 'none',
              scrollTrigger: {
                trigger: wrap, start: 'top top', end: () => `+=${dist()}`, scrub: 1,
              },
            });
            // panels tilt as they travel
            gsap.utils.toArray<HTMLElement>('[data-hscroll-panel]').forEach((panel) => {
              gsap.fromTo(panel, { rotateY: 14, scale: 0.92 }, {
                rotateY: -10, scale: 1, ease: 'none',
                scrollTrigger: { trigger: wrap, start: 'top top', end: () => `+=${dist()}`, scrub: 1 },
              });
            });
          });

          /* ---- Section storytelling: rise, unclip, settle ---- */
          const sections = gsap.utils.toArray<HTMLElement>('section').slice(1);
          sections.forEach((section) => {
            if (section.hasAttribute('data-hscroll')) return;
            gsap.from(section, {
              y: 70, opacity: 0.15, duration: 1.05, ease: 'power3.out',
              scrollTrigger: { trigger: section, start: 'top 90%', once: true },
            });
            section.querySelectorAll('h2').forEach((h2) => {
              gsap.from(h2, {
                y: 44, rotateX: 38, transformPerspective: 700, opacity: 0,
                duration: 0.95, ease: 'power3.out',
                scrollTrigger: { trigger: h2, start: 'top 92%', once: true },
              });
            });
            section.querySelectorAll<HTMLImageElement>('img:not(.absolute):not([data-parallax] img)').forEach((img) => {
              gsap.fromTo(img,
                { yPercent: -7, scale: 1.16 },
                {
                  yPercent: 7, scale: 1.16, ease: 'none',
                  scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true },
                });
            });
          });

          /* ---- Marquee speeds up with scroll velocity ---- */
          const marquee = document.querySelector<HTMLElement>('.animate-marquee-track');
          if (marquee) {
            let resetTimer = 0;
            ScrollTrigger.create({
              start: 0, end: 'max',
              onUpdate: (self) => {
                const v = Math.min(Math.abs(self.getVelocity()) / 900, 3.2);
                marquee.style.animationDuration = `${Math.max(6, 34 / (1 + v))}s`;
                window.clearTimeout(resetTimer);
                resetTimer = window.setTimeout(() => {
                  marquee.style.animationDuration = '';
                }, 420);
              },
            });
          }

          /* ---- ScrambleText: hero kicker decodes on load ---- */
          const kicker = document.querySelector<HTMLElement>('[data-scramble]');
          if (kicker) {
            gsap.to(kicker, {
              duration: 1.7, ease: 'none',
              scrambleText: { text: kicker.textContent ?? '', chars: '01<>/\\|#*+=', revealDelay: 0.25, speed: 0.55 },
            });
          }

          /* ---- Draggable hero frame: throw it, it springs home ---- */
          mm.add('(min-width: 1024px)', () => {
            const frame = document.querySelector<HTMLElement>('[data-hero-frame]');
            const hero = document.querySelector<HTMLElement>('[data-hero]');
            if (!frame || !hero) return;
            const drag = Draggable.create(frame, {
              type: 'x,y', bounds: hero, inertia: false, edgeResistance: 0.72,
              onRelease() {
                gsap.to(frame, { x: 0, y: 0, rotation: 0, duration: 1.15, ease: 'elastic.out(1, 0.42)' });
              },
              onDrag() { gsap.to(frame, { rotation: this.deltaX * 0.14, duration: 0.3 }); },
            })[0];
            return () => drag.kill();
          });

          /* ---- Observer: scroll velocity skews showcase panels ---- */
          const skewSetter = gsap.quickSetter('[data-hscroll-panel]', 'skewY', 'deg');
          const clampSkew = gsap.utils.clamp(-2.4, 2.4);
          let proxy = { skew: 0 };
          const velocityObserver = Observer.create({
            type: 'scroll', tolerance: 12,
            onChangeY(self) {
              const skew = clampSkew(self.velocityY / -420);
              if (Math.abs(skew) > Math.abs(proxy.skew)) {
                proxy.skew = skew;
                gsap.to(proxy, {
                  skew: 0, duration: 0.85, ease: 'power3.out', overwrite: true,
                  onUpdate: () => skewSetter(proxy.skew),
                });
              }
            },
          });

          // Observer is not tracked by gsap.context — kill it explicitly.
          cleanups.push(() => velocityObserver.kill());

          /* ---- Big background words drift opposite the scroll ---- */
          gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((el) => {
            gsap.fromTo(el, { xPercent: 4 }, {
              xPercent: -6, ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
            });
          });
        });
        revert = () => { mm.revert(); ctx.revert(); };
      } catch { /* static page remains fully readable */ }
    })();
    return () => { cancelled = true; cleanups.forEach((fn) => fn()); revert?.(); };
  }, []);
  return null;
};

/* ================================================================== */
/* Horizontal showcase section (GSAP drives it on desktop)             */
/* ================================================================== */
export interface ShowcaseItem { label: string; metric: string }
export const HorizontalShowcase: React.FC<{ items: ShowcaseItem[] }> = ({ items }) => (
  <section
    data-hscroll
    className="relative w-full obsidian-band obsidian-grid border-b border-white/10 overflow-hidden"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20 pb-4 relative z-10">
      <div className="font-mono text-xs uppercase tracking-[0.22em] text-amber-400 font-semibold">
        London — US Hub Watchdesk · 24/7/365
      </div>
      <h2 className="font-headline text-3xl sm:text-5xl text-white font-extrabold tracking-tight mt-3">
        From Physical Glass to Distributed Cloud
      </h2>
      <div className="mt-6 h-[3px] w-full bg-white/10 rounded overflow-hidden hidden lg:block">
        <div
          data-hscroll-progress
          className="h-full w-full origin-left bg-gradient-to-r from-sky-400 via-amber-400 to-emerald-400"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </div>
    <div
      data-hscroll-track
      className="flex flex-col lg:flex-row lg:flex-wrap gap-5 px-4 sm:px-6 lg:px-8 py-10 lg:py-14"
      style={{ perspective: '1200px' }}
    >
      {items.map((item, i) => (
        <article
          key={item.label}
          data-hscroll-panel
          className="relative shrink-0 w-full lg:w-[430px] rounded-3xl border border-white/14 bg-white/[0.045] backdrop-blur-md p-8 lg:p-10 overflow-hidden will-change-transform"
        >
          <div
            aria-hidden="true"
            className={`absolute -top-14 -right-14 w-44 h-44 rounded-full blur-3xl ${
              ['bg-sky-500/30', 'bg-amber-400/25', 'bg-emerald-400/25', 'bg-violet-500/25'][i % 4]
            }`}
          />
          <div className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
            {String(i + 1).padStart(2, '0')} · MIHORA.TECH
          </div>
          <div className="relative font-headline text-4xl lg:text-6xl font-extrabold text-white tracking-tight mt-6 tabular-nums">
            {item.metric}
          </div>
          <div className="relative text-base lg:text-lg text-slate-300 font-medium mt-3">
            {item.label}
          </div>
          <div className="relative mt-8 h-px w-full bg-gradient-to-r from-sky-400/70 via-amber-400/70 to-transparent" />
        </article>
      ))}
    </div>
  </section>
);

/* ================================================================== */
/* Motion — route transition, spring CTA, layout-aware pieces          */
/* ================================================================== */
export const MotionRouteTransition: React.FC<{ routeKey: string; children: React.ReactNode }> = ({ routeKey, children }) => {
  const shouldReduce = useReducedMotion();
  if (shouldReduce) return <div className="w-full">{children}</div>;
  return (
    <motion.div
      key={routeKey}
      className="w-full"
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 210, damping: 27, mass: 0.9 }}
    >
      {children}
    </motion.div>
  );
};

export const MotionCta: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  const shouldReduce = useReducedMotion();
  if (shouldReduce) return <span className={`inline-block ${className}`}>{children}</span>;
  return (
    <motion.span
      className={`inline-block ${className}`}
      whileHover={{ scale: 1.05, y: -2, rotate: -0.6 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 420, damping: 17 }}
    >
      {children}
    </motion.span>
  );
};

/** Floating spring orbs — Motion layout/hover micro-scene for dark bands. */
export const MotionOrbs: React.FC = () => {
  const shouldReduce = useReducedMotion();
  if (shouldReduce) return null;
  const orbs = [
    'top-[12%] left-[6%] w-3 h-3 bg-sky-400',
    'top-[24%] right-[10%] w-2.5 h-2.5 bg-amber-400',
    'bottom-[18%] left-[16%] w-2 h-2 bg-emerald-400',
    'bottom-[30%] right-[22%] w-3.5 h-3.5 bg-violet-400',
    'top-[52%] left-[48%] w-2 h-2 bg-sky-300',
  ];
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((cls, i) => (
        <motion.span
          key={cls}
          className={`absolute rounded-full shadow-[0_0_18px_rgba(56,189,248,0.8)] ${cls}`}
          animate={{ y: [0, -26 - i * 5, 0], x: [0, i % 2 ? 16 : -16, 0], scale: [1, 1.5, 1], opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 5.5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.7 }}
        />
      ))}
    </div>
  );
};

/* ================================================================== */
/* GlobalMotion — FULL-SITE layer mounted in Layout on every route.    */
/* Home keeps its bespoke suite; every other route gets:               */
/*  GSAP section/heading storytelling + image parallax + footer reveal */
/*  Anime.js elastic card cascades + SVG draw-on                       */
/*  PixiJS ambient constellation injected into the page's first band   */
/*  Motion cursor glow + back-to-top spring + progress rail (all pages)*/
/* ================================================================== */
export const GlobalMotion: React.FC<{ routeKey: string }> = ({ routeKey }) => {
  const shouldReduce = useReducedMotion();
  const isHome = routeKey === '/' || routeKey === '';
  const [showTop, setShowTop] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (v) => setShowTop(v > 900));

  // Motion cursor glow (desktop pointers only)
  const mx = useMotionValue(-400); const my = useMotionValue(-400);
  const gx = useSpring(mx, { stiffness: 120, damping: 22, mass: 0.6 });
  const gy = useSpring(my, { stiffness: 120, damping: 22, mass: 0.6 });
  useEffect(() => {
    if (shouldReduce || !window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (e: PointerEvent) => { mx.set(e.clientX - 260); my.set(e.clientY - 260); };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [shouldReduce, mx, my]);

  useEffect(() => {
    if (prefersReduced() || saveData()) return;
    let cancelled = false;
    const cleanups: (() => void)[] = [];
    const timer = window.setTimeout(() => {
      (async () => {
        /* ---- GSAP: progress rail on every page ---- */
        try {
          const [{ gsap }, { ScrollTrigger }] = await Promise.all([
            import('gsap'), import('gsap/ScrollTrigger'),
          ]);
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);
          const ctx = gsap.context(() => {
            gsap.fromTo('[data-progress-rail]', { scaleY: 0 }, {
              scaleY: 1, ease: 'none',
              scrollTrigger: { start: 0, end: 'max', scrub: 0.4 },
            });
            if (!isHome) {
              const main = document.querySelector('main');
              if (!main) return;
              main.querySelectorAll<HTMLElement>('section').forEach((section) => {
                gsap.from(section, {
                  y: 56, opacity: 0.2, duration: 0.95, ease: 'power3.out',
                  scrollTrigger: { trigger: section, start: 'top 92%', once: true },
                });
              });
              main.querySelectorAll<HTMLElement>('h1, h2').forEach((h) => {
                gsap.from(h, {
                  y: 38, rotateX: 32, transformPerspective: 700, opacity: 0,
                  duration: 0.9, ease: 'power3.out',
                  scrollTrigger: { trigger: h, start: 'top 94%', once: true },
                });
              });
              main.querySelectorAll<HTMLImageElement>('img:not(.absolute):not([data-parallax] img)').forEach((img) => {
                gsap.fromTo(img, { yPercent: -6, scale: 1.14 }, {
                  yPercent: 6, scale: 1.14, ease: 'none',
                  scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true },
                });
              });
              const footer = document.querySelector('footer');
              if (footer) {
                gsap.from(footer, {
                  y: 60, opacity: 0.25, duration: 1, ease: 'power3.out',
                  scrollTrigger: { trigger: footer, start: 'top 96%', once: true },
                });
              }
            }
          });
          cleanups.push(() => ctx.revert());
        } catch { /* static remains */ }

        if (isHome || cancelled) return;

        /* ---- Anime.js: card cascades + SVG draw-on ---- */
        try {
          const { animate, createDrawable, stagger } = await import('animejs');
          if (cancelled) return;
          const main = document.querySelector('main');
          main?.querySelectorAll<HTMLElement>('.grid').forEach((grid) => {
            const cards = Array.from(grid.children).filter(
              (el): el is HTMLElement => el instanceof HTMLElement && el.offsetHeight > 60,
            );
            if (cards.length < 2 || cards.length > 24) return;
            if (grid.closest('form, [data-hero], [data-motion-grid]')) return;
            const io = new IntersectionObserver(([e]) => {
              if (!e.isIntersecting) return;
              io.disconnect();
              animate(cards, {
                translateY: [52, 0], rotate: [1.4, 0], scale: [0.95, 1], opacity: [0, 1],
                duration: 920, delay: stagger(80), ease: 'outElastic(1, .8)',
              });
            }, { threshold: 0.1 });
            io.observe(grid);
            cleanups.push(() => io.disconnect());
          });
          main?.querySelectorAll<SVGPathElement>('[data-anime-draw]').forEach((path) => {
            const io = new IntersectionObserver(([e]) => {
              if (!e.isIntersecting) return;
              io.disconnect();
              try {
                animate(createDrawable([path]), { draw: ['0 0', '0 1'], duration: 1400, ease: 'inOutQuad' });
              } catch { /* visible statically */ }
            }, { threshold: 0.3 });
            io.observe(path);
            cleanups.push(() => io.disconnect());
          });
        } catch { /* static remains */ }

        /* ---- PixiJS: ambient constellation in first band ---- */
        if (saveData()) return;
        try {
          const first = document.querySelector<HTMLElement>('main section');
          if (!first || cancelled) return;
          const cs = getComputedStyle(first);
          const prevPosition = first.style.position;
          const prevOverflow = first.style.overflow;
          if (cs.position === 'static') first.style.position = 'relative';
          if (cs.overflow === 'visible') first.style.overflow = 'hidden';
          cleanups.push(() => { first.style.position = prevPosition; first.style.overflow = prevOverflow; });
          const host = document.createElement('div');
          host.setAttribute('aria-hidden', 'true');
          host.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;';
          first.prepend(host);
          cleanups.push(() => host.remove());
          const { Application, Graphics } = await import('pixi.js');
          if (cancelled) return;
          const app = new Application();
          await app.init({
            resizeTo: host, backgroundAlpha: 0, antialias: true,
            resolution: Math.min(window.devicePixelRatio || 1, 1.5), autoDensity: true,
          });
          if (cancelled) { app.destroy(true, { children: true }); return; }
          app.canvas.setAttribute('aria-hidden', 'true');
          app.canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
          host.appendChild(app.canvas);
          app.ticker.maxFPS = 30;
          const COLORS = [0x38bdf8, 0x60a5fa, 0xf59e0b, 0x34d399, 0xa78bfa];
          const N = host.clientWidth < 640 ? 36 : 74;
          const pts = Array.from({ length: N }, (_, i) => ({
            x: Math.random() * Math.max(host.clientWidth, 300),
            y: Math.random() * Math.max(host.clientHeight, 200),
            vx: (Math.random() - 0.5) * 0.32, vy: (Math.random() - 0.5) * 0.32,
            r: 0.8 + Math.random() * 2, c: COLORS[i % COLORS.length],
            tw: Math.random() * Math.PI * 2,
          }));
          const pointer = { x: -9999, y: -9999 };
          const onMove = (e: PointerEvent) => {
            const r = host.getBoundingClientRect();
            pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
          };
          const onLeave = () => { pointer.x = -9999; pointer.y = -9999; };
          first.addEventListener('pointermove', onMove);
          first.addEventListener('pointerleave', onLeave);
          const g = new Graphics();
          app.stage.addChild(g);
          let t = 0;
          const draw = () => {
            t += 0.016;
            const w = host.clientWidth; const h = host.clientHeight;
            g.clear();
            g.circle(w * 0.85, h * 0.1, Math.min(w, h) * 0.55).fill({ color: 0x1d4ed8, alpha: 0.07 });
            g.circle(w * 0.08, h * 0.92, Math.min(w, h) * 0.45).fill({ color: 0xf59e0b, alpha: 0.04 });
            for (const p of pts) {
              p.x += p.vx; p.y += p.vy;
              const dx = pointer.x - p.x; const dy = pointer.y - p.y;
              const d2 = dx * dx + dy * dy;
              if (d2 < 200 * 200 && d2 > 42 * 42) { p.x += dx * 0.005; p.y += dy * 0.005; }
              if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
              if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
            }
            for (let i = 0; i < pts.length; i++) {
              for (let j = i + 1; j < pts.length; j++) {
                const a = pts[i]; const b = pts[j];
                const d = Math.hypot(a.x - b.x, a.y - b.y);
                if (d < 130) {
                  g.moveTo(a.x, a.y).lineTo(b.x, b.y)
                    .stroke({ width: 1, color: 0x60a5fa, alpha: 0.17 * (1 - d / 130) });
                }
              }
            }
            for (const p of pts) {
              const tw = 0.55 + 0.45 * Math.sin(t * 2.2 + p.tw);
              g.circle(p.x, p.y, p.r).fill({ color: p.c, alpha: 0.85 * tw });
            }
          };
          app.ticker.add(draw);
          const io = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting && !document.hidden) app.ticker.start(); else app.ticker.stop(); },
            { threshold: 0.02 },
          );
          io.observe(host);
          const onVis = () => { if (document.hidden) app.ticker.stop(); else app.ticker.start(); };
          document.addEventListener('visibilitychange', onVis);
          cleanups.push(() => {
            io.disconnect();
            document.removeEventListener('visibilitychange', onVis);
            first.removeEventListener('pointermove', onMove);
            first.removeEventListener('pointerleave', onLeave);
            app.destroy(true, { children: true });
          });
        } catch { /* decoration only */ }
      })();
    }, 380);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cleanups.forEach((fn) => { try { fn(); } catch { /* noop */ } });
    };
  }, [routeKey, isHome]);

  if (shouldReduce) {
    return showTop ? (
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0 })}
        className="fixed bottom-6 right-6 z-[56] w-12 h-12 rounded-full bg-blue-700 text-white border border-white/25 cursor-pointer flex items-center justify-center text-lg font-bold"
      >
        ↑
      </button>
    ) : null;
  }
  return (
    <>
      <div
        aria-hidden="true"
        data-progress-rail
        className="fixed left-0 top-0 bottom-0 w-[3px] z-[55] origin-top bg-gradient-to-b from-sky-400 via-amber-400 to-emerald-400 pointer-events-none hidden sm:block"
        style={{ transform: 'scaleY(0)' }}
      />
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 w-[520px] h-[520px] rounded-full pointer-events-none z-[1] hidden lg:block"
        style={{
          x: gx, y: gy,
          background: 'radial-gradient(circle, rgba(56,189,248,0.10) 0%, rgba(245,158,11,0.05) 42%, transparent 68%)',
        }}
      />
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-[56] w-12 h-12 rounded-full bg-gradient-to-br from-sky-500 to-blue-700 text-white shadow-[0_14px_36px_-8px_rgba(2,132,199,0.75)] border border-white/25 cursor-pointer flex items-center justify-center text-lg font-bold"
            initial={{ opacity: 0, y: 34, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 34, scale: 0.7 }}
            whileHover={{ scale: 1.12, rotate: -6 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 380, damping: 20 }}
          >
            ↑
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

/* ================================================================== */
/* Anime.js — glowing pulses travelling a motion path across hero     */
/* ================================================================== */
export const AnimeMotionPath: React.FC = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (prefersReduced() || !ref.current) return;
    let cancelled = false;
    const anims: { revert: () => void }[] = [];
    (async () => {
      try {
        const { animate, createMotionPath, stagger } = await import('animejs');
        if (cancelled || !ref.current) return;
        const path = ref.current.querySelector('[data-motion-path]');
        const dots = ref.current.querySelectorAll('[data-path-dot]');
        if (!path || !dots.length) return;
        anims.push(animate(dots, {
          ...createMotionPath(path as SVGPathElement),
          duration: 7200,
          delay: stagger(2400),
          ease: 'inOutSine',
          loop: true,
        }));
        anims.push(animate(path, { opacity: [0.14, 0.4, 0.14], duration: 5200, ease: 'inOutSine', loop: true }));
      } catch { /* static path remains */ }
    })();
    return () => { cancelled = true; anims.forEach((a) => a.revert()); };
  }, []);
  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-x-0 bottom-[16%] h-40 overflow-visible pointer-events-none hidden md:block">
      <svg className="w-full h-full overflow-visible" viewBox="0 0 1440 160" preserveAspectRatio="none" fill="none">
        <path
          data-motion-path
          d="M -40 130 C 260 20, 520 170, 760 78 S 1240 8, 1490 96"
          stroke="rgba(56,189,248,0.5)"
          strokeWidth="1.6"
          strokeDasharray="7 9"
        />
      </svg>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          data-path-dot
          className={`absolute top-0 left-0 w-3 h-3 -ml-1.5 -mt-1.5 rounded-full will-change-transform ${
            ['bg-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.95)]',
             'bg-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.95)]',
             'bg-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.95)]'][i]
          }`}
        />
      ))}
    </div>
  );
};
