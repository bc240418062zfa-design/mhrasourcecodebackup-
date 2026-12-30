import { useState } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'motion/react';
import {
  PencilRuler, ArrowDown, AlertTriangle, Network, X, Check, Copy,
  Mail, ShieldCheck, Layers, ArrowRight, CheckCircle2, ChevronRight
} from 'lucide-react';
import { playUiChime } from '../utils/audio';
import { VISUAL_ASSETS } from '../assets/visuals';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { Reveal, StaggerGrid, StaggerItem, AnimatedCounter, MaskTextReveal, SpotlightSurface } from '../components/MotionPrimitives';

interface Bottleneck {
  id: string;
  num: string;
  title: string;
  category: 'dispatch' | 'permanent' | 'support';
  symptom: string;
  impact: string;
  resolutionPillar: string;
  steps: string[];
  roles: string;
  route: string;
}

const bottlenecks: Bottleneck[] = [
  {
    id: 'b1',
    num: '01',
    category: 'dispatch',
    title: 'You Need an Engineer Onsite',
    symptom:
      'Something at your location needs hands-on IT support — a workstation, printer, network point, or piece of equipment — and nobody onsite can deal with it.',
    impact:
      'Work at that location waits until someone with the right skills can attend in person.',
    resolutionPillar: 'Dispatch Roles: Field Engineer Dispatch',
    steps: [
      'State the IT support requirement and the location',
      'MIHORA matches a related engineer available in the area',
      'The engineer is dispatched onsite to do the work',
      'The outcome is reported back to you, with follow-up'
    ],
    roles: 'Field engineers, desktop support, network support, break-fix and install engineers',
    route: 'Email dispatch@mihora.tech with the requirement and location'
  },
  {
    id: 'b2',
    num: '02',
    category: 'permanent',
    title: 'You Need a Permanent IT Support Hire',
    symptom:
      'Your team needs an IT support engineer of its own — help desk, desktop, network, or field — and the role is sitting empty.',
    impact:
      'Existing staff absorb the support load while the vacancy stays open.',
    resolutionPillar: 'Permanent Roles: IT Placement',
    steps: [
      'State the permanent role, duties, and location',
      'MIHORA matches candidates to the stated role',
      'The engineer is placed permanently with your team',
      'Follow-up after placement; dispatched cover can be discussed meanwhile'
    ],
    roles: 'Permanent help desk, desktop, network, onsite, and field engineer roles',
    route: 'Email hr@mihora.tech with the role you need to fill'
  },
  {
    id: 'b3',
    num: '03',
    category: 'support',
    title: 'You Need Extra Engineers for a Period or Project',
    symptom:
      'A rollout, refresh, busy period, or absence leaves your support team short of engineers.',
    impact:
      'Project work and everyday support compete for the same few people.',
    resolutionPillar: 'IT Support: Contract & Project Staffing',
    steps: [
      'State the project, period, and locations involved',
      'MIHORA matches contract or project engineers to the work',
      'Engineers carry out the support work onsite',
      'Progress and follow-up are reported back to you'
    ],
    roles: 'Contract IT support, project staffing, cover and backfill engineers',
    route: 'Email support@mihora.tech with the staffing requirement'
  }
];

interface PillarDetail {
  id: string;
  num: string;
  name: string;
  scope: string;
  engagement: string;
  setting: string;
  contact: string;
  overview: string;
  deliverables: string[];
}

