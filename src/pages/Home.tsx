import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Bot,
  Server,
  Wrench,
  Users,
  Mail,
  ArrowUpRight,
  Play,
  Sliders,
  HelpCircle,
  ShieldCheck,
  Calculator,
  Scale,
  BookMarked,
  Layers,
} from 'lucide-react';
import { playUiChime } from '../utils/audio';
import { SEOHead } from '../components/SEOHead';
import { VISUAL_ASSETS } from '../assets/visuals';
import {
  MaskTextReveal,
  Reveal,
  StaggerGrid,
  StaggerItem,
  AnimatedCounter,
  ParallaxFrame,
  SpotlightSurface,
  MagneticWrapper,
  InfiniteMarquee,
  Tilt3DFrame,
  Pressable,
} from '../components/MotionPrimitives';

interface NodeInfo {
  code: string;
  title: string;
  desc: string;
  area: string;
  contact: string;
  badge: string;
  steps: string[];
  role: string;
  cx: number;
  cy: number;
}

const nodeData: Record<string, NodeInfo> = {
  DISPATCH: {
    code: 'Dispatch Roles',
    title: 'Field Engineer Dispatch',
    desc: 'State the IT support requirement and MIHORA dispatches a related engineer available in the area to do the work onsite.',
    area: 'United States',
    contact: 'dispatch@mihora.tech',
    badge: 'Ready dispatch network',
    steps: ['Requirement stated', 'Engineer matched', 'Engineer onsite', 'Follow-up'],
    role: 'Dispatched engineer',
    cx: 590,
    cy: 235,
  },
  PERMANENT: {
    code: 'Permanent Roles',
    title: 'Permanent IT Placement',
    desc: 'Permanent placement for help desk, desktop, network, onsite, and field engineer roles with your team.',
    area: 'United States',
    contact: 'hr@mihora.tech',
    badge: 'Permanent placement',
    steps: ['Role stated', 'Candidates matched', 'Engineer placed', 'Follow-up'],
    role: 'Permanent hire',
    cx: 465,
    cy: 155,
  },
  SUPPORT: {
    code: 'IT Support',
    title: 'IT Support Staffing',
    desc: 'IT support engineers matched to your requirement — dispatched, on contract, for a project, or placed permanently.',
    area: 'United States',
    contact: 'support@mihora.tech',
    badge: 'Requirement-led matching',
    steps: ['Requirement stated', 'Engineer matched', 'Support delivered', 'Follow-up'],
    role: 'Support engineer',
    cx: 530,
    cy: 278,
  },
  HELPDESK: {
    code: 'Help Desk & Desktop',
    title: 'Help Desk & Desktop Support',
    desc: 'Help desk and desktop support engineers onsite for workstations, peripherals, printers, and meeting rooms.',
    area: 'United States',
    contact: 'dispatch@mihora.tech',
    badge: 'Onsite at the desk',
    steps: ['Requirement stated', 'Engineer matched', 'Engineer onsite', 'Work reported'],
    role: 'Desktop / help desk engineer',
    cx: 735,
    cy: 318,
  },
  NETWORK: {
    code: 'Network Support',
    title: 'Network Support Engineers',
    desc: 'Network support engineers dispatched onsite for connectivity issues, network equipment, Wi-Fi, and patching.',
    area: 'United States',
    contact: 'dispatch@mihora.tech',
    badge: 'Onsite at the site',
    steps: ['Requirement stated', 'Engineer matched', 'Engineer onsite', 'Work reported'],
    role: 'Network support engineer',
    cx: 235,
    cy: 185,
  },
  CONTRACT: {
    code: 'Contract & Project',
    title: 'Contract & Project Staffing',
    desc: 'Contract and project engineers for rollouts, refresh work, cover, backfill, and busy periods.',
    area: 'United States',
    contact: 'support@mihora.tech',
    badge: 'Extra engineers',
    steps: ['Project stated', 'Engineers matched', 'Work delivered onsite', 'Progress reported'],
    role: 'Contract / project engineer',
    cx: 825,
    cy: 195,
  },
};

const MESH_ARCS = [
  { id: 'permanent-dispatch', d: 'M 465 155 Q 535 165 590 235', primary: true },
  { id: 'dispatch-support', d: 'M 590 235 Q 565 270 530 278', primary: false },
  { id: 'dispatch-helpdesk', d: 'M 590 235 Q 675 245 735 318', primary: true },
  { id: 'permanent-network', d: 'M 465 155 Q 350 118 235 185', primary: true },
  { id: 'helpdesk-contract', d: 'M 735 318 Q 795 270 825 195', primary: false },
  { id: 'support-permanent', d: 'M 530 278 Q 475 230 465 155', primary: false },
];

const MARQUEE_SPECS = [
  { label: 'Dispatch Roles', metric: 'Field Engineers Onsite' },
  { label: 'Permanent Roles', metric: 'IT Placement' },
  { label: 'IT Support', metric: 'Support Staffing' },
  { label: 'Dispatch Network', metric: 'Ready Network' },
  { label: 'Help Desk & Desktop', metric: 'Onsite Engineers' },
  { label: 'Network Support', metric: 'Site Engineers' },
  { label: 'Contract & Project', metric: 'Extra Engineers' },
  { label: 'Service Area', metric: 'United States' },
];

const SCROLL_STAGES = [
  {
    id: 'stage-01',
    num: '01',
    kicker: 'Step 1 · Requirement',
    title: 'You State the IT Support Requirement',
    body: 'Tell MIHORA what you need and where: a dispatched engineer for onsite work, a permanent IT support hire, or contract and project staffing.',
    spec: 'Requirement + location',
    image: VISUAL_ASSETS.commandStudio,
    alt: 'MIHORA team taking an IT support staffing requirement',
    link: '/solutions/#requirement-builder',
    linkLabel: 'Describe Your Requirement',
  },
  {
    id: 'stage-02',
    num: '02',
    kicker: 'Step 2 · Matching',
    title: 'We Match a Related Engineer',
    body: 'With a ready network of vetted dispatch engineers, MIHORA matches your requirement with a related engineer available in the area — help desk, desktop, network, break-fix, or install support.',
    spec: 'Related engineer, available in the area',
    image: VISUAL_ASSETS.commandStudio,
    alt: 'MIHORA matching an engineer to a stated IT support requirement',
    link: '/services/',
    linkLabel: 'Explore Role Types',
  },
  {
    id: 'stage-03',
    num: '03',
    kicker: 'Step 3 · Onsite or Placed',
    title: 'Engineer Onsite, or Placed Permanently',
    body: 'For dispatch roles the engineer attends your location and does the work onsite. For permanent roles the engineer joins your team. Contract and project staffing follows the same route.',
    spec: 'Dispatch · Permanent · Contract',
    image: VISUAL_ASSETS.fieldEngineeringEdge,
    alt: 'Dispatched field engineer carrying out IT support work onsite',
    link: '/services/field-engineering',
    linkLabel: 'Dispatch Roles',
  },
  {
    id: 'stage-04',
    num: '04',
    kicker: 'Step 4 · Follow-Up',
    title: 'Support and Follow-Up',
    body: 'After the visit or placement, MIHORA follows up with you. The next requirement follows the same simple route: state it, and we match a related engineer.',
    spec: 'dispatch@ · hr@ · support@mihora.tech',
    image: VISUAL_ASSETS.fieldEngineeringEdge,
    alt: 'IT support engineer completing work at a client location',
    link: '/how-it-works/',
    linkLabel: 'How It Works',
  },
];

