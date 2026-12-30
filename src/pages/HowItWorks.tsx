import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass, Layers, Cpu, ShieldCheck, Activity, ArrowRight, CheckCircle2, FileCode2
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import {
  Reveal,
  MaskTextReveal,
  Tilt3DFrame,
  SpotlightSurface,
  StaggerGrid,
  StaggerItem,
  ParallaxFrame,
} from '../components/MotionPrimitives';
import { VISUAL_ASSETS } from '../assets/visuals';
import { playUiChime } from '../utils/audio';

interface DeliveryPhase {
  step: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  verificationGate: string;
  icon: typeof Compass;
}

const PHASES: DeliveryPhase[] = [
  {
    step: '01',
    title: 'You State the Requirement',
    duration: 'Requirement',
    summary:
      'Tell MIHORA what IT support you need and where. That can be a dispatched engineer for onsite work, a permanent IT support hire, or contract and project staffing.',
    deliverables: [
      'The role or task: help desk, desktop, network, break-fix, or install support',
      'The location where the engineer is needed',
      'Whether the need is dispatch, permanent placement, or contract staffing',
    ],
    verificationGate: 'Requirement understood and confirmed with you',
    icon: Compass,
  },
  {
    step: '02',
    title: 'We Match a Related Engineer',
    duration: 'Matching',
    summary:
      'MIHORA matches your requirement with a related engineer available in the area. With a ready network of vetted dispatch engineers, the focus is on the right skills for the work you described.',
    deliverables: [
      'Engineer matched to the skills your requirement calls for',
      'Availability in the area checked for onsite work',
      'For permanent roles, candidates matched to the position',
    ],
    verificationGate: 'Matched engineer or candidate confirmed',
    icon: Layers,
  },
  {
    step: '03',
    title: 'Onsite Dispatch or Permanent Placement',
    duration: 'Dispatch / Placement',
    summary:
      'For dispatch roles, the engineer attends your location to do the work onsite. For permanent roles, the engineer is placed with your team. Contract and project staffing follows the same matching route.',
    deliverables: [
      'Dispatched field engineer onsite for the agreed work',
      'Permanent placement into your IT support team',
      'Contract or project engineer for a defined piece of work',
    ],
    verificationGate: 'Engineer onsite, or placement agreed',
    icon: Cpu,
  },
  {
    step: '04',
    title: 'The Work Gets Done Onsite',
    duration: 'Onsite Work',
    summary:
      'The engineer carries out the IT support work at your location — for example desktop and peripheral support, network support tasks, equipment installs, or break-fix work.',
    deliverables: [
      'Hands-on IT support at your location',
      'Install and replacement support for IT equipment',
      'Break-fix attention for equipment that needs it',
    ],
    verificationGate: 'Work completed and reported back to you',
    icon: ShieldCheck,
  },
  {
    step: '05',
    title: 'Support & Follow-Up',
    duration: 'Follow-Up',
    summary:
      'After the visit or placement, MIHORA follows up with you. If a further requirement comes up, the same route applies: state the requirement and we match a related engineer.',
    deliverables: [
      'Follow-up on the completed dispatch or placement',
      'A clear route for the next requirement: dispatch@mihora.tech',
      'Permanent-role enquiries: hr@mihora.tech · General support: support@mihora.tech',
    ],
    verificationGate: 'Follow-up complete, next steps clear',
    icon: Activity,
  },
];

