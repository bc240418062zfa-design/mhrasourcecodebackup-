import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'motion/react';
import {
  Terminal, Network, Server, Router, Building, Eye, Settings, Wrench, Factory,
  Cable, AlertTriangle, HardHat, Headset, Monitor,
  ShieldCheck, Users, X, Copy, Check, Mail, ArrowRight, Layers, ArrowUpRight
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { playUiChime } from '../utils/audio';
import { VISUAL_ASSETS } from '../assets/visuals';
import { SERVICE_DIVISIONS } from '../data/servicesData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { Reveal, StaggerGrid, StaggerItem, AnimatedCounter, MaskTextReveal, SpotlightSurface, Tilt3DFrame } from '../components/MotionPrimitives';

interface ServiceNode {
  id: string;
  division: string;
  intents: string[];
  name: string;
  desc: string;
  icon: LucideIcon;
  tags: string[];
  engagement?: string;
  setting?: string;
  match?: string;
  contact?: string;
  deliverables?: string[];
}

const serviceNodes: ServiceNode[] = [
  {
    id: '1.1', division: 'digital', intents: ['PERMANENT'], name: 'Permanent Desktop Support Roles',
    desc: 'Desktop support engineers placed permanently with your in-house IT team.',
    icon: Monitor, tags: ['Permanent · Desktop'],
    engagement: 'Permanent placement', setting: 'Onsite at your location', match: 'Matched to the stated role',
    contact: 'hr@mihora.tech',
    deliverables: ['Requirement and duties confirmed with you', 'Candidate matched to the desktop support role', 'Placement into your team', 'Follow-up after placement']
  },
  {
    id: '1.2', division: 'digital', intents: ['PERMANENT'], name: 'Permanent Help Desk Roles',
    desc: 'Help desk engineers placed permanently to support your users day to day.',
    icon: Headset, tags: ['Permanent · Help Desk'],
    engagement: 'Permanent placement', setting: 'Your workplace', match: 'Matched to the stated role',
    contact: 'hr@mihora.tech',
    deliverables: ['Role requirements confirmed with you', 'Candidate matched to the help desk role', 'Placement into your team', 'Follow-up after placement']
  },
  {
    id: '1.3', division: 'digital', intents: ['PERMANENT'], name: 'Permanent Network Support Roles',
    desc: 'Network support engineers placed permanently for site connectivity and network support duties.',
    icon: Network, tags: ['Permanent · Network'],
    engagement: 'Permanent placement', setting: 'Onsite at your location', match: 'Matched to the stated role',
    contact: 'hr@mihora.tech',
    deliverables: ['Role requirements confirmed with you', 'Candidate matched to the network support role', 'Placement into your team', 'Follow-up after placement']
  },
  {
    id: '1.4', division: 'digital', intents: ['PERMANENT'], name: 'Permanent Field Engineer Roles',
    desc: 'Field engineers placed permanently where regular onsite attendance is part of the job.',
    icon: HardHat, tags: ['Permanent · Field'],
    engagement: 'Permanent placement', setting: 'Onsite, site to site', match: 'Matched to the stated role',
    contact: 'hr@mihora.tech',
    deliverables: ['Role and locations confirmed with you', 'Candidate matched to the field engineer role', 'Placement into your team', 'Follow-up after placement']
  },
  {
    id: '1.5', division: 'digital', intents: ['PERMANENT'], name: 'Permanent Onsite IT Support',
    desc: 'Onsite IT support engineers placed permanently at the location that needs them.',
    icon: Users, tags: ['Permanent · Onsite'],
    engagement: 'Permanent placement', setting: 'Onsite at your location', match: 'Matched to the stated role',
    contact: 'hr@mihora.tech',
    deliverables: ['Requirement and location confirmed', 'Candidate matched to the onsite role', 'Placement into your team', 'Follow-up after placement']
  },
  {
    id: '1.6', division: 'digital', intents: ['PERMANENT', 'CONTRACT'], name: 'Permanent Support Technicians',
    desc: 'IT support technicians placed permanently, with contract cover discussed while a role is being filled.',
    icon: Wrench, tags: ['Permanent · Technician'],
    engagement: 'Permanent placement', setting: 'Onsite at your location', match: 'Matched to the stated role',
    contact: 'hr@mihora.tech',
    deliverables: ['Role requirements confirmed with you', 'Candidate matched to the technician role', 'Dispatched cover discussed where available', 'Follow-up after placement']
  },
  {
    id: '2.1', division: 'automation', intents: ['DISPATCH', 'SUPPORT'], name: 'Help Desk Engineer Dispatch',
    desc: 'A help desk engineer dispatched onsite when user support needs hands on the desk.',
    icon: Headset, tags: ['Dispatch · Help Desk'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Requirement and location confirmed', 'Related engineer matched', 'Engineer attends onsite', 'Work reported back to you']
  },
  {
    id: '2.2', division: 'automation', intents: ['DISPATCH', 'SUPPORT'], name: 'Desktop Support Engineers',
    desc: 'Desktop support engineers for workstation, operating system, and user desk issues onsite.',
    icon: Monitor, tags: ['Dispatch · Desktop'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Requirement and location confirmed', 'Related engineer matched', 'Engineer attends onsite', 'Work reported back to you']
  },
  {
    id: '2.3', division: 'automation', intents: ['DISPATCH', 'SUPPORT'], name: 'Workstation Setup Support',
    desc: 'Engineers onsite to set up, move, or refresh workstations for your team.',
    icon: Settings, tags: ['Dispatch · Workstations'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Setup requirement confirmed', 'Related engineer matched', 'Workstations set up onsite', 'Completion reported to you']
  },
  {
    id: '2.4', division: 'automation', intents: ['DISPATCH', 'SUPPORT'], name: 'Peripheral & Printer Support',
    desc: 'Onsite help with printers, docks, monitors, and other desk peripherals.',
    icon: Eye, tags: ['Dispatch · Peripherals'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Requirement and location confirmed', 'Related engineer matched', 'Engineer attends onsite', 'Work reported back to you']
  },
  {
    id: '2.5', division: 'automation', intents: ['DISPATCH', 'SUPPORT'], name: 'New Starter IT Setup',
    desc: 'An engineer onsite to get new starters set up with their workstation and desk equipment.',
    icon: Users, tags: ['Dispatch · Onboarding'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Starter setup requirement confirmed', 'Related engineer matched', 'Desk and equipment set up onsite', 'Completion reported to you']
  },
  {
    id: '2.6', division: 'automation', intents: ['DISPATCH', 'SUPPORT'], name: 'Meeting Room IT Support',
    desc: 'Onsite engineers for meeting-room screens, conferencing equipment, and desk connections.',
    icon: Building, tags: ['Dispatch · Meeting Rooms'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Requirement and location confirmed', 'Related engineer matched', 'Engineer attends onsite', 'Work reported back to you']
  },
  {
    id: '3.1', division: 'infra', intents: ['DISPATCH', 'SUPPORT'], name: 'Network Support Engineers',
    desc: 'Network support engineers dispatched onsite for site network and connectivity tasks.',
    icon: Network, tags: ['Dispatch · Network'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Requirement and location confirmed', 'Related engineer matched', 'Engineer attends onsite', 'Work reported back to you']
  },
  {
    id: '3.2', division: 'infra', intents: ['DISPATCH', 'SUPPORT'], name: 'Site Connectivity Support',
    desc: 'An engineer onsite to work through connectivity problems at the location.',
    icon: Router, tags: ['Dispatch · Connectivity'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Issue and location confirmed', 'Related engineer matched', 'Engineer attends onsite', 'Findings reported to you']
  },
  {
    id: '3.3', division: 'infra', intents: ['DISPATCH', 'SUPPORT'], name: 'Switch & Router Hands-On Support',
    desc: 'Hands-on onsite support for switches, routers, and site network equipment.',
    icon: Server, tags: ['Dispatch · Network Equipment'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Requirement and location confirmed', 'Related engineer matched', 'Engineer attends onsite', 'Work reported back to you']
  },
  {
    id: '3.4', division: 'infra', intents: ['DISPATCH', 'SUPPORT'], name: 'Wi-Fi Site Support',
    desc: 'Engineers onsite for wireless access point placement, swaps, and site Wi-Fi issues.',
    icon: Eye, tags: ['Dispatch · Wi-Fi'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Requirement and location confirmed', 'Related engineer matched', 'Engineer attends onsite', 'Work reported back to you']
  },
  {
    id: '3.5', division: 'infra', intents: ['DISPATCH', 'PROJECT'], name: 'Network Equipment Install Support',
    desc: 'Install support for network equipment arriving at your site.',
    icon: Cable, tags: ['Dispatch · Install'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Install requirement confirmed', 'Related engineer matched', 'Equipment installed onsite', 'Completion reported to you']
  },
  {
    id: '3.6', division: 'infra', intents: ['DISPATCH', 'SUPPORT'], name: 'Patching & Cabinet Hands',
    desc: 'An engineer onsite for patching, cabinet tidying, and hands-on network cabinet tasks.',
    icon: Settings, tags: ['Dispatch · Patching'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Requirement and location confirmed', 'Related engineer matched', 'Engineer attends onsite', 'Work reported back to you']
  },
  {
    id: '4.1', division: 'field', intents: ['DISPATCH'], name: 'Field Engineer Dispatch',
    desc: 'State the IT support requirement and a related engineer available in the area attends onsite.',
    icon: HardHat, tags: ['Dispatch · Field'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Requirement and location confirmed', 'Related engineer matched', 'Engineer attends onsite', 'Work reported back to you']
  },
  {
    id: '4.2', division: 'field', intents: ['DISPATCH', 'SUPPORT'], name: 'Onsite Break-Fix Support',
    desc: 'Break-fix engineers dispatched onsite when IT equipment needs hands-on attention.',
    icon: AlertTriangle, tags: ['Dispatch · Break-Fix'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Fault and location confirmed', 'Related engineer matched', 'Engineer attends onsite', 'Outcome reported to you']
  },
  {
    id: '4.3', division: 'field', intents: ['DISPATCH', 'PROJECT'], name: 'Install Support Engineers',
    desc: 'Engineers onsite to install IT equipment at your location.',
    icon: Wrench, tags: ['Dispatch · Install'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Install requirement confirmed', 'Related engineer matched', 'Equipment installed onsite', 'Completion reported to you']
  },
  {
    id: '4.4', division: 'field', intents: ['DISPATCH', 'SUPPORT'], name: 'Hardware Replacement Visits',
    desc: 'An engineer onsite to swap and set up replacement IT hardware.',
    icon: Server, tags: ['Dispatch · Replacement'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Replacement requirement confirmed', 'Related engineer matched', 'Hardware swapped onsite', 'Completion reported to you']
  },
  {
    id: '4.5', division: 'field', intents: ['DISPATCH', 'PROJECT'], name: 'Rollout & Refresh Engineers',
    desc: 'Field engineers for equipment rollouts and refresh work at your sites.',
    icon: Factory, tags: ['Dispatch · Rollout'],
    engagement: 'Dispatched or project engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Rollout requirement confirmed', 'Engineers matched to the work', 'Work carried out onsite', 'Progress reported to you']
  },
  {
    id: '4.6', division: 'field', intents: ['DISPATCH'], name: 'Site Visit IT Support',
    desc: 'A dispatched engineer for a defined IT support task at a single location.',
    icon: Building, tags: ['Dispatch · Site Visit'],
    engagement: 'Dispatched engineer', setting: 'Onsite at your location', match: 'Related engineer available in the area',
    contact: 'dispatch@mihora.tech',
    deliverables: ['Task and location confirmed', 'Related engineer matched', 'Engineer attends onsite', 'Work reported back to you']
  },
  {
    id: '5.1', division: 'managed', intents: ['CONTRACT', 'SUPPORT'], name: 'Contract IT Support Engineers',
    desc: 'IT support engineers on contract for a defined period or piece of work.',
    icon: Users, tags: ['Contract · IT Support'],
    engagement: 'Contract engineer', setting: 'Onsite at your location', match: 'Matched to the requirement',
    contact: 'support@mihora.tech',
    deliverables: ['Requirement and period confirmed', 'Engineer matched to the work', 'Support delivered onsite', 'Follow-up with you']
  },
  {
    id: '5.2', division: 'managed', intents: ['PROJECT', 'CONTRACT'], name: 'Project Staffing',
    desc: 'Additional engineers for projects, rollouts, and busy periods.',
    icon: Factory, tags: ['Project · Staffing'],
    engagement: 'Project engineer', setting: 'Onsite at your location', match: 'Matched to the project',
    contact: 'support@mihora.tech',
    deliverables: ['Project requirement confirmed', 'Engineers matched to the work', 'Work carried out onsite', 'Progress reported to you']
  },
  {
    id: '5.3', division: 'managed', intents: ['CONTRACT', 'SUPPORT'], name: 'Cover & Backfill Support',
    desc: 'Engineers to cover absence, vacancies, and gaps in your support team.',
    icon: ShieldCheck, tags: ['Contract · Cover'],
    engagement: 'Contract engineer', setting: 'Onsite at your location', match: 'Matched to the requirement',
    contact: 'support@mihora.tech',
    deliverables: ['Cover requirement confirmed', 'Engineer matched to the role', 'Support delivered onsite', 'Follow-up with you']
  },
  {
    id: '5.4', division: 'managed', intents: ['CONTRACT', 'SUPPORT'], name: 'Recurring Onsite Support',
    desc: 'Regular onsite IT support visits arranged around your requirement.',
    icon: Settings, tags: ['Contract · Recurring'],
    engagement: 'Contract engineer', setting: 'Onsite at your location', match: 'Matched to the requirement',
    contact: 'support@mihora.tech',
    deliverables: ['Recurring requirement confirmed', 'Engineer matched to the work', 'Visits carried out onsite', 'Follow-up with you']
  },
  {
    id: '5.5', division: 'managed', intents: ['PROJECT', 'SUPPORT'], name: 'Multi-Site Support Staffing',
    desc: 'Support engineers for requirements across more than one location, confirmed per requirement.',
    icon: Building, tags: ['Project · Multi-Site'],
    engagement: 'Project engineer', setting: 'Your locations', match: 'Confirmed per requirement',
    contact: 'support@mihora.tech',
    deliverables: ['Locations and requirement confirmed', 'Engineers matched per location', 'Work carried out onsite', 'Progress reported to you']
  }
];

export default function Services() {
  const [activeIntent, setActiveIntent] = useState('ALL');
  const [selectedNodeSpec, setSelectedNodeSpec] = useState<ServiceNode | null>(null);
  const [copied, setCopied] = useState(false);

  const filteredNodes = useMemo(() => {
    if (activeIntent === 'ALL') return serviceNodes;
    return serviceNodes.filter((node) => node.intents.includes(activeIntent));
  }, [activeIntent]);

  const isDivisionVisible = (divisionId: string) =>
    filteredNodes.some((n) => n.division === divisionId);

  const handleOpenNodeSpec = (node: ServiceNode) => {
    playUiChime('click');
    setSelectedNodeSpec(node);
  };

  const handleCopySpec = (node: ServiceNode) => {
    playUiChime('success');
    const specText = `MIHORA SERVICE SUMMARY
Service: ${node.id} - ${node.name}
Engagement: ${node.engagement || 'Confirmed per requirement'}
Setting: ${node.setting || 'Onsite at your location'}
Engineer Match: ${node.match || 'Related engineer matched to the requirement'}
Contact: ${node.contact || 'dispatch@mihora.tech'}
What happens:
${(node.deliverables || []).map((d) => `- ${d}`).join('\n')}
Source: https://mihora.tech/services/`;
    navigator.clipboard.writeText(specText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <div className="flex flex-col w-full">
      <SEOHead
        title="Services | Dispatch Roles, Permanent Roles & IT Support | MIHORA"
        description="MIHORA services: dispatch roles and field engineer dispatch, permanent IT placement, and IT support staffing including help desk, desktop, and network support engineers in the United States."
        keywords="MIHORA, dispatch roles, field engineer dispatch, permanent IT placement, IT support staffing, help desk engineers, desktop support, network support, United States"
        canonicalPath="/services"
      />
      {/* Header */}
      <section className="w-full obsidian-band obsidian-grid border-b border-white/10 py-14 lg:py-22 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <Breadcrumbs items={[{ label: 'Services' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-4">
              <Reveal>
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">
                  Dispatch Roles · Permanent Roles · IT Support
                </div>
              </Reveal>
              <MaskTextReveal delay={0.05}>
                <h1 className="font-headline font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
                  Engineers Dispatched Onsite, Placed Permanently, or Staffed on Contract
                </h1>
              </MaskTextReveal>
              <Reveal delay={0.1}>
                <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                  MIHORA is a service-based B2B company with a ready network of vetted dispatch engineers. State the IT support requirement and a related engineer available in the area does the work onsite — or take an engineer permanently, on contract, or for a project.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/15 bg-[#080d18]">
                <img
                  src={VISUAL_ASSETS.fieldEngineeringEdge}
                  alt="MIHORA field engineer providing IT support onsite"
                  className="w-full h-full object-cover"
                />
                <div data-photo-overlay="true" className="contents">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080d18]/85 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3.5 font-mono text-[11px] uppercase tracking-wider text-amber-400 font-bold">
                    Field Engineers &middot; Onsite IT Support
                  </span>
                </div>
              </div>
              <div className="bg-white/[0.04] p-5 rounded-2xl border border-white/15 space-y-2.5 text-xs font-mono backdrop-blur-md">
                <div className="flex justify-between">
                  <span className="text-slate-400">Dispatch Network</span>
                  <span className="font-bold text-white">Ready Network</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Service Area</span>
                  <span className="font-bold text-white">United States</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">How It Starts</span>
                  <span className="font-bold text-amber-400">State the Requirement</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky engagement filter bar */}
      <section className="sticky top-16 z-30 w-full bg-surface-container-lowest/95 backdrop-blur-md border-b border-outline/20 px-4 sm:px-6 lg:px-8 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary font-bold">
              <Terminal size={14} />
              <span>Filter Roles by Engagement Type</span>
            </div>
            <div className="text-xs font-mono text-on-surface-variant">
              {activeIntent === 'ALL'
                ? 'Showing all 29 role types across 5 services'
                : `Showing ${filteredNodes.length} role types matching [${activeIntent}]`}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'ALL', label: 'Show All (29)' },
              { id: 'DISPATCH', label: 'Dispatch Roles' },
              { id: 'PERMANENT', label: 'Permanent Roles' },
              { id: 'SUPPORT', label: 'IT Support' },
              { id: 'CONTRACT', label: 'Contract Staffing' },
              { id: 'PROJECT', label: 'Project Staffing' },
            ].map((intent) => (
              <button
                key={intent.id}
                type="button"
                className={clsx(
                  'px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border',
                  activeIntent === intent.id
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-surface-container-low border-outline/25 text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                )}
                onClick={() => {
                  setActiveIntent(intent.id);
                  playUiChime('click');
                }}
              >
                {intent.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="w-full bg-surface px-4 sm:px-6 lg:px-8 py-14 space-y-12 border-b border-outline/20">
        <div className="max-w-7xl mx-auto space-y-12">
          {SERVICE_DIVISIONS.map((div) => {
            if (!isDivisionVisible(div.id)) return null;
            return (
              <article
                key={div.id}
                id={div.id}
                className="scroll-mt-36 bg-surface-container-low p-6 sm:p-8 rounded-2xl border border-outline/25 space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-outline/20">
                  <div className="space-y-1.5 max-w-3xl">
                    <div className="font-mono text-xs uppercase tracking-widest text-primary font-semibold">
                      Service {div.num} · {div.shortTitle}
                    </div>
                    <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
                      {div.name}
                    </h2>
                    <p className="text-sm sm:text-base text-on-surface-variant">{div.summary}</p>
                  </div>

                  <Link
                    to={`/services/${div.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white text-xs font-semibold rounded-lg transition-all shrink-0 cursor-pointer"
                  >
                    <Layers size={14} />
                    <span>Open Service Page</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>

                <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {serviceNodes
                    .filter((n) => n.division === div.id)
                    .map((node) => {
                      const visible = activeIntent === 'ALL' || node.intents.includes(activeIntent);
                      return (
                        <StaggerItem key={node.id}>
                          <SpotlightSurface className="h-full rounded-xl">
                            <button
                              type="button"
                              disabled={!visible}
                              onClick={() => visible && handleOpenNodeSpec(node)}
                              className={clsx(
                                'w-full text-left bg-surface-container-lowest p-5 rounded-xl space-y-3 transition-all border border-outline/20 h-full flex flex-col justify-between group',
                                visible
                                  ? 'hover:border-primary/50 hover:shadow-md cursor-pointer'
                                  : 'opacity-30 grayscale cursor-not-allowed'
                              )}
                            >
                              <div className="space-y-2.5">
                                <div className="flex justify-between items-center">
                                  <span className="font-mono text-xs text-primary font-bold">
                                    Role {node.id}
                                  </span>
                                  <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center text-primary border border-outline/20">
                                    <node.icon size={16} />
                                  </div>
                                </div>
                                <h3 className="font-headline text-base font-bold text-on-surface group-hover:text-primary transition-colors">
                                  {node.name}
                                </h3>
                                <p className="text-xs text-on-surface-variant leading-relaxed">
                                  {node.desc}
                                </p>
                              </div>

                              <div className="pt-3 flex items-center justify-between border-t border-outline/15 font-mono text-[11px] w-full">
                                <span className="text-on-surface-variant">{node.tags[0]}</span>
                                {visible && (
                                  <span className="text-primary font-semibold inline-flex items-center gap-1">
                                    <span>Inspect</span>
                                    <ArrowRight size={12} />
                                  </span>
                                )}
                              </div>
                            </button>
                          </SpotlightSurface>
                        </StaggerItem>
                      );
                    })}
                </StaggerGrid>
              </article>
            );
          })}
        </div>
      </section>

      {/* Role detail modal */}
      <AnimatePresence>
        {selectedNodeSpec && (
          <div
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedNodeSpec(null)}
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
                  setSelectedNodeSpec(null);
                }}
                className="absolute top-5 right-5 w-8 h-8 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close role details"
              >
                <X size={18} />
              </button>

              <div className="space-y-1.5 pr-10">
                <div className="font-mono text-xs text-primary font-semibold uppercase tracking-wider">
                  Role {selectedNodeSpec.id} · {selectedNodeSpec.tags.join(', ')}
                </div>
                <h2 className="font-headline text-2xl sm:text-3xl text-on-surface font-extrabold">
                  {selectedNodeSpec.name}
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  {selectedNodeSpec.desc}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                <div className="p-3 bg-surface-container-low rounded-xl border border-outline/20">
                  <div className="text-[10px] text-on-surface-variant uppercase font-semibold">Engagement</div>
                  <div className="text-sm font-bold text-primary mt-0.5">{selectedNodeSpec.engagement}</div>
                </div>
                <div className="p-3 bg-surface-container-low rounded-xl border border-outline/20">
                  <div className="text-[10px] text-on-surface-variant uppercase font-semibold">Setting</div>
                  <div className="text-xs font-bold text-on-surface mt-0.5">{selectedNodeSpec.setting}</div>
                </div>
                <div className="p-3 bg-surface-container-low rounded-xl border border-outline/20">
                  <div className="text-[10px] text-on-surface-variant uppercase font-semibold">Engineer Match</div>
                  <div className="text-sm font-bold text-primary mt-0.5">{selectedNodeSpec.match}</div>
                </div>
                <div className="p-3 bg-surface-container-low rounded-xl border border-outline/20">
                  <div className="text-[10px] text-on-surface-variant uppercase font-semibold">Contact</div>
                  <div className="text-xs font-bold text-on-surface mt-0.5">{selectedNodeSpec.contact}</div>
                </div>
              </div>

              <div className="space-y-2.5 bg-surface-container-low p-5 rounded-xl border border-outline/20">
                <div className="font-mono text-xs text-primary font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck size={15} />
                  <span>What Happens Next</span>
                </div>
                <ul className="space-y-2 text-sm text-on-surface">
                  {(selectedNodeSpec.deliverables || []).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-primary font-bold mt-0.5">0{idx + 1}.</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-outline/20">
                <button
                  type="button"
                  onClick={() => handleCopySpec(selectedNodeSpec)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-surface-container hover:bg-surface-container-high border border-outline/30 text-on-surface font-mono text-xs font-semibold rounded-lg transition-all cursor-pointer"
                >
                  {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  <span>{copied ? 'Copied Summary' : 'Copy Summary'}</span>
                </button>

                <Link
                  to="/contact/"
                  onClick={() => setSelectedNodeSpec(null)}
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

      {/* Field dispatch visual section */}
      <section className="w-full bg-surface-container-low px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <div className="font-mono text-xs uppercase tracking-widest text-primary font-semibold flex items-center gap-2">
              <HardHat size={15} />
              <span>Field Engineer Dispatch</span>
            </div>
            <h2 className="font-headline text-3xl sm:text-4xl font-extrabold text-on-surface tracking-tight">
              A Related Engineer, Onsite Where the Work Is
            </h2>
            <p className="text-base text-on-surface-variant leading-relaxed">
              You state the IT support requirement and the location. MIHORA matches a related engineer available in the area and dispatches that engineer onsite to do the work — help desk, desktop, network, break-fix, or install support.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-1">
              <div className="p-4 bg-surface-container-lowest rounded-xl border border-outline/20">
                <div className="text-xs font-mono text-on-surface-variant uppercase">Dispatch Network</div>
                <div className="font-headline text-2xl font-extrabold text-primary mt-1">
                  <span>Ready</span>
                </div>
              </div>
              <div className="p-4 bg-surface-container-lowest rounded-xl border border-outline/20">
                <div className="text-xs font-mono text-on-surface-variant uppercase">Role Types Listed</div>
                <div className="font-headline text-2xl font-extrabold text-primary mt-1">
                  <AnimatedCounter target={29} />
                </div>
              </div>
            </div>
          </div>

          <Tilt3DFrame maxTilt={4}>
            <div className="rounded-2xl overflow-hidden shadow-lg bg-surface-container-lowest border border-outline/25">
              <img
                className="w-full h-80 lg:h-96 object-cover"
                alt="Dispatched MIHORA engineer working onsite at a client location"
                src={VISUAL_ASSETS.fieldEngineeringEdge}
              />
              <div className="p-4 flex items-center justify-between text-xs border-t border-outline/20">
                <div>
                  <div className="font-semibold text-on-surface">Dispatch Roles · Permanent Roles · IT Support</div>
                  <div className="text-on-surface-variant font-mono mt-0.5">dispatch@mihora.tech · hr@mihora.tech · support@mihora.tech</div>
                </div>
                <Link to="/how-it-works/" className="font-semibold text-primary hover:underline">
                  How it works →
                </Link>
              </div>
            </div>
          </Tilt3DFrame>
        </div>
      </section>
    </div>
  );
}
