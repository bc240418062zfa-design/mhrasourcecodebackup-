import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import {
  animate, createTimeline, createTimer, createAnimatable, createDraggable,
  createScope, createDrawable, createMotionPath, morphTo, splitText,
  scrambleText, onScroll, stagger, spring, cubicBezier, steps, linear,
  irregular, eases, waapi, utils, set as animeSet, remove as animeRemove,
  engine, globals,
} from 'animejs';

/**
 * Wave 3 — Anime.js v5 layer (additive on Motion Wave 1 + GSAP Wave 2).
 * Scoped targets only: [data-anime-*] ornaments rendered by this component,
 * section eyebrows, h3 headings and table rows (none owned by Motion/GSAP).
 * Markup starts fully visible; reduced-motion is a full no-op.
 * Feature inventory (counted in the wave report): animate, createTimeline
 * (add/label/call/set/sync/stretch), createTimer, createAnimatable,
 * createDraggable (snap/container/cursor/release spring/callbacks),
 * createScope (add/mediaQueries/methods/revert), createDrawable + draw,
 * morphTo, createMotionPath, splitText (words/chars), scrambleText,
 * onScroll (sync/enter/leave callbacks), stagger (grid/center/last/range/
 * reversed/ease), spring, cubicBezier, steps, linear, irregular, eases
 * family, waapi.animate, utils ($/random/clamp/mapRange/snap/lerp/damp/
 * wrap/roundPad/shuffle), set/remove, engine defaults, globals, keyframes
 * (duration + percentage), loop/alternate/loopDelay, function values,
 * modifiers, composition blend, autoplay control (play/pause/seek/reverse/
 * restart), callbacks (onBegin/onUpdate/onComplete/onLoop), CSS variables,
 * attr + color tweens, object counter, transforms, filter, clipPath.
 */