export default function HowItWorks() {
  const [activePhase, setActivePhase] = useState(0);
  const current = PHASES[activePhase];
  const PhaseIcon = current.icon;

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How MIHORA Dispatches IT Support Engineers and Fills Permanent Roles',
    description:
      'How MIHORA works: you state the IT support requirement, MIHORA matches a related engineer available in the area, then dispatches the engineer onsite or places them permanently, with support and follow-up.',
    step: PHASES.map((p, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: p.title,
      text: p.summary,
    })),
  };

  return (
    <div className="flex flex-col w-full">
      <SEOHead
        title="How It Works | Engineer Dispatch & Permanent Placement | MIHORA"
        description="State your IT support requirement, MIHORA matches a related engineer available in the area, then dispatches the engineer onsite or places them permanently. Service-based B2B staffing and support in the United States."
        keywords="MIHORA, how it works, field engineer dispatch, permanent IT placement, IT support engineers, United States"
        canonicalPath="/how-it-works"
        schemaData={howToSchema}
      />

      {/* Obsidian Header */}
      <section className="w-full obsidian-band obsidian-grid border-b border-white/10 py-14 lg:py-22 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <Breadcrumbs items={[{ label: 'How It Works' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <Reveal>
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-amber-400 font-semibold">
                  Dispatch Roles · Permanent Roles · IT Support
                </div>
              </Reveal>
              <MaskTextReveal delay={0.05}>
                <h1 className="font-headline font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.08]">
                  From Requirement to Engineer Onsite — or Placed Permanently
                </h1>
              </MaskTextReveal>
              <Reveal delay={0.1}>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  MIHORA is a service-based B2B company. You state the IT support requirement, we match a related engineer available in the area, and that engineer does the work onsite — or joins your team in a permanent role.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    to="/solutions/#requirement-builder"
                    onClick={() => playUiChime('click')}
                    className="inline-flex items-center gap-2 px-6 py-3 btn-primary-gradient font-semibold rounded-lg text-sm transition-all cursor-pointer"
                  >
                    <span>Describe Your Requirement</span>
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    to="/services/"
                    onClick={() => playUiChime('click')}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-white/[0.06] border border-white/20 hover:bg-white/[0.12] text-white font-semibold rounded-lg text-sm transition-all cursor-pointer"
                  >
                    <span>Explore Dispatch &amp; Permanent Roles</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Tilt3DFrame maxTilt={4}>
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/40 shadow-2xl">
                  <ParallaxFrame offset={18} className="aspect-[4/3] w-full">
                    <img
                      src={VISUAL_ASSETS.fieldEngineeringEdge}
                      alt="Dispatched field engineer carrying out IT support work onsite"
                      className="w-full h-full object-cover"
                    />
                  </ParallaxFrame>
                </div>
              </Tilt3DFrame>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 5-Step Stepper */}
      <section className="w-full bg-surface py-16 lg:py-24 px-4 sm:px-6 lg:px-8 border-b border-outline/20">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="space-y-2 max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              Interactive Step Explorer
            </div>
            <h2 className="font-headline text-2xl sm:text-4xl font-extrabold text-on-surface tracking-tight">
              Five Steps From Requirement to Follow-Up
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Phase Selector List */}
            <div className="lg:col-span-5 space-y-2.5">
              {PHASES.map((phase, idx) => {
                const selected = idx === activePhase;
                return (
                  <button
                    key={phase.step}
                    type="button"
                    onClick={() => {
                      playUiChime('click');
                      setActivePhase(idx);
                    }}
                    className={`w-full text-left p-4 rounded-xl border transition-all relative cursor-pointer ${
                      selected
                        ? 'bg-surface-container-lowest border-primary shadow-md'
                        : 'bg-surface-container-low/60 border-outline/20 hover:border-outline/40 hover:bg-surface-container-low'
                    }`}
                  >
                    {selected && (
                      <motion.div
                        layoutId="how-it-works-indicator"
                        className="absolute inset-0 rounded-xl border-2 border-primary pointer-events-none"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <div className="flex items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-primary font-semibold">
                          Step {phase.step} · {phase.duration}
                        </div>
                        <div className="font-headline font-bold text-base text-on-surface">
                          {phase.title}
                        </div>
                      </div>
                      <ArrowRight
                        size={16}
                        className={selected ? 'text-primary shrink-0 translate-x-0.5 transition-transform' : 'text-outline/50 shrink-0'}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Phase Details */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="surface-card p-7 sm:p-9 rounded-2xl space-y-6"
                >
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-outline/15">
                    <div className="space-y-1">
                      <div className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                        Step {current.step} · {current.duration}
                      </div>
                      <h3 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface">
                        {current.title}
                      </h3>
                    </div>
                    <div className="p-3 rounded-xl bg-primary/10 text-primary shrink-0">
                      <PhaseIcon size={24} />
                    </div>
                  </div>

                  <p className="text-base text-on-surface-variant leading-relaxed">{current.summary}</p>

                  <div className="space-y-3">
                    <div className="text-xs font-mono uppercase tracking-wider text-on-surface-variant font-semibold">
                      What Happens at This Step
                    </div>
                    <div className="space-y-2.5">
                      {current.deliverables.map((item) => (
                        <div key={item} className="flex items-start gap-2.5 text-sm text-on-surface">
                          <CheckCircle2 size={17} className="text-primary mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-outline/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-on-surface-variant">
                        Confirmation
                      </div>
                      <div className="text-sm font-bold text-on-surface">{current.verificationGate}</div>
                    </div>
                    <Link
                      to="/contact/"
                      onClick={() => playUiChime('click')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 btn-primary-gradient text-xs font-semibold rounded-lg transition-all cursor-pointer shrink-0"
                    >
                      <span>Start With Your Requirement</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* What stays consistent */}
      <section className="w-full bg-surface-container-low py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <Reveal>
            <div className="space-y-2 max-w-3xl">
              <div className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                One Simple Route
              </div>
              <h2 className="font-headline text-2xl sm:text-4xl font-extrabold text-on-surface tracking-tight">
                The Same Route for Every Requirement
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StaggerItem>
              <SpotlightSurface className="surface-card p-7 rounded-2xl space-y-3 h-full">
                <FileCode2 size={24} className="text-primary" />
                <h3 className="font-headline text-xl font-bold text-on-surface">Dispatch Roles</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  State the requirement and a related engineer available in the area is dispatched onsite to do the work. Email dispatch@mihora.tech.
                </p>
              </SpotlightSurface>
            </StaggerItem>
            <StaggerItem>
              <SpotlightSurface className="surface-card p-7 rounded-2xl space-y-3 h-full">
                <ShieldCheck size={24} className="text-primary" />
                <h3 className="font-headline text-xl font-bold text-on-surface">Permanent Roles</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Need an IT support engineer on your own team? MIHORA places engineers permanently. Email hr@mihora.tech.
                </p>
              </SpotlightSurface>
            </StaggerItem>
            <StaggerItem>
              <SpotlightSurface className="surface-card p-7 rounded-2xl space-y-3 h-full">
                <Activity size={24} className="text-primary" />
                <h3 className="font-headline text-xl font-bold text-on-surface">IT Support &amp; Staffing</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Help desk, desktop, and network support engineers, plus contract and project staffing. Email support@mihora.tech.
                </p>
              </SpotlightSurface>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
}
