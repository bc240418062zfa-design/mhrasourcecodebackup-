import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

/**
 * AnimationSuite — four-library choreography for mihora.tech.
 * Each library owns exactly one job so nothing fights over a property:
 *  - PixiJS  : hero interactive canvas (particles + optical links, pointer-reactive)
 *  - GSAP    : scroll storytelling (section reveals + image parallax via ScrollTrigger)
 *  - Anime.js: headline word stagger, telemetry counters, SVG arc draw-on
 *  - Motion  : micro-interactions (hover/tap springs; see also MotionPrimitives)
 * PixiJS / GSAP / Anime.js are dynamically imported so first paint stays light.
 * Everything degrades to the static, fully-readable page when motion is
 * reduced, data-saver is on, or a chunk fails to load.
 */

const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const saveData = () =>
  typeof navigator !== 'undefined' &&
  Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

/* ------------------------------------------------------------------ */
/* PixiJS — pointer-reactive particle / optical-link hero canvas       */
/* ------------------------------------------------------------------ */
export const PixiHeroCanvas: React.FC = () => {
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
          resizeTo: host,
          backgroundAlpha: 0,
          antialias: true,
          resolution: Math.min(window.devicePixelRatio || 1, 1.5),
          autoDensity: true,
        });
        if (destroyed) {
          app.destroy(true, { children: true });
          return;
        }
        app.canvas.setAttribute('aria-hidden', 'true');
        app.canvas.style.cssText =
          'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
        host.appendChild(app.canvas);
        app.ticker.maxFPS = 30;

        const isSmall = () => host.clientWidth < 640;
        const COUNT = isSmall() ? 34 : 72;
        const LINK = isSmall() ? 110 : 150;
        const COLORS = [0x38bdf8, 0x60a5fa, 0xf59e0b, 0x34d399];

        interface P { x: number; y: number; vx: number; vy: number; r: number; c: number }
        const pts: P[] = Array.from({ length: COUNT }, (_, i) => ({
          x: Math.random() * host.clientWidth,
          y: Math.random() * host.clientHeight,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1 + Math.random() * 1.8,
          c: COLORS[i % COLORS.length],
        }));

        const pointer = { x: -9999, y: -9999 };
        const section = host.closest('section') ?? host;
        const onMove = (e: PointerEvent) => {
          const rect = host.getBoundingClientRect();
          pointer.x = e.clientX - rect.left;
          pointer.y = e.clientY - rect.top;
        };
        const onLeave = () => { pointer.x = -9999; pointer.y = -9999; };
        section.addEventListener('pointermove', onMove as EventListener);
        section.addEventListener('pointerleave', onLeave);

        const g = new Graphics();
        app.stage.addChild(g);

        const draw = () => {
          const w = host.clientWidth;
          const h = host.clientHeight;
          g.clear();
          // soft aurora pools
          g.circle(w * 0.82, h * 0.18, Math.min(w, h) * 0.42).fill({ color: 0x1d4ed8, alpha: 0.055 });
          g.circle(w * 0.12, h * 0.85, Math.min(w, h) * 0.36).fill({ color: 0xf59e0b, alpha: 0.028 });
          if (pointer.x > -100) {
            g.circle(pointer.x, pointer.y, 130).fill({ color: 0x38bdf8, alpha: 0.07 });
          }
          for (const p of pts) {
            p.x += p.vx; p.y += p.vy;
            // gentle attraction toward the pointer, then release
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 180 * 180 && d2 > 40 * 40) {
              p.x += dx * 0.004;
              p.y += dy * 0.004;
            }
            if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
            if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
          }
          for (let i = 0; i < pts.length; i++) {
            for (let j = i + 1; j < pts.length; j++) {
              const a = pts[i]; const b = pts[j];
              const dx = a.x - b.x; const dy = a.y - b.y;
              const d = Math.hypot(dx, dy);
              if (d < LINK) {
                g.moveTo(a.x, a.y).lineTo(b.x, b.y)
                  .stroke({ width: 1, color: 0x60a5fa, alpha: 0.16 * (1 - d / LINK) });
              }
            }
            const a = pts[i];
            const pd = Math.hypot(pointer.x - a.x, pointer.y - a.y);
            if (pd < 190) {
              g.moveTo(a.x, a.y).lineTo(pointer.x, pointer.y)
                .stroke({ width: 1, color: 0xf59e0b, alpha: 0.35 * (1 - pd / 190) });
            }
          }
          for (const p of pts) {
            g.circle(p.x, p.y, p.r).fill({ color: p.c, alpha: 0.85 });
          }
        };
        app.ticker.add(draw);

        // Pause when off-screen or tab hidden — zero idle cost.
        const io = new IntersectionObserver(
          ([entry]) => { if (entry.isIntersecting && !document.hidden) app.ticker.start(); else app.ticker.stop(); },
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
          app.destroy(true, { children: true });
        };
      } catch {
        /* canvas is decoration only — static hero remains fully usable */
      }
    })();

    return () => {
      destroyed = true;
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none"
    />
  );
};

