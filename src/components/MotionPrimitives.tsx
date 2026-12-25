import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';

/* 1. Global Hairline Scroll Progress Bar */
export const ScrollProgressBar: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });
  const velocity = useVelocity(scrollYProgress);
  const scaleY = useTransform(velocity, [-1.5, 0, 1.5], [1.9, 1, 1.9]);

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, scaleY, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-primary via-secondary to-emerald-500 z-[60] pointer-events-none"
    />
  );
};

/* 2. Editorial Masked Display Typography Reveal (never traps h1/h2 invisible) */
interface MaskTextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const MaskTextReveal: React.FC<MaskTextRevealProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ y: 18, opacity: 1, clipPath: 'inset(0 0 100% 0)', filter: 'blur(6px)' }}
      animate={{ y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', filter: 'blur(0px)' }}
      transition={{
        duration: 0.62,
        delay: Math.min(delay, 0.12),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* 3. Directional Architectural Entrance Reveal (with deterministic visibility guarantee) */
interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setSettled(true), 520);
    return () => window.clearTimeout(timer);
  }, []);

  const offsets = {
    up: { y: 16, x: 0 },
    down: { y: -16, x: 0 },
    left: { x: 18, y: 0 },
    right: { x: -18, y: 0 },
    none: { x: 0, y: 0 },
  };

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const visible = isInView || settled;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0.2, scale: 0.99, filter: 'blur(5px)', ...offsets[direction] }}
      animate={visible ? { opacity: 1, scale: 1, x: 0, y: 0, filter: 'blur(0px)' } : undefined}
      transition={{ duration: 0.45, delay: Math.min(delay, 0.2), ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* 4. Staggered Grid Choreography (guaranteed visible above or below fold) */
interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export const StaggerGrid: React.FC<StaggerGridProps> = ({
  children,
  className = '',
  staggerDelay = 0.055,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setSettled(true), 560);
    return () => window.clearTimeout(timer);
  }, []);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView || settled ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({ children, className = '' }) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.99 }}
      variants={{
        hidden: { opacity: 0.2, y: 16, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.46, ease: [0.16, 1, 0.3, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* 5. High-Precision Tabular Counter */
interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  durationMs = 1050,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(target);

  const count = useMotionValue(target);
  useMotionValueEvent(count, 'change', (v) => setDisplayValue(v));

  useEffect(() => {
    if (!isInView || shouldReduceMotion) {
      count.set(target);
      setDisplayValue(target);
      return;
    }
    count.set(0);
    const controls = animate(count, target, {
      duration: durationMs / 1000,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [isInView, target, durationMs, shouldReduceMotion, count]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString();

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

/* 6. Scroll-Scrubbed Parallax & Scale Bloom Frame (geometry-locked so images never collapse) */
interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
  scaleRange?: [number, number];
}

export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({
  children,
  className = '',
  offset = 14,
  scaleRange = [1.07, 1.01],
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);

  if (shouldReduceMotion) {
    return <div className={`relative overflow-hidden ${className}`}>{children}</div>;
  }

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

/* 7. Interactive Pointer-Tracking Spotlight Surface */
interface SpotlightSurfaceProps {
  children: React.ReactNode;
  className?: string;
  asLink?: boolean;
}

export const SpotlightSurface: React.FC<SpotlightSurfaceProps> = ({
  children,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [active, setActive] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 24 });
  const sy = useSpring(my, { stiffness: 180, damping: 24 });
  const glow = useMotionTemplate`radial-gradient(380px circle at ${sx}px ${sy}px, rgba(37, 99, 235, 0.13), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
    setActive(true);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setActive(false)}
      className={`relative overflow-hidden ${className}`}
    >
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          animate={{ opacity: active ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ background: glow }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

/* 8. Magnetic Spring CTA Wrapper */
interface MagneticWrapperProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export const MagneticWrapper: React.FC<MagneticWrapperProps> = ({
  children,
  className = '',
  strength = 0.22,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(my, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    my.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      style={{ x, y }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

/* 9. Seamless Continuous Architectural Standards Marquee */
interface MarqueeItem {
  label: string;
  metric?: string;
}

interface InfiniteMarqueeProps {
  items: MarqueeItem[];
  className?: string;
}

export const InfiniteMarquee: React.FC<InfiniteMarqueeProps> = ({ items, className = '' }) => {
  const shouldReduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`marquee-wrapper w-full overflow-hidden border-y border-outline/20 bg-surface-container-low/70 select-none ${className}`}
    >
      <motion.div
        className="py-3.5 flex items-center w-max"
        animate={shouldReduceMotion || paused ? { x: '0%' } : { x: ['0%', '-50%'] }}
        transition={
          shouldReduceMotion || paused
            ? { duration: 0.4, ease: 'easeOut' }
            : { duration: 42, ease: 'linear', repeat: Infinity }
        }
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {items.map((item, idx) => (
              <div
                key={`${dup}-${idx}`}
                className="flex items-center gap-3 px-6 border-r border-outline/15 whitespace-nowrap"
              >
                <span className="font-mono text-[11px] uppercase tracking-widest text-on-surface-variant font-medium">
                  {item.label}
                </span>
                {item.metric && (
                  <span className="font-mono text-xs font-bold text-primary tabular-nums">
                    {item.metric}
                  </span>
                )}
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

/* 10. 3D Pointer Perspective Interactive Frame */
interface Tilt3DFrameProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export const Tilt3DFrame: React.FC<Tilt3DFrameProps> = ({
  children,
  className = '',
  maxTilt = 5,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const rxv = useMotionValue(0);
  const ryv = useMotionValue(0);
  const rotateX = useSpring(rxv, { stiffness: 220, damping: 24, mass: 0.6 });
  const rotateY = useSpring(ryv, { stiffness: 220, damping: 24, mass: 0.6 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rxv.set(-py * maxTilt * 2);
    ryv.set(px * maxTilt * 2);
  };

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 1100 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { rxv.set(0); ryv.set(0); }}
        whileHover={{ scale: 1.012 }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};


/* 11. Pressable CTA wrapper — hover lift + tap press, layout-safe */
interface PressableProps {
  children: React.ReactNode;
  className?: string;
}

export const Pressable: React.FC<PressableProps> = ({ children, className = '' }) => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) {
    return <span className={`inline-flex ${className}`}>{children}</span>;
  }
  return (
    <motion.span
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      whileFocus={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.span>
  );
};


/* All-pages Motion layer: spring hover/tap/focus on in-page controls and
   divider draw-ins on every route. Scoped to #main-content, skips GSAP
   magnetic primary CTAs; reduced-motion is a full no-op. */
export const MotionPageLayer: React.FC = () => {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const main = document.getElementById('main-content');
    if (!main) return;
    const cleanups: Array<() => void> = [];
    let attempts = 0;
    const run = () => {
      if (!main.querySelector('section h1') && attempts < 20) {
        attempts += 1; timer = window.setTimeout(run, 150); return;
      }
      const controls = Array.from(
        main.querySelectorAll<HTMLElement>('section a, section button'),
      ).filter((el) => !el.classList.contains('btn-primary-gradient')).slice(0, 160);
      controls.forEach((el) => {
        const enter = () => { animate(el, { y: -2, scale: 1.015 }, { type: 'spring', stiffness: 380, damping: 24 }); };
        const leave = () => { animate(el, { y: 0, scale: 1 }, { type: 'spring', stiffness: 320, damping: 26 }); };
        const down = () => { animate(el, { scale: 0.97 }, { duration: 0.12 }); };
        const up = () => { animate(el, { scale: 1.015 }, { type: 'spring', stiffness: 420, damping: 18 }); };
        el.addEventListener('pointerenter', enter);
        el.addEventListener('pointerleave', leave);
        el.addEventListener('pointerdown', down);
        el.addEventListener('pointerup', up);
        cleanups.push(() => {
          el.removeEventListener('pointerenter', enter);
          el.removeEventListener('pointerleave', leave);
          el.removeEventListener('pointerdown', down);
          el.removeEventListener('pointerup', up);
          el.style.transform = '';
        });
      });
      const dividers = Array.from(main.querySelectorAll<HTMLElement>('section hr'));
      if (dividers.length && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              animate(e.target as HTMLElement, { scaleX: [0, 1], opacity: [0.2, 1] }, { duration: 0.9, ease: [0.16, 1, 0.3, 1] });
              io.unobserve(e.target);
            }
          });
        }, { threshold: 0.4 });
        dividers.forEach((d) => { d.style.transformOrigin = '0% 50%'; io.observe(d); });
        cleanups.push(() => io.disconnect());
      }
    };
    let timer = window.setTimeout(run, 140);
    return () => { window.clearTimeout(timer); cleanups.forEach((fn) => fn()); };
  }, [pathname, reduce]);
  return null;
};
