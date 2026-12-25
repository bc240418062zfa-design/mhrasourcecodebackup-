import { FormEvent, lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  animate,
  motion,
  useAnimationControls,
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
import { capabilities, faqs, layers, processSteps } from './lib/content';
import type { ProcessControls } from './lib/animationSystems';

const PixiNetwork = lazy(() => import('./components/PixiNetwork'));

const navItems = [
  ['Capabilities', '#capabilities'],
  ['Engineering model', '#model'],
  ['Process', '#process'],
  ['Layers', '#layers'],
  ['FAQ', '#faq'],
] as const;

const entityCards = [
  {
    name: 'MIHORA Tech',
    domain: 'mihora.tech',
    text: 'The engineering company: software, infrastructure, networks and operations.',
    href: '#top',
    current: true,
  },
  {
    name: 'MIHORA VU Study',
    domain: 'study.mihora.tech',
    text: 'Virtual University study material, MCQs, reviews and student tools.',
    href: 'https://study.mihora.tech/',
    current: false,
  },
  {
    name: 'MIHORA Works',
    domain: 'mihora.works',
    text: 'The separate MIHORA Works presence for engineering delivery and company information.',
    href: 'https://mihora.works/',
    current: false,
  },
];

const useCases = [
  ['A product that has outgrown spreadsheets', 'Turn repeated manual work into a clear application with permissions, records and reporting.'],
  ['A site that needs dependable connectivity', 'Plan the physical path, network boundaries and acceptance checks before equipment is installed.'],
  ['A platform nobody wants to touch', 'Document the environment, automate deployment and make backup restoration a tested routine.'],
  ['Operations without a clear picture', 'Bring health signals, incidents and improvement work into one understandable operating view.'],
];

const emails = ['hello', 'contact', 'support', 'sales', 'marketing', 'careers', 'hr', 'dispatch', 'info'];

function Logo() {
  return (
    <span className="logo" aria-label="MIHORA Tech home">
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="14" />
        <path d="M14 46V18l18 18 18-18v28" />
        <circle cx="32" cy="36" r="4" />
      </svg>
      <span><strong>MIHORA</strong><small>TECH</small></span>
    </span>
  );
}

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion() ?? false;
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedLayerId, setSelectedLayerId] = useState(layers[2].id);
  const [openFaq, setOpenFaq] = useState(0);
  const [processProgress, setProcessProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [processPlaying, setProcessPlaying] = useState(false);
  const [formStatus, setFormStatus] = useState('');
  const processControlsRef = useRef<ProcessControls | null>(null);
  const ctaControls = useAnimationControls();
  const processInView = useInView(processRef, { amount: 0.25, once: false, margin: '-80px 0px' });

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.35 });
  const headerShadow = useTransform(scrollY, [0, 140], ['0 0 0 rgba(16,16,20,0)', '0 18px 50px rgba(16,16,20,0.14)']);
  const heroGlowX = useMotionValue(72);
  const heroGlowY = useMotionValue(24);
  const heroGlow = useMotionTemplate`radial-gradient(circle at ${heroGlowX}% ${heroGlowY}%, rgba(45,212,191,0.22), transparent 34%)`;
  const scrollVelocity = useVelocity(scrollY);
  const velocitySkew = useTransform(scrollVelocity, [-1200, 0, 1200], [-1.1, 0, 1.1]);
  const smoothSkew = useSpring(velocitySkew, { stiffness: 120, damping: 28 });

  useMotionValueEvent(scrollY, 'change', (value) => {
    rootRef.current?.style.setProperty('--scroll-y', `${Math.round(value)}px`);
  });

  const selectedLayer = useMemo(
    () => layers.find((layer) => layer.id === selectedLayerId) ?? layers[0],
    [selectedLayerId],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let cleanupGsap: (() => void) | undefined;
    let cleanupAnime: (() => void) | undefined;
    const root = rootRef.current;
    if (!root) return undefined;

    const start = async () => {
      const systems = await import('./lib/animationSystems');
      if (cancelled) return;
      cleanupGsap = await systems.setupGsap(root, reducedMotion);
      if (cancelled) {
        cleanupGsap();
        return;
      }
      const anime = await systems.setupAnime(root, reducedMotion, (progress, step) => {
        setProcessProgress(progress);
        setActiveStep(step);
        if (progress >= 1) setProcessPlaying(false);
      });
      if (cancelled) {
        anime.cleanup();
        return;
      }
      cleanupAnime = anime.cleanup;
      processControlsRef.current = anime.controls;
    };

    const idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 1000 }) : window.setTimeout(start, 120);
    return () => {
      cancelled = true;
      if (window.cancelIdleCallback && typeof idle === 'number') window.cancelIdleCallback(idle);
      else window.clearTimeout(idle as number);
      cleanupAnime?.();
      cleanupGsap?.();
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!processInView || reducedMotion || processProgress > 0) return;
    const controls = animate(0, 0.08, {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => setProcessProgress(value),
    });
    return () => controls.stop();
  }, [processInView, processProgress, reducedMotion]);

  const handleHeroPointer = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    heroGlowX.set(((event.clientX - rect.left) / rect.width) * 100);
    heroGlowY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  const runProcess = (action: 'play' | 'pause' | 'restart') => {
    const controls = processControlsRef.current;
    if (!controls) return;
    if (action === 'play') {
      controls.play();
      setProcessPlaying(true);
    } else if (action === 'pause') {
      controls.pause();
      setProcessPlaying(false);
    } else {
      controls.restart();
      setProcessPlaying(true);
    }
  };

  const seekProcess = (value: number) => {
    setProcessProgress(value);
    setActiveStep(Math.min(3, Math.floor(value * 4)));
    setProcessPlaying(false);
    processControlsRef.current?.seek(value);
  };

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim();
    const topic = String(form.get('topic') || 'Engineering enquiry');
    const message = String(form.get('message') || '').trim();
    if (!name || !email || !message) {
      setFormStatus('Please add your name, email and a short message.');
      return;
    }
    const subject = encodeURIComponent(`${topic} — ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`);
    setFormStatus('Your mail app should open with the message ready to review and send.');
    window.location.href = `mailto:hello@mihora.tech?subject=${subject}&body=${body}`;
  };

  const sectionVariants = {
    hidden: { y: reducedMotion ? 0 : 28, rotate: reducedMotion ? 0 : -0.25 },
    visible: {
      y: 0,
      rotate: 0,
      transition: { type: 'spring' as const, stiffness: 82, damping: 18, mass: 0.7, staggerChildren: 0.07, delayChildren: 0.05 },
    },
  };
  const itemVariants = {
    hidden: { y: reducedMotion ? 0 : 18, scale: reducedMotion ? 1 : 0.985 },
    visible: { y: 0, scale: 1, transition: { type: 'spring' as const, stiffness: 110, damping: 17 } },
  };

  return (
    <MotionConfig reducedMotion="user" transition={{ type: 'spring', stiffness: 110, damping: 20 }}>
      <div className="site-shell" ref={rootRef} id="top">
        <a className="skip-link" href="#main">Skip to content</a>
        <motion.div className="scroll-progress" data-gsap-progress style={{ scaleX: smoothProgress }} aria-hidden="true" />

        <motion.header className="site-header" style={{ boxShadow: headerShadow }}>
          <a className="brand-link" href="#top" aria-label="MIHORA Tech home"><Logo /></a>
          <nav className="desktop-nav" aria-label="Primary">
            {navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <motion.a
              className="button button-small button-dark"
              href="#contact"
              data-magnetic
              whileHover={{ y: -2, scale: 1.025 }}
              whileTap={{ scale: 0.97 }}
              whileFocus={{ scale: 1.025 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            >
              Start a review
            </motion.a>
            <button
              className="menu-button"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
              <span className="menu-lines" aria-hidden="true"><i /><i /></span>
            </button>
          </div>
          <AnimatePresence initial={false} mode="wait">
            {menuOpen && (
              <motion.nav
                id="mobile-menu"
                className="mobile-menu"
                aria-label="Mobile"
                initial={{ height: 0, y: -12 }}
                animate={{ height: 'auto', y: 0 }}
                exit={{ height: 0, y: -12 }}
                transition={{ type: 'tween', duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              >
                {navItems.map(([label, href], index) => (
                  <motion.a
                    key={href}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ x: -18 }}
                    animate={{ x: 0 }}
                    transition={{ delay: index * 0.045, type: 'spring', stiffness: 180, damping: 20 }}
                  >
                    {label}<span aria-hidden="true">→</span>
                  </motion.a>
                ))}
                <a className="mobile-menu-contact" href="mailto:hello@mihora.tech">hello@mihora.tech</a>
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.header>

        <main id="main">
          <motion.section
            className="hero"
            ref={heroRef}
            onPointerMove={handleHeroPointer}
            style={{ backgroundImage: heroGlow }}
            aria-labelledby="hero-title"
          >
            <div className="hero-copy">
              <motion.p
                className="eyebrow"
                initial={{ x: -24 }}
                animate={{ x: 0 }}
                transition={{ type: 'spring', stiffness: 120, damping: 16 }}
              >
                <span data-anime-badge>MIHORA Tech</span>
                <span aria-hidden="true">·</span>
                <span>Engineering company</span>
                <span className="status-word" data-anime-status>REVIEW</span>
              </motion.p>
              <h1 id="hero-title" data-anime-title>Software, networks and operations engineered as one system.</h1>
              <p className="hero-lede">
                MIHORA Tech designs and builds custom software, infrastructure and connected operations for teams that need the whole system to make sense — not five disconnected fixes.
              </p>
              <div className="hero-actions">
                <motion.a
                  className="button button-primary"
                  href="#contact"
                  data-magnetic
                  animate={ctaControls}
                  onHoverStart={() => ctaControls.start({ scale: 1.035, rotate: -0.4, transition: { type: 'spring', stiffness: 300, damping: 14 } })}
                  onHoverEnd={() => ctaControls.start({ scale: 1, rotate: 0 })}
                  whileTap={{ scale: 0.97 }}
                >
                  Discuss your system <span aria-hidden="true">→</span>
                </motion.a>
                <motion.a className="button button-ghost" href="#model" whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}>
                  Explore the model
                </motion.a>
              </div>
              <dl className="hero-facts" aria-label="Home page facts">
                <div><dt data-count-to="5">5</dt><dd>engineering layers</dd></div>
                <div><dt data-count-to="6">6</dt><dd>capability areas</dd></div>
                <div><dt data-count-to="4">4</dt><dd>delivery stages</dd></div>
              </dl>
              <p className="entity-note">
                Looking for Virtual University study material? That is <a href="https://study.mihora.tech/">MIHORA VU Study</a>, a separate site.
              </p>
            </div>

            <motion.div
              className="hero-panel"
              data-hero-panel
              initial={{ y: reducedMotion ? 0 : 36, rotate: reducedMotion ? 0 : 1.2 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 72, damping: 16, delay: 0.12 }}
              style={{ skewX: reducedMotion ? 0 : smoothSkew }}
            >
              <div className="panel-heading">
                <div>
                  <p>Interactive engineering model</p>
                  <h2>Select a layer</h2>
                </div>
                <span className="live-dot" aria-label="Interactive diagram available">Live model</span>
              </div>
              <Suspense fallback={<div className="pixi-loading">Loading interactive diagram…</div>}>
                <PixiNetwork selectedId={selectedLayerId} onSelect={setSelectedLayerId} reducedMotion={reducedMotion} />
              </Suspense>
              <LayoutGroup id="layer-selector">
                <div className="layer-buttons" role="tablist" aria-label="Engineering layers">
                  {layers.map((layer) => (
                    <motion.button
                      key={layer.id}
                      type="button"
                      role="tab"
                      aria-selected={selectedLayerId === layer.id}
                      className={selectedLayerId === layer.id ? 'is-selected' : ''}
                      onClick={() => setSelectedLayerId(layer.id)}
                      layout
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {selectedLayerId === layer.id && (
                        <motion.span className="layer-pill" layoutId="selected-layer" transition={{ type: 'spring', stiffness: 260, damping: 24 }} />
                      )}
                      <span>{layer.name.replace(' layer', '')}</span>
                    </motion.button>
                  ))}
                </div>
              </LayoutGroup>
              <AnimatePresence mode="wait" initial={false}>
                <motion.article
                  key={selectedLayer.id}
                  className="layer-detail"
                  initial={{ y: 16, rotate: -0.35 }}
                  animate={{ y: 0, rotate: 0 }}
                  exit={{ y: -12, rotate: 0.35 }}
                  transition={{ type: 'spring', stiffness: 130, damping: 18 }}
                  aria-live="polite"
                >
                  <p style={{ color: selectedLayer.color }}>{selectedLayer.short}</p>
                  <h3>{selectedLayer.name}</h3>
                  <p>{selectedLayer.description}</p>
                  <ul>
                    {selectedLayer.artefacts.map((artefact) => <li key={artefact}>{artefact}</li>)}
                  </ul>
                </motion.article>
              </AnimatePresence>
            </motion.div>
          </motion.section>

          <section className="entity-strip" aria-labelledby="entity-title">
            <div className="section-heading compact">
              <p className="eyebrow">One name, clear destinations</p>
              <h2 id="entity-title">You are on the engineering company site.</h2>
            </div>
            <div className="entity-grid">
              {entityCards.map((card, index) => (
                <motion.a
                  key={card.domain}
                  href={card.href}
                  className={`entity-card${card.current ? ' is-current' : ''}`}
                  data-reveal
                  whileHover={{ y: -6, rotate: index === 1 ? 0.35 : -0.35 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: 'spring', stiffness: 180, damping: 18 }}
                >
                  <span>{card.current ? 'You are here' : 'Separate site'}</span>
                  <h3>{card.name}</h3>
                  <strong>{card.domain}</strong>
                  <p>{card.text}</p>
                  <em>{card.current ? 'Continue below' : 'Visit site'} <span aria-hidden="true">→</span></em>
                </motion.a>
              ))}
            </div>
          </section>

          <motion.section
            className="section"
            id="capabilities"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18, margin: '-60px 0px' }}
            aria-labelledby="capabilities-title"
          >
            <motion.div className="section-heading" variants={itemVariants}>
              <p className="eyebrow">Capabilities</p>
              <h2 id="capabilities-title">Engineering help across the joins.</h2>
              <p>Most systems fail between responsibilities. These six capability areas are designed to cover the product, the place it runs, the network it depends on and the people who operate it.</p>
            </motion.div>
            <div className="capability-grid">
              {capabilities.map((capability) => (
                <motion.article
                  key={capability.id}
                  className="capability-card"
                  data-tilt-card
                  data-anime-card
                  variants={itemVariants}
                  layout
                  whileHover={{ y: -5 }}
                  transition={{ layout: { type: 'spring', stiffness: 160, damping: 22 } }}
                >
                  <div className="card-topline">
                    <span className="capability-icon" data-anime-icon aria-hidden="true">{capability.number}</span>
                    <span>Capability</span>
                  </div>
                  <h3>{capability.title}</h3>
                  <p>{capability.summary}</p>
                  <ul>
                    {capability.deliverables.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <a href="#contact">Discuss this area <span aria-hidden="true">→</span></a>
                </motion.article>
              ))}
            </div>
          </motion.section>

          <section className="section model-section" id="model" aria-labelledby="model-title">
            <div className="section-heading">
              <p className="eyebrow">Engineering model</p>
              <h2 id="model-title">Custody from physical reality to daily operation.</h2>
              <p>Scroll through the chain. Each layer hands evidence to the next, so decisions remain traceable when something changes or fails.</p>
            </div>
            <div className="custody-board" data-custody data-inspection-board>
              <svg className="custody-svg" viewBox="0 0 1100 260" role="img" aria-label="Diagram showing custody moving from physical infrastructure through network, platform and application to operations.">
                <path data-anime-drawable className="custody-ghost-path" d="M70 190 C220 70 330 220 470 120 S760 70 1030 165" />
                <path data-custody-path className="custody-path" d="M70 190 C220 70 330 220 470 120 S760 70 1030 165" />
                <circle data-custody-packet className="custody-packet" r="10" cx="70" cy="190" />
                <circle data-anime-motion-dot className="anime-dot" r="6" cx="70" cy="190" />
                <path data-anime-morph className="morph-shape" d="M1015 55 L1045 85 L1015 115 L985 85 Z" />
                <path data-anime-morph-target className="morph-target" d="M985 55 H1045 V115 H985 Z" />
              </svg>
              <div className="custody-nodes">
                {layers.map((layer, index) => (
                  <button
                    key={layer.id}
                    type="button"
                    className="custody-node"
                    data-custody-node
                    onClick={() => setSelectedLayerId(layer.id)}
                    aria-pressed={selectedLayerId === layer.id}
                  >
                    <span style={{ background: layer.color }}>{index + 1}</span>
                    <strong>{layer.name}</strong>
                    <small>{layer.short}</small>
                  </button>
                ))}
              </div>
              <div className="inspection-tools">
                <div className="inspection-reticle" data-inspection-reticle aria-hidden="true" />
                <button className="inspection-chip" data-inspection-chip type="button" aria-label="Draggable inspection marker. Drag to inspect the custody board.">
                  Drag to inspect
                </button>
                <p data-inspection-readout aria-live="polite">Move across the board or drag the marker to inspect the chain.</p>
                <p className="custody-caption" data-custody-caption>Selected layer: <strong>{selectedLayer.name}</strong> — {selectedLayer.short}.</p>
              </div>
            </div>
          </section>

          <section className="section process-section" id="process" ref={processRef} aria-labelledby="process-title">
            <div className="section-heading">
              <p className="eyebrow">How engagement works</p>
              <h2 id="process-title">A visible process, not a black box.</h2>
              <p>Play the sequence or move the slider. The same four stages structure a small review and a larger build.</p>
            </div>
            <div className="process-console" data-process>
              <div className="process-toolbar">
                <div className="process-buttons" aria-label="Process animation controls">
                  <button type="button" onClick={() => runProcess(processPlaying ? 'pause' : 'play')}>
                    {processPlaying ? 'Pause' : 'Play'}
                  </button>
                  <button type="button" onClick={() => runProcess('restart')}>Restart</button>
                </div>
                <label className="process-slider">
                  <span>Stage progress</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={processProgress}
                    onChange={(event) => seekProcess(Number(event.target.value))}
                    aria-valuetext={`${processSteps[activeStep].title}, ${Math.round(processProgress * 100)} percent`}
                  />
                </label>
                <span className="process-elapsed" data-process-elapsed>0.0s</span>
              </div>
              <div className="process-progress-track" aria-hidden="true">
                <div data-process-progress style={{ transform: `scaleX(${processProgress})` }} />
              </div>
              <ol className="process-grid">
                {processSteps.map((step, index) => (
                  <li
                    key={step.title}
                    className={activeStep === index ? 'is-active' : ''}
                    data-process-step
                    aria-current={activeStep === index ? 'step' : undefined}
                  >
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                    <strong>{step.output}</strong>
                  </li>
                ))}
              </ol>
              <div className="readiness-meters" aria-label="What the process makes visible">
                {[
                  ['Scope clarity', 92],
                  ['Failure behaviour', 84],
                  ['Operator readiness', 88],
                ].map(([label, value]) => (
                  <div key={label} className="meter" data-anime-meter={value} role="meter" aria-label={String(label)} aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}>
                    <span>{label}</span>
                    <i aria-hidden="true" />
                    <small>Design target for the review, not a client metric.</small>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="section" id="layers" aria-labelledby="layers-title">
            <div className="section-heading">
              <p className="eyebrow">Layer reference</p>
              <h2 id="layers-title">What each layer covers, and what you receive.</h2>
              <p>The table is the plain-language version of the interactive model. It remains readable without animation.</p>
            </div>
            <div className="table-wrap" data-layer-table>
              <table>
                <caption>MIHORA Tech engineering layers, scope and typical artefacts</caption>
                <thead>
                  <tr><th scope="col">Layer</th><th scope="col">Scope</th><th scope="col">Typical artefacts</th><th scope="col">Inspect</th></tr>
                </thead>
                <tbody>
                  {layers.map((layer) => (
                    <tr key={layer.id} data-table-row className={selectedLayerId === layer.id ? 'is-selected' : ''}>
                      <th scope="row"><span className="table-dot" style={{ background: layer.color }} />{layer.name}</th>
                      <td>{layer.short}. {layer.description}</td>
                      <td>{layer.artefacts.join(' · ')}</td>
                      <td><button type="button" onClick={() => setSelectedLayerId(layer.id)}>Select</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="section use-cases" aria-labelledby="use-cases-title">
            <div className="section-heading">
              <p className="eyebrow">Where this helps</p>
              <h2 id="use-cases-title">Start with the problem you can already feel.</h2>
            </div>
            <div className="use-case-grid">
              {useCases.map(([title, text], index) => (
                <motion.article
                  key={title}
                  data-reveal
                  whileHover={{ y: -6, rotate: index % 2 ? 0.4 : -0.4 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ type: 'spring', stiffness: 170, damping: 18 }}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </motion.article>
              ))}
            </div>
            <div className="resource-strip" aria-label="Helpful destinations">
              <a href="#faq">Read common questions <span aria-hidden="true">→</span></a>
              <a href="#contact">Prepare an enquiry <span aria-hidden="true">→</span></a>
              <a href="https://study.mihora.tech/">Go to MIHORA VU Study <span aria-hidden="true">↗</span></a>
              <a href="https://mihora.works/">Go to MIHORA Works <span aria-hidden="true">↗</span></a>
            </div>
          </section>

          <section className="section faq-section" id="faq" aria-labelledby="faq-title">
            <div className="section-heading">
              <p className="eyebrow">Questions</p>
              <h2 id="faq-title">Clear answers before you write.</h2>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => {
                const open = openFaq === index;
                return (
                  <div className={`faq-item${open ? ' is-open' : ''}`} key={faq.question}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`faq-panel-${index}`}
                        onClick={() => setOpenFaq(open ? -1 : index)}
                      >
                        <span>{faq.question}</span>
                        <motion.span
                          className="faq-plus"
                          animate={{ rotate: open ? 45 : 0, scale: open ? 1.08 : 1 }}
                          transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                          aria-hidden="true"
                        >+</motion.span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          id={`faq-panel-${index}`}
                          className="faq-panel"
                          initial={{ height: 0, y: -8 }}
                          animate={{ height: 'auto', y: 0 }}
                          exit={{ height: 0, y: -8 }}
                          transition={{ type: 'tween', duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <p>{faq.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="contact-section" id="contact" aria-labelledby="contact-title">
            <motion.div
              className="contact-copy"
              initial={{ y: reducedMotion ? 0 : 28 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ type: 'spring', stiffness: 82, damping: 17 }}
            >
              <p className="eyebrow light">Start with a review</p>
              <h2 id="contact-title">Tell us what system needs to work better.</h2>
              <p>
                Send the current situation, the constraint that hurts most and the outcome you need. We will reply from the appropriate MIHORA Tech mailbox.
              </p>
              <div className="contact-direct">
                <a href="mailto:hello@mihora.tech">hello@mihora.tech</a>
                <a href="mailto:sales@mihora.tech">sales@mihora.tech</a>
                <a href="mailto:support@mihora.tech">support@mihora.tech</a>
              </div>
              <p className="contact-accent" data-anime-accent>Review first. Build with evidence.</p>
            </motion.div>
            <motion.form
              className="contact-form"
              onSubmit={submitContact}
              initial={{ y: reducedMotion ? 0 : 34, rotate: reducedMotion ? 0 : 0.6 }}
              whileInView={{ y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ type: 'spring', stiffness: 78, damping: 16 }}
            >
              <div className="form-row">
                <label>
                  <span>Your name</span>
                  <input name="name" autoComplete="name" required placeholder="Full name" />
                </label>
                <label>
                  <span>Email</span>
                  <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
                </label>
              </div>
              <label>
                <span>Topic</span>
                <select name="topic" defaultValue="Engineering review">
                  <option>Engineering review</option>
                  <option>Custom software</option>
                  <option>Infrastructure or network</option>
                  <option>Reliability and operations</option>
                  <option>Automation</option>
                  <option>Careers</option>
                  <option>Other enquiry</option>
                </select>
              </label>
              <label>
                <span>What needs to work better?</span>
                <textarea name="message" rows={6} required placeholder="Describe the system, the problem, who uses it and what success looks like." />
              </label>
              <motion.button
                className="button button-primary button-wide"
                type="submit"
                data-magnetic
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 240, damping: 18 }}
              >
                Prepare email to MIHORA Tech <span aria-hidden="true">→</span>
              </motion.button>
              <p className="form-status" role="status" aria-live="polite">{formStatus}</p>
              <p className="form-note">This opens your mail app. Review the message before sending; no hidden submission takes place.</p>
            </motion.form>
          </section>
        </main>

        <footer className="site-footer">
          <div className="footer-main">
            <div>
              <Logo />
              <p>MIHORA Tech is the engineering company for custom software, infrastructure, networks and reliable operations.</p>
              <p>Virtual University study material is at <a href="https://study.mihora.tech/">study.mihora.tech</a>.</p>
            </div>
            <nav aria-label="Footer">
              <h2>Explore</h2>
              {navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
              <a href="#contact">Contact</a>
            </nav>
            <div>
              <h2>MIHORA sites</h2>
              <a href="#top">MIHORA Tech — mihora.tech</a>
              <a href="https://study.mihora.tech/">MIHORA VU Study — study.mihora.tech</a>
              <a href="https://mihora.works/">MIHORA Works — mihora.works</a>
            </div>
            <div>
              <h2>Email</h2>
              <div className="footer-emails">
                {emails.map((name) => <a key={name} href={`mailto:${name}@mihora.tech`}>{name}@mihora.tech</a>)}
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} MIHORA Tech.</span>
            <span>Software · Networks · Operations</span>
            <a href="#top">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