const pillarDetails: Record<string, PillarDetail> = {
  dispatch: {
    id: 'dispatch', num: '01', name: 'Dispatch Roles', scope: 'Field Engineer Dispatch',
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', contact: 'dispatch@mihora.tech',
    overview: 'State the IT support requirement and MIHORA dispatches a related engineer available in the area to do the work onsite.',
    deliverables: ['Requirement and location confirmed with you','Related engineer matched to the work','Engineer attends onsite and carries out the task','Outcome reported back, with follow-up']
  },
  permanent: {
    id: 'permanent', num: '02', name: 'Permanent Roles', scope: 'Permanent IT Placement',
    engagement: 'Permanent placement', setting: 'Your team, your location', contact: 'hr@mihora.tech',
    overview: 'Permanent placement for IT support roles: help desk, desktop, network, onsite, and field engineer positions.',
    deliverables: ['Role, duties, and location confirmed with you','Candidates matched to the stated role','Engineer placed permanently with your team','Follow-up after placement']
  },
  support: {
    id: 'support', num: '03', name: 'IT Support', scope: 'IT Support Staffing',
    engagement: 'Dispatch, contract, or permanent', setting: 'Onsite at your location', contact: 'support@mihora.tech',
    overview: 'IT support engineers matched to your requirement, whether that is a single onsite visit, contract cover, or a permanent hire.',
    deliverables: ['Support requirement confirmed with you','Engineer matched to the skills needed','Support delivered onsite','Follow-up on the completed work']
  },
  helpdesk: {
    id: 'helpdesk', num: '04', name: 'Help Desk & Desktop Support', scope: 'User & Workstation Support',
    engagement: 'Dispatched or permanent', setting: 'Onsite, at the desk', contact: 'dispatch@mihora.tech',
    overview: 'Help desk and desktop support engineers for workstations, peripherals, printers, meeting rooms, and new-starter setup.',
    deliverables: ['Desktop and help desk engineers onsite','Workstation setup, moves, and refresh support','Peripheral and printer support','Permanent help desk and desktop roles']
  },
  network: {
    id: 'network', num: '05', name: 'Network Support', scope: 'Site Network & Connectivity',
    engagement: 'Dispatched or permanent', setting: 'Onsite at the site', contact: 'dispatch@mihora.tech',
    overview: 'Network support engineers dispatched onsite for connectivity issues, network equipment, Wi-Fi, and patching tasks.',
    deliverables: ['Network support engineers onsite','Site connectivity troubleshooting support','Network equipment install support','Permanent network support roles']
  },
  contract: {
    id: 'contract', num: '06', name: 'Contract & Project Staffing', scope: 'Extra Engineers When You Need Them',
    engagement: 'Contract or project', setting: 'Onsite at your locations', contact: 'support@mihora.tech',
    overview: 'Contract and project staffing for rollouts, refresh work, cover, backfill, and busy periods.',
    deliverables: ['Contract IT support engineers','Project and rollout staffing','Cover and backfill for gaps in your team','Recurring onsite support arrangements']
  }
};

