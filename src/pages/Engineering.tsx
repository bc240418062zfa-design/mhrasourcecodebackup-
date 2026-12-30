import { useState } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'motion/react';
import {
  SlidersHorizontal, ChevronRight, ShieldCheck, Gauge, ArrowRight,
  Network, Globe, Shield, Pointer
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { VISUAL_ASSETS } from '../assets/visuals';
import { Reveal, StaggerGrid, StaggerItem, AnimatedCounter, MaskTextReveal, Tilt3DFrame } from '../components/MotionPrimitives';

interface LayerSpec {
  code: string;
  title: string;
  tier: string;
  description: string;
  tags: string[];
  kpi1: string;
  kpi1Sub: string;
  kpi2: string;
  kpi2Sub: string;
}

const layerData: Record<number, LayerSpec> = {
  1: {
    code: 'Area 01 · Dispatch Roles',
    title: 'Dispatch Roles',
    tier: 'Field Engineer Dispatch',
    description:
      'State the IT support requirement and MIHORA dispatches a related engineer available in the area to do the work onsite.',
    tags: ['Field engineer dispatch', 'Onsite attendance', 'Requirement-led matching', 'Follow-up'],
    kpi1: 'Ready',
    kpi1Sub: 'network of vetted dispatch engineers',
    kpi2: 'Onsite',
    kpi2Sub: 'at your location',
  },
  2: {
    code: 'Area 02 · Permanent Roles',
    title: 'Permanent Roles',
    tier: 'Permanent IT Placement',
    description:
      'Permanent placement for IT support roles, matched to the duties and location you state.',
    tags: ['Help desk roles', 'Desktop roles', 'Network roles', 'Field engineer roles'],
    kpi1: 'Permanent',
    kpi1Sub: 'placement into your team',
    kpi2: 'hr@mihora.tech',
    kpi2Sub: 'permanent role enquiries',
  },
  3: {
    code: 'Area 03 · IT Support',
    title: 'IT Support',
    tier: 'IT Support Staffing',
    description:
      'IT support engineers matched to your requirement, dispatched, on contract, or placed permanently.',
    tags: ['Onsite IT support', 'Contract cover', 'Project staffing', 'Permanent hires'],
    kpi1: 'Requirement-led',
    kpi1Sub: 'matching to the stated need',
    kpi2: 'support@mihora.tech',
    kpi2Sub: 'IT support enquiries',
  },
  4: {
    code: 'Area 04 · Help Desk Support',
    title: 'Help Desk Support',
    tier: 'User Support Engineers',
    description:
      'Help desk engineers dispatched onsite when user support needs hands on the desk, or placed permanently.',
    tags: ['User support', 'Desk-side help', 'New-starter setup', 'Meeting-room support'],
    kpi1: 'Onsite',
    kpi1Sub: 'at the desk',
    kpi2: 'Dispatch or permanent',
    kpi2Sub: 'engagement to fit the need',
  },
  5: {
    code: 'Area 05 · Desktop Support',
    title: 'Desktop Support',
    tier: 'Workstation Support Engineers',
    description:
      'Desktop support engineers for workstations, peripherals, printers, and desk equipment at your location.',
    tags: ['Workstation support', 'Peripherals & printers', 'Setup & moves', 'Refresh support'],
    kpi1: 'Onsite',
    kpi1Sub: 'at your location',
    kpi2: 'Related engineer',
    kpi2Sub: 'matched to the requirement',
  },
  6: {
    code: 'Area 06 · Network Support',
    title: 'Network Support',
    tier: 'Site Network Engineers',
    description:
      'Network support engineers dispatched onsite for connectivity issues, network equipment, Wi-Fi, and patching.',
    tags: ['Connectivity support', 'Switch & router hands', 'Wi-Fi site support', 'Patching tasks'],
    kpi1: 'Onsite',
    kpi1Sub: 'at the site',
    kpi2: 'Related engineer',
    kpi2Sub: 'matched to the requirement',
  },
  7: {
    code: 'Area 07 · Onsite Break-Fix',
    title: 'Onsite Break-Fix',
    tier: 'Break-Fix Engineers',
    description:
      'Break-fix engineers dispatched onsite when IT equipment needs hands-on attention or replacement.',
    tags: ['Fault attendance', 'Hardware swaps', 'Replacement setup', 'Outcome reported'],
    kpi1: 'Dispatched',
    kpi1Sub: 'engineer onsite',
    kpi2: 'dispatch@mihora.tech',
    kpi2Sub: 'state the fault and location',
  },
  8: {
    code: 'Area 08 · Install Support',
    title: 'Install Support',
    tier: 'Install Engineers',
    description:
      'Engineers onsite to install IT equipment, from single devices to rollout and refresh work.',
    tags: ['Equipment installs', 'Rollout support', 'Refresh work', 'Completion reported'],
    kpi1: 'Onsite',
    kpi1Sub: 'install support',
    kpi2: 'Project staffing',
    kpi2Sub: 'for larger rollouts',
  },
  9: {
    code: 'Area 09 · Contract & Project Staffing',
    title: 'Contract & Project Staffing',
    tier: 'Extra Engineers',
    description:
      'Contract and project engineers for rollouts, cover, backfill, recurring support, and busy periods.',
    tags: ['Contract engineers', 'Project staffing', 'Cover & backfill', 'Recurring support'],
    kpi1: 'Contract',
    kpi1Sub: 'or project engagement',
    kpi2: 'support@mihora.tech',
    kpi2Sub: 'staffing enquiries',
  },
};

export default function Engineering() {
  const [activeLayer, setActiveLayer] = useState(1);
  const data = layerData[activeLayer];

  return (
    <div className="flex flex-col w-full">
      <SEOHead
        title="Engineering Roles | Dispatch, Permanent & IT Support Engineers | MIHORA"
        description="The engineering roles MIHORA staffs in the United States: dispatched field engineers, permanent IT placements, and IT support engineers across help desk, desktop, network, break-fix, and install support."
        keywords="MIHORA, engineering roles, field engineer dispatch, permanent IT placement, IT support engineers, United States"
        canonicalPath="/engineering"
      />
      {/* Header */}
      <section id="architecture" className="w-full obsidian-band obsidian-grid border-b border-white/10 py-14 lg:py-22 px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-8">
          <Breadcrumbs items={[{ label: 'Engineering' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-4">
              <Reveal>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">
                  <SlidersHorizontal size={14} />
                  <span>Dispatch Roles · Permanent Roles · IT Support</span>
                </div>
              </Reveal>
              <MaskTextReveal delay={0.05}>
                <h1 className="font-headline font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
                  The Engineers MIHORA Dispatches, Places, and Staffs
                </h1>
              </MaskTextReveal>
              <Reveal delay={0.1}>
                <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
                  MIHORA is a service-based B2B company with a ready network of vetted dispatch engineers. You state the IT support requirement, we match a related engineer available in the area, and that engineer works onsite — or joins your team permanently, on contract, or for a project.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-4 bg-white/[0.04] p-5 rounded-2xl border border-white/15 space-y-3 backdrop-blur-md">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold uppercase">Engineering Roles</span>
                <span className="text-slate-400">United States</span>
              </div>
              <div className="grid grid-cols-2 divide-x divide-white/15 border border-white/15 bg-black/30 rounded-xl overflow-hidden">
                <div className="p-3.5">
                  <div className="text-[11px] font-mono text-slate-400 uppercase">Role Areas</div>
                  <div className="font-headline text-2xl font-extrabold text-white mt-0.5">09 Areas</div>
                </div>
                <div className="p-3.5">
                  <div className="text-[11px] font-mono text-slate-400 uppercase">Dispatch Network</div>
                  <div className="font-headline text-2xl font-extrabold text-amber-400 mt-0.5">
                    <span>Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive role-area explorer */}
      <section id="systems-design" className="w-full bg-surface py-16 px-4 sm:px-6 lg:px-8 border-b border-outline/20 scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="font-mono text-xs text-primary uppercase tracking-widest font-semibold">
                Role Explorer
              </div>
              <h2 className="font-headline text-2xl sm:text-3xl text-on-surface font-extrabold tracking-tight">
                Nine Engineering Role Areas
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant">
                Select any area below to see what the engineers do and how the engagement works.
              </p>
            </div>
            <div className="font-mono text-xs text-primary flex items-center gap-2 font-semibold">
              <Pointer size={14} />
              <span>Select an area to inspect</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 flex flex-col space-y-2">
              {[
                { id: 1, name: 'Dispatch Roles', desc: 'Field engineers dispatched onsite to your requirement' },
                { id: 2, name: 'Permanent Roles', desc: 'IT support engineers placed permanently with your team' },
                { id: 3, name: 'IT Support', desc: 'Support staffing matched to the stated requirement' },
                { id: 4, name: 'Help Desk Support', desc: 'User support engineers, onsite at the desk' },
                { id: 5, name: 'Desktop Support', desc: 'Workstation, peripheral, and printer support' },
                { id: 6, name: 'Network Support', desc: 'Site connectivity and network equipment support' },
                { id: 7, name: 'Onsite Break-Fix', desc: 'Engineers dispatched when equipment needs attention' },
                { id: 8, name: 'Install Support', desc: 'Equipment installs, rollouts, and refresh work' },
                { id: 9, name: 'Contract & Project Staffing', desc: 'Extra engineers for cover, projects, and busy periods' },
              ].map((layer) => (
                <button
                  key={layer.id}
                  type="button"
                  className={clsx(
                    'w-full text-left p-4 rounded-xl transition-all flex items-center justify-between border cursor-pointer',
                    activeLayer === layer.id
                      ? 'bg-surface-container-lowest border-primary shadow-sm'
                      : 'bg-surface-container-low/70 border-outline/20 hover:bg-surface-container'
                  )}
                  onClick={() => setActiveLayer(layer.id)}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-xs font-bold text-primary">0{layer.id}</span>
                    <div>
                      <div className="font-headline text-sm sm:text-base text-on-surface font-bold">
                        {layer.name}
                      </div>
                      <div className="text-xs text-on-surface-variant">{layer.desc}</div>
                    </div>
                  </div>
                  <ChevronRight
                    size={16}
                    className={clsx(
                      'text-primary transition-opacity shrink-0',
                      activeLayer === layer.id ? 'opacity-100' : 'opacity-30'
                    )}
                  />
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-surface-container-lowest p-6 sm:p-8 rounded-2xl border border-outline/25 shadow-sm flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLayer}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-outline/20">
                    <div>
                      <div className="font-mono text-xs text-primary font-semibold">{data.code}</div>
                      <h3 className="font-headline text-2xl text-on-surface font-extrabold mt-0.5">
                        {data.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                      {data.tier}
                    </span>
                  </div>

                  <p className="text-base text-on-surface-variant leading-relaxed">{data.description}</p>

                  <div className="space-y-2">
                    <div className="font-mono text-xs uppercase text-on-surface-variant font-semibold">
                      What This Covers
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {data.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-xs px-3 py-1 bg-surface-container-low text-on-surface rounded-lg border border-outline/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-surface-container-low p-4 rounded-xl border border-outline/20 space-y-1">
                      <div className="flex items-center gap-1.5 text-primary font-mono text-xs uppercase font-bold">
                        <ShieldCheck size={15} />
                        <span>Engagement</span>
                      </div>
                      <div className="font-headline text-xl font-extrabold text-on-surface tabular-nums">
                        {data.kpi1}
                      </div>
                      <div className="text-xs text-on-surface-variant">{data.kpi1Sub}</div>
                    </div>

                    <div className="bg-surface-container-low p-4 rounded-xl border border-outline/20 space-y-1">
                      <div className="flex items-center gap-1.5 text-primary font-mono text-xs uppercase font-bold">
                        <Gauge size={15} />
                        <span>Setting &amp; Contact</span>
                      </div>
                      <div className="font-headline text-xl font-extrabold text-on-surface tabular-nums">
                        {data.kpi2}
                      </div>
                      <div className="text-xs text-on-surface-variant">{data.kpi2Sub}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-6 mt-6 border-t border-outline/15 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <span className="text-on-surface-variant">Ready dispatch network · United States</span>
                <Link to="/how-it-works/" className="text-primary hover:underline font-semibold inline-flex items-center gap-1">
                  <span>See How It Works</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Role showcase */}
      <section id="role-showcase" className="w-full bg-surface-container-low py-16 px-4 sm:px-6 lg:px-8 border-b border-outline/20 scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono text-xs text-primary uppercase tracking-widest font-semibold">
                Onsite, In Person
              </div>
              <h2 className="font-headline text-2xl sm:text-3xl text-on-surface font-extrabold">
                Engineers Where the Work Is
              </h2>
            </div>
            <p className="text-sm text-on-surface-variant max-w-md">
              Dispatched onsite, placed permanently, or staffed on contract — matched to the requirement you state.
            </p>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                img: VISUAL_ASSETS.fieldEngineeringEdge,
                alt: 'Field engineer providing desktop IT support onsite',
                title: 'Dispatched Field Engineers',
                desc: 'State the requirement and a related engineer available in the area attends your location to do the work.',
                spec: 'Dispatch Roles · dispatch@mihora.tech',
              },
              {
                img: VISUAL_ASSETS.commandStudio,
                alt: 'MIHORA team coordinating permanent IT role placement',
                title: 'Permanent Placement',
                desc: 'Help desk, desktop, network, and field engineer roles placed permanently with your team.',
                spec: 'Permanent Roles · hr@mihora.tech',
              },
              {
                img: VISUAL_ASSETS.fieldEngineeringEdge,
                alt: 'Network support engineer working onsite at a client site',
                title: 'IT Support Staffing',
                desc: 'Contract and project engineers for rollouts, cover, backfill, and recurring onsite support.',
                spec: 'IT Support · support@mihora.tech',
              },
            ].map((item) => (
              <StaggerItem key={item.title}>
                <Tilt3DFrame maxTilt={4} className="h-full">
                  <div className="surface-card rounded-2xl overflow-hidden flex flex-col h-full group">
                    <div className="h-52 overflow-hidden">
                      <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        alt={item.alt}
                        src={item.img}
                      />
                    </div>
                    <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <h3 className="font-headline text-lg text-on-surface font-bold">{item.title}</h3>
                        <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
                      </div>
                      <div className="pt-3 border-t border-outline/15 font-mono text-xs text-gold font-bold">
                        {item.spec}
                      </div>
                    </div>
                  </div>
                </Tilt3DFrame>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Working principles */}
      <section id="working-principles" className="w-full bg-surface py-16 px-4 sm:px-6 lg:px-8 border-b border-outline/20 scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-10">
          <Reveal>
            <div className="space-y-2 max-w-2xl">
              <div className="font-mono text-xs text-primary uppercase tracking-widest font-semibold">
                How We Work
              </div>
              <h2 className="font-headline text-2xl sm:text-3xl text-on-surface font-extrabold">
                Five Working Principles
              </h2>
            </div>
          </Reveal>

          <div className="space-y-4">
            {[
              {
                num: '01',
                title: 'Start From the Requirement',
                tag: 'Requirement-Led',
                desc: 'Every engagement begins with what you actually need: the role or task, the location, and whether it is dispatch, permanent, or contract.',
              },
              {
                num: '02',
                title: 'Match a Related Engineer',
                tag: 'Right Skills',
                desc: 'The engineer matched to your requirement should be related to the work — desktop, help desk, network, break-fix, or install support.',
              },
              {
                num: '03',
                title: 'Onsite Where the Work Is',
                tag: 'In Person',
                desc: 'Hands-on IT support happens at your location, with your users and your equipment, not from a distance.',
              },
              {
                num: '04',
                title: 'Clear Next Steps',
                tag: 'No Guesswork',
                desc: 'You know who to email for what: dispatch@mihora.tech for dispatch, hr@mihora.tech for permanent roles, support@mihora.tech for staffing.',
              },
              {
                num: '05',
                title: 'Follow Up After the Work',
                tag: 'Follow-Through',
                desc: 'After a dispatch visit or a placement, MIHORA follows up with you and stays the route for the next requirement.',
              },
            ].map((axiom) => (
              <div
                key={axiom.num}
                className="p-6 bg-surface-container-lowest rounded-2xl border border-outline/20 flex flex-col lg:flex-row justify-between lg:items-center gap-4"
              >
                <div className="space-y-1.5 max-w-3xl">
                  <div className="font-mono text-xs text-primary font-semibold">Principle {axiom.num} · {axiom.tag}</div>
                  <h3 className="font-headline text-xl text-on-surface font-bold">{axiom.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{axiom.desc}</p>
                </div>
                <div className="flex items-center gap-4 shrink-0 text-xs font-mono text-on-surface-variant">
                  <span className="flex items-center gap-1.5"><Network size={14} className="text-primary" /> Requirement-Led</span>
                  <span className="flex items-center gap-1.5"><Shield size={14} className="text-primary" /> Onsite</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirement CTA */}
      <section className="w-full bg-surface py-16 px-4 sm:px-6 lg:px-8 border-b border-outline/20">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="font-mono text-xs uppercase tracking-widest text-primary font-semibold">
            State the Requirement
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface">
            Need an Engineer Onsite, or a Permanent Hire?
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            Email dispatch@mihora.tech for dispatched engineers, hr@mihora.tech for permanent roles, or support@mihora.tech for contract and project staffing.
          </p>
        </div>
      </section>

      {/* Final links */}
      <section className="w-full bg-surface-container-lowest py-16 px-4 sm:px-6 lg:px-8 border-t border-outline/20">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="font-mono text-xs uppercase tracking-widest text-primary font-semibold">
            Next Steps
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface">
            Explore the Services or State Your Requirement
          </h2>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              to="/services/"
              className="px-6 py-3 bg-surface-container border border-outline/30 hover:border-primary/50 text-on-surface text-sm font-semibold rounded-lg inline-flex items-center gap-2"
            >
              <Globe size={16} className="text-primary" />
              <span>Dispatch, Permanent &amp; IT Support Services</span>
            </Link>
            <Link
              to="/contact/"
              className="px-6 py-3 bg-primary hover:bg-primary/90 text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2"
            >
              <span>Contact MIHORA</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