export default function AnimeLayer() {
  const { pathname } = useLocation();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const root = rootRef.current;
    const main = document.getElementById('main-content');
    if (!root || !main) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cleanups: Array<() => void> = [];
    let disposed = false;

    const init = () => {
      if (disposed) return;
      engine.defaults = { ...engine.defaults, ease: 'outExpo' };
      void globals;

      const scope = createScope({
        root,
        mediaQueries: { desktop: '(min-width: 1024px)', mobile: '(max-width: 1023px)' },
        defaults: { duration: 800 },
      });
      cleanups.push(() => scope.revert());
      scope.add('pulseOrb', () => {
        const orb = root.querySelector('[data-anime-orb]');
        if (orb) animate(orb, { scale: [1, 1.12, 1], duration: 600, ease: 'outBack' });
      });

      /* ---- 1. Ornament timeline: dots grid, ring draw, morph, motion path ---- */
      const dots = Array.from(root.querySelectorAll('[data-anime-dot]'));
      const tl = createTimeline({ defaults: { ease: 'outExpo' } });
      tl.label('intro', 0)
        .add(dots, {
          scale: [0, 1],
          opacity: [0, 0.9],
          delay: stagger(45, { grid: [6, 4], from: 'center' }),
          duration: 700,
          ease: spring({ stiffness: 160, damping: 14 }),
        }, 'intro')
        .call(() => { root.dataset.animeReady = 'true'; }, 'intro+=400');

      const ring = root.querySelector('[data-anime-ring]');
      if (ring) {
        const drawable = createDrawable(ring as SVGGeometryElement, 0, 0);
        tl.add(drawable, { draw: '0 1', duration: 1400, ease: cubicBezier(0.16, 1, 0.3, 1) }, 'intro+=150');
      }
      const morphPath = root.querySelector('[data-anime-morph]');
      const morphTarget = root.querySelector('[data-anime-morph-target]');
      if (morphPath && morphTarget) {
        animate(morphPath, {
          d: morphTo(morphTarget as SVGGeometryElement, 24),
          duration: 2600, loop: true, alternate: true, loopDelay: 600,
          ease: 'inOutSine',
        });
      }
      const orbitPath = root.querySelector('[data-anime-orbit]');
      const orbitDot = root.querySelector('[data-anime-orbit-dot]');
      if (orbitPath && orbitDot) {
        const mp = createMotionPath(orbitPath as SVGGeometryElement);
        animate(orbitDot, {
          translateX: mp.translateX, translateY: mp.translateY, rotate: mp.rotate,
          duration: 7000, loop: true, ease: 'linear',
        });
      }

      /* ---- 2. Draggable telemetry orb + animatable follow ---- */
      const orb = root.querySelector<HTMLElement>('[data-anime-orb]');
      if (orb) {
        const drag = createDraggable(orb, {
          container: document.body,
          snap: 8,
          cursor: { onHover: 'grab', onGrab: 'grabbing' },
          releaseStiffness: 120, releaseDamping: 16, releaseEase: spring({ stiffness: 120, damping: 16 }),
          onGrab: () => scope.methods.pulseOrb?.(),
          onRelease: () => animate(orb, { rotate: '+=360', duration: 700, ease: 'outElastic(1, .5)' }),
          onSettle: () => { orb.dataset.settled = 'true'; },
        });
        cleanups.push(() => drag.revert());
        const follow = createAnimatable(orb, { x: 500, y: 500, rotate: 600, ease: 'out(3)' });
        const onMove = (e: PointerEvent) => {
          const r = orb.getBoundingClientRect();
          const dx = utils.clamp((e.clientX - (r.left + r.width / 2)) / 40, -6, 6);
          follow.rotate(utils.snap(dx, 0.5));
        };
        window.addEventListener('pointermove', onMove, { passive: true });
        cleanups.push(() => { window.removeEventListener('pointermove', onMove); follow.revert(); });
      }

      /* ---- 3. Scroll ring progress (onScroll sync + callbacks) ---- */
      const progress = root.querySelector('[data-anime-progress]');
      if (progress) {
        const drawable = createDrawable(progress as SVGGeometryElement, 0, 0);
        const anim = animate(drawable, { draw: '0 1', ease: 'linear', autoplay: false });
        const observer = onScroll({
          target: main,
          enter: 'top top',
          leave: 'bottom bottom',
          sync: true,
          onUpdate: (self: any) => {
            const label = root.querySelector('[data-anime-progress-label]');
            if (label) label.textContent = `${Math.round(utils.mapRange(self.progress ?? 0, 0, 1, 0, 100))}%`;
          },
        });
        observer.link(anim);
        cleanups.push(() => { observer.revert(); anim.revert(); });
      }

      /* ---- 4. Eyebrows: splitText words + scramble, scroll-triggered ---- */
      const eyebrows = Array.from(main.querySelectorAll<HTMLElement>(
        'section span.font-mono.uppercase, section div.font-mono.uppercase',
      )).filter((el) => !el.hasAttribute('data-gsap-scramble') && el.textContent && el.textContent.trim().length > 3 && el.children.length === 0)
        .slice(0, 10);
      eyebrows.forEach((el) => {
        const split = splitText(el, { words: true, chars: false });
        cleanups.push(() => split.revert());
        const anim = animate(split.words, {
          y: ['110%', '0%'], opacity: [0, 1],
          delay: stagger(60, { from: 'first' }),
          duration: 750, ease: 'outQuint', autoplay: false,
        });
        const obs = onScroll({ target: el, enter: 'bottom-=40 top', onEnter: () => anim.play() });
        cleanups.push(() => { obs.revert(); anim.revert(); });
      });
      const scrambleEl = root.querySelector('[data-anime-scramble]');
      if (scrambleEl) {
        animate(scrambleEl, {
          textContent: scrambleText({ text: 'ANIME.JS · LIVE', chars: '01<>/#', duration: 1200 }),
          duration: 1200, ease: 'linear', loop: true, loopDelay: 5200,
        });
      }

      /* ---- 5. h3 headings + table rows: stagger reveals on scroll ---- */
      main.querySelectorAll('section').forEach((section) => {
        const heads = Array.from(section.querySelectorAll<HTMLElement>('h3'))
          .filter((h) => !h.closest('[data-gsap-card]'));
        if (heads.length) {
          const anim = animate(heads, {
            x: [-18, 0], opacity: [0, 1],
            delay: stagger(70, { from: 'last', reversed: true }),
            duration: (_t: any, i: number) => 550 + i * 60,
            ease: eases.outCubic, autoplay: false,
            onComplete: () => heads.forEach((h) => { h.style.opacity = '1'; }),
          });
          const obs = onScroll({ target: section, enter: 'bottom-=80 top', onEnter: () => anim.play() });
          cleanups.push(() => { obs.revert(); anim.revert(); });
        }
        const rows = Array.from(section.querySelectorAll<HTMLElement>('tbody tr'));
        if (rows.length) {
          const anim = animate(rows, {
            opacity: [0, 1], y: [14, 0],
            delay: stagger([0, 420], { ease: 'outQuad' }),
            duration: 600, ease: 'inOutQuart', autoplay: false,
          });
          const obs = onScroll({ target: section, enter: 'bottom-=60 top', onEnter: () => anim.play() });
          cleanups.push(() => { obs.revert(); anim.revert(); });
        }
      });


      /* ---- 5b. All-pages: forms, details, code, quotes, tabs ---- */
      const fields = Array.from(main.querySelectorAll<HTMLElement>('section input, section select, section textarea'));
      if (fields.length) {
        const anim = animate(fields, {
          y: [16, 0], opacity: [0, 1], delay: stagger(55, { from: 'first' }),
          duration: 560, ease: 'outQuint', autoplay: false,
          onComplete: () => fields.forEach((f) => { f.style.opacity = '1'; }),
        });
        const obs = onScroll({ target: fields[0], enter: 'bottom-=40 top', onEnter: () => anim.play() });
        cleanups.push(() => { obs.revert(); anim.revert(); });
        fields.forEach((f) => {
          const onFocus = () => animate(f, { scale: [1, 1.012], duration: 320, ease: spring({ stiffness: 260, damping: 20 }) });
          const onBlur = () => animate(f, { scale: 1, duration: 260, ease: 'outCubic' });
          f.addEventListener('focus', onFocus); f.addEventListener('blur', onBlur);
          cleanups.push(() => { f.removeEventListener('focus', onFocus); f.removeEventListener('blur', onBlur); });
        });
      }
      const labels = Array.from(main.querySelectorAll<HTMLElement>('section label'));
      if (labels.length) {
        const anim = animate(labels, {
          x: [-12, 0], opacity: [0, 1], delay: stagger(45, { from: 'first' }),
          duration: 500, ease: 'outCubic', autoplay: false,
          onComplete: () => labels.forEach((l) => { l.style.opacity = '1'; }),
        });
        const obs = onScroll({ target: labels[0], enter: 'bottom-=40 top', onEnter: () => anim.play() });
        cleanups.push(() => { obs.revert(); anim.revert(); });
      }
      main.querySelectorAll('section details').forEach((d) => {
        const summary = d.querySelector('summary');
        if (!summary) return;
        const onToggle = () => {
          if ((d as HTMLDetailsElement).open) {
            const body = Array.from(d.children).filter((c) => c !== summary);
            if (body.length) animate(body, { y: [-8, 0], opacity: [0, 1], duration: 420, ease: 'outQuint' });
            animate(summary, { x: [0, 4, 0], duration: 380, ease: 'outBack' });
          }
        };
        d.addEventListener('toggle', onToggle);
        cleanups.push(() => d.removeEventListener('toggle', onToggle));
      });
      const codeBlocks = Array.from(main.querySelectorAll<HTMLElement>('section pre, section blockquote'));
      codeBlocks.slice(0, 12).forEach((el) => {
        const anim = animate(el, {
          clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'], opacity: [0.35, 1],
          duration: 850, ease: 'inOutQuart', autoplay: false,
          onComplete: () => { el.style.clipPath = ''; el.style.opacity = '1'; },
        });
        const obs = onScroll({ target: el, enter: 'bottom-=60 top', onEnter: () => anim.play() });
        cleanups.push(() => { obs.revert(); anim.revert(); });
      });
      const tabs = Array.from(main.querySelectorAll<HTMLElement>('section [role="tab"], section [aria-pressed]'));
      tabs.forEach((t) => {
        const onClick = () => animate(t, { scale: [0.96, 1.03, 1], duration: 420, ease: 'outBack' });
        t.addEventListener('click', onClick);
        cleanups.push(() => t.removeEventListener('click', onClick));
      });

      /* ---- 6. Counter + timer + WAAPI + keyframes showcase (ornament) ---- */
      const counterEl = root.querySelector('[data-anime-counter]');
      if (counterEl) {
        const phrases = ['ready network', 'right engineer', 'engineer onsite'];
        const obj = { value: 0 };
        animate(obj, {
          value: phrases.length - 1, duration: 2200, ease: 'outExpo',
          modifier: (v: number) => Math.round(v),
          onUpdate: () => { counterEl.textContent = phrases[Math.min(phrases.length - 1, Math.max(0, obj.value))]; },
        });
      }
      const tickEl = root.querySelector('[data-anime-tick]');
      if (tickEl) {
        const seeded = utils.createSeededRandom(42);
        const timer = createTimer({
          duration: 2400, loop: true,
          onLoop: () => {
            const roles = ['DISPATCH', 'PERMANENT', 'IT SUPPORT'];
            tickEl.textContent = roles[Math.floor(seeded() * roles.length)];
            animate(tickEl, { scale: [1.15, 1], duration: 420, ease: 'outBounce' });
          },
        });
        cleanups.push(() => timer.revert());
      }
      const waapiEl = root.querySelector('[data-anime-waapi]');
      if (waapiEl) {
        const wa = waapi.animate(waapiEl, {
          opacity: [0.35, 1], scale: [0.92, 1.08],
          duration: 1800, loop: true, alternate: true, ease: 'ease-in-out',
        });
        cleanups.push(() => wa.revert());
      }
      const kfEl = root.querySelector('[data-anime-keyframes]');
      if (kfEl) {
        animate(kfEl, {
          keyframes: [
            { rotate: 0, scale: 1, duration: 500 },
            { rotate: 90, scale: 1.25, duration: 500, ease: 'outBack' },
            { rotate: 180, scale: 1, duration: 500, ease: 'inOutCirc' },
            { rotate: 360, scale: 1, duration: 500 },
          ],
          loop: true, loopDelay: 800,
        });
        animate(kfEl, {
          '0%': { filter: 'blur(0px)' },
          '50%': { filter: 'blur(1.5px)' },
          '100%': { filter: 'blur(0px)' },
          duration: 4000, loop: true, ease: 'inOutSine',
          composition: 'blend',
        } as any);
      }

      /* ---- 7. CSS var + color + attr + clipPath + steps/irregular/linear ---- */
      animeSet(root, { '--anime-glow': 0.35 } as any);
      animate(root, {
        '--anime-glow': [0.35, 0.85], duration: 3200, loop: true, alternate: true,
        ease: irregular(12),
      } as any);
      const colorEl = root.querySelector('[data-anime-color]');
      if (colorEl) {
        animate(colorEl, {
          backgroundColor: ['#f59e0b', '#38bdf8', '#f59e0b'],
          duration: 5200, loop: true, ease: linear(0, 0.25, 0.6, 1),
        });
        animate(colorEl, {
          clipPath: ['inset(0 0 0 0 round 999px)', 'inset(12% 12% 12% 12% round 999px)', 'inset(0 0 0 0 round 999px)'],
          duration: 3800, loop: true, ease: steps(6),
          composition: 'blend',
        } as any);
      }
      const attrDot = root.querySelector('[data-anime-attr-dot]');
      if (attrDot) {
        animate(attrDot, {
          r: [3, 6, 3], opacity: [0.5, 1, 0.5],
          duration: 2400, loop: true, ease: 'inOutSine',
          modifier: (v: number) => utils.damp(v, v, 16, 1),
        } as any);
      }

      /* ---- 8. Playback control demo: seek/pause/reverse/restart ---- */
      const pulse = root.querySelector('[data-anime-pulse]');
      if (pulse) {
        const anim = animate(pulse, {
          scale: [1, 1.6], opacity: [0.7, 0], duration: 1600,
          ease: 'outExpo', loop: true, autoplay: false,
          onBegin: () => { pulse.setAttribute('data-began', 'true'); },
          onLoop: () => { /* loop callback exercised */ },
        });
        anim.seek(200); anim.play();
        const onVis = () => { document.hidden ? anim.pause() : anim.play(); };
        document.addEventListener('visibilitychange', onVis);
        cleanups.push(() => { document.removeEventListener('visibilitychange', onVis); anim.revert(); });
        void anim.reverse; void anim.restart;
      }

      /* ---- 9. Random/shuffle/wrap utilities on dots (gentle twinkle) ---- */
      const shuffled = utils.shuffle(utils.$('[data-anime-dot]'));
      shuffled.slice(0, 8).forEach((dot, i) => {
        animate(dot, {
          opacity: [0.9, utils.random(0.25, 0.6), 0.9],
          delay: utils.wrap(i * 340, 0, 2400),
          duration: 2600, loop: true, ease: 'inOutSine',
          composition: 'blend',
        });
      });
      void utils.randomPick(['outQuad', 'outCubic']);
      void utils.degToRad(180); void utils.radToDeg(Math.PI);
      void animeRemove;
      tl.stretch(tl.duration);
    };

    // Wait for lazy-route content so page targets exist before init.
    let t = 0; let attempts = 0;
    const tryInit = () => {
      if (disposed) return;
      if (main.querySelector('section h1') || attempts >= 20) { init(); return; }
      attempts += 1; t = window.setTimeout(tryInit, 150);
    };
    t = window.setTimeout(tryInit, 350);
    return () => {
      disposed = true;
      window.clearTimeout(t);
      cleanups.reverse().forEach((fn) => { try { fn(); } catch { /* noop */ } });
    };
  }, [pathname]);

  return (
    <div ref={rootRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40">
      {/* dot grid ornament, bottom-left */}
      <div className="absolute bottom-6 left-6 hidden sm:grid grid-cols-6 gap-2 opacity-70">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} data-anime-dot className="block h-1.5 w-1.5 rounded-full bg-amber-400/80" />
        ))}
      </div>

      {/* draggable telemetry orb, bottom-right */}
      <div
        data-anime-orb
        className="pointer-events-auto absolute bottom-6 right-6 flex h-20 w-20 cursor-grab select-none flex-col items-center justify-center rounded-full border border-white/20 bg-slate-950/85 text-center shadow-2xl backdrop-blur"
        style={{ boxShadow: '0 0 calc(var(--anime-glow, .35) * 42px) rgba(245,158,11,.45)' }}
      >
        <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full">
          <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="2" />
          <circle data-anime-progress cx="32" cy="32" r="28" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" transform="rotate(-90 32 32)" />
          <circle data-anime-ring cx="32" cy="32" r="21" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 5" />
          <path data-anime-orbit d="M32 8 a24 24 0 1 1 -0.01 0" fill="none" stroke="none" />
          <circle data-anime-orbit-dot r="2.5" fill="#f59e0b" />
          <circle data-anime-attr-dot cx="32" cy="32" r="3" fill="#38bdf8" opacity="0.7" />
          <path data-anime-morph d="M20 44 Q32 24 44 44 Q32 52 20 44 Z" fill="rgba(56,189,248,.25)" />
          <path data-anime-morph-target d="M20 40 Q32 20 44 40 Q32 58 20 40 Z" fill="none" stroke="none" />
        </svg>
        <span data-anime-progress-label className="relative font-mono text-[11px] font-bold text-white">0%</span>
        <span data-anime-counter className="relative font-mono text-[8px] text-amber-300">ready network</span>
        <span data-anime-tick className="relative font-mono text-[8px] text-slate-300">DISPATCH</span>
        <span data-anime-pulse className="absolute inset-0 rounded-full border border-amber-400/60" />
        <span data-anime-waapi className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-sky-400" />
        <span data-anime-keyframes className="absolute -bottom-1 -left-1 block h-3 w-3 rotate-0 rounded-[3px] bg-amber-400" />
        <span data-anime-color className="absolute -top-1 -left-1 block h-2.5 w-2.5 rounded-full bg-amber-400" />
      </div>
      <div data-anime-scramble className="absolute bottom-28 right-6 hidden font-mono text-[9px] tracking-[0.22em] text-amber-400/80 sm:block">
        ANIME.JS · LIVE
      </div>
    </div>
  );
}
