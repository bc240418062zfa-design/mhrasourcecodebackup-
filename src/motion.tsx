import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

const reduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* PixiJS — interactive signal constellation behind every hero */
export function PixiField() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced() || !host.current) return;
    let dead = false;
    let cleanup = () => {};
    (async () => {
      const PIXI = await import('pixi.js');
      if (dead || !host.current) return;
      const app = new PIXI.Application();
      await app.init({ resizeTo: host.current, backgroundAlpha: 0, antialias: true, resolution: Math.min(devicePixelRatio, 1.5) });
      if (dead) { app.destroy(true); return; }
      host.current.appendChild(app.canvas);
      const g = new PIXI.Graphics();
      app.stage.addChild(g);
      const N = innerWidth < 700 ? 46 : 90;
      const pts = Array.from({ length: N }, () => ({
        x: Math.random(), y: Math.random(),
        vx: (Math.random() - .5) * .00045, vy: (Math.random() - .5) * .00045,
        r: 1 + Math.random() * 2.2, c: [0xffb224, 0x39d0a5, 0x8b7cf6, 0xf4efe6][Math.floor(Math.random() * 4)],
      }));
      const mouse = { x: -9, y: -9 };
      const bursts: { x: number; y: number; t: number }[] = [];
      const el = host.current.parentElement!;
      const onMove = (e: PointerEvent) => {
        const b = el.getBoundingClientRect();
        mouse.x = (e.clientX - b.left) / b.width; mouse.y = (e.clientY - b.top) / b.height;
      };
      const onDown = (e: PointerEvent) => {
        const b = el.getBoundingClientRect();
        bursts.push({ x: (e.clientX - b.left) / b.width, y: (e.clientY - b.top) / b.height, t: 0 });
      };
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerdown', onDown);
      let visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) app.ticker.start(); else app.ticker.stop(); });
      io.observe(el);
      let frame = 0;
      app.ticker.maxFPS = 30;
      app.ticker.add(() => {
        if (!visible || document.hidden) return;
        frame++;
        const W = app.screen.width, H = app.screen.height;
        g.clear();
        for (const p of pts) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > 1) p.vx *= -1;
          if (p.y < 0 || p.y > 1) p.vy *= -1;
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < .16 && d > 0) { p.x += dx / d * .0012; p.y += dy / d * .0012; }
        }
        for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
          const a = pts[i], b = pts[j];
          const d = Math.hypot((a.x - b.x) * W, (a.y - b.y) * H);
          if (d < 150) g.moveTo(a.x * W, a.y * H).lineTo(b.x * W, b.y * H)
            .stroke({ width: 1, color: 0xffb224, alpha: .16 * (1 - d / 150) });
        }
        for (const p of pts) g.circle(p.x * W, p.y * H, p.r).fill({ color: p.c, alpha: .9 });
        for (let i = bursts.length - 1; i >= 0; i--) {
          const b = bursts[i]; b.t += .03;
          g.circle(b.x * W, b.y * H, b.t * 190).stroke({ width: 2, color: 0x39d0a5, alpha: Math.max(0, .8 - b.t) });
          if (b.t > .85) bursts.splice(i, 1);
        }
        void frame;
      });
      cleanup = () => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerdown', onDown);
        io.disconnect(); app.destroy(true, { children: true });
      };
    })();
    return () => { dead = true; cleanup(); };
  }, []);
  return <div ref={host} aria-hidden="true" style={{ position: 'absolute', inset: 0 }} />;
}

/* Anime.js — elastic word-by-word headline */
export function AnimeTitle({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (reduced() || !ref.current) return;
    let revert = () => {}; let dead=false;
    (async () => {
      const { animate, stagger } = await import('animejs');
      if (dead || !ref.current) return;
      const anim = animate(ref.current.querySelectorAll('.wi'), {
        translateY: ['55%', '0%'], opacity: [0, 1], rotate: [3, 0],
        duration: 900, delay: stagger(65), ease: 'outExpo',
      });
      revert = () => anim.revert();
    })();
    return () => { dead=true; revert(); };
  }, [text]);
  return (
    <h1 ref={ref}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="w"><span className="wi">{w}&nbsp;</span></span>
      ))}
    </h1>
  );
}

/* GSAP + ScrollTrigger — section reveals, ticker velocity, parallax */
export function useGsapChoreography(route: string) {
  useEffect(() => {
    if (reduced()) return;
    let ctx: { revert: () => void } | undefined; let dead=false;
    (async () => { try {
      const gsapMod = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      const gsap = gsapMod.gsap || gsapMod.default;
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
          gsap.fromTo(el, { y: 44, opacity: 0 }, {
            y: 0, opacity: 1, duration: .9, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>('.card').forEach((el, i) => {
          gsap.fromTo(el, { y: 34, opacity: 0 }, {
            y: 0, opacity: 1, duration: .7, delay: (i % 3) * .08, ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          });
        });
        const hero = document.querySelector('.hero-in');
        if (hero) gsap.to(hero, {
          y: -46, opacity: .35, ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        });
      });
    } catch { /* content stays visible */ } })();
    return () => { dead=true; ctx?.revert(); };
  }, [route]);
}

/* Motion — spring scroll progress + magnetic-feel buttons */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  return <motion.div className="progress" style={{ scaleX, width: '100%' }} aria-hidden="true" />;
}

export const Spring = motion;
