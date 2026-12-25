export type ProcessControls = {
  play: () => void;
  pause: () => void;
  restart: () => void;
  seek: (progress: number) => void;
};

const q = <T extends Element>(root: ParentNode, selector: string) => root.querySelector<T>(selector);
const qa = <T extends Element>(root: ParentNode, selector: string) => Array.from(root.querySelectorAll<T>(selector));

export async function setupGsap(root: HTMLElement, reducedMotion: boolean): Promise<() => void> {
  if (reducedMotion) return () => undefined;
  const [{ gsap }, { ScrollTrigger }, { MotionPathPlugin }, { DrawSVGPlugin }, { Observer }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('gsap/MotionPathPlugin'),
    import('gsap/DrawSVGPlugin'),
    import('gsap/Observer'),
  ]);
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, DrawSVGPlugin, Observer);
  gsap.config({ nullTargetWarn: false });
  gsap.defaults({ ease: 'power3.out', duration: 0.85, overwrite: 'auto' });

  const cleanups: Array<() => void> = [];
  const ctx = gsap.context(() => {
    const select = gsap.utils.selector(root);
    const clamp = gsap.utils.clamp(-10, 10);
    const mapTilt = gsap.utils.mapRange(-0.5, 0.5, -5, 5);
    const snapStep = gsap.utils.snap(1);
    const interpolateColour = gsap.utils.interpolate('#f5b301', '#2dd4bf');
    void snapStep;

    gsap.set(select('[data-gsap-progress]'), { scaleX: 0, transformOrigin: 'left center' });
    gsap.to(select('[data-gsap-progress]'), {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        invalidateOnRefresh: true,
      },
    });

    gsap.utils.toArray<HTMLElement>(select('[data-reveal]')).forEach((element, index) => {
      gsap.fromTo(element,
        { y: 34, rotate: index % 2 ? 0.35 : -0.35, clipPath: 'inset(0 0 8% 0 round 18px)' },
        {
          y: 0,
          rotate: 0,
          clipPath: 'inset(0 0 0% 0 round 18px)',
          delay: (index % 3) * 0.05,
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            end: 'top 55%',
            toggleActions: 'play none none reverse',
            once: false,
          },
        });
    });

    const custody = q<HTMLElement>(root, '[data-custody]');
    if (custody) {
      const timeline = gsap.timeline({
        defaults: { ease: 'sine.inOut' },
        scrollTrigger: {
          trigger: custody,
          start: 'top 72%',
          end: 'bottom 42%',
          scrub: 0.7,
          anticipatePin: 1,
          onUpdate: (self: { progress: number }) => {
            custody.style.setProperty('--custody-progress', String(self.progress));
            custody.style.setProperty('--custody-colour', interpolateColour(self.progress));
          },
          onEnter: () => custody.classList.add('is-active'),
          onLeaveBack: () => custody.classList.remove('is-active'),
        },
      });
      timeline
        .addLabel('physical', 0)
        .fromTo(select('[data-custody-path]'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 3, immediateRender: false }, 'physical')
        .to(select('[data-custody-packet]'), {
          duration: 3,
          motionPath: {
            path: '[data-custody-path]',
            align: '[data-custody-path]',
            alignOrigin: [0.5, 0.5],
            autoRotate: 90,
            start: 0,
            end: 1,
          },
        }, 'physical')
        .fromTo(select('[data-custody-node]'),
          { scale: 0.82, y: 18, backgroundColor: '#fffaf0' },
          {
            scale: 1,
            y: 0,
            backgroundColor: '#101014',
            color: '#f7f3ea',
            duration: 0.65,
            stagger: { each: 0.42, from: 'start', grid: [1, 5], axis: 'x', ease: 'power2.inOut' },
          }, 0.15)
        .to(select('[data-custody-caption]'), { x: 0, opacity: 1, duration: 0.5 }, '>-0.4');
    }

    qa<HTMLElement>(root, '[data-count-to]').forEach((element) => {
      const target = Number(element.dataset.countTo || 0);
      const state = { value: 0 };
      gsap.to(state, {
        value: target,
        duration: 1.15,
        ease: 'power2.out',
        onUpdate: () => { element.textContent = String(Math.round(state.value)); },
        scrollTrigger: { trigger: element, start: 'top 90%', once: true },
      });
    });

    qa<HTMLElement>(root, '[data-tilt-card]').forEach((card) => {
      gsap.set(card, { transformPerspective: 900, transformOrigin: 'center center' });
      const rotateXTo = gsap.quickTo(card, 'rotationX', { duration: 0.45, ease: 'power3.out' });
      const rotateYTo = gsap.quickTo(card, 'rotationY', { duration: 0.45, ease: 'power3.out' });
      const move = (event: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        rotateYTo(clamp(mapTilt(x)));
        rotateXTo(clamp(mapTilt(-y)));
        card.style.setProperty('--glow-x', `${(x + 0.5) * 100}%`);
        card.style.setProperty('--glow-y', `${(y + 0.5) * 100}%`);
      };
      const leave = () => {
        gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.8, ease: 'elastic.out(1, 0.45)' });
      };
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerleave', leave);
      cleanups.push(() => {
        card.removeEventListener('pointermove', move);
        card.removeEventListener('pointerleave', leave);
      });
    });

    qa<HTMLElement>(root, '[data-magnetic]').forEach((button) => {
      const xTo = gsap.quickTo(button, 'x', { duration: 0.35, ease: 'power3.out' });
      const yTo = gsap.quickTo(button, 'y', { duration: 0.35, ease: 'power3.out' });
      const move = (event: PointerEvent) => {
        const rect = button.getBoundingClientRect();
        xTo((event.clientX - rect.left - rect.width / 2) * 0.16);
        yTo((event.clientY - rect.top - rect.height / 2) * 0.22);
      };
      const leave = () => gsap.to(button, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
      button.addEventListener('pointermove', move);
      button.addEventListener('pointerleave', leave);
      cleanups.push(() => {
        button.removeEventListener('pointermove', move);
        button.removeEventListener('pointerleave', leave);
      });
    });

    const heroPanel = q<HTMLElement>(root, '[data-hero-panel]');
    if (heroPanel) {
      gsap.to(heroPanel, {
        yPercent: -4,
        rotate: -0.4,
        ease: 'none',
        scrollTrigger: { trigger: heroPanel, start: 'top 90%', end: 'bottom top', scrub: 0.8 },
      });
      const observer = Observer.create({
        target: heroPanel,
        type: 'pointer',
        onMove: (self: { deltaX: number; velocityX: number }) => {
          gsap.to(heroPanel, {
            skewX: gsap.utils.clamp(-1.2, 1.2, self.deltaX * 0.025),
            '--hero-sheen': `${gsap.utils.clamp(0, 100, 50 + self.velocityX * 0.01)}%`,
            duration: 0.45,
            overwrite: 'auto',
          });
        },
        onStop: () => gsap.to(heroPanel, { skewX: 0, duration: 0.7, ease: 'back.out(1.7)' }),
      });
      cleanups.push(() => observer.kill());
    }

    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      gsap.fromTo(select('[data-table-row]'),
        { x: -26, backgroundColor: 'rgba(245,179,1,0)' },
        {
          x: 0,
          backgroundColor: 'rgba(245,179,1,0.055)',
          stagger: { each: 0.09, from: 'start' },
          scrollTrigger: { trigger: '[data-layer-table]', start: 'top 82%', once: true },
        });
      return () => undefined;
    });
    mm.add('(max-width: 899px)', () => {
      gsap.from(select('[data-table-row]'), {
        y: 18,
        stagger: 0.07,
        scrollTrigger: { trigger: '[data-layer-table]', start: 'top 88%', once: true },
      });
      return () => undefined;
    });
    cleanups.push(() => mm.revert());

    ScrollTrigger.refresh();
  }, root);

  return () => {
    cleanups.forEach((cleanup) => cleanup());
    ctx.revert();
  };
}

