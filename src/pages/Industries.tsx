import { Link } from 'react-router-dom';
import {
  Factory, Hospital, Store, GraduationCap, Server, Building, Globe, ArrowRight, CheckCircle2
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { VISUAL_ASSETS } from '../assets/visuals';
import { Reveal, StaggerGrid, StaggerItem, MaskTextReveal, SpotlightSurface } from '../components/MotionPrimitives';

const INDUSTRY_SECTORS = [
  {
    id: 'enterprise',
    code: 'Sector 01 · Offices & Enterprise',
    title: 'Corporate Offices & Enterprise Teams',
    icon: Building,
    focus: 'Desktop Support · Help Desk · Onsite Engineers',
    desc: 'Office teams that need an engineer onsite for workstation, peripheral, and meeting-room issues, or a permanent IT support hire for the team.',
    highlights: [
      'Dispatched engineers for onsite desktop and peripheral support',
      'Permanent placement for in-house IT support roles',
    ],
    servicePath: '/services/field-engineering',
    serviceLabel: 'Dispatch Roles',
  },
  {
    id: 'healthcare',
    code: 'Sector 02 · Healthcare Settings',
    title: 'Healthcare & Clinical Sites',
    icon: Hospital,
    focus: 'Onsite IT Support · Device & Workstation Help',
    desc: 'Clinical and administrative sites where staff need hands-on help with workstations, printers, and everyday IT equipment at the location.',
    highlights: [
      'Onsite engineers dispatched to the site that needs support',
      'Contract support engineers for project and rollout work',
    ],
    servicePath: '/services/managed-sre',
    serviceLabel: 'IT Support',
  },
  {
    id: 'logistics',
    code: 'Sector 03 · Warehouses & Logistics',
    title: 'Logistics, Warehouses & Distribution',
    icon: Factory,
    focus: 'Field Engineers · Install Support · Break-Fix',
    desc: 'Warehouses and distribution sites that need field engineers onsite for equipment installs, replacements, and break-fix support.',
    highlights: [
      'Field engineer dispatch for installs and hardware swaps',
      'Project staffing for site rollouts and refresh work',
    ],
    servicePath: '/services/field-engineering',
    serviceLabel: 'Field Engineer Dispatch',
  },
  {
    id: 'technology',
    code: 'Sector 04 · Technology & IT Providers',
    title: 'Technology Companies & IT Providers',
    icon: Server,
    focus: 'Network Support · Contract Engineers',
    desc: 'Technology teams and IT providers that need additional engineers in the area — dispatched for a requirement, on contract, or placed permanently.',
    highlights: [
      'Network and desktop support engineers matched to the requirement',
      'Contract and project staffing alongside your own team',
    ],
    servicePath: '/services/managed-sre',
    serviceLabel: 'Contract & Project Staffing',
  },
  {
    id: 'retail',
    code: 'Sector 05 · Retail & Multi-Site',
    title: 'Retail & Multi-Site Operations',
    icon: Store,
    focus: 'Onsite Support · Store Equipment Help',
    desc: 'Retail and multi-site businesses where each location needs an engineer who can attend onsite when store IT equipment needs attention.',
    highlights: [
      'Dispatched engineers for onsite store IT support',
      'Install support for new equipment at a location',
    ],
    servicePath: '/services/field-engineering',
    serviceLabel: 'Dispatch Roles',
  },
  {
    id: 'education',
    code: 'Sector 06 · Education',
    title: 'Schools, Colleges & Campuses',
    icon: GraduationCap,
    focus: 'IT Support Engineers · Permanent Roles',
    desc: 'Education sites that need IT support engineers onsite for staff and classroom equipment, or a permanent support hire for the institution.',
    highlights: [
      'Onsite IT support engineers for campus locations',
      'Permanent placement for education IT support roles',
    ],
    servicePath: '/services/digital-engineering',
    serviceLabel: 'Permanent Roles',
  },
  {
    id: 'hospitality',
    code: 'Sector 07 · Hospitality & Venues',
    title: 'Hospitality & Commercial Venues',
    icon: Globe,
    focus: 'Onsite Engineers · Break-Fix Support',
    desc: 'Hotels and commercial venues that need an engineer onsite when guest-facing or back-office IT equipment needs hands-on support.',
    highlights: [
      'Break-fix engineers dispatched to the venue',
      'Help desk and desktop support staffing for busy periods',
    ],
    servicePath: '/services/managed-sre',
    serviceLabel: 'IT Support',
  },
];

export default function Industries() {
  return (
    <div className="flex flex-col w-full">
      <SEOHead
        title="Industries | Dispatched & Permanent IT Support Engineers | MIHORA"
        description="MIHORA is a service-based B2B staffing and support company. Sectors that use dispatched field engineers, permanent IT placements, and IT support engineers across the United States."
        keywords="MIHORA, dispatch roles, field engineer dispatch, permanent IT placement, IT support engineers, United States"
        canonicalPath="/industries"
      />
      {/* Header */}
      <section className="w-full obsidian-band obsidian-grid border-b border-white/10 py-14 lg:py-22 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <Breadcrumbs items={[{ label: 'Industries' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Reveal>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">
                  <Globe size={14} />
                  <span>Industries That Use IT Support Engineers</span>
                </div>
              </Reveal>
              <MaskTextReveal delay={0.05}>
                <h1 className="font-headline font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
                  Dispatched &amp; Permanent IT Support Engineers, Sector by Sector
                </h1>
              </MaskTextReveal>
              <Reveal delay={0.1}>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  MIHORA is a service-based B2B company: you state the IT support requirement, and MIHORA dispatches a related engineer available in the area to do the work onsite — or places an engineer with you permanently. These are the kinds of sectors that use that support.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
                <img
                  src={VISUAL_ASSETS.fieldEngineeringEdge}
                  alt="Field engineer providing onsite IT support at a client location"
                  className="w-full h-full object-cover"
                />
                <div data-photo-overlay="true" className="contents">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080d18]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[11px]">
                    <span className="text-amber-400 font-bold uppercase">7 Sectors</span>
                    <span className="text-slate-200">Ready Dispatch Network · United States</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sectors Grid */}
      <section className="w-full bg-surface py-16 px-4 sm:px-6 lg:px-8 border-b border-outline/20">
        <div className="max-w-7xl mx-auto">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRY_SECTORS.map((ind) => {
              const Icon = ind.icon;
              return (
                <StaggerItem key={ind.id}>
                  <SpotlightSurface className="h-full rounded-2xl">
                    <article
                      id={ind.id}
                      className="scroll-mt-24 surface-card p-7 rounded-2xl flex flex-col justify-between space-y-6 h-full"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                            <Icon size={22} />
                          </div>
                          <span className="font-mono text-xs text-gold font-bold">{ind.code}</span>
                        </div>

                        <div className="space-y-1">
                          <h2 className="font-headline text-xl font-bold text-on-surface">{ind.title}</h2>
                          <div className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
                            {ind.focus}
                          </div>
                        </div>

                        <p className="text-sm text-on-surface-variant leading-relaxed">{ind.desc}</p>

                        <div className="space-y-2 pt-2 border-t border-outline/15">
                          {ind.highlights.map((h) => (
                            <div key={h} className="flex items-start gap-2 text-xs text-on-surface">
                              <CheckCircle2 size={14} className="text-primary mt-0.5 shrink-0" />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-outline/15 flex items-center justify-between text-xs font-semibold">
                        <Link to={ind.servicePath} className="text-primary hover:underline inline-flex items-center gap-1">
                          <span>{ind.serviceLabel}</span>
                          <ArrowRight size={13} />
                        </Link>
                        <Link to="/how-it-works/" className="text-on-surface-variant hover:text-on-surface">
                          How it works →
                        </Link>
                      </div>
                    </article>
                  </SpotlightSurface>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="w-full bg-surface-container-low py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="font-headline text-2xl font-extrabold text-on-surface">
            Need an Engineer Onsite, or a Permanent IT Hire?
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant">
            Tell us the requirement and the location. Email dispatch@mihora.tech for dispatched engineers, or hr@mihora.tech for permanent roles.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/solutions/#requirement-builder"
              className="px-5 py-2.5 bg-surface-container border border-outline/30 hover:border-primary/50 text-on-surface text-xs font-semibold rounded-lg"
            >
              Describe Your Requirement
            </Link>
            <Link
              to="/contact/"
              className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5"
            >
              <span>Contact MIHORA</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