const serviceTabs = [
  {
    slug: 'field-engineering',
    tag: 'Service 01 · Dispatch Roles',
    shortTitle: 'Dispatch Roles',
    sub: 'Field Engineer Dispatch',
    headline: 'Engineers Dispatched Onsite to Your Requirement',
    body: 'State the IT support requirement and the location. MIHORA dispatches a related engineer available in the area to do the work onsite.',
    points: [
      { k: 'Onsite Work', v: 'Break-fix, install, and site-visit support' },
      { k: 'Engineer Match', v: 'Related engineer available in the area' },
      { k: 'Dispatch Network', v: 'Ready network of vetted engineers' },
      { k: 'Contact', v: 'dispatch@mihora.tech' },
    ],
    bar1: '100%',
    bar1Label: 'Requirement-led',
    bar2: '100%',
    bar2Label: 'Onsite attendance',
  },
  {
    slug: 'digital-engineering',
    tag: 'Service 02 · Permanent Roles',
    shortTitle: 'Permanent Roles',
    sub: 'Permanent IT Placement',
    headline: 'IT Support Engineers Placed Permanently',
    body: 'Permanent placement for help desk, desktop, network, onsite, and field engineer roles, matched to the duties and location you state.',
    points: [
      { k: 'Roles', v: 'Help desk, desktop, network, and field roles' },
      { k: 'Match', v: 'Candidates matched to the stated role' },
      { k: 'Setting', v: 'Your team, your location' },
      { k: 'Contact', v: 'hr@mihora.tech' },
    ],
    bar1: '100%',
    bar1Label: 'Role-led matching',
    bar2: '100%',
    bar2Label: 'Permanent placement',
  },
  {
    slug: 'managed-sre',
    tag: 'Service 03 · IT Support',
    shortTitle: 'IT Support',
    sub: 'IT Support Staffing',
    headline: 'IT Support Staffing Around Your Requirement',
    body: 'IT support engineers for a single onsite visit, contract cover, a project, recurring support, or a permanent hire.',
    points: [
      { k: 'Engagements', v: 'Dispatch, contract, project, or permanent' },
      { k: 'Cover', v: 'Backfill and busy-period support' },
      { k: 'Setting', v: 'Onsite at your locations' },
      { k: 'Contact', v: 'support@mihora.tech' },
    ],
    bar1: '100%',
    bar1Label: 'Requirement-led',
    bar2: '100%',
    bar2Label: 'Onsite support',
  },
  {
    slug: 'automation-intelligence',
    tag: 'Service 04 · Help Desk & Desktop',
    shortTitle: 'Help Desk & Desktop',
    sub: 'User & Workstation Support',
    headline: 'Help Desk and Desktop Engineers Onsite',
    body: 'Engineers onsite for workstations, peripherals, printers, meeting rooms, and new-starter setup — dispatched or placed permanently.',
    points: [
      { k: 'Desktop', v: 'Workstation setup, moves, and refresh' },
      { k: 'Help Desk', v: 'Desk-side user support' },
      { k: 'Peripherals', v: 'Printers, docks, and monitors' },
      { k: 'Contact', v: 'dispatch@mihora.tech' },
    ],
    bar1: '100%',
    bar1Label: 'Desk-side support',
    bar2: '100%',
    bar2Label: 'Onsite attendance',
  },
  {
    slug: 'physical-infrastructure',
    tag: 'Service 05 · Network Support',
    shortTitle: 'Network Support',
    sub: 'Site Network Engineers',
    headline: 'Network Support Engineers at Your Site',
    body: 'Network support engineers dispatched onsite for connectivity issues, network equipment, Wi-Fi, and patching tasks.',
    points: [
      { k: 'Connectivity', v: 'Site connectivity support' },
      { k: 'Equipment', v: 'Switch and router hands-on support' },
      { k: 'Wi-Fi', v: 'Access point and site Wi-Fi support' },
      { k: 'Contact', v: 'dispatch@mihora.tech' },
    ],
    bar1: '100%',
    bar1Label: 'Site-based support',
    bar2: '100%',
    bar2Label: 'Onsite attendance',
  },
];