export async function setupAnime(
  root: HTMLElement,
  reducedMotion: boolean,
  onProcessProgress: (progress: number, activeStep: number) => void,
): Promise<{ cleanup: () => void; controls: ProcessControls }> {
  const fallbackControls: ProcessControls = {
    play: () => onProcessProgress(1, 3),
    pause: () => undefined,
    restart: () => onProcessProgress(0, 0),
    seek: (progress) => onProcessProgress(progress, Math.min(3, Math.floor(progress * 4))),
  };
  if (reducedMotion) return { cleanup: () => undefined, controls: fallbackControls };

  const anime = await import('animejs');
  const {
    animate,
    createTimeline,
    createTimer,
    createAnimatable,
    createDraggable,
    createScope,
    onScroll,
    splitText,
    scrambleText,
    stagger,
    cubicBezier,
    spring,
    steps,
    linear,
    irregular,
    eases,
    utils,
    svg,
    waapi,
  } = anime as typeof anime & Record<string, any>;

  const cleanups: Array<() => void> = [];
  const scope = createScope({
    root,
    defaults: { duration: 780, ease: 'outCubic' },
    mediaQueries: { compact: '(max-width: 760px)', wide: '(min-width: 761px)' },
  });

  scope.add((self: any) => {
    const compact = Boolean(self.matches.compact);
    const heroTitle = q<HTMLElement>(root, '[data-anime-title]');
    if (heroTitle) {
      const splitter = splitText(heroTitle, { words: { class: 'anime-word', wrap: 'clip' }, chars: { class: 'anime-char' }, accessible: true, includeSpaces: true });
      const animation = animate(splitter.chars, {
        translateY: [compact ? 18 : 34, 0],
        rotate: [() => utils.random(-4, 4), 0],
        scale: [0.96, 1],
        delay: stagger(18, { from: 'center', grid: [1, splitter.chars.length], axis: 'x', ease: 'outQuad' }),
        duration: 850,
        ease: cubicBezier(0.16, 1, 0.3, 1),
        composition: 'replace',
        onBegin: () => heroTitle.classList.add('is-animating'),
        onComplete: () => heroTitle.classList.remove('is-animating'),
      });
      cleanups.push(() => { animation.revert(); splitter.revert(); });
    }

    const status = q<HTMLElement>(root, '[data-anime-status]');
    if (status) {
      const words = ['REVIEW', 'DESIGN', 'BUILD', 'OPERATE'];
      let index = 0;
      const cycle = () => {
        animate(status, {
          innerHTML: scrambleText({ text: words[index], chars: 'A-Z0-9', from: 'left', cursor: '_', perturbation: 0.25, seed: 25, override: true, revealRate: 90, settleDuration: 180, settleRate: 45 }),
          duration: 720,
          ease: linear(0, 0.7, 1),
          onComplete: () => { index = utils.wrap(index + 1, 0, words.length); },
        });
      };
      cycle();
      const timer = createTimer({
        duration: 2400,
        loop: true,
        loopDelay: 250,
        frameRate: 30,
        playbackRate: 1,
        autoplay: true,
        onLoop: cycle,
      });
      cleanups.push(() => timer.revert());
    }

    const badge = q<HTMLElement>(root, '[data-anime-badge]');
    if (badge) {
      const waapiAnimation = waapi.animate(badge, {
        scale: [1, 1.045, 1],
        rotate: ['0deg', '-1deg', '0deg'],
        filter: ['brightness(1)', 'brightness(1.12)', 'brightness(1)'],
        duration: 2600,
        loop: true,
        alternate: true,
        ease: 'ease-in-out',
        composition: 'replace',
      });
      cleanups.push(() => waapiAnimation.revert());
    }

    qa<HTMLElement>(root, '[data-anime-card]').forEach((card, index) => {
      const icon = q<HTMLElement>(card, '[data-anime-icon]');
      if (!icon) return;
      const animation = animate(icon, {
        translateY: [0, -5, 0],
        rotate: [0, index % 2 ? 5 : -5, 0],
        scale: [1, 1.08, 1],
        borderRadius: ['14px', '20px', '14px'],
        backgroundColor: ['rgba(245,179,1,0.14)', 'rgba(45,212,191,0.2)', 'rgba(245,179,1,0.14)'],
        color: ['#7a5600', '#0f766e', '#7a5600'],
        duration: 3400 + index * 180,
        delay: index * 140,
        loop: true,
        alternate: true,
        ease: irregular(8, 0.35, 25 + index),
        composition: 'blend',
      });
      cleanups.push(() => animation.revert());
    });

    const drawablePath = q<SVGPathElement>(root, '[data-anime-drawable]');
    const motionDot = q<SVGCircleElement>(root, '[data-anime-motion-dot]');
    if (drawablePath && motionDot) {
      const drawable = svg.createDrawable(drawablePath, 0, 1);
      const motionPath = svg.createMotionPath(drawablePath, 0);
      const animation = animate(drawable, {
        draw: ['0 0', '0 1', '1 1'],
        duration: 5200,
        loop: true,
        alternate: true,
        ease: eases.inOutSine,
      });
      const dotAnimation = animate(motionDot, {
        ...motionPath,
        scale: [0.8, 1.35, 0.8],
        opacity: [0.45, 1, 0.45],
        duration: 5200,
        loop: true,
        alternate: true,
        ease: eases.inOutSine,
      });
      cleanups.push(() => { animation.revert(); dotAnimation.revert(); });
    }

    const morphShape = q<SVGPathElement>(root, '[data-anime-morph]');
    const morphTarget = q<SVGPathElement>(root, '[data-anime-morph-target]');
    if (morphShape && morphTarget) {
      const animation = animate(morphShape, {
        d: svg.morphTo(morphTarget, 0.65),
        rotate: [0, 8, 0],
        scale: [1, 1.06, 1],
        transformOrigin: '50% 50%',
        duration: 3600,
        loop: true,
        alternate: true,
        ease: spring({ mass: 1, stiffness: 72, damping: 13, velocity: 0, bounce: 0.18 }),
      });
      cleanups.push(() => animation.revert());
    }

    const board = q<HTMLElement>(root, '[data-inspection-board]');
    const chip = q<HTMLElement>(root, '[data-inspection-chip]');
    const reticle = q<HTMLElement>(root, '[data-inspection-reticle]');
    const readout = q<HTMLElement>(root, '[data-inspection-readout]');
    if (board && chip && reticle && readout) {
      const shuffledLabels = utils.shuffle(['physical', 'network', 'platform', 'application', 'operations']);
      board.dataset.inspectOrder = shuffledLabels.join(',');
      const animatable = createAnimatable(reticle, {
        x: { duration: 520, ease: 'outExpo' },
        y: { duration: 520, ease: 'outExpo' },
        rotate: { duration: 700, ease: spring({ stiffness: 90, damping: 14 }) },
        scale: { duration: 420, ease: 'outBack' },
        opacity: { duration: 300, ease: 'linear' },
      });
      let lastX = 0;
      let lastY = 0;
      const move = (event: PointerEvent) => {
        const rect = board.getBoundingClientRect();
        const rawX = utils.clamp(event.clientX - rect.left, 0, rect.width);
        const rawY = utils.clamp(event.clientY - rect.top, 0, rect.height);
        const snappedX = utils.snap(rawX, 4);
        const snappedY = utils.snap(rawY, 4);
        const smoothX = utils.damp(lastX, snappedX, 0.18, 0.72);
        const smoothY = utils.lerp(lastY, snappedY, 0.42);
        lastX = smoothX;
        lastY = smoothY;
        const percentX = utils.round(utils.mapRange(smoothX, 0, rect.width, 0, 100), 0);
        const percentY = utils.round(utils.mapRange(smoothY, 0, rect.height, 0, 100), 0);
        const angle = utils.radToDeg(Math.atan2(smoothY - rect.height / 2, smoothX - rect.width / 2));
        animatable.x(smoothX);
        animatable.y(smoothY);
        animatable.rotate(utils.degToRad(angle) * 18);
        animatable.scale(1 + Math.sin(utils.degToRad(angle)) * 0.08);
        animatable.opacity(1);
        readout.textContent = `Inspection point ${percentX}% across, ${percentY}% down`;
        board.style.setProperty('--inspect-x', `${percentX}%`);
        board.style.setProperty('--inspect-y', `${percentY}%`);
      };
      board.addEventListener('pointermove', move);
      cleanups.push(() => {
        board.removeEventListener('pointermove', move);
        animatable.revert();
      });

      const draggable = createDraggable(chip, {
        container: board,
        x: { snap: [0, 72, 144, 216, 288], modifier: (value: number) => utils.round(value, 0) },
        y: { snap: 24 },
        snap: 12,
        containerPadding: [10, 10, 10, 10],
        containerFriction: 0.72,
        releaseContainerFriction: 0.45,
        dragSpeed: 1,
        dragThreshold: { mouse: 3, touch: 8 },
        scrollSpeed: 0.6,
        scrollThreshold: 36,
        minVelocity: 0.08,
        maxVelocity: 2.4,
        velocityMultiplier: 0.9,
        releaseMass: 1,
        releaseStiffness: 82,
        releaseDamping: 15,
        releaseEase: 'outElastic(1, .55)',
        cursor: { onHover: 'grab', onGrab: 'grabbing' },
        onGrab: () => chip.classList.add('is-grabbed'),
        onDrag: (self: any) => {
          const x = Number(utils.get(chip, 'translateX', false) || 0);
          readout.textContent = `Inspection marker moved ${Math.round(x)} pixels. Release to snap it to the board.`;
          void self;
        },
        onRelease: () => chip.classList.remove('is-grabbed'),
        onSnap: () => chip.classList.add('is-snapped'),
        onSettle: () => window.setTimeout(() => chip.classList.remove('is-snapped'), 650),
        onResize: () => undefined,
        onAfterResize: () => undefined,
        onUpdate: () => undefined,
      });
      cleanups.push(() => draggable.revert());
    }

    const table = q<HTMLElement>(root, '[data-layer-table]');
    if (table) {
      const observer = onScroll({
        target: table,
        axis: 'y',
        enter: 'bottom-=12%',
        leave: 'top+=8%',
        repeat: true,
        sync: 'inOutSine',
        onEnter: () => table.classList.add('is-in-view'),
        onLeave: () => table.classList.remove('is-in-view'),
        onEnterForward: () => table.dataset.direction = 'forward',
        onLeaveForward: () => table.dataset.direction = 'forward',
        onEnterBackward: () => table.dataset.direction = 'backward',
        onLeaveBackward: () => table.dataset.direction = 'backward',
        onUpdate: (self: any) => table.style.setProperty('--table-progress', String(self.progress ?? 0)),
        onResize: () => undefined,
        onSyncComplete: () => table.classList.add('is-synced'),
      });
      cleanups.push(() => observer.revert());
    }

    qa<HTMLElement>(root, '[data-anime-meter]').forEach((meter, index) => {
      const target = Number(meter.dataset.animeMeter || 0);
      const state = { value: 0 };
      const animation = animate(state, {
        value: target,
        duration: 1300,
        delay: index * 120,
        ease: steps(18, false),
        modifier: (value: number) => utils.round(value, 0),
        autoplay: false,
        onUpdate: () => {
          meter.style.setProperty('--meter-value', `${state.value}%`);
          meter.setAttribute('aria-valuenow', String(Math.round(state.value)));
        },
        onComplete: () => meter.classList.add('is-complete'),
      });
      const meterObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          animation.play();
          meterObserver.disconnect();
        }
      }, { threshold: 0.35 });
      meterObserver.observe(meter);
      cleanups.push(() => { meterObserver.disconnect(); animation.revert(); });
    });

    const accent = q<HTMLElement>(root, '[data-anime-accent]');
    if (accent) {
      const parsed = utils.parseColor('#f5b301');
      utils.set(accent, {
        '--accent-r': parsed[0],
        '--accent-g': parsed[1],
        '--accent-b': parsed[2],
        translateZ: 0,
        skewX: 0,
        skewY: 0,
      });
      const animation = animate(accent, {
        keyframes: [
          { translateX: 0, translateY: 0, scale: 1, filter: 'blur(0px)', clipPath: 'inset(0 0 0 0 round 999px)', duration: 700 },
          { translateX: 10, translateY: -4, scale: 1.04, filter: 'blur(0.4px)', clipPath: 'inset(0 4% 0 0 round 999px)', duration: 700 },
          { translateX: 0, translateY: 0, scale: 1, filter: 'blur(0px)', clipPath: 'inset(0 0 0 0 round 999px)', duration: 700 },
        ],
        playbackEase: 'inOutQuad',
        loop: true,
        alternate: true,
        loopDelay: 900,
        frameRate: 45,
        priority: 1,
        persist: true,
        composition: 'blend',
        onRender: () => undefined,
      });
      cleanups.push(() => {
        animation.revert();
        utils.remove(accent as any);
        utils.cleanInlineStyles(accent as any);
      });
    }
  });

  const processRoot = q<HTMLElement>(root, '[data-process]');
  let timeline: any;
  let elapsedTimer: any;
  if (processRoot) {
    const steps = qa<HTMLElement>(processRoot, '[data-process-step]');
    const progressBar = q<HTMLElement>(processRoot, '[data-process-progress]');
    const elapsed = q<HTMLElement>(processRoot, '[data-process-elapsed]');
    timeline = createTimeline({
      autoplay: false,
      defaults: { duration: 950, ease: 'inOutCubic' },
      playbackEase: 'inOutSine',
      composition: true,
      onBegin: () => processRoot.classList.add('is-playing'),
      onPause: () => processRoot.classList.remove('is-playing'),
      onUpdate: (self: any) => {
        const progress = self.progress ?? (self.currentTime / Math.max(1, self.duration));
        onProcessProgress(progress, Math.min(3, Math.floor(progress * 4)));
      },
      onComplete: () => {
        processRoot.classList.remove('is-playing');
        onProcessProgress(1, 3);
      },
      onRender: () => undefined,
    });
    timeline
      .label('review', 0)
      .set(steps, { translateY: 0, scale: 1, backgroundColor: 'rgba(255,255,255,0.72)', borderColor: 'rgba(23,23,28,0.14)' }, 0)
      .add(steps[0], { translateY: -10, scale: 1.025, backgroundColor: '#101014', color: '#f7f3ea', borderColor: '#f5b301', rotate: -0.4 }, 'review')
      .label('design', '+=650')
      .add(steps[1], { translateY: -10, scale: 1.025, backgroundColor: '#101014', color: '#f7f3ea', borderColor: '#2dd4bf', rotate: 0.4 }, 'design')
      .label('build', '+=650')
      .add(steps[2], { translateY: -10, scale: 1.025, backgroundColor: '#101014', color: '#f7f3ea', borderColor: '#7dd3fc', rotate: -0.4 }, 'build')
      .label('operate', '+=650')
      .add(steps[3], { translateY: -10, scale: 1.025, backgroundColor: '#101014', color: '#f7f3ea', borderColor: '#fda4af', rotate: 0.4 }, 'operate')
      .call(() => processRoot.classList.add('is-complete'), '+=700');
    if (progressBar) {
      timeline.sync(animate(progressBar, {
        scaleX: [0, 1],
        transformOrigin: 'left center',
        duration: timeline.duration,
        ease: 'linear',
        autoplay: false,
      }), 0);
    }
    elapsedTimer = createTimer({
      duration: timeline.duration,
      autoplay: false,
      frameRate: 30,
      onUpdate: (self: any) => {
        if (elapsed) elapsed.textContent = `${(self.currentTime / 1000).toFixed(1)}s`;
      },
      onComplete: () => { if (elapsed) elapsed.textContent = `${(timeline.duration / 1000).toFixed(1)}s`; },
    });
    timeline.sync(elapsedTimer, 0);
    cleanups.push(() => { timeline.revert(); elapsedTimer.revert(); });
  }

  const controls: ProcessControls = timeline ? {
    play: () => timeline.play(),
    pause: () => timeline.pause(),
    restart: () => { timeline.restart(); timeline.play(); },
    seek: (progress) => {
      timeline.pause();
      timeline.seek(utils.clamp(progress, 0, 1) * timeline.duration);
      onProcessProgress(progress, Math.min(3, Math.floor(progress * 4)));
    },
  } : fallbackControls;

  return {
    controls,
    cleanup: () => {
      cleanups.reverse().forEach((cleanup) => cleanup());
      scope.revert();
    },
  };
}