export default function Solutions() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'dispatch' | 'permanent' | 'support'>('all');
  const [selectedBottleneck, setSelectedBottleneck] = useState<Bottleneck | null>(null);
  const [selectedPillar, setSelectedPillar] = useState<PillarDetail | null>(null);
  const [copied, setCopied] = useState(false);

  const handleOpenBottleneck = (b: Bottleneck) => {
    playUiChime('click');
    setSelectedBottleneck(b);
  };

  const handleOpenPillar = (pillarKey: string) => {
    playUiChime('click');
    setSelectedPillar(pillarDetails[pillarKey]);
  };

  const handleCopyBottleneckPlan = (b: Bottleneck) => {
    playUiChime('success');
    const text = `MIHORA STAFFING SUMMARY
Situation #${b.num}: ${b.title}
Situation: ${b.symptom}
Route: ${b.resolutionPillar}
Roles: ${b.roles}
Next step: ${b.route}
Steps:
${b.steps.map((s) => `- ${s}`).join('\n')}
Contact: dispatch@mihora.tech`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <div className="flex flex-col w-full">
      <SEOHead
        title="Solutions | Dispatch, Permanent & IT Support Staffing | MIHORA"
        description="Staffing solutions from MIHORA: dispatched field engineers, permanent IT placement, and IT support staffing for help desk, desktop, network, contract, and project needs in the United States."
        keywords="MIHORA, staffing solutions, dispatch roles, permanent IT placement, IT support staffing, contract engineers, United States"
        canonicalPath="/solutions"
      />
      {/* Header */}
      <section className="w-full obsidian-band obsidian-grid border-b border-white/10 py-14 lg:py-22 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <Breadcrumbs items={[{ label: 'Solutions' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <Reveal>
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">
                  Dispatch Roles · Permanent Roles · IT Support
                </div>
              </Reveal>
              <MaskTextReveal delay={0.05}>
                <h1 className="font-headline font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
                  Staffing Solutions Built Around Your Requirement
                </h1>
              </MaskTextReveal>
              <Reveal delay={0.1}>
                <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                  MIHORA is a service-based B2B company. Whatever the IT support requirement — an engineer onsite, a permanent hire, or extra engineers for a project — the route is the same: state the requirement and we match a related engineer.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="pt-1 flex flex-wrap items-center gap-4">
                  <a
                    href="#diagnostic-matrix"
                    onClick={() => playUiChime('click')}
                    className="inline-flex items-center gap-2 px-6 py-3 btn-primary-gradient font-semibold rounded-lg text-sm transition-all cursor-pointer"
                  >
                    <PencilRuler size={16} />
                    <span>Find Your Situation</span>
                  </a>
                  <a
                    href="#requirement-builder"
                    onClick={() => playUiChime('click')}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-white/[0.06] border border-white/20 hover:bg-white/[0.12] text-white font-semibold rounded-lg text-sm transition-all cursor-pointer"
                  >
                    <span>Describe Your Requirement</span>
                    <ArrowDown size={15} />
                  </a>
                  <Link
                    to="/how-it-works/"
                    className="text-sm font-semibold text-amber-400 hover:underline inline-flex items-center gap-1"
                  >
                    <span>See How It Works</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-4 bg-white/[0.04] p-5 rounded-2xl border border-white/15 space-y-4 backdrop-blur-md">
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-white/15">
                <img
                  src={VISUAL_ASSETS.commandStudio}
                  alt="MIHORA team coordinating engineer dispatch and permanent placement"
                  className="w-full h-full object-cover"
                />
                <div data-photo-overlay="true" className="contents">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080d18]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-3 font-mono text-[11px] font-bold uppercase text-amber-400">
                    Service-Based B2B · United States
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 divide-x divide-white/15 border border-white/15 bg-black/30 rounded-xl font-mono overflow-hidden">
                <div className="p-3.5">
                  <div className="text-[11px] text-slate-400">Dispatch Employees</div>
                  <div className="font-headline text-2xl font-extrabold text-white mt-0.5">
                    <AnimatedCounter target={180} />
                  </div>
                </div>
                <div className="p-3.5">
                  <div className="text-[11px] text-slate-400">Core Services</div>
                  <div className="font-headline text-2xl font-extrabold text-amber-400 mt-0.5">
                    <AnimatedCounter target={3} />
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Dispatch roles, permanent roles, and IT support — one requirement-led route.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Staffing situation finder */}
      <section id="diagnostic-matrix" className="w-full bg-surface px-4 sm:px-6 lg:px-8 py-16 border-b border-outline/20 scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="font-mono text-xs text-primary uppercase tracking-widest font-semibold">
                Situation Finder
              </div>
              <h2 className="font-headline text-2xl sm:text-3xl text-on-surface font-extrabold tracking-tight">
                Which Situation Sounds Like Yours?
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant">
                Pick the situation that matches your need and see the staffing route that fits it.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'All Situations' },
                { id: 'dispatch', label: 'Need an Engineer Onsite' },
                { id: 'permanent', label: 'Need a Permanent Hire' },
                { id: 'support', label: 'Need Extra Engineers' }
              ].map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  className={clsx(
                    'px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer border',
                    activeCategory === filter.id
                      ? 'bg-primary text-white border-primary shadow-sm'
                      : 'bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface border-outline/25'
                  )}
                  onClick={() => {
                    setActiveCategory(filter.id as typeof activeCategory);
                    playUiChime('click');
                  }}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {bottlenecks.map((b) => {
              const visible = activeCategory === 'all' || activeCategory === b.category;
              if (!visible) return null;

              return (
                <StaggerItem key={b.id}>
                  <SpotlightSurface className="h-full rounded-2xl">
                    <button
                      type="button"
                      onClick={() => handleOpenBottleneck(b)}
                      className="w-full text-left bg-surface-container-lowest p-6 rounded-2xl border border-outline/25 hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-5 h-full"
                    >
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-gold font-mono text-xs font-bold">
                          <span>Situation #{b.num}</span>
                          <AlertTriangle size={17} />
                        </div>
                        <h3 className="font-headline text-lg text-on-surface font-bold group-hover:text-primary transition-colors">
                          {b.title}
                        </h3>
                        <p className="text-sm text-on-surface-variant leading-relaxed">{b.symptom}</p>
                      </div>

                      <div className="pt-4 bg-surface-container-low p-4 rounded-xl space-y-1.5 border border-outline/15 w-full">
                        <div className="flex justify-between items-center text-xs font-mono">
                          <span className="text-primary font-semibold">Staffing Route</span>
                          <span className="text-primary font-semibold inline-flex items-center gap-1">
                            <span>Inspect</span>
                            <ArrowRight size={12} />
                          </span>
                        </div>
                        <div className="text-xs text-on-surface font-semibold">{b.resolutionPillar}</div>
                      </div>
                    </button>
                  </SpotlightSurface>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Six staffing services */}
      <section id="pillars" className="w-full bg-surface-container-lowest px-4 sm:px-6 lg:px-8 py-16 space-y-12 border-b border-outline/20 scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="font-mono text-xs text-primary uppercase tracking-widest font-semibold">
              What MIHORA Provides
            </div>
            <h2 className="font-headline text-2xl sm:text-3xl text-on-surface font-extrabold tracking-tight">
              Dispatch, Permanent, IT Support — and Related Staffing
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant">
              Tap any service below to see how the engagement works and who to contact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.values(pillarDetails).map((pillar) => (
              <div
                key={pillar.id}
                id={pillar.id === 'dispatch' ? 'dispatch-roles' : pillar.id === 'permanent' ? 'permanent-roles' : pillar.id === 'support' ? 'it-support' : pillar.id === 'helpdesk' ? 'help-desk-desktop' : pillar.id === 'network' ? 'network-support' : 'contract-project-staffing'}
                className="scroll-mt-28 bg-surface-container-low p-6 rounded-2xl border border-outline/25 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-primary font-semibold">
                    <span>Service {pillar.num}</span>
                    <span>{pillar.contact}</span>
                  </div>
                  <h3 className="font-headline text-xl font-bold text-on-surface">{pillar.name}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{pillar.overview}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenPillar(pillar.id)}
                  className="w-full py-2.5 px-4 bg-surface-container-lowest hover:bg-primary hover:text-white border border-outline/25 hover:border-primary text-primary text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>View Service Details</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            ))}
          </div>

          {/* Service comparison table */}
          <div className="overflow-x-auto bg-surface-container-low rounded-2xl border border-outline/25">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container text-on-surface text-xs uppercase tracking-wider font-mono border-b border-outline/20">
                  <th className="p-4">Service</th>
                  <th className="p-4">Scope</th>
                  <th className="p-4">Engagement</th>
                  <th className="p-4">Setting</th>
                  <th className="p-4">Contact</th>
                  <th className="p-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline/15 text-sm">
                {Object.values(pillarDetails).map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => handleOpenPillar(row.id)}
                    className="hover:bg-surface-container/60 transition-colors cursor-pointer"
                  >
                    <td className="p-4 font-bold text-on-surface">{row.name}</td>
                    <td className="p-4 text-on-surface-variant">{row.scope}</td>
                    <td className="p-4 font-mono text-xs text-primary font-semibold">{row.engagement}</td>
                    <td className="p-4 text-on-surface-variant">{row.setting}</td>
                    <td className="p-4 font-mono text-xs text-emerald-600 dark:text-emerald-400 font-bold">{row.contact}</td>
                    <td className="p-4 text-right font-mono text-xs text-primary font-semibold">
                      Inspect →
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Situation modal */}
      <AnimatePresence>
        {selectedBottleneck && (
          <div
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedBottleneck(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-3xl bg-surface-container-lowest border border-outline/30 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => {
                  playUiChime('click');
                  setSelectedBottleneck(null);
                }}
                className="absolute top-5 right-5 w-8 h-8 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center cursor-pointer"
                aria-label="Close Modal"
              >
                <X size={18} />
              </button>

              <div className="space-y-1.5 pr-10 border-b border-outline/20 pb-4">
                <div className="font-mono text-xs text-primary font-bold uppercase">
                  Staffing Route · Situation #{selectedBottleneck.num}
                </div>
                <h2 className="font-headline text-2xl font-extrabold text-on-surface">
                  {selectedBottleneck.title}
                </h2>
                <div className="text-xs font-mono text-on-surface-variant">{selectedBottleneck.resolutionPillar}</div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 bg-surface-container-low rounded-xl border border-outline/20 space-y-1">
                  <div className="text-xs font-mono uppercase text-on-surface-variant font-semibold">The Situation</div>
                  <p className="text-on-surface leading-relaxed">{selectedBottleneck.symptom}</p>
                </div>
                <div className="p-4 bg-surface-container-low rounded-xl border border-outline/20 space-y-1">
                  <div className="text-xs font-mono uppercase text-on-surface-variant font-semibold">Why It Matters</div>
                  <p className="text-on-surface leading-relaxed">{selectedBottleneck.impact}</p>
                </div>
              </div>

              <div className="p-5 bg-surface-container-low rounded-xl border border-outline/20 space-y-3">
                <div className="font-mono text-xs text-primary font-bold uppercase flex items-center gap-1.5">
                  <ShieldCheck size={15} />
                  <span>How It Works</span>
                </div>
                <ul className="space-y-2 text-sm text-on-surface">
                  {selectedBottleneck.steps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-primary font-bold mt-0.5">0{idx + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-outline/20">
                <button
                  type="button"
                  onClick={() => handleCopyBottleneckPlan(selectedBottleneck)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-surface-container hover:bg-surface-container-high border border-outline/30 text-on-surface rounded-lg font-mono text-xs font-semibold cursor-pointer"
                >
                  {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  <span>{copied ? 'Summary Copied' : 'Copy Summary'}</span>
                </button>

                <Link
                  to="/contact/"
                  onClick={() => setSelectedBottleneck(null)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white font-semibold text-xs rounded-lg shadow-sm"
                >
                  <Mail size={14} />
                  <span>State Your Requirement</span>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Service detail modal */}
      <AnimatePresence>
        {selectedPillar && (
          <div
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedPillar(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-3xl bg-surface-container-lowest border border-outline/30 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => {
                  playUiChime('click');
                  setSelectedPillar(null);
                }}
                className="absolute top-5 right-5 w-8 h-8 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center cursor-pointer"
                aria-label="Close service details"
              >
                <X size={18} />
              </button>

              <div className="space-y-1.5 pr-10 border-b border-outline/20 pb-4">
                <div className="font-mono text-xs text-primary font-bold uppercase flex items-center gap-1.5">
                  <Layers size={14} />
                  <span>Service {selectedPillar.num} · {selectedPillar.scope}</span>
                </div>
                <h2 className="font-headline text-2xl font-extrabold text-on-surface">
                  {selectedPillar.name}
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">{selectedPillar.overview}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                <div className="p-3 bg-surface-container-low rounded-xl border border-outline/20">
                  <div className="text-[10px] text-on-surface-variant uppercase">Scope</div>
                  <div className="font-bold text-on-surface mt-0.5">{selectedPillar.scope}</div>
                </div>
                <div className="p-3 bg-surface-container-low rounded-xl border border-outline/20">
                  <div className="text-[10px] text-on-surface-variant uppercase">Engagement</div>
                  <div className="font-bold text-primary mt-0.5">{selectedPillar.engagement}</div>
                </div>
                <div className="p-3 bg-surface-container-low rounded-xl border border-outline/20">
                  <div className="text-[10px] text-on-surface-variant uppercase">Contact</div>
                  <div className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">{selectedPillar.contact}</div>
                </div>
                <div className="p-3 bg-surface-container-low rounded-xl border border-outline/20">
                  <div className="text-[10px] text-on-surface-variant uppercase">Setting</div>
                  <div className="font-bold text-on-surface mt-0.5">{selectedPillar.setting}</div>
                </div>
              </div>

              <div className="space-y-2.5 bg-surface-container-low p-5 rounded-xl border border-outline/20">
                <div className="font-mono text-xs text-primary font-bold uppercase flex items-center gap-1.5">
                  <CheckCircle2 size={15} />
                  <span>What Happens</span>
                </div>
                <ul className="space-y-2 text-sm text-on-surface">
                  {selectedPillar.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-primary font-bold mt-0.5">0{idx + 1}.</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-outline/20">
                <Link to="/how-it-works/" className="text-xs font-semibold text-primary hover:underline">
                  See how it works →
                </Link>
                <Link
                  to="/contact/"
                  onClick={() => setSelectedPillar(null)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white font-semibold text-xs rounded-lg shadow-sm"
                >
                  <Mail size={14} />
                  <span>State Your Requirement</span>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Requirement builder CTA */}
      <section id="requirement-builder" className="w-full bg-surface-container-low py-16 px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
            Start With the Requirement
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface">
            Tell MIHORA What You Need
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            State the IT support requirement and the location. For a dispatched engineer, email dispatch@mihora.tech. For a permanent role, email hr@mihora.tech. For contract and project staffing, email support@mihora.tech.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <a
              href="mailto:dispatch@mihora.tech?subject=Dispatch%20Requirement"
              className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5"
            >
              <Mail size={14} />
              <span>dispatch@mihora.tech</span>
            </a>
            <Link
              to="/how-it-works/"
              className="px-5 py-2.5 bg-surface-container border border-outline/30 hover:border-primary/50 text-on-surface text-xs font-semibold rounded-lg inline-flex items-center gap-1.5"
            >
              <span>See How It Works</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