export default function Home() {
  const [activeNodeId, setActiveNodeId] = useState('DISPATCH');
  const activeNode = nodeData[activeNodeId] || nodeData.DISPATCH;

  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const activeService = serviceTabs[activeServiceIdx];

  const [activeScrollStage, setActiveScrollStage] = useState(0);
  const [expandedStack, setExpandedStack] = useState<number | null>(9);
  const prefersReducedMotion = useReducedMotion();
  const scrollyContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: spineProgress } = useScroll({
    target: scrollyContainerRef,
    offset: ['start 62%', 'end 42%'],
  });

  useMotionValueEvent(spineProgress, 'change', (latest) => {
    const idx = Math.min(SCROLL_STAGES.length - 1, Math.max(0, Math.floor(latest * SCROLL_STAGES.length)));
    setActiveScrollStage((prev) => (prev === idx ? prev : idx));
  });

  const [activeHubView, setActiveHubView] = useState<'DISPATCH' | 'PERMANENT'>('DISPATCH');

  const [isTracing, setIsTracing] = useState(false);
  const [traceStep, setTraceStep] = useState(0);

  const [configDomain, setConfigDomain] = useState<'dispatch' | 'permanent' | 'support' | 'contract'>('dispatch');
  const [configSetting, setConfigSetting] = useState<'onsite' | 'permanent' | 'contract' | 'project'>('onsite');
  const [configRole, setConfigRole] = useState<'helpdesk' | 'desktop' | 'network' | 'field'>('field');

  const handleSelectNode = (nodeId: string) => {
    playUiChime('click');
    setActiveNodeId(nodeId);
    runRequirementTrace();
  };

  const runRequirementTrace = () => {
    setIsTracing(true);
    setTraceStep(1);
    playUiChime('ping');

    setTimeout(() => setTraceStep(2), 340);
    setTimeout(() => setTraceStep(3), 680);
    setTimeout(() => {
      setTraceStep(4);
      setIsTracing(false);
      playUiChime('success');
    }, 1020);
  };

  const toggleStack = (index: number) => {
    playUiChime('click');
    setExpandedStack((prev) => (prev === index ? null : index));
  };

  const getConfigDetails = () => {
    const roleLabels = {
      helpdesk: 'Help desk support engineer',
      desktop: 'Desktop support engineer',
      network: 'Network support engineer',
      field: 'Field engineer',
    };
    const settingLabels = {
      onsite: 'Onsite at your location',
      permanent: 'Placed permanently with your team',
      contract: 'On contract for a defined period',
      project: 'Staffed for the project',
    };
    let route = 'Dispatch Roles — a related engineer available in the area attends onsite';
    let contact = 'dispatch@mihora.tech';
    if (configDomain === 'permanent') {
      route = 'Permanent Roles — candidates matched to the stated role';
      contact = 'hr@mihora.tech';
    } else if (configDomain === 'support') {
      route = 'IT Support — staffing matched to the stated requirement';
      contact = 'support@mihora.tech';
    } else if (configDomain === 'contract') {
      route = 'Contract & Project Staffing — extra engineers for the work';
      contact = 'support@mihora.tech';
    }
    return {
      route,
      contact,
      role: roleLabels[configRole],
      setting: settingLabels[configSetting],
    };
  };

  const configSpecs = getConfigDetails();

  return (
    <div className="flex flex-col w-full">
      <SEOHead
        title="MIHORA | Dispatch Roles, Permanent Roles & IT Support Engineers"
        description="MIHORA is a service-based B2B staffing and support company in the United States. State the IT support requirement and a related engineer available in the area is dispatched onsite, placed permanently, or staffed on contract. A ready network of vetted dispatch engineers."
        keywords="MIHORA, dispatch roles, field engineer dispatch, permanent IT placement, IT support engineers, help desk, desktop support, network support, United States"
        canonicalPath="/"
      />
      {/* 01. Hero: dispatch roles, permanent roles, IT support */}
      <section data-gsap-hero className="relative w-full min-h-[84vh] flex flex-col justify-between overflow-hidden obsidian-band obsidian-grid hero-ambient-mesh border-b border-white/10">
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-20 lg:pb-16 flex-1 flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
            {/* Left Typographic Hero Hierarchy */}
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div data-gsap-scramble className="font-mono text-xs uppercase tracking-[0.22em] text-amber-400 font-semibold">
                  MIHORA &middot; Dispatch Roles &middot; Permanent Roles &middot; IT Support
                </div>
              </Reveal>

              <MaskTextReveal delay={0.04}>
                <h1 className="font-headline font-extrabold text-[clamp(2.35rem,4.6vw,4.25rem)] text-white tracking-[-0.03em] leading-[1.05]">
                  Dispatch Roles, Permanent Roles &amp; IT Support Engineers
                </h1>
              </MaskTextReveal>

              <Reveal delay={0.12}>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
                  MIHORA is a service-based B2B company in the{' '}
                  <strong className="text-white font-semibold">United States</strong> with{' '}
                  <strong className="text-white font-semibold">a ready network of vetted dispatch engineers</strong>. You state the IT support requirement, and a related engineer available in the area does the work onsite — or joins your team permanently.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <MagneticWrapper>
                    <Link
                      to="/contact/"
                      onClick={() => playUiChime('click')}
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 btn-primary-gradient font-semibold rounded-xl text-sm cursor-pointer"
                    >
                      <span>State Your Requirement</span>
                      <ArrowRight size={16} />
                    </Link>
                  </MagneticWrapper>

                  <Pressable>
                    <Link
                      to="/services/"
                      onClick={() => playUiChime('click')}
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 text-white font-semibold rounded-xl text-sm backdrop-blur-md transition-colors cursor-pointer"
                    >
                      <span>Explore Services</span>
                      <ArrowUpRight size={15} className="text-amber-400" />
                    </Link>
                  </Pressable>
                </div>
              </Reveal>
            </div>

            {/* Right Framed Studio Showcase Visual + Architectural Ledger */}
            <div className="lg:col-span-5">
              <Reveal direction="left" delay={0.14}>
                <Tilt3DFrame maxTilt={3.5}>
                  <div data-gsap-hero-panel className="luxury-bezel rounded-2xl overflow-hidden bg-[#080d18]">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <motion.img
                        initial={{ scale: 1.12 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                        src={VISUAL_ASSETS.fieldEngineeringEdge}
                        alt="MIHORA field engineer providing IT support onsite at a client location"
                        className="w-full h-full object-cover brightness-110 contrast-105"
                      />
                      <div data-photo-overlay="true" className="contents">
                        <div className="absolute inset-0 bg-gradient-to-t from-[#080d18]/92 via-[#080d18]/25 to-transparent" />
                        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 font-mono text-[11px]">
                          <span data-gsap-float className="text-amber-400 font-semibold uppercase tracking-wider">
                            Requirement &rarr; Engineer Onsite
                          </span>
                          <span className="text-slate-200 font-semibold tabular-nums">
                            Ready Dispatch Network
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 space-y-4 border-t border-white/10">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-400 font-bold">
                          One Simple Route
                        </span>
                        <Link
                          to="/our-story/"
                          className="font-mono text-xs text-blue-400 hover:text-white inline-flex items-center gap-1 transition-colors"
                        >
                          <span>Our Story</span>
                          <ArrowUpRight size={13} />
                        </Link>
                      </div>

                      <dl className="divide-y divide-white/10 text-xs font-mono">
                        <div className="py-2 flex items-center justify-between gap-4">
                          <dt className="text-slate-400">Dispatch Roles</dt>
                          <dd className="text-white font-semibold">Engineer dispatched onsite</dd>
                        </div>
                        <div className="py-2 flex items-center justify-between gap-4">
                          <dt className="text-slate-400">Permanent Roles</dt>
                          <dd className="text-emerald-400 font-semibold">Engineer placed with your team</dd>
                        </div>
                        <div className="py-2 flex items-center justify-between gap-4">
                          <dt className="text-slate-400">IT Support</dt>
                          <dd className="text-white font-semibold">Help desk, desktop &amp; network engineers</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </Tilt3DFrame>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Bottom 4-column service dock */}
        <div className="relative z-10 w-full border-t border-white/12 bg-[#04060c]/85 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/12">
            <div data-gsap-stat className="px-6 py-4 flex flex-col justify-between gap-1.5">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-slate-400">
                <span>Start Here</span>
                <button
                  type="button"
                  onClick={() => {
                    setActiveHubView(activeHubView === 'DISPATCH' ? 'PERMANENT' : 'DISPATCH');
                    playUiChime('switch');
                  }}
                  className="text-amber-400 font-bold hover:underline cursor-pointer"
                >
                  Switch Route
                </button>
              </div>
              <div className="font-headline text-base sm:text-lg font-extrabold text-white overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeHubView}
                    initial={{ y: 14, opacity: 0.3 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -14, opacity: 0.3 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="block"
                  >
                    {activeHubView === 'DISPATCH' ? 'Dispatch Roles · Engineer Onsite' : 'Permanent Roles · Placed With Your Team'}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="font-mono text-xs text-slate-400">
                {activeHubView === 'DISPATCH' ? 'dispatch@mihora.tech' : 'hr@mihora.tech'}
              </div>
            </div>

            <Link data-gsap-stat to="/services/field-engineering" className="px-6 py-4 flex flex-col justify-between gap-1.5 hover:bg-white/[0.04] transition-colors cursor-pointer">
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Dispatch Network
              </div>
              <div className="font-headline text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                <span>Ready</span>
              </div>
              <div className="font-mono text-xs text-emerald-400">Engineers dispatched onsite</div>
            </Link>

            <Link data-gsap-stat to="/services/digital-engineering" className="px-6 py-4 flex flex-col justify-between gap-1.5 hover:bg-white/[0.04] transition-colors cursor-pointer">
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Permanent Roles
              </div>
              <div className="font-headline text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                <span>Permanent</span>
              </div>
              <div className="font-mono text-xs text-slate-400">IT placement for your team</div>
            </Link>

            <Link data-gsap-stat to="/services/managed-sre" className="px-6 py-4 flex flex-col justify-between gap-1.5 hover:bg-white/[0.04] transition-colors cursor-pointer">
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                IT Support
              </div>
              <div className="font-headline text-2xl sm:text-3xl font-extrabold text-amber-400 tabular-nums">
                Onsite
              </div>
              <div className="font-mono text-xs text-slate-400">Help desk, desktop &amp; network</div>
            </Link>
          </div>
        </div>
      </section>

      {/* 02. Services marquee */}
      <InfiniteMarquee items={MARQUEE_SPECS} />

      {/* 03. Editorial gallery: dispatched and permanent engineers */}
      <section className="w-full bg-surface py-20 lg:py-28 border-b border-outline/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <Reveal>
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-gold font-bold">
                  How MIHORA Works
                </div>
              </Reveal>
              <MaskTextReveal>
                <h2 className="font-headline text-3xl sm:text-5xl text-on-surface font-extrabold tracking-tight leading-[1.08]">
                  One Requirement. The Right Engineer, Onsite or Permanent.
                </h2>
              </MaskTextReveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  Some IT support needs an engineer in the room today; some needs a permanent member of your team. MIHORA covers both routes, plus contract and project staffing, from one requirement-led process.
                </p>
              </Reveal>
            </div>
          </div>

          {/* 3D Interactive Asymmetric Photography Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <Tilt3DFrame maxTilt={4}>
                <div className="rounded-2xl overflow-hidden border border-outline/20 shadow-2xl bg-surface-container-lowest">
                  <ParallaxFrame offset={26} className="aspect-[16/10] w-full">
                    <img
                      src={VISUAL_ASSETS.commandStudio}
                      alt="MIHORA team coordinating engineer dispatch and permanent placement"
                      className="w-full h-full object-cover"
                    />
                  </ParallaxFrame>
                </div>
              </Tilt3DFrame>

              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-outline/15 border-y border-outline/15 py-5">
                <div className="pr-0 sm:pr-6 pb-4 sm:pb-0 space-y-1">
                  <div className="font-mono text-xs font-bold text-primary uppercase">
                    Dispatch Roles
                  </div>
                  <h3 className="font-headline text-lg font-bold text-on-surface">
                    A Related Engineer, Dispatched Onsite
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    State the requirement and location; an engineer available in the area attends onsite for help desk, desktop, network, break-fix, or install work.
                  </p>
                </div>
                <div className="pt-4 sm:pt-0 sm:pl-6 space-y-1">
                  <div className="font-mono text-xs font-bold text-gold uppercase">
                    Permanent Roles
                  </div>
                  <h3 className="font-headline text-lg font-bold text-on-surface">
                    An Engineer Placed With Your Team
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Permanent placement for IT support roles, matched to the duties and location you state — with contract cover discussed while a role is filled.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <Tilt3DFrame maxTilt={4}>
                <div className="rounded-2xl overflow-hidden border border-outline/20 shadow-2xl bg-surface-container-lowest">
                  <ParallaxFrame offset={20} className="aspect-[4/4.2] w-full">
                    <img
                      src={VISUAL_ASSETS.fieldEngineeringEdge}
                      alt="Field engineer carrying out IT support work at a client site"
                      className="w-full h-full object-cover"
                    />
                  </ParallaxFrame>
                </div>
              </Tilt3DFrame>

              <div className="flex items-center justify-between pt-2 border-t border-outline/15">
                <div className="font-mono text-xs text-on-surface-variant">
                  <span className="text-on-surface font-bold"><span>Ready Dispatch Network</span></span> · United States
                </div>
                <Link
                  to="/services/"
                  onClick={() => playUiChime('click')}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-primary hover:underline"
                >
                  <span>Explore Services</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Sticky scrollytelling: requirement to follow-up */}
      <section className="w-full obsidian-band obsidian-grid py-20 lg:py-28 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">
              Requirement to Follow-Up
            </span>
            <MaskTextReveal>
              <h2 className="font-headline text-3xl sm:text-5xl text-white font-extrabold tracking-tight leading-tight">
                From Your Requirement to an Engineer Onsite
              </h2>
            </MaskTextReveal>
            <p className="text-base text-slate-300 leading-relaxed">
              Four steps cover every engagement: state the requirement, we match a related engineer, the engineer works onsite or is placed permanently, and we follow up.
            </p>
          </div>

          <div ref={scrollyContainerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start relative">
            {/* Left Interactive Hairline Chapters + Continuous Scroll Progress Track */}
            <div className="lg:col-span-6 relative sm:pl-6">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-0 top-4 bottom-4 w-1 rounded-full bg-white/10 overflow-hidden"
              >
                <motion.div
                  className="w-full h-full bg-gradient-to-b from-amber-400 via-blue-400 to-emerald-400"
                  style={{
                    scaleY: prefersReducedMotion ? (activeScrollStage + 1) / SCROLL_STAGES.length : spineProgress,
                    transformOrigin: 'top',
                  }}
                />
              </div>

              <div className="space-y-4">
                {SCROLL_STAGES.map((stage, idx) => {
                  const isActive = activeScrollStage === idx;
                  return (
                    <motion.div
                      key={stage.id}
                      onViewportEnter={() => setActiveScrollStage(idx)}
                      viewport={{ amount: 0.45 }}
                      onClick={() => {
                        setActiveScrollStage(idx);
                        playUiChime('click');
                      }}
                      className={clsx(
                        'py-8 lg:py-10 px-6 transition-all cursor-pointer space-y-3 rounded-xl border min-h-[210px] flex flex-col justify-between',
                        isActive
                          ? 'bg-white/[0.06] border-amber-400/50 opacity-100 shadow-lg'
                          : 'border-white/10 opacity-75 hover:opacity-95'
                      )}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between font-mono text-xs">
                          <span className={clsx('font-bold', isActive ? 'text-amber-400' : 'text-blue-400')}>
                            {stage.kicker}
                          </span>
                          <span
                            className={clsx(
                              'w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold border transition-colors',
                              isActive
                                ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                                : 'border-white/15 text-slate-400'
                            )}
                          >
                            0{idx + 1}
                          </span>
                        </div>
                        <h3 className="font-headline text-xl sm:text-2xl font-bold text-white leading-snug">
                          {stage.title}
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed">{stage.body}</p>
                      </div>
                      <div className="pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10">
                        <span className="font-mono text-[11px] font-semibold text-slate-300">
                          {stage.spec}
                        </span>
                        <Link
                          to={stage.link}
                          onClick={(e) => e.stopPropagation()}
                          className="text-xs font-semibold text-amber-400 hover:underline inline-flex items-center gap-1"
                        >
                          <span>{stage.linkLabel}</span>
                          <ArrowRight size={12} />
                        </Link>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Sticky Photographic Viewport (Stacked Zero-Flicker Crossfade) */}
            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#090d18] shadow-2xl">
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#060913]">
                  {SCROLL_STAGES.map((stage, idx) => {
                    const isVisible = activeScrollStage === idx;
                    return (
                      <motion.img
                        key={stage.id}
                        src={stage.image}
                        alt={stage.alt}
                        initial={false}
                        animate={{
                          opacity: isVisible ? 1 : 0,
                          scale: isVisible ? 1 : 1.03,
                        }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.45,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={clsx(
                          'absolute inset-0 w-full h-full object-cover',
                          isVisible ? 'z-10' : 'z-0 pointer-events-none'
                        )}
                      />
                    );
                  })}
                  <div data-photo-overlay="true" className="contents">
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090d18]/90 via-[#090d18]/35 to-transparent z-20 pointer-events-none" />
                    <div className="absolute bottom-3 left-5 right-5 z-20 flex items-center justify-between font-mono text-[11px] text-slate-200 pointer-events-none">
                      <span className="text-amber-400 font-bold uppercase tracking-wider">
                        Stage {SCROLL_STAGES[activeScrollStage].num} / 04
                      </span>
                      <span className="truncate max-w-[65%] text-right text-slate-200">
                        {SCROLL_STAGES[activeScrollStage].spec}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-2.5 border-t border-white/10 bg-[#090d18]">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-amber-400 font-bold">
                    <span>{SCROLL_STAGES[activeScrollStage].kicker}</span>
                    <div className="flex items-center gap-1.5">
                      {SCROLL_STAGES.map((st, idx) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => {
                            setActiveScrollStage(idx);
                            playUiChime('click');
                          }}
                          aria-label={`Jump to stage ${st.num}`}
                          className={clsx(
                            'h-1.5 rounded-full transition-all cursor-pointer',
                            activeScrollStage === idx ? 'w-6 bg-amber-400' : 'w-2 bg-white/25 hover:bg-white/45'
                          )}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="font-headline text-lg font-bold text-white">
                    {SCROLL_STAGES[activeScrollStage].title}
                  </div>
                  <div className="pt-1">
                    <Link
                      to={SCROLL_STAGES[activeScrollStage].link}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-amber-400 hover:underline"
                    >
                      <span>Open {SCROLL_STAGES[activeScrollStage].linkLabel}</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Requirement-flow explorer (illustrative flow) */}
      <section className="w-full obsidian-band obsidian-grid py-20 lg:py-28 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">
                Requirement Flow Explorer
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl text-white font-extrabold tracking-tight">
                Pick a Service, See the Route
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
              {Object.keys(nodeData).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectNode(id)}
                  className={clsx(
                    'px-3 py-1.5 rounded-lg border transition-all cursor-pointer font-bold',
                    activeNodeId === id
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm'
                      : 'bg-white/[0.04] text-slate-300 hover:text-white border-white/15'
                  )}
                >
                  {id}
                </button>
              ))}

              <button
                type="button"
                onClick={() => runRequirementTrace()}
                disabled={isTracing}
                className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white border border-blue-400/40 font-bold transition-all flex items-center gap-1.5 cursor-pointer ml-1"
              >
                <Play size={12} className={isTracing ? 'animate-spin' : ''} />
                <span>{isTracing ? 'Following...' : 'Follow the Steps'}</span>
              </button>
            </div>
          </div>

          <Reveal>
            <div
              data-keep-dark="true"
              className="relative w-full h-[400px] md:h-[490px] bg-[#080d1a] obsidian-grid rounded-2xl overflow-hidden flex items-center justify-center border border-white/15 shadow-2xl"
            >
              <svg className="w-full h-full relative z-10" preserveAspectRatio="xMidYMid meet" viewBox="0 0 1000 500">
                <defs>
                  <linearGradient id="arcPrimaryGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.9" />
                  </linearGradient>
                </defs>

                {/* backdrop */}
                <g fill="rgba(30, 58, 138, 0.16)" stroke="rgba(96, 165, 250, 0.22)" strokeWidth="1" strokeLinejoin="round">
                  {/* backdrop */}
                  <path d="M 95 105 L 220 95 L 295 135 L 265 180 L 238 205 L 195 238 L 165 232 L 132 195 L 105 152 Z" />
                  {/* backdrop */}
                  <path d="M 218 258 L 285 268 L 315 322 L 282 405 L 246 425 L 228 360 L 210 295 Z" />
                  {/* backdrop */}
                  <path d="M 438 110 L 502 92 L 548 115 L 540 165 L 495 182 L 452 178 L 442 152 Z" />
                  {/* backdrop */}
                  <path d="M 442 205 L 522 208 L 545 255 L 528 340 L 490 385 L 456 325 L 428 265 Z" />
                  {/* backdrop */}
                  <path d="M 526 196 L 605 188 L 635 235 L 608 282 L 568 272 L 535 282 L 515 240 Z" />
                  {/* backdrop */}
                  <path d="M 548 112 L 735 95 L 840 128 L 812 185 L 748 228 L 652 248 L 608 192 Z" />
                  {/* backdrop */}
                  <path d="M 815 170 L 842 185 L 832 212 L 806 202 Z" />
                  {/* backdrop */}
                  <path d="M 702 275 L 758 292 L 752 332 L 705 325 Z" />
                  {/* backdrop */}
                  <path d="M 768 355 L 858 358 L 866 418 L 780 422 L 762 385 Z" />
                </g>

                {/* backdrop */}
                <g stroke="rgba(255,255,255,0.045)" strokeWidth="1" fill="none">
                  <line x1="0" y1="125" x2="1000" y2="125" />
                  <line x1="0" y1="250" x2="1000" y2="250" />
                  <line x1="0" y1="375" x2="1000" y2="375" />
                  <line x1="250" y1="0" x2="250" y2="500" />
                  <line x1="500" y1="0" x2="500" y2="500" />
                  <line x1="750" y1="0" x2="750" y2="500" />
                </g>

                {/* backdrop */}
                {MESH_ARCS.map((arc) => (
                  <g key={arc.id} data-gsap-arc={arc.primary ? 'true' : undefined}>
                    <path
                      d={arc.d}
                      fill="none"
                      stroke="rgba(148, 163, 184, 0.2)"
                      strokeWidth="1.5"
                    />
                    <path
                      d={arc.d}
                      fill="none"
                      stroke={arc.primary ? 'url(#arcPrimaryGrad)' : '#38bdf8'}
                      strokeWidth={arc.primary ? 2.4 : 1.75}
                      className={arc.primary ? 'flow-line' : 'flow-line-reverse'}
                    />
                  </g>
                ))}

                <circle data-gsap-arc-dot cx="465" cy="155" r="5" fill="#f59e0b" stroke="#fff7ed" strokeWidth="1.5" pointerEvents="none" />

                {/* backdrop */}
                {Object.entries(nodeData).map(([id, node]) => {
                  const isSelected = activeNodeId === id;
                  const isDualCore = id === 'DISPATCH' || id === 'PERMANENT';
                  return (
                    <g
                      key={id}
                      className="cursor-pointer"
                      onClick={() => handleSelectNode(id)}
                    >
                      {isSelected && (
                        <>
                          <circle
                            cx={node.cx}
                            cy={node.cy}
                            r="20"
                            fill="none"
                            stroke="#f59e0b"
                            strokeWidth="1.25"
                            opacity="0.7"
                          />
                          <circle
                            cx={node.cx}
                            cy={node.cy}
                            r="28"
                            fill="none"
                            stroke="#3b82f6"
                            strokeWidth="1"
                            opacity="0.35"
                          />
                        </>
                      )}
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={isDualCore ? 9 : 6.5}
                        fill={isSelected ? '#f59e0b' : isDualCore ? '#3b82f6' : '#38bdf8'}
                      />
                      <circle cx={node.cx} cy={node.cy} r={isDualCore ? 3.5 : 2.5} fill="#ffffff" />

                      {id === 'PERMANENT' && (
                        <>
                          <text fill="#f8fafc" fontFamily="JetBrains Mono" fontSize="11.5" fontWeight="700" x="352" y="132">
                            PERMANENT ROLES
                          </text>
                          <text fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="9" x="352" y="144">
                            United States
                          </text>
                        </>
                      )}
                      {id === 'DISPATCH' && (
                        <>
                          <text fill="#f8fafc" fontFamily="JetBrains Mono" fontSize="11.5" fontWeight="700" x="608" y="232">
                            DISPATCH ROLES
                          </text>
                          <text fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="9" x="608" y="244">
                            Field engineer dispatch
                          </text>
                        </>
                      )}
                      {id === 'SUPPORT' && (
                        <text fill="#cbd5e1" fontFamily="JetBrains Mono" fontSize="10" x="455" y="302">
                          IT SUPPORT
                        </text>
                      )}
                      {id === 'HELPDESK' && (
                        <text fill="#cbd5e1" fontFamily="JetBrains Mono" fontSize="10" x="748" y="324">
                          HELP DESK & DESKTOP
                        </text>
                      )}
                      {id === 'NETWORK' && (
                        <text fill="#cbd5e1" fontFamily="JetBrains Mono" fontSize="10" x="148" y="176">
                          NETWORK SUPPORT
                        </text>
                      )}
                      {id === 'CONTRACT' && (
                        <text fill="#cbd5e1" fontFamily="JetBrains Mono" fontSize="10" x="838" y="200">
                          CONTRACT & PROJECT
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNodeId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="absolute bottom-4 left-4 right-4 md:right-auto md:w-[27rem] bg-[#060912]/92 backdrop-blur-xl p-5 rounded-xl border border-white/15 shadow-2xl"
                >
                  <div className="flex items-center justify-between pb-1">
                    <span className="font-mono text-xs text-amber-400 font-semibold">{activeNode.code}</span>
                    <span className="font-mono text-xs font-bold text-white tabular-nums">{activeNode.badge}</span>
                  </div>
                  <div className="font-headline text-base text-white font-bold">{activeNode.title}</div>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{activeNode.desc}</p>
                  <div className="mt-3 pt-2.5 border-t border-white/10 text-[11px] font-mono text-slate-300">
                    {activeNode.steps.join(' → ')}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>

          {isTracing && (
            <div className="p-3.5 rounded-xl bg-white/[0.04] border border-amber-400/35 font-mono text-xs flex items-center justify-between">
              <span className="text-amber-400 font-semibold">
                Following the {activeNode.title} route...
              </span>
              <span className="text-slate-300 tabular-nums">Step {traceStep} / 4</span>
            </div>
          )}
        </div>
      </section>

      {/* 06. Founders */}
      <section className="w-full bg-surface py-20 lg:py-28 border-b border-outline/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-gold font-bold">
                <Users size={14} />
                <span>Founding Leadership</span>
              </div>
              <MaskTextReveal>
                <h2 className="font-headline text-3xl sm:text-5xl text-on-surface font-extrabold tracking-tight">
                  Co-Founded by M. Matti ul Hasnain &amp; Omema Iqbal
                </h2>
              </MaskTextReveal>
              <p className="text-base text-on-surface-variant leading-relaxed">
                MIHORA is a service-based B2B staffing and support company: dispatch roles, permanent roles, and IT support engineers for businesses in the United States.
              </p>
            </div>

            <div className="flex items-center gap-5 shrink-0 font-mono text-xs">
              <Link
                to="/company/"
                onClick={() => playUiChime('click')}
                className="font-bold text-primary hover:underline inline-flex items-center gap-1.5"
              >
                <span>About MIHORA</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                to="/our-story/"
                onClick={() => playUiChime('click')}
                className="font-bold text-on-surface-variant hover:text-on-surface"
              >
                Our Story →
              </Link>
              <Link
                to="/press/"
                onClick={() => playUiChime('click')}
                className="font-bold text-on-surface-variant hover:text-on-surface"
              >
                Press Kit →
              </Link>
            </div>
          </div>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <StaggerItem>
              <SpotlightSurface data-gsap-card className="surface-card rounded-2xl overflow-hidden h-full flex flex-col justify-between">
                <div className="h-36 w-full overflow-hidden relative border-b border-outline/15">
                  <img
                    src={VISUAL_ASSETS.commandStudio}
                    alt="MIHORA team coordinating engineer dispatch"
                    className="w-full h-full object-cover"
                  />
                  <div data-photo-overlay="true" className="contents">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                    <div className="absolute bottom-3 left-6 font-mono text-[11px] uppercase tracking-widest text-amber-400 font-bold">
                      Dispatch Roles · Ready Dispatch Network
                    </div>
                  </div>
                </div>

                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-5">
                    <div className="flex items-center gap-5">
                      <img
                        src="/founder-matti.jpg"
                        alt="M. Matti ul Hasnain, Co-Founder of MIHORA"
                        width={84}
                        height={84}
                        className="w-20 h-20 rounded-xl object-cover border border-outline/25 shrink-0"
                      />
                      <div>
                        <div className="font-mono text-xs text-primary font-bold">
                          Co-Founder
                        </div>
                        <h3 className="font-headline text-2xl font-extrabold text-on-surface mt-0.5">
                          M. Matti ul Hasnain
                        </h3>
                        <div className="font-mono text-xs text-on-surface-variant mt-0.5">
                          Dispatch Roles &amp; IT Support
                        </div>
                      </div>
                    </div>

                    <blockquote className="text-sm sm:text-base text-on-surface leading-relaxed relative pt-1">
                      <span className="font-headline text-2xl font-extrabold text-gold leading-none mr-1.5" aria-hidden="true">
                        &ldquo;
                      </span>
                      <span className="italic">
                        A client states the IT support requirement, and we dispatch a related engineer available in the area to do the work onsite. That is the service, plainly stated.&rdquo;
                      </span>
                    </blockquote>

                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Leads MIHORA&apos;s dispatch and IT support services: field engineer dispatch, help desk, desktop, and network support engineers, and contract staffing.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-outline/15 font-mono text-xs text-on-surface-variant">
                    Dispatch Roles · IT Support · Contract Staffing
                  </div>
                </div>
              </SpotlightSurface>
            </StaggerItem>

            <StaggerItem>
              <SpotlightSurface data-gsap-card className="surface-card rounded-2xl overflow-hidden h-full flex flex-col justify-between">
                <div className="h-36 w-full overflow-hidden relative border-b border-outline/15">
                  <img
                    src={VISUAL_ASSETS.commandStudio}
                    alt="MIHORA team coordinating permanent IT role placement"
                    className="w-full h-full object-cover"
                  />
                  <div data-photo-overlay="true" className="contents">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                    <div className="absolute bottom-3 left-6 font-mono text-[11px] uppercase tracking-widest text-amber-400 font-bold">
                      Permanent Roles · IT Placement
                    </div>
                  </div>
                </div>

                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-5">
                    <div className="flex items-center gap-5">
                      <img
                        src="/founder-omema.jpg"
                        alt="Omema Iqbal, Co-Founder of MIHORA"
                        width={84}
                        height={84}
                        className="w-20 h-20 rounded-xl object-cover border border-outline/25 shrink-0"
                      />
                      <div>
                        <div className="font-mono text-xs text-primary font-bold">
                          Co-Founder
                        </div>
                        <h3 className="font-headline text-2xl font-extrabold text-on-surface mt-0.5">
                          Omema Iqbal
                        </h3>
                        <div className="font-mono text-xs text-on-surface-variant mt-0.5">
                          Permanent Roles &amp; Placement
                        </div>
                      </div>
                    </div>

                    <blockquote className="text-sm sm:text-base text-on-surface leading-relaxed relative pt-1">
                      <span className="font-headline text-2xl font-extrabold text-gold leading-none mr-1.5" aria-hidden="true">
                        &ldquo;
                      </span>
                      <span className="italic">
                        When a team needs an IT support engineer of its own, we match the permanent role carefully — and follow up after placement.&rdquo;
                      </span>
                    </blockquote>

                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Directs MIHORA&apos;s permanent placement work: help desk, desktop, network, onsite, and field engineer roles placed with client teams.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-outline/15 font-mono text-xs text-on-surface-variant">
                    Permanent Roles · IT Placement · Follow-Up
                  </div>
                </div>
              </SpotlightSurface>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 07. Interactive services explorer */}
      <section className="w-full bg-surface-container-lowest py-20 lg:py-24 border-b border-outline/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs uppercase tracking-[0.2em] text-gold font-mono font-bold">
                Dispatch · Permanent · IT Support
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-extrabold tracking-tight">
                Services Built Around Your Requirement
              </h2>
            </div>
            <Link
              to="/services/"
              onClick={() => playUiChime('click')}
              className="text-sm text-primary hover:underline font-semibold inline-flex items-center gap-1.5"
            >
              <span>Browse All Services</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 bg-surface-container-low p-1.5 rounded-xl border border-outline/20">
            {serviceTabs.map((div, idx) => {
              const selected = activeServiceIdx === idx;
              return (
                <button
                  key={div.slug}
                  type="button"
                  onClick={() => {
                    setActiveServiceIdx(idx);
                    playUiChime('click');
                  }}
                  className={clsx(
                    'relative py-3 px-3 text-center rounded-lg font-mono font-semibold text-xs cursor-pointer transition-colors',
                    selected ? 'text-white' : 'text-on-surface-variant hover:text-on-surface'
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="home-service-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-[#0b1224] dark:bg-primary rounded-lg shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{div.shortTitle}</span>
                </button>
              );
            })}
          </div>

          <div data-gsap-card className="surface-card rounded-2xl p-6 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeServiceIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                    <span className="text-primary font-bold">{activeService.tag}</span>
                    <span className="text-outline">/</span>
                    <span className="text-on-surface-variant uppercase">{activeService.sub}</span>
                  </div>
                  <h3 className="font-headline text-2xl sm:text-3xl text-on-surface font-extrabold tracking-tight">
                    {activeService.headline}
                  </h3>
                  <p className="text-base text-on-surface-variant leading-relaxed">{activeService.body}</p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-2 border-t border-outline/15">
                    {activeService.points.map((pt) => (
                      <div key={pt.k} className="space-y-0.5">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-primary font-bold">
                          {pt.k}
                        </dt>
                        <dd className="text-sm text-on-surface font-medium">{pt.v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="pt-2">
                    <Link
                      to={`/services/${activeService.slug}`}
                      onClick={() => playUiChime('click')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 btn-primary-gradient text-xs font-semibold rounded-lg cursor-pointer"
                    >
                      <span>Open {activeService.shortTitle}</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 obsidian-band border border-white/15 p-6 rounded-xl space-y-5 font-mono text-xs text-slate-200">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="font-semibold">How It Works</span>
                    <span className="text-amber-400 font-bold">Requirement-Led</span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1.5">
                        <span className="text-slate-300">Matching</span>
                        <span className="text-amber-400 font-bold tabular-nums">{activeService.bar1Label}</span>
                      </div>
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-400 transition-all duration-500" style={{ width: activeService.bar1 }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] mb-1.5">
                        <span className="text-slate-300">Setting</span>
                        <span className="text-blue-400 font-bold tabular-nums">{activeService.bar2Label}</span>
                      </div>
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: activeService.bar2 }} />
                      </div>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Service Area</span>
                    <span className="text-white font-semibold">United States</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 08. Interactive requirement configurator */}
      <section id="configurator" className="w-full bg-surface py-20 lg:py-24 border-b border-outline/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-gold font-bold uppercase tracking-[0.2em]">
              <Sliders size={14} />
              <span>Requirement Configurator</span>
            </div>
            <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-extrabold tracking-tight">
              Build Your Requirement in Three Choices
            </h2>
            <p className="text-base text-on-surface-variant">
              Choose the service, the setting, and the engineer type to see the route and the right email address.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6 surface-card p-6 sm:p-7 rounded-2xl">
              <div className="space-y-2.5">
                <div className="font-mono text-xs uppercase font-bold text-primary">
                  01 · Service
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { id: 'dispatch', label: 'Dispatch Roles', icon: Wrench },
                    { id: 'permanent', label: 'Permanent Roles', icon: Users },
                    { id: 'support', label: 'IT Support', icon: Bot },
                    { id: 'contract', label: 'Contract & Project Staffing', icon: Server },
                  ].map((item) => {
                    const Icon = item.icon;
                    const isSelected = configDomain === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setConfigDomain(item.id as typeof configDomain);
                          playUiChime('click');
                        }}
                        className={clsx(
                          'p-3.5 rounded-xl border text-left flex items-center gap-2.5 transition-all cursor-pointer',
                          isSelected
                            ? 'bg-primary text-white border-primary shadow-sm'
                            : 'bg-surface-container-low hover:bg-surface-container border-outline/25 text-on-surface'
                        )}
                      >
                        <Icon size={17} className={isSelected ? 'text-white' : 'text-primary'} />
                        <span className="text-xs font-semibold">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="font-mono text-xs uppercase font-bold text-primary">
                  02 · Setting
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'onsite', label: 'Onsite at Your Location' },
                    { id: 'permanent', label: 'Permanent Placement' },
                    { id: 'contract', label: 'Contract Period' },
                    { id: 'project', label: 'Project Work' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setConfigSetting(item.id as typeof configSetting);
                        playUiChime('click');
                      }}
                      className={clsx(
                        'p-2.5 rounded-xl border text-center font-mono text-xs font-semibold transition-all cursor-pointer',
                        configSetting === item.id
                          ? 'bg-primary text-white border-primary shadow-sm'
                          : 'bg-surface-container-low hover:bg-surface-container border-outline/25 text-on-surface'
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="font-mono text-xs uppercase font-bold text-primary">
                  03 · Engineer Type
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'field', label: 'Field Engineer' },
                    { id: 'helpdesk', label: 'Help Desk Engineer' },
                    { id: 'desktop', label: 'Desktop Support Engineer' },
                    { id: 'network', label: 'Network Support Engineer' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setConfigRole(item.id as typeof configRole);
                        playUiChime('click');
                      }}
                      className={clsx(
                        'p-2.5 rounded-xl border text-center font-mono text-xs font-semibold transition-all cursor-pointer',
                        configRole === item.id
                          ? 'bg-primary text-white border-primary shadow-sm'
                          : 'bg-surface-container-low hover:bg-surface-container border-outline/25 text-on-surface'
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 obsidian-band p-6 sm:p-7 rounded-2xl border border-white/15 shadow-2xl space-y-5 text-slate-200">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="font-mono text-xs font-bold text-amber-400 uppercase">
                  Your Route
                </span>
                <span className="font-mono text-[11px] text-slate-400">Requirement-Led</span>
              </div>

              <dl className="divide-y divide-white/10 font-mono">
                <div className="py-2.5">
                  <dt className="text-[10px] text-slate-400 uppercase font-semibold">
                    Route
                  </dt>
                  <dd className="text-base font-bold text-amber-400 mt-0.5">{configSpecs.route}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-[10px] text-slate-400 uppercase font-semibold">
                    Engineer Type
                  </dt>
                  <dd className="text-sm font-bold text-white mt-0.5">{configSpecs.role}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-[10px] text-slate-400 uppercase font-semibold">
                    Setting
                  </dt>
                  <dd className="text-xs font-semibold text-slate-200 mt-0.5 leading-relaxed">
                    {configSpecs.setting}
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-[10px] text-slate-400 uppercase font-semibold">
                    Contact
                  </dt>
                  <dd className="text-xs text-slate-300 mt-0.5">{configSpecs.contact}</dd>
                </div>
              </dl>

              <a
                href={`mailto:${configSpecs.contact}?subject=MIHORA%20Requirement%20(${configDomain.toUpperCase()}%20-%20${configRole.toUpperCase()})`}
                onClick={() => playUiChime('click')}
                className="w-full py-3.5 px-4 btn-primary-gradient rounded-xl font-semibold text-xs text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <Mail size={15} />
                <span>Send Requirement to {configSpecs.contact}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 09. Role areas and related links */}
      <section className="w-full bg-surface-container-lowest py-20 lg:py-24 border-b border-outline/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-1.5">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold font-bold flex items-center gap-2">
                  <Layers size={14} />
                  <span>Nine Role Areas</span>
                </span>
                <h2 className="font-headline text-3xl text-on-surface font-extrabold tracking-tight">
                  Engineers for Every Support Requirement
                </h2>
              </div>

              <div className="divide-y divide-outline/15 border-y border-outline/15">
                {[
                  {
                    id: 9,
                    title: 'Dispatch Roles',
                    desc: 'Field engineers dispatched onsite to the requirement you state.',
                    spec: 'dispatch@mihora.tech · ready dispatch network',
                  },
                  {
                    id: 8,
                    title: 'Permanent Roles',
                    desc: 'IT support engineers placed permanently with your team.',
                    spec: 'hr@mihora.tech · Permanent placement',
                  },
                  {
                    id: 7,
                    title: 'IT Support',
                    desc: 'Support staffing matched to the requirement, in the engagement that fits.',
                    spec: 'support@mihora.tech · Requirement-led',
                  },
                  {
                    id: 6,
                    title: 'Help Desk Support',
                    desc: 'Help desk engineers onsite, at the desk with your users.',
                    spec: 'Dispatched or permanent',
                  },
                  {
                    id: 5,
                    title: 'Desktop Support',
                    desc: 'Workstation, peripheral, and printer support at your location.',
                    spec: 'Dispatched or permanent',
                  },
                  {
                    id: 4,
                    title: 'Network Support',
                    desc: 'Site connectivity, network equipment, Wi-Fi, and patching support.',
                    spec: 'Dispatched or permanent',
                  },
                  {
                    id: 3,
                    title: 'Onsite Break-Fix',
                    desc: 'Engineers dispatched when IT equipment needs hands-on attention.',
                    spec: 'dispatch@mihora.tech',
                  },
                  {
                    id: 2,
                    title: 'Install Support',
                    desc: 'Equipment installs, rollouts, and refresh work onsite.',
                    spec: 'Dispatch or project staffing',
                  },
                  {
                    id: 1,
                    title: 'Contract & Project Staffing',
                    desc: 'Extra engineers for cover, backfill, projects, and busy periods.',
                    spec: 'support@mihora.tech',
                  },
                ].map((layer) => {
                  const isExpanded = expandedStack === layer.id;
                  return (
                    <div
                      key={layer.id}
                      onClick={() => toggleStack(layer.id)}
                      className="py-3.5 px-2 cursor-pointer transition-colors hover:bg-surface-container-low/60"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-bold text-primary">0{layer.id}</span>
                          <span className="font-headline font-bold text-sm sm:text-base text-on-surface">
                            {layer.title}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-primary font-semibold shrink-0">
                          {isExpanded ? 'Hide' : 'Expand'}
                        </span>
                      </div>
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="pt-2.5 pl-9 space-y-1 text-sm text-on-surface-variant">
                              <p>{layer.desc}</p>
                              <div className="font-mono text-xs text-gold font-semibold">{layer.spec}</div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              <Tilt3DFrame maxTilt={4}>
                <div data-gsap-card className="surface-card rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={VISUAL_ASSETS.fieldEngineeringEdge}
                    alt="Network support engineer working onsite at a client site"
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <div className="p-6 space-y-3">
                    <div className="font-mono text-xs uppercase tracking-wider text-gold font-bold">
                      Requirement-Led Matching
                    </div>
                    <h3 className="font-headline text-xl font-bold text-on-surface">
                      The Right Engineer for the Stated Requirement.
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Tell MIHORA the IT support requirement and the location. We match a related engineer available in the area for dispatch, or match candidates for a permanent role.
                    </p>
                    <div className="pt-2 flex flex-wrap gap-4">
                      <Link
                        to="/engineering/"
                        className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
                      >
                        <span>Explore Role Areas</span>
                        <ArrowRight size={13} />
                      </Link>
                      <Link
                        to="/services/"
                        className="text-xs font-semibold text-on-surface-variant hover:text-on-surface"
                      >
                        All Services →
                      </Link>
                    </div>
                  </div>
                </div>
              </Tilt3DFrame>
            </div>
          </div>

          {/* Related links trio */}
          <div className="grid grid-cols-1 md:grid-cols-3 border border-outline/20 divide-y md:divide-y-0 md:divide-x divide-outline/20 rounded-2xl overflow-hidden bg-surface-container-low/40">
            <Link
              to="/services/"
              onClick={() => playUiChime('click')}
              className="p-7 space-y-2 group hover:bg-surface-container-lowest transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between text-primary">
                <Calculator size={18} />
                <ArrowUpRight size={16} className="opacity-60 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="font-headline text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                Dispatch, Permanent &amp; IT Support Services
              </h3>
              <p className="text-sm text-on-surface-variant">
                Browse dispatch roles, permanent roles, IT support, help desk, desktop, and network support services.
              </p>
            </Link>

            <Link
              to="/how-it-works/"
              onClick={() => playUiChime('click')}
              className="p-7 space-y-2 group hover:bg-surface-container-lowest transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between text-primary">
                <Scale size={18} />
                <ArrowUpRight size={16} className="opacity-60 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="font-headline text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                How It Works
              </h3>
              <p className="text-sm text-on-surface-variant">
                Requirement, matching, onsite dispatch or permanent placement, then support and follow-up.
              </p>
            </Link>

            <Link
              to="/industries/"
              onClick={() => playUiChime('click')}
              className="p-7 space-y-2 group hover:bg-surface-container-lowest transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between text-primary">
                <BookMarked size={18} />
                <ArrowUpRight size={16} className="opacity-60 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="font-headline text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                Industries
              </h3>
              <p className="text-sm text-on-surface-variant">
                The kinds of sectors that use dispatched and permanent IT support engineers.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Engagement comparison, Q&A, and CTA */}
      <section className="w-full bg-surface py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-gold font-bold">
                  Choosing the Engagement
                </div>
                <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
                  Dispatch, Permanent, or Contract — Which Fits?
                </h2>
              </div>
              <Link
                to="/how-it-works/"
                className="font-mono text-xs font-bold text-primary hover:underline inline-flex items-center gap-1.5 shrink-0"
              >
                <span>See How It Works</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="overflow-x-auto surface-card rounded-2xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-outline/20 bg-surface-container-low font-mono text-xs uppercase tracking-wider text-on-surface-variant">
                    <th className="py-4 px-5">Question</th>
                    <th className="py-4 px-5 text-primary font-bold">Dispatch Roles</th>
                    <th className="py-4 px-5">Permanent Roles</th>
                    <th className="py-4 px-5">Contract &amp; Project</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline/15">
                  <tr>
                    <td className="py-3.5 px-5 font-semibold text-on-surface">What do you need?</td>
                    <td className="py-3.5 px-5 text-on-surface font-medium">An engineer onsite for a task</td>
                    <td className="py-3.5 px-5 text-on-surface-variant">An engineer on your team</td>
                    <td className="py-3.5 px-5 text-on-surface-variant">Extra engineers for a period or project</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-5 font-semibold text-on-surface">Where does the engineer work?</td>
                    <td className="py-3.5 px-5 text-emerald-500 font-mono font-bold tabular-nums">Onsite at your location</td>
                    <td className="py-3.5 px-5 text-on-surface-variant">With your team, permanently</td>
                    <td className="py-3.5 px-5 text-on-surface-variant">Onsite for the contract or project</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-5 font-semibold text-on-surface">How is the engineer matched?</td>
                    <td className="py-3.5 px-5 text-on-surface font-medium">Related engineer available in the area</td>
                    <td className="py-3.5 px-5 text-on-surface-variant">Candidates matched to the stated role</td>
                    <td className="py-3.5 px-5 text-on-surface-variant">Engineers matched to the work</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-5 font-semibold text-on-surface">Who do you email?</td>
                    <td className="py-3.5 px-5 text-amber-500 font-mono font-bold">dispatch@mihora.tech</td>
                    <td className="py-3.5 px-5 text-on-surface-variant">hr@mihora.tech</td>
                    <td className="py-3.5 px-5 text-on-surface-variant">support@mihora.tech</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-surface-container-low border border-outline/20 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-gold font-bold">
                <HelpCircle size={14} />
                <span>About MIHORA</span>
              </div>
              <h3 className="font-headline text-base font-bold text-on-surface">
                Who founded MIHORA?
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                MIHORA was co-founded by M. Matti ul Hasnain and Omema Iqbal. It is a service-based B2B staffing and support company serving businesses in the United States.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface-container-low border border-outline/20 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-gold font-bold">
                <ShieldCheck size={14} />
                <span>Service Model</span>
              </div>
              <h3 className="font-headline text-base font-bold text-on-surface">
                What kind of company is MIHORA?
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                A service-based B2B staffing and support company. MIHORA dispatches engineers, places engineers permanently, and staffs IT support on contract — people doing work onsite.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface-container-low border border-outline/20 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-gold font-bold">
                <Server size={14} />
                <span>Getting Started</span>
              </div>
              <h3 className="font-headline text-base font-bold text-on-surface">
                How does a new project begin?
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                State the IT support requirement and the location. MIHORA matches a related engineer available in the area, then dispatches the engineer onsite or places them permanently.{' '}
                <Link to="/how-it-works/" className="text-primary font-semibold hover:underline">
                  Read how it works →
                </Link>
              </p>
            </div>
          </div>

          <div className="obsidian-band obsidian-grid p-8 sm:p-14 rounded-2xl border border-white/15 text-center space-y-5 max-w-5xl mx-auto shadow-2xl">
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-amber-400 font-semibold">
              Dispatch Roles · Permanent Roles · IT Support
            </div>
            <h2 className="font-headline text-3xl sm:text-5xl text-white font-extrabold tracking-tight">
              Tell Us the Requirement
            </h2>
            <p className="text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              An engineer dispatched onsite, a permanent IT support hire, or contract and project staffing anywhere in the United States — confirmed per requirement.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <MagneticWrapper>
                <Link
                  to="/contact/"
                  onClick={() => playUiChime('click')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 btn-primary-gradient font-semibold rounded-xl text-sm cursor-pointer"
                >
                  <span>State Your Requirement</span>
                  <ArrowRight size={16} />
                </Link>
              </MagneticWrapper>
              <a
                href="mailto:dispatch@mihora.tech?subject=MIHORA%20Dispatch%20Requirement"
                onClick={() => playUiChime('click')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/[0.06] border border-white/20 hover:bg-white/[0.12] text-white font-semibold rounded-xl text-sm transition-all cursor-pointer"
              >
                <Mail size={15} className="text-amber-400" />
                <span>dispatch@mihora.tech</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
