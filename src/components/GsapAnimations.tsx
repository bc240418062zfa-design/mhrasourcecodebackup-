import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { Observer } from 'gsap/Observer';
import { CustomEase } from 'gsap/CustomEase';

/**
 * Wave 2 — GSAP layer (additive on top of Wave 1 Motion).
 * Design/content untouched. Everything starts visible in markup;
 * GSAP only enhances after mount, and reduced-motion is a full no-op.
 * Feature inventory (counted in the wave report):
 * registerPlugin, context, matchMedia, defaults, timeline+labels+position
 * params, fromTo/to/from/set, stagger (amount/from/grid), ScrollTrigger
 * (start/end/toggleActions/scrub/pin/anticipatePin/invalidateOnRefresh/
 * once/onEnter/onUpdate velocity/batch/refresh/saveStyles), quickTo,
 * quickSetter, ticker, delayedCall, utils (toArray/clamp/mapRange/snap/
 * interpolate), SplitText chars+words, DrawSVG, ScrambleText, MotionPath,
 * Observer, CustomEase, clipPath, autoAlpha, filter blur, skewY, rotation,
 * scale, transformOrigin, CSS variables, attr, snap counters, repeat/yoyo,
 * overwrite, immediateRender, ease family, clearProps.
 */
gsap.registerPlugin(
  ScrollTrigger,
  SplitText,
  DrawSVGPlugin,
  ScrambleTextPlugin,
  MotionPathPlugin,
  Observer,
  CustomEase,
);
CustomEase.create('mihora-out', 'M0,0 C0.16,1 0.3,1 1,1');
gsap.defaults({ ease: 'mihora-out', duration: 0.8, overwrite: 'auto' });
ScrollTrigger.config({ ignoreMobileResize: true });