/* ------------------------------------------------------------------ */
/* Anime.js — headline word stagger                                    */
/* ------------------------------------------------------------------ */
export const AnimeHeadline: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const shouldReduce = useReducedMotion();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (shouldReduce || !ref.current) { setRevealed(true); return; }
    let cancelled = false;
    const safety = window.setTimeout(() => setRevealed(true), 1200);
    (async () => {
      try {
        const { animate, stagger } = await import('animejs');
        if (cancelled || !ref.current) return;
        const words = ref.current.querySelectorAll('[data-anime-word]');
        setRevealed(true);
        animate(words, {
          translateY: ['110%', '0%'],
          rotate: [4, 0],
          opacity: [0, 1],
          duration: 850,
          delay: stagger(55),
          ease: 'outExpo',
        });
      } catch {
        setRevealed(true);
      }
    })();
    return () => { cancelled = true; window.clearTimeout(safety); };
  }, [shouldReduce]);

  if (shouldReduce) return <h1 className={className}>{text}</h1>;

  return (
    <h1 ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
          <span
            data-anime-word
            className="inline-block will-change-transform"
            style={{ opacity: revealed ? undefined : 0 }}
          >
            {word}
          </span>
          {i < text.split(' ').length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </h1>
  );
};

/* ------------------------------------------------------------------ */
/* Anime.js — telemetry counter                                        */
/* ------------------------------------------------------------------ */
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
          v: target,
          duration: 1600,
          ease: 'outExpo',
          onUpdate: () => { if (!cancelled) setValue(state.v); },
          onComplete: () => { if (!cancelled) setValue(target); },
        });
      } catch {
        setValue(target);
      }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => { cancelled = true; io.disconnect(); };
  }, [target]);

  const formatted = decimals > 0
    ? value.toFixed(decimals)
    : Math.round(value).toLocaleString();

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}{formatted}{suffix}
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* Anime.js — SVG optical-arc draw-on when the mesh scrolls into view  */
/* ------------------------------------------------------------------ */
export const AnimeDrawOnView: React.FC = () => {
  useEffect(() => {
    if (prefersReduced()) return;
    const paths = Array.from(document.querySelectorAll<SVGPathElement>('[data-anime-draw]'));
    if (!paths.length) return;
    let cancelled = false;
    const io = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      try {
        const { animate, createDrawable, stagger } = await import('animejs');
        if (cancelled) return;
        animate(createDrawable(paths), {
          draw: ['0 0', '0 1'],
          duration: 1800,
          delay: stagger(160),
          ease: 'inOutQuad',
        });
      } catch { /* arcs already visible statically */ }
    }, { threshold: 0.25 });
    io.observe(paths[0]);
    return () => { cancelled = true; io.disconnect(); };
  }, []);
  return null;
};

/* ------------------------------------------------------------------ */
/* GSAP + ScrollTrigger — section storytelling + image parallax        */
/* ------------------------------------------------------------------ */
export const GsapScrollStory: React.FC = () => {
  useEffect(() => {
    if (prefersReduced()) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
          const sections = gsap.utils.toArray<HTMLElement>('section').slice(1);
          sections.forEach((section) => {
            // Section entrance: rise + settle, once, transform/opacity only.
            gsap.from(section, {
              y: 44,
              opacity: 0.25,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: { trigger: section, start: 'top 88%', once: true },
            });
            // Headings drift a touch slower than the section for depth.
            section.querySelectorAll('h2').forEach((h2) => {
              gsap.from(h2, {
                y: 26,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: { trigger: h2, start: 'top 90%', once: true },
              });
            });
            // Photographic parallax (skip absolutely-positioned stage images).
            section.querySelectorAll<HTMLImageElement>('img:not(.absolute)').forEach((img) => {
              gsap.fromTo(img,
                { yPercent: -3.5, scale: 1.08 },
                {
                  yPercent: 3.5,
                  scale: 1.08,
                  ease: 'none',
                  scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true },
                });
            });
          });
        });
        revert = () => ctx.revert();
      } catch { /* static page remains fully readable */ }
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);
  return null;
};

/* ------------------------------------------------------------------ */
/* Motion — spring hover/tap wrapper for calls to action               */
/* ------------------------------------------------------------------ */
export const MotionCta: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  const shouldReduce = useReducedMotion();
  if (shouldReduce) return <span className={`inline-block ${className}`}>{children}</span>;
  return (
    <motion.span
      className={`inline-block ${className}`}
      whileHover={{ scale: 1.035, y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
    >
      {children}
    </motion.span>
  );
};
