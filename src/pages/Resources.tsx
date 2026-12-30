import { Link } from 'react-router-dom';
import {
  BookOpen, FileText, Terminal, Globe, ArrowRight, HelpCircle
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import {
  Reveal,
  MaskTextReveal,
  SpotlightSurface,
  StaggerGrid,
  StaggerItem,
  AnimatedCounter,
} from '../components/MotionPrimitives';
import { playUiChime } from '../utils/audio';
import { VISUAL_ASSETS } from '../assets/visuals';

const REQUEST_DETAILS = [
  {
    route: 'Dispatch Roles',
    include: 'Task, site city and state, preferred timing',
    alsoHelpful: 'Site contact, access instructions, equipment involved',
    sendTo: 'dispatch@mihora.tech',
  },
  {
    route: 'Permanent Roles',
    include: 'Role responsibilities, required experience, location',
    alsoHelpful: 'Hiring process, decision makers, preferred start timing',
    sendTo: 'hr@mihora.tech',
  },
  {
    route: 'IT Support & Contract',
    include: 'Requirement or assignment scope, location, duration',
    alsoHelpful: 'Working pattern, preparation already done, site rules',
    sendTo: 'support@mihora.tech',
  },
];

const MODEL_GUIDE_TABLE = [
  {
    model: 'Dispatch Roles',
    commitment: 'Per request, confirmed individually',
    direction: 'Your team defines the task and site rules',
    suitability: 'Defined onsite IT support tasks as they arise',
  },
  {
    model: 'Permanent Roles',
    commitment: 'Long-term, on your own team',
    direction: 'You employ and manage the person',
    suitability: 'Ongoing roles where continuity matters most',
  },
  {
    model: 'Contract Staffing',
    commitment: 'Agreed assignment period',
    direction: 'Agreed between you and MIHORA upfront',
    suitability: 'Projects, cover, or added capacity for a set period',
  },
];

export default function Resources() {
  return (
    <div className="flex flex-col w-full">
      <SEOHead
        title="Resources: Dispatch & Staffing Guides | MIHORA.TECH"
        description="Guides, checklists, and reference tables for MIHORA.TECH dispatch roles, permanent placement, and IT support staffing in the United States."
        canonicalPath="/resources"
      />

      {/* Obsidian Header */}
      <section className="w-full obsidian-band obsidian-grid border-b border-white/10 py-14 lg:py-22 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <Breadcrumbs items={[{ label: 'Resources & Guides' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-4">
              <Reveal>
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-amber-400 font-semibold">
                  Staffing &amp; Support Resource Hub
                </div>
              </Reveal>
              <MaskTextReveal delay={0.05}>
                <h1 className="font-headline font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.08]">
                  Guides for Dispatch, Permanent Roles &amp; IT Support
                </h1>
              </MaskTextReveal>
              <Reveal delay={0.1}>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                  Practical references for stating a requirement, preparing your site, and choosing
                  between dispatch, permanent placement, and contract staffing.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-white/15 bg-[#080d18]">
                <img
                  src={VISUAL_ASSETS.fieldEngineeringEdge}
                  alt="Field engineer providing onsite IT support"
                  className="w-full h-full object-cover"
                />
                <div data-photo-overlay="true" className="contents">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080d18]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3.5 font-mono text-[11px] uppercase text-amber-400 font-bold">
                    Onsite Dispatch &middot; United States
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 divide-x divide-white/15 border border-white/15 bg-black/35 rounded-xl overflow-hidden">
                <div className="p-4">
                  <div className="text-[11px] font-mono uppercase text-slate-400">Dispatch Employees</div>
                  <div className="font-headline text-2xl font-extrabold text-amber-400 mt-1 tabular-nums">
                    <AnimatedCounter target={180} />
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-[11px] font-mono uppercase text-slate-400">Engagement Routes</div>
                  <div className="font-headline text-2xl font-extrabold text-white mt-1">
                    <AnimatedCounter target={3} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hub Portals */}
      <section className="w-full bg-surface py-16 px-4 sm:px-6 lg:px-8 border-b border-outline/20">
        <div className="max-w-7xl mx-auto space-y-8">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <StaggerItem>
              <SpotlightSurface className="surface-card rounded-2xl h-full">
                <Link
                  to="/docs/"
                  onClick={() => playUiChime('click')}
                  className="p-6 h-full flex flex-col justify-between space-y-4 group cursor-pointer"
                >
                  <div className="space-y-3">
                    <BookOpen size={22} className="text-primary" />
                    <h2 className="font-headline text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                      Service Guide
                    </h2>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      How dispatch requests, permanent placement, and IT support staffing work, step
                      by step.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-primary inline-flex items-center gap-1">
                    <span>Open the Guide</span>
                    <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              </SpotlightSurface>
            </StaggerItem>

            <StaggerItem>
              <SpotlightSurface className="surface-card rounded-2xl h-full">
                <Link
                  to="/case-studies/"
                  onClick={() => playUiChime('click')}
                  className="p-6 h-full flex flex-col justify-between space-y-4 group cursor-pointer"
                >
                  <div className="space-y-3">
                    <FileText size={22} className="text-primary" />
                    <h2 className="font-headline text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                      Illustrative Scenarios
                    </h2>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Worked examples of how requests are handled — clearly illustrative, with no
                      claimed client results.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-primary inline-flex items-center gap-1">
                    <span>Read Scenarios</span>
                    <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              </SpotlightSurface>
            </StaggerItem>

            <StaggerItem>
              <SpotlightSurface className="surface-card rounded-2xl h-full">
                <Link
                  to="/tools/"
                  onClick={() => playUiChime('click')}
                  className="p-6 h-full flex flex-col justify-between space-y-4 group cursor-pointer"
                >
                  <div className="space-y-3">
                    <Terminal size={22} className="text-primary" />
                    <h2 className="font-headline text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                      Request Planning Helpers
                    </h2>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      A dispatch readiness checklist, role matcher, and multi-site request planner
                      to prepare your inquiry.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-primary inline-flex items-center gap-1">
                    <span>Open Helpers</span>
                    <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              </SpotlightSurface>
            </StaggerItem>

            <StaggerItem>
              <SpotlightSurface className="surface-card rounded-2xl h-full">
                <Link
                  to="/compare/"
                  onClick={() => playUiChime('click')}
                  className="p-6 h-full flex flex-col justify-between space-y-4 group cursor-pointer"
                >
                  <div className="space-y-3">
                    <Globe size={22} className="text-primary" />
                    <h2 className="font-headline text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                      Compare Engagement Models
                    </h2>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Dispatch vs. permanent vs. contract staffing, compared side by side to help
                      you choose.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-primary inline-flex items-center gap-1">
                    <span>Compare Models</span>
                    <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              </SpotlightSurface>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Concise Definitions */}
      <section className="w-full bg-surface-container-low py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-outline/20">
        <div className="max-w-7xl mx-auto space-y-8">
          <Reveal>
            <div className="space-y-2 max-w-3xl">
              <div className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                Core Concepts
              </div>
              <h2 className="font-headline text-2xl sm:text-4xl font-extrabold text-on-surface tracking-tight">
                Essential Ideas in Dispatch and Staffing
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SpotlightSurface className="surface-card p-7 rounded-2xl space-y-3">
              <h3 className="font-headline text-lg font-bold text-on-surface">
                What Is Field Engineer Dispatch?
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Dispatch means a client states an IT support requirement and a related engineer
                who is available in the area is sent onsite to the client site. The requirement,
                timing, and access details are confirmed before the visit, and the engineer works
                to the client instructions and site rules.
              </p>
            </SpotlightSurface>
            <SpotlightSurface className="surface-card p-7 rounded-2xl space-y-3">
              <h3 className="font-headline text-lg font-bold text-on-surface">
                Why Does a Clear Requirement Matter?
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                The requirement — task, site area, timing, site contact, and access notes — is
                what allows availability to be checked and the right engineer to be matched. A
                precise requirement prevents misunderstandings on the day and makes confirmation
                faster and more reliable for everyone.
              </p>
            </SpotlightSurface>
          </div>
        </div>
      </section>

      {/* Reference Table 1: What to include in a request */}
      <section className="w-full bg-surface py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-outline/20">
        <div className="max-w-6xl mx-auto space-y-8">
          <Reveal>
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                Request Preparation Reference
              </div>
              <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
                What to Include, by Engagement Route
              </h2>
            </div>
          </Reveal>

          <div className="overflow-x-auto rounded-2xl border border-outline/25 bg-surface-container-lowest shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container-low text-xs font-mono uppercase tracking-wider text-on-surface-variant">
                  <th className="p-4">Route</th>
                  <th className="p-4">Include in Your Request</th>
                  <th className="p-4">Also Helpful</th>
                  <th className="p-4 text-primary">Send To</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline/15 text-sm">
                {REQUEST_DETAILS.map((row) => (
                  <tr key={row.route} className="hover:bg-surface-container-low/40 transition-colors">
                    <td className="p-4 font-semibold text-on-surface">{row.route}</td>
                    <td className="p-4 text-on-surface-variant">{row.include}</td>
                    <td className="p-4 text-on-surface-variant">{row.alsoHelpful}</td>
                    <td className="p-4 font-semibold text-primary">{row.sendTo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Reference Table 2: Engagement model guide */}
      <section className="w-full bg-surface-container-low py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <Reveal>
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                Engagement Model Guide
              </div>
              <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
                Choosing Between Dispatch, Permanent, and Contract
              </h2>
            </div>
          </Reveal>

          <div className="overflow-x-auto rounded-2xl border border-outline/25 bg-surface-container-lowest shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container-low text-xs font-mono uppercase tracking-wider text-on-surface-variant">
                  <th className="p-4">Model</th>
                  <th className="p-4">Commitment</th>
                  <th className="p-4">Who Directs the Work</th>
                  <th className="p-4">Best Suited To</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline/15 text-sm">
                {MODEL_GUIDE_TABLE.map((row) => (
                  <tr key={row.model} className="hover:bg-surface-container-low/40 transition-colors">
                    <td className="p-4 font-semibold text-on-surface">{row.model}</td>
                    <td className="p-4 text-on-surface-variant">{row.commitment}</td>
                    <td className="p-4 text-on-surface-variant">{row.direction}</td>
                    <td className="p-4 text-on-surface-variant">{row.suitability}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="obsidian-band border border-white/10 p-7 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-3.5">
              <HelpCircle size={22} className="text-amber-400 mt-0.5 shrink-0" />
              <div>
                <div className="font-headline font-bold text-lg text-white">
                  Ready to State Your Requirement?
                </div>
                <p className="text-sm text-slate-300">
                  Use the planning helpers to prepare, or contact the team directly with your
                  requirement and site area.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/tools/"
                className="px-4 py-2.5 rounded-lg bg-white/[0.07] border border-white/20 text-xs font-semibold text-white hover:bg-white/[0.14] transition-colors"
              >
                Planning Helpers
              </Link>
              <Link
                to="/glossary/"
                className="px-4 py-2.5 rounded-lg bg-white/[0.07] border border-white/20 text-xs font-semibold text-white hover:bg-white/[0.14] transition-colors"
              >
                Staffing Glossary
              </Link>
              <Link
                to="/compare/"
                className="px-4 py-2.5 rounded-lg bg-white/[0.07] border border-white/20 text-xs font-semibold text-white hover:bg-white/[0.14] transition-colors"
              >
                Compare Models
              </Link>
              <Link
                to="/contact/"
                className="px-5 py-2.5 rounded-lg btn-primary-gradient text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <span>Contact MIHORA</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
