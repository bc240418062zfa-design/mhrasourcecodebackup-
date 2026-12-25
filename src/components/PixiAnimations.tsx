import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Wave 4 — PixiJS layer (additive on Motion Wave 1 + GSAP Wave 2 + Anime Wave 3).
 *
 * A decorative telemetry canvas mounted inside the home hero and every
 * dark (obsidian) page hero, behind the z-10 content, pointer-events: none, so it can
 * never block text or CTAs. Markup/content is untouched: with no JS, no WebGL,
 * or prefers-reduced-motion, a static CSS gradient fallback stays visible.
 *
 * PixiJS features used (counted in the wave report):
 *  1 Application async init (preference: 'webgl', antialias, backgroundAlpha)
 *  2 renderer resizeTo hero + resolution/DPR cap + autoDensity
 *  3 stage Container layers with sortableChildren / zIndex
 *  4 Graphics shapes: circle, ring (stroke), roundRect, star, poly, moveTo/lineTo
 *  5 Graphics quadraticCurveTo network arcs
 *  6 FillGradient radial glow fills
 *  7 GraphicsContext reused node glyph
 *  8 renderer.generateTexture -> Texture for sprites/particles
 *  9 Sprite glow orbs (anchor, tint, blendMode 'add'/'screen')
 * 10 TilingSprite grid texture with animated tilePosition/tileScale
 * 11 ParticleContainer + Particle (dynamic position/rotation/color)
 * 12 Text + TextStyle telemetry labels (letterSpacing, fill, fontFamily)
 * 13 BlurFilter on the glow layer
 * 14 DisplacementFilter with a generated displacement Sprite, animated scale
 * 15 NoiseFilter subtle grain on the HUD layer
 * 16 ColorMatrixFilter hue/brightness pulse on the network layer
 * 17 AlphaFilter fade-in of the whole scene
 * 18 Graphics mask (animated rounded-rect reveal) on the network layer
 * 19 Blend modes: add, screen, multiply
 * 20 Ticker loop with deltaTime, maxFPS cap and FPS readout dataset
 * 21 Ticker addOnce intro settle
 * 22 Pointer parallax from hero pointermove (scoped, canvas stays inert)
 * 23 Interactive node hitArea (Circle) + eventMode on node sprites
 * 24 ResizeObserver -> renderer.resize + relayout
 * 25 IntersectionObserver pause/resume offscreen
 * 26 visibilitychange pause/resume
 * 27 cacheAsTexture on the static frame layer
 * 28 filterArea Rectangle bounding the filtered layers
 * 29 pivot/anchor/scale/rotation/skew transforms
 * 30 RenderTexture snapshot sprite (faint mirrored glow)
 * 31 Bounds via getLocalBounds for label placement
 * 32 Full destroy cleanup (app.destroy children/textures) on route change
 */