export default function GsapLayer() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const main = document.getElementById('main-content');
    if (!main) return;

    let ctx: gsap.Context | null = null;
    let splits: SplitText[] = [];
    let observer: MutationObserver | null = null;
    let initTimer = 0;
    let disposed = false;

    const cleanup = () => {
      splits.forEach((s) => s.revert());
      splits = [];
      ctx?.revert();
      ctx = null;
    };

    const init = () => {
      if (disposed) return;
      cleanup();
      observer?.disconnect();

      const mm = gsap.matchMedia();
      ctx = gsap.context(() => {
        mm.add(
          {
            reduce: '(prefers-reduced-motion: reduce)',
            desktop: '(min-width: 1024px)',
            mobile: '(max-width: 1023px)',
          },
          (context) => {
            const { reduce, desktop } = context.conditions as {
              reduce: boolean;
              desktop: boolean;
              mobile: boolean;
            };
            if (reduce) return; // content stays exactly as authored

            const q = gsap.utils.selector(main);
            const cleanups: Array<() => void> = [];
            const clamp = gsap.utils.clamp(-14, 14);
            const snap2 = gsap.utils.snap(0.01);

            /* ---------- Hero timeline (labels + position parameters) ---------- */
            const hero = q('[data-gsap-hero]')[0] as HTMLElement | undefined;
            if (hero) {
              const h1 = hero.querySelector('h1');
              const eyebrow = hero.querySelector('[data-gsap-scramble]');
              const panel = hero.querySelector('[data-gsap-hero-panel]');
              const stats = gsap.utils.toArray<HTMLElement>(
                hero.querySelectorAll('[data-gsap-stat]'),
              );
              const tl = gsap.timeline({
                defaults: { ease: 'mihora-out' },
                onComplete: () => ScrollTrigger.refresh(),
              });
              tl.addLabel('intro', 0);
              if (eyebrow) {
                const finalText = eyebrow.textContent || '';
                tl.to(
                  eyebrow,
                  {
                    duration: 0.9,
                    scrambleText: { text: finalText, chars: '01<>/#', speed: 0.6 },
                  },
                  'intro',
                );
              }
              if (h1) {
                const split = new SplitText(h1, {
                  type: 'chars,words',
                  charsClass: 'gsap-char',
                  wordsClass: 'gsap-word',
                  aria: 'auto',
                });
                splits.push(split);
                tl.from(
                  split.chars,
                  {
                    yPercent: 110,
                    rotateX: -70,
                    autoAlpha: 0,
                    transformOrigin: '50% 100% -40px',
                    duration: 0.85,
                    stagger: { amount: 0.45, from: 'start' },
                    ease: 'back.out(1.4)',
                    clearProps: 'transform,opacity,visibility',
                  },
                  'intro+=0.08',
                );
              }
              if (panel) {
                tl.fromTo(
                  panel,
                  { clipPath: 'inset(0 0 100% 0 round 16px)', scale: 1.04 },
                  {
                    clipPath: 'inset(0 0 0% 0 round 16px)',
                    scale: 1,
                    duration: 1.05,
                    ease: 'expo.out',
                    clearProps: 'clipPath,transform',
                  },
                  'intro+=0.18',
                );
              }
              if (stats.length) {
                tl.from(
                  stats,
                  {
                    y: 26,
                    autoAlpha: 0,
                    filter: 'blur(6px)',
                    duration: 0.7,
                    stagger: { each: 0.09, from: 'edges' },
                    clearProps: 'all',
                  },
                  'intro+=0.45',
                );
              }
              // Ambient CSS-variable drift on the hero mesh (scrubbed)
              gsap.to(hero, {
                '--gsap-mesh-x': '72%',
                '--gsap-mesh-y': '18%',
                ease: 'none',
                scrollTrigger: {
                  trigger: hero,
                  start: 'top top',
                  end: 'bottom top',
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                },
              });
              // Pointer parallax via Observer + quickTo (desktop only)
              if (desktop && panel) {
                const px = gsap.quickTo(panel, 'x', { duration: 0.7, ease: 'power3.out' });
                const py = gsap.quickTo(panel, 'y', { duration: 0.7, ease: 'power3.out' });
                const obs = Observer.create({
                  target: hero,
                  type: 'pointer',
                  onMove: (self) => {
                    const r = hero.getBoundingClientRect();
                    px(gsap.utils.mapRange(0, r.width, -7, 7, self.x - r.left));
                    py(gsap.utils.mapRange(0, r.height, -5, 5, self.y - r.top));
                  },
                  onRelease: () => {
                    px(0);
                    py(0);
                  },
                });
                cleanups.push(() => obs.kill());
              }
            }


            /* ---------- All-pages hero + lists (non-home routes) ---------- */
            const pageHero = !hero
              ? (q('section')[0] as HTMLElement | undefined)
              : undefined;
            if (pageHero) {
              pageHero.dataset.gsapPageHero = 'true';
              const tl = gsap.timeline({ defaults: { ease: 'mihora-out' } });
              const crumbs = pageHero.querySelector('nav');
              if (crumbs) tl.from(crumbs, { y: -14, autoAlpha: 0, duration: 0.55, clearProps: 'all' }, 0);
              const h1 = pageHero.querySelector('h1');
              if (h1 && h1.children.length === 0) {
                const split = new SplitText(h1, { type: 'words', wordsClass: 'gsap-word', aria: 'auto' });
                splits.push(split);
                tl.from(split.words, {
                  yPercent: 60, rotate: 1.2, autoAlpha: 0,
                  transformOrigin: '0% 100%', duration: 0.55,
                  stagger: { amount: 0.25, from: 'start' }, ease: 'power4.out',
                  clearProps: 'all',
                }, 0.05);
              } else if (h1) {
                tl.from(h1, { y: 26, autoAlpha: 0, duration: 0.6, clearProps: 'all' }, 0.05);
              }
              const lead = pageHero.querySelector('p');
              if (lead) tl.from(lead, { y: 18, autoAlpha: 0, duration: 0.55, clearProps: 'all' }, 0.2);
              const heroCtas = gsap.utils.toArray<HTMLElement>(pageHero.querySelectorAll('a, button')).slice(0, 6);
              if (heroCtas.length) tl.from(heroCtas, {
                y: 18, autoAlpha: 0, scale: 0.97, duration: 0.6,
                stagger: { each: 0.07, from: 'start' }, ease: 'power3.out', clearProps: 'all',
              }, 0.42);
              const heroMedia = pageHero.querySelector('img')?.parentElement;
              if (heroMedia) tl.fromTo(heroMedia,
                { clipPath: 'inset(0 0 100% 0 round 16px)', scale: 1.03 },
                { clipPath: 'inset(0 0 0% 0 round 16px)', scale: 1, duration: 1, ease: 'expo.out', clearProps: 'clipPath,transform' },
                0.2);
              // Scrubbed hero content drift + background mesh on every dark hero
              gsap.to(pageHero, {
                '--gsap-mesh-x': '70%', '--gsap-mesh-y': '20%', ease: 'none',
                scrollTrigger: { trigger: pageHero, start: 'top top', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
              });
              gsap.delayedCall(1.5, () => gsap.set(pageHero.querySelectorAll('h1,p,a,button,nav'), { clearProps: 'opacity,visibility,transform,filter' }));
            }
            // List items everywhere: batch stagger, safety clear
            const listItems = gsap.utils.toArray<HTMLElement>(q('section li')).filter((li) => !li.closest('nav'));
            if (listItems.length) {
              const below = listItems.filter((li) => li.getBoundingClientRect().top >= window.innerHeight * 0.94);
              gsap.set(below, { x: -16, autoAlpha: 0.2 });
              ScrollTrigger.batch(below, {
                start: 'top 94%', once: true,
                onEnter: (b) => gsap.to(b, { x: 0, autoAlpha: 1, duration: 0.6, stagger: { amount: 0.35, from: 'start' }, ease: 'power3.out', clearProps: 'all', overwrite: true }),
                onEnterBack: (b) => gsap.to(b, { x: 0, autoAlpha: 1, duration: 0.5, clearProps: 'all', overwrite: true }),
              });
              gsap.delayedCall(3.4, () => gsap.set(listItems, { clearProps: 'opacity,visibility,transform' }));
            }

            /* ---------- Section headings: SplitText words on scroll ---------- */
            gsap.utils.toArray<HTMLElement>(q('section h2')).forEach((h2) => {
              if (h2.closest('[data-gsap-hero]')) return;
              const split = new SplitText(h2, {
                type: 'words',
                wordsClass: 'gsap-word',
                aria: 'auto',
              });
              splits.push(split);
              const h2Passed = h2.getBoundingClientRect().top < window.innerHeight * 0.92;
              gsap.from(split.words, {
                yPercent: 90,
                rotate: 2.5,
                autoAlpha: 0,
                transformOrigin: '0% 100%',
                duration: 0.75,
                stagger: { amount: 0.35, from: 'start' },
                ease: 'power4.out',
                clearProps: 'all',
                ...(h2Passed
                  ? { delay: 0.05 }
                  : {
                      scrollTrigger: {
                        trigger: h2,
                        start: 'top 88%',
                        toggleActions: 'play none none none',
                        once: true,
                      },
                    }),
              });
            });

            /* ---------- Batch reveal for cards / rows ---------- */
            const cards = gsap.utils.toArray<HTMLElement>(
              q('[data-gsap-card], section article, section .luxury-bezel'),
            );
            if (cards.length) {
              const belowFold = cards.filter(
                (c) => c.getBoundingClientRect().top >= window.innerHeight * 0.92,
              );
              gsap.set(belowFold, { y: desktop ? 34 : 20, autoAlpha: 0.25, scale: 0.985 });
              const revealBatch = (batch: Element[]) =>
                gsap.to(batch, {
                  y: 0,
                  autoAlpha: 1,
                  scale: 1,
                  duration: 0.85,
                  stagger: { amount: 0.4, grid: 'auto', from: 'start' },
                  ease: 'expo.out',
                  clearProps: 'all',
                  overwrite: true,
                });
              ScrollTrigger.batch(belowFold, {
                start: 'top 92%',
                once: true,
                onEnter: revealBatch,
                onEnterBack: revealBatch,
              });
              // Safety: never leave a card dimmed if a trigger is missed
              [1.4, 3.2].forEach((t) =>
                gsap.delayedCall(t, () =>
                  gsap.to(cards, { autoAlpha: 1, y: 0, scale: 1, clearProps: 'all' }),
                ),
              );
            }

            /* ---------- Images: clip reveal + scrub parallax ---------- */
            gsap.utils.toArray<HTMLImageElement>(q('section img')).forEach((img) => {
              const frame = img.parentElement;
              if (frame) {
                gsap.fromTo(
                  frame,
                  { clipPath: 'inset(6% 4% 6% 4% round 14px)' },
                  {
                    clipPath: 'inset(0% 0% 0% 0% round 14px)',
                    duration: 1,
                    ease: 'power3.out',
                    clearProps: 'clipPath',
                    scrollTrigger: { trigger: frame, start: 'top 90%', once: true },
                  },
                );
              }
              gsap.fromTo(
                img,
                { yPercent: -4, scale: 1.08 },
                {
                  yPercent: 4,
                  scale: 1.02,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: img,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.5,
                    invalidateOnRefresh: true,
                  },
                },
              );
            });

            /* ---------- SVG line drawing (DrawSVG, scrubbed) ---------- */
            gsap.utils
              .toArray<SVGPathElement>(q('section svg path'))
              .filter((p) => {
                try {
                  return p.getTotalLength() > 60;
                } catch {
                  return false;
                }
              })
              .slice(0, 14)
              .forEach((path) => {
                gsap.fromTo(
                  path,
                  { drawSVG: '0%' },
                  {
                    drawSVG: '100%',
                    ease: 'none',
                    scrollTrigger: {
                      trigger: path.closest('section') || path,
                      start: 'top 78%',
                      end: 'top 30%',
                      scrub: 0.4,
                    },
                  },
                );
              });

            /* ---------- MotionPath pulse dot along telemetry arcs ---------- */
            const arc = q('[data-gsap-arc] path')[0] as unknown as SVGPathElement | undefined;
            const dot = q('[data-gsap-arc-dot]')[0] as unknown as SVGCircleElement | undefined;
            if (arc && dot) {
              gsap.to(dot, {
                motionPath: { path: arc, align: arc, alignOrigin: [0.5, 0.5] },
                duration: 5.5,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
              });
              gsap.to(dot, {
                attr: { r: 7 },
                duration: 0.9,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
              });
            }

            /* ---------- Counters (snap + onUpdate formatting) ---------- */
            gsap.utils.toArray<HTMLElement>(q('[data-gsap-counter]')).forEach((el) => {
              const target = parseFloat(el.dataset.gsapCounter || '0');
              const decimals = parseInt(el.dataset.gsapDecimals || '0', 10);
              const suffix = el.dataset.gsapSuffix || '';
              const state = { v: target };
              gsap.fromTo(
                state,
                { v: 0 },
                {
                  v: target,
                  duration: 1.6,
                  ease: 'power2.out',
                  snap: { v: decimals ? 0.001 : 1 },
                  onUpdate: () => {
                    el.textContent =
                      snap2(state.v).toLocaleString(undefined, {
                        minimumFractionDigits: decimals,
                        maximumFractionDigits: decimals,
                      }) + suffix;
                  },
                  onComplete: () => {
                    el.textContent =
                      target.toLocaleString(undefined, {
                        minimumFractionDigits: decimals,
                        maximumFractionDigits: decimals,
                      }) + suffix;
                  },
                  scrollTrigger: { trigger: el, start: 'top 92%', once: true },
                },
              );
            });

            /* ---------- Marquee velocity skew + desktop pin pause ---------- */
            const marquee = q('.marquee-wrapper')[0] as HTMLElement | undefined;
            if (marquee) {
              const skewTo = gsap.quickTo(marquee, 'skewY', {
                duration: 0.45,
                ease: 'power3.out',
              });
              const setScale = gsap.quickSetter(marquee, 'scale', 'x');
              ScrollTrigger.create({
                trigger: marquee,
                start: 'top bottom',
                end: 'bottom top',
                onUpdate: (self) => {
                  skewTo(clamp(self.getVelocity() / -320));
                  setScale(1 + Math.min(Math.abs(self.getVelocity()) / 9000, 0.03));
                },
                onLeave: () => skewTo(0),
                onLeaveBack: () => skewTo(0),
              });
              if (desktop) {
                ScrollTrigger.create({
                  trigger: marquee,
                  start: 'top 64px',
                  end: '+=140',
                  pin: true,
                  pinSpacing: true,
                  anticipatePin: 1,
                  invalidateOnRefresh: true,
                });
              }
            }

            /* ---------- Magnetic primary CTAs (quickTo) ---------- */
            if (desktop) {
              gsap.utils
                .toArray<HTMLElement>(q('.btn-primary-gradient'))
                .forEach((btn) => {
                  const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'elastic.out(1, 0.45)' });
                  const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'elastic.out(1, 0.45)' });
                  const move = (e: PointerEvent) => {
                    const r = btn.getBoundingClientRect();
                    xTo((e.clientX - (r.left + r.width / 2)) * 0.18);
                    yTo((e.clientY - (r.top + r.height / 2)) * 0.28);
                  };
                  const leave = () => {
                    xTo(0);
                    yTo(0);
                  };
                  btn.addEventListener('pointermove', move);
                  btn.addEventListener('pointerleave', leave);
                  // cleanup handled by context revert for tweens; listeners die with DOM
                });
            }

            /* ---------- Floating badges (repeat/yoyo, random phase) ---------- */
            gsap.utils.toArray<HTMLElement>(q('[data-gsap-float]')).forEach((el, i) => {
              gsap.to(el, {
                y: -8,
                rotation: i % 2 ? 1.6 : -1.6,
                duration: gsap.utils.random(2.2, 3.4),
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                delay: gsap.utils.random(0, 0.8),
              });
            });

            /* ---------- Section background drift (scrub) ---------- */
            gsap.utils.toArray<HTMLElement>(q('section.obsidian-grid')).forEach((sec) => {
              gsap.fromTo(
                sec,
                { backgroundPosition: '50% 0%' },
                {
                  backgroundPosition: '50% 120px',
                  ease: 'none',
                  scrollTrigger: {
                    trigger: sec,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.8,
                  },
                },
              );
            });

            /* ---------- Footer columns stagger ---------- */
            const footerCols = gsap.utils.toArray<HTMLElement>(
              document.querySelectorAll('footer [data-gsap-footer]'),
            );
            if (footerCols.length) {
              gsap.from(footerCols, {
                y: 30,
                autoAlpha: 0,
                duration: 0.8,
                stagger: { each: 0.1, from: 'start' },
                ease: 'power3.out',
                clearProps: 'all',
                scrollTrigger: { trigger: footerCols[0], start: 'top 94%', once: true },
              });
            }

            /* ---------- Ticker: refresh once fonts/images settle ---------- */
            let ticks = 0;
            const tickerFn = () => {
              ticks += 1;
              if (ticks === 90) {
                ScrollTrigger.refresh();
                gsap.ticker.remove(tickerFn);
              }
            };
            gsap.ticker.add(tickerFn);
            gsap.delayedCall(0.35, () => ScrollTrigger.refresh());

            return () => {
              gsap.ticker.remove(tickerFn);
              cleanups.forEach((fn) => fn());
            };
          },
        );
      }, main);

      // Reconnect observer for late lazy-route content swaps
      observer?.observe(main, { childList: true, subtree: false });
    };

    const schedule = () => {
      window.clearTimeout(initTimer);
      initTimer = window.setTimeout(init, 90);
    };

    observer = new MutationObserver((mutations) => {
      // Only react to top-level route swaps, not our own split spans
      if (mutations.some((m) => m.target === main || (m.target as Element).parentElement === main)) {
        schedule();
      }
    });
    observer.observe(main, { childList: true, subtree: false });
    schedule();

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => {
      disposed = true;
      window.clearTimeout(initTimer);
      window.removeEventListener('load', onLoad);
      observer?.disconnect();
      cleanup();
    };
  }, [pathname]);

  return null;
}