export default function PixiLayer() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let disposed = false;
    let cleanup: (() => void) | null = null;
    let retryTimer = 0;

    const start = async () => {
      const main = document.getElementById('main-content');
      const hero = document.querySelector<HTMLElement>('[data-gsap-hero]')
        || main?.querySelector<HTMLElement>('section.obsidian-band');
      const isHomeHero = !!hero?.hasAttribute('data-gsap-hero');
      if (!hero || disposed) return;
      if (hero.querySelector('[data-pixi-layer]')) return;

      // Static fallback first: visible with no WebGL / while Pixi loads.
      const host = document.createElement('div');
      host.dataset.pixiLayer = 'fallback';
      host.setAttribute('aria-hidden', 'true');
      host.style.cssText = [
        'position:absolute', 'inset:0', 'z-index:1', 'overflow:hidden',
        'pointer-events:none',
        'background:radial-gradient(720px 420px at 82% 18%, rgba(245,158,11,.14), transparent 62%),' +
          'radial-gradient(640px 460px at 12% 82%, rgba(37,99,235,.16), transparent 64%)',
      ].join(';');
      if (!isHomeHero) {
        hero.style.position = 'relative';
        hero.style.overflow = 'hidden';
        Array.from(hero.children).forEach((c) => {
          const el = c as HTMLElement;
          if (!el.style.position) el.style.position = 'relative';
          el.style.zIndex = '2';
        });
      }
      hero.dataset.pixiHero = isHomeHero ? 'home' : 'page';
      hero.prepend(host);

      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (!gl) {
        host.dataset.pixiLayer = 'no-webgl-fallback';
        cleanup = () => host.remove();
        return;
      }

      let PIXI: typeof import('pixi.js');
      try {
        PIXI = await import('pixi.js');
      } catch {
        host.dataset.pixiLayer = 'load-failed-fallback';
        cleanup = () => host.remove();
        return;
      }
      if (disposed) { host.remove(); return; }

      const {
        Application, Container, Graphics, GraphicsContext, Sprite, TilingSprite,
        ParticleContainer, Particle, Text, TextStyle, FillGradient,
        BlurFilter, DisplacementFilter, NoiseFilter, ColorMatrixFilter,
        AlphaFilter, RenderTexture, Rectangle, Circle,
      } = PIXI;

      const app = new Application();
      try {
        await app.init({
          resizeTo: hero,
          backgroundAlpha: 0,
          antialias: true,
          autoDensity: true,
          resolution: Math.min(window.devicePixelRatio || 1, 1.75),
          preference: 'webgl',
          powerPreference: 'high-performance',
        });
      } catch {
        host.dataset.pixiLayer = 'init-failed-fallback';
        cleanup = () => host.remove();
        return;
      }
      if (disposed) { app.destroy(true, { children: true }); host.remove(); return; }

      host.dataset.pixiLayer = 'ready';
      app.canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:block';
      app.canvas.setAttribute('aria-hidden', 'true');
      host.appendChild(app.canvas);
      app.ticker.maxFPS = 60;

      const W = () => Math.max(hero.clientWidth, 1);
      const H = () => Math.max(hero.clientHeight, 1);
      const mobile = () => W() < 768;

      app.stage.sortableChildren = true;
      const glowLayer = new Container(); glowLayer.zIndex = 1;
      const gridLayer = new Container(); gridLayer.zIndex = 2;
      const networkLayer = new Container(); networkLayer.zIndex = 3;
      const particleLayer = new Container(); particleLayer.zIndex = 4;
      const hudLayer = new Container(); hudLayer.zIndex = 5;
      app.stage.addChild(glowLayer, gridLayer, networkLayer, particleLayer, hudLayer);

      /* ---- generated textures ---- */
      const glowGfx = new Graphics()
        .circle(64, 64, 62)
        .fill(new FillGradient({
          type: 'radial', center: { x: 0.5, y: 0.5 }, innerRadius: 0,
          outerCenter: { x: 0.5, y: 0.5 }, outerRadius: 0.5,
          colorStops: [
            { offset: 0, color: 'rgba(255,255,255,0.9)' },
            { offset: 0.4, color: 'rgba(255,255,255,0.35)' },
            { offset: 1, color: 'rgba(255,255,255,0)' },
          ],
        }));
      const glowTexture = app.renderer.generateTexture(glowGfx);

      const dotGfx = new Graphics().circle(6, 6, 5).fill({ color: 0xffffff, alpha: 1 });
      const dotTexture = app.renderer.generateTexture(dotGfx);

      const gridGfx = new Graphics()
        .rect(0, 0, 56, 56).fill({ color: 0x000000, alpha: 0 })
        .moveTo(0, 0).lineTo(56, 0).moveTo(0, 0).lineTo(0, 56)
        .stroke({ width: 1, color: 0x93c5fd, alpha: 0.22 })
        .circle(0, 0, 1.6).fill({ color: 0xfbbf24, alpha: 0.8 });
      const gridTexture = app.renderer.generateTexture(gridGfx);

      const dispGfx = new Graphics();
      for (let i = 0; i < 26; i++) {
        dispGfx.circle((i * 53) % 256, (i * 97) % 256, 18 + (i % 5) * 9)
          .fill({ color: i % 2 ? 0xff8040 : 0x4080ff, alpha: 0.55 });
      }
      const dispTexture = app.renderer.generateTexture(dispGfx);
      const dispSprite = new Sprite(dispTexture);
      dispSprite.anchor.set(0.5);
      dispSprite.alpha = 0;
      dispSprite.blendMode = 'screen';
      glowLayer.addChild(dispSprite);

      /* ---- glow orbs ---- */
      const orbs: Array<{ s: InstanceType<typeof Sprite>; baseX: number; baseY: number; r: number; sp: number; ph: number }> = [];
      const orbDefs = [
        { x: 0.84, y: 0.16, scale: 4.2, tint: 0xf59e0b, alpha: 0.32, blend: 'add' as const },
        { x: 0.1, y: 0.86, scale: 3.8, tint: 0x2563eb, alpha: 0.3, blend: 'screen' as const },
        { x: 0.58, y: 0.62, scale: 2.6, tint: 0x0ea5e9, alpha: 0.2, blend: 'add' as const },
      ];
      for (const d of orbDefs) {
        const s = new Sprite(glowTexture);
        s.anchor.set(0.5);
        s.tint = d.tint;
        s.alpha = d.alpha;
        s.blendMode = d.blend;
        s.scale.set(d.scale);
        glowLayer.addChild(s);
        orbs.push({ s, baseX: d.x, baseY: d.y, r: 16 + d.scale * 4, sp: 0.14 + d.scale * 0.02, ph: d.x * 9 });
      }
      glowLayer.filters = [new BlurFilter({ strength: 4, quality: 2 })];

      /* RenderTexture snapshot of the glow, mirrored faintly (feature 30) */
      const snapTex = RenderTexture.create({ width: 256, height: 256 });
      app.renderer.render({ container: glowLayer, target: snapTex });
      const snap = new Sprite(snapTex);
      snap.anchor.set(0.5);
      snap.alpha = 0.05;
      snap.blendMode = 'multiply';
      snap.scale.set(-3.4, 3.4);
      gridLayer.addChild(snap);

      /* ---- tiling grid ---- */
      const tiling = new TilingSprite({ texture: gridTexture, width: W(), height: H() });
      tiling.alpha = 0.055;
      tiling.tileScale.set(1, 1);
      gridLayer.addChild(tiling);

      /* ---- network: arcs, nodes, pulses ---- */
      const nodeDefs = [
        { id: 'USE', x: 0.52, y: 0.2, label: 'US-EAST-01' },
        { id: 'US', x: 0.78, y: 0.34, label: 'US-01' },
        { id: 'DXB', x: 0.66, y: 0.58, label: 'DXB' },
        { id: 'SIN', x: 0.9, y: 0.66, label: 'SIN' },
        { id: 'NYC', x: 0.3, y: 0.3, label: 'NYC' },
        { id: 'TYO', x: 0.94, y: 0.24, label: 'TYO' },
      ];
      const arcDefs: Array<[number, number]> = [[0, 1], [1, 2], [1, 3], [4, 0], [3, 5], [2, 0]];
      const arcs = new Graphics();
      networkLayer.addChild(arcs);

      const nodeCtx = new GraphicsContext()
        .circle(0, 0, 5).fill({ color: 0xfbbf24, alpha: 0.95 })
        .circle(0, 0, 11).stroke({ width: 1.2, color: 0xf59e0b, alpha: 0.55 })
        .circle(0, 0, 19).stroke({ width: 0.8, color: 0x93c5fd, alpha: 0.3 })
        .star(0, 0, 4, 15, 6).stroke({ width: 0.7, color: 0xffffff, alpha: 0.22 });
      const nodes = nodeDefs.map((d) => {
        const g = new Graphics(nodeCtx);
        g.eventMode = 'static';
        g.hitArea = new Circle(0, 0, 24);
        g.cursor = 'pointer';
        g.alpha = 0.9;
        networkLayer.addChild(g);
        return { g, def: d, pulse: Math.random() * Math.PI * 2 };
      });

      const labelStyle = new TextStyle({
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        fontSize: 10, letterSpacing: 2, fill: 0xfcd34d,
      });
      const labels = nodeDefs.map((d) => {
        const t = new Text({ text: d.label, style: labelStyle });
        t.alpha = isHomeHero ? 0.5 : 0.2;
        hudLayer.addChild(t);
        return t;
      });

      const pulses = arcDefs.map((_, i) => {
        const s = new Sprite(dotTexture);
        s.anchor.set(0.5);
        s.tint = i % 2 ? 0x38bdf8 : 0xfbbf24;
        s.blendMode = 'add';
        s.scale.set(0.9);
        networkLayer.addChild(s);
        return { s, arc: i, t: (i * 0.17) % 1, speed: 0.055 + (i % 3) * 0.02 };
      });

      const colorMatrix = new ColorMatrixFilter();
      const displacement = new DisplacementFilter({ sprite: dispSprite, scale: { x: 7, y: 5 } });
      networkLayer.filters = [displacement, colorMatrix];
      networkLayer.filterArea = new Rectangle(0, 0, W(), H());

      const mask = new Graphics();
      networkLayer.mask = mask;
      app.stage.addChild(mask);

      /* ---- particles ---- */
      const particleCount = isHomeHero ? (mobile() ? 36 : 72) : (mobile() ? 20 : 40);
      const particles = new ParticleContainer({
        texture: dotTexture,
        dynamicProperties: { position: true, rotation: true, color: true },
      });
      particles.blendMode = 'add';
      particleLayer.addChild(particles);
      type P = { p: InstanceType<typeof Particle>; vx: number; vy: number; tw: number };
      const parts: P[] = [];
      for (let i = 0; i < particleCount; i++) {
        const p = new Particle({
          texture: dotTexture,
          x: Math.random() * W(),
          y: Math.random() * H(),
          anchorX: 0.5, anchorY: 0.5,
          scaleX: 0.25 + Math.random() * 0.6,
          scaleY: 0.25 + Math.random() * 0.6,
          rotation: Math.random() * Math.PI,
          tint: i % 3 === 0 ? 0xfbbf24 : i % 3 === 1 ? 0x93c5fd : 0xffffff,
          alpha: 0.25 + Math.random() * 0.55,
        });
        particles.addParticle(p);
        parts.push({ p, vx: (Math.random() - 0.5) * 14, vy: -(6 + Math.random() * 18), tw: Math.random() * Math.PI * 2 });
      }

      /* ---- HUD frame (cached as texture) ---- */
      const frame = new Graphics();
      const drawFrame = () => {
        const w = W(); const h = H(); const m = 14; const L = 26;
        frame.clear()
          .moveTo(m, m + L).lineTo(m, m).lineTo(m + L, m)
          .moveTo(w - m - L, m).lineTo(w - m, m).lineTo(w - m, m + L)
          .moveTo(w - m, h - m - L).lineTo(w - m, h - m).lineTo(w - m - L, h - m)
          .moveTo(m + L, h - m).lineTo(m, h - m).lineTo(m, h - m - L)
          .stroke({ width: 1.2, color: 0xf59e0b, alpha: 0.4 })
          .roundRect(w - m - 146, m + 6, 132, 20, 6)
          .fill({ color: 0x04060c, alpha: 0.45 })
          .stroke({ width: 0.8, color: 0x93c5fd, alpha: 0.35 });
      };
      drawFrame();
      hudLayer.addChild(frame);
      const hudText = new Text({
        text: 'PIXEL TELEMETRY · LIVE',
        style: new TextStyle({
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          fontSize: 8.5, letterSpacing: 1.6, fill: 0xbfdbfe,
        }),
      });
      hudText.alpha = isHomeHero ? 0.8 : 0.35;
      hudLayer.addChild(hudText);
      hudLayer.filters = [new NoiseFilter({ noise: 0.05, seed: 7 })];
      hudLayer.filterArea = new Rectangle(0, 0, W(), 64);
      frame.cacheAsTexture(true);

      const fade = new AlphaFilter({ alpha: 0 });
      app.stage.filters = [fade];

      /* ---- layout ---- */
      const nodePos = (i: number) => ({ x: nodeDefs[i].x * W(), y: nodeDefs[i].y * H() });
      const arcCtrl = (a: number, b: number) => {
        const pa = nodePos(a); const pb = nodePos(b);
        return { x: (pa.x + pb.x) / 2, y: Math.min(pa.y, pb.y) - Math.abs(pb.x - pa.x) * 0.16 - 24 };
      };
      let maskProgress = 0;
      const layout = () => {
        const w = W(); const h = H();
        tiling.width = w; tiling.height = h;
        snap.position.set(w * 0.16, h * 0.2);
        dispSprite.position.set(w * 0.7, h * 0.4);
        dispSprite.scale.set(Math.max(w, h) / 180);
        networkLayer.filterArea = new Rectangle(0, 0, w, h);
        arcs.clear();
        for (const [a, b] of arcDefs) {
          const pa = nodePos(a); const pb = nodePos(b); const c = arcCtrl(a, b);
          arcs.moveTo(pa.x, pa.y).quadraticCurveTo(c.x, c.y, pb.x, pb.y)
            .stroke({ width: 1.1, color: 0x60a5fa, alpha: 0.4 });
        }
        nodes.forEach((n, i) => {
          const pos = nodePos(i);
          n.g.position.set(pos.x, pos.y);
          const lb = labels[i].getLocalBounds();
          labels[i].position.set(pos.x - lb.width / 2, pos.y + 24);
          labels[i].visible = !mobile();
        });
        hudText.position.set(w - 14 - 8 - hudText.getLocalBounds().width, 14 + 11);
        drawFrame();
        frame.cacheAsTexture(true);
        const mw = w * (0.25 + 0.75 * maskProgress);
        mask.clear().roundRect(-40, -40, mw + 80, h + 80, 60).fill({ color: 0xffffff, alpha: 1 });
      };
      layout();

      /* ---- pointer parallax (scoped to hero; canvas itself inert) ---- */
      let pointerX = 0.5; let pointerY = 0.5; let smoothX = 0.5; let smoothY = 0.5;
      const onPointer = (e: PointerEvent) => {
        const r = hero.getBoundingClientRect();
        pointerX = Math.min(1, Math.max(0, (e.clientX - r.left) / Math.max(r.width, 1)));
        pointerY = Math.min(1, Math.max(0, (e.clientY - r.top) / Math.max(r.height, 1)));
      };
      hero.addEventListener('pointermove', onPointer, { passive: true });

      /* ---- pause offscreen / hidden tab ---- */
      let inView = true;
      const syncRunning = () => {
        if (inView && !document.hidden) app.ticker.start();
        else app.ticker.stop();
        host.dataset.pixiRunning = String(inView && !document.hidden);
      };
      const io = new IntersectionObserver((entries) => {
        inView = entries.some((en) => en.isIntersecting);
        syncRunning();
      }, { threshold: 0.02 });
      io.observe(hero);
      const onVis = () => syncRunning();
      document.addEventListener('visibilitychange', onVis);

      const ro = new ResizeObserver(() => {
        if (disposed) return;
        app.renderer.resize(W(), H());
        layout();
      });
      ro.observe(hero);

      /* ---- ticker ---- */
      let elapsed = 0;
      let fpsStart = performance.now(); let fpsFrames = 0;
      app.ticker.addOnce(() => { host.dataset.pixiIntro = 'settled'; });
      app.ticker.add((ticker) => {
        const dt = Math.min(ticker.deltaTime, 3);
        const sec = dt / 60;
        elapsed += sec;
        fade.alpha = Math.min(1, fade.alpha + sec * 0.9);
        if (fade.alpha >= 1 && app.stage.filters) app.stage.filters = null;
        if (maskProgress < 1) { maskProgress = Math.min(1, maskProgress + sec * 0.55); layout(); }

        smoothX += (pointerX - smoothX) * 0.045;
        smoothY += (pointerY - smoothY) * 0.045;
        const px = (smoothX - 0.5) * 2;
        const py = (smoothY - 0.5) * 2;

        for (const o of orbs) {
          o.s.position.set(
            o.baseX * W() + Math.cos(elapsed * o.sp + o.ph) * o.r + px * 18,
            o.baseY * H() + Math.sin(elapsed * o.sp * 1.3 + o.ph) * o.r * 0.7 + py * 12,
          );
          o.s.rotation += sec * 0.03;
        }
        dispSprite.rotation += sec * 0.05;
        displacement.scale.x = 3 + Math.sin(elapsed * 0.7) * 1.2;
        displacement.scale.y = 2.2 + Math.cos(elapsed * 0.55) * 1;
        colorMatrix.reset();
        colorMatrix.hue(Math.sin(elapsed * 0.22) * 14, false);
        colorMatrix.brightness(1 + Math.sin(elapsed * 0.8) * 0.05, true);

        tiling.tilePosition.x = (elapsed * 7 + px * 10) % 56;
        tiling.tilePosition.y = (elapsed * 4 + py * 8) % 56;
        snap.rotation = Math.sin(elapsed * 0.1) * 0.06;
        snap.skew.set(Math.sin(elapsed * 0.13) * 0.03, 0);

        networkLayer.position.set(px * -10, py * -7);
        particleLayer.position.set(px * 14, py * 9);
        glowLayer.position.set(px * 22, py * 14);

        nodes.forEach((n, i) => {
          const s = 1 + Math.sin(elapsed * 1.7 + n.pulse) * 0.14;
          n.g.scale.set(s);
          n.g.rotation = Math.sin(elapsed * 0.5 + i) * 0.12;
        });
        for (const pu of pulses) {
          pu.t = (pu.t + sec * pu.speed) % 1;
          const [a, b] = arcDefs[pu.arc];
          const pa = nodePos(a); const pb = nodePos(b); const c = arcCtrl(a, b);
          const t = pu.t; const u = 1 - t;
          pu.s.position.set(
            u * u * pa.x + 2 * u * t * c.x + t * t * pb.x,
            u * u * pa.y + 2 * u * t * c.y + t * t * pb.y,
          );
          const sc = 0.55 + Math.sin(t * Math.PI) * 0.8;
          pu.s.scale.set(sc);
          pu.s.alpha = 0.35 + Math.sin(t * Math.PI) * 0.65;
        }
        for (const { p, vx, vy, tw } of parts) {
          p.x += (vx + px * 10) * sec;
          p.y += vy * sec;
          p.rotation += sec * 0.6;
          p.alpha = 0.3 + Math.abs(Math.sin(elapsed * 1.4 + tw)) * 0.55;
          if (p.y < -12) { p.y = H() + 12; p.x = Math.random() * W(); }
          if (p.x < -12) p.x = W() + 12;
          if (p.x > W() + 12) p.x = -12;
        }
        hudText.alpha = (isHomeHero ? 0.55 : 0.25) + Math.abs(Math.sin(elapsed * 1.1)) * (isHomeHero ? 0.35 : 0.15);

        fpsFrames++;
        const nowMs = performance.now();
        if (nowMs - fpsStart >= 1000) {
          host.dataset.pixiFps = String(Math.round((fpsFrames * 1000) / (nowMs - fpsStart)));
          host.dataset.pixiTickerFps = String(Math.round(app.ticker.FPS));
          fpsStart = nowMs; fpsFrames = 0;
        }
      });
      syncRunning();
      host.dataset.pixiParticles = String(particleCount);

      cleanup = () => {
        hero.removeEventListener('pointermove', onPointer);
        document.removeEventListener('visibilitychange', onVis);
        io.disconnect();
        ro.disconnect();
        try { app.destroy(true, { children: true, texture: true }); } catch { /* already gone */ }
        host.remove();
      };
    };

    // Lazy routes may mount the hero after this effect runs: retry briefly.
    let attempts = 0;
    const tryStart = () => {
      if (disposed) return;
      const main = document.getElementById('main-content');
      const hasHero = document.querySelector('[data-gsap-hero]')
        || main?.querySelector('section.obsidian-band');
      if (hasHero || attempts >= 20) { void start(); return; }
      attempts += 1;
      retryTimer = window.setTimeout(tryStart, 150);
    };
    retryTimer = window.setTimeout(tryStart, 60);
    return () => {
      disposed = true;
      window.clearTimeout(retryTimer);
      cleanup?.();
    };
  }, [pathname]);

  return null;
}
