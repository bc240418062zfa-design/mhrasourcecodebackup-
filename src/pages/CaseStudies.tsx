import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { Reveal, AnimatedCounter, MaskTextReveal, Tilt3DFrame } from '../components/MotionPrimitives';
import { VISUAL_ASSETS } from '../assets/visuals';

/*
 * Illustrative scenarios only. These are worked examples of how a request
 * would be handled — not client engagements, and no outcomes are claimed.
 */
const ILLUSTRATIVE_SCENARIOS = [
  {
    sector: 'Illustrative Scenario · Dispatch',
    title: 'A Site Needs Hands-On IT Support for a Planned Change',
    summary:
      'A business states its requirement: onsite help at a US site for a planned equipment change, with a preferred date and a named site contact. MIHORA checks for a related engineer available in the area and confirms the arrangement before the visit.',
    points: [
      'Requirement, site area, and timing stated upfront by the client',
      'Engineer availability in the area checked before anything is confirmed',
      'Site access instructions and task scope agreed in advance',
    ],
    serviceLink: '/services/',
    serviceLabel: 'Dispatch Roles',
  },
  {
    sector: 'Illustrative Scenario · Dispatch',
    title: 'Several Sites Each Need a Local Engineer Visit',
    summary:
      'A company with more than one US location needs similar onsite support tasks completed at each site. Each location is treated as its own request, so the engineer, timing, and access details are confirmed site by site.',
    points: [
      'One request per site, with its own location and contact',
      'Task checklist shared ahead of each visit',
      'Completion notes returned to the client contact after each visit',
    ],
    serviceLink: '/tools/',
    serviceLabel: 'Request Planner',
  },
  {
    sector: 'Illustrative Scenario · Permanent Roles',
    title: 'A Growing Team Wants a Permanent IT Support Hire',
    summary:
      'Instead of repeated site visits, a business decides it needs a permanent member of its own team. The role profile — responsibilities, experience, and location — is shared with MIHORA so suitable candidates can be discussed.',
    points: [
      'Role profile agreed before candidates are discussed',
      'Interviews and selection led by the hiring business',
      'Placement terms confirmed in writing before the start date',
    ],
    serviceLink: '/compare/',
    serviceLabel: 'Model Comparison',
  },
];

const ADDITIONAL_SCENARIOS = [
  {
    sector: 'Illustrative Scenario · IT Support',
    title: 'Day-to-Day Support Requests With an Onsite Element',
    summary:
      'A client raises an IT support requirement that cannot be resolved remotely and needs someone physically at the site. The requirement is scoped first, then a related engineer available in the area is dispatched onsite.',
    outcomes: [
      'Remote triage details shared so the visit is well prepared',
      'Onsite tasks and site rules agreed before travel',
      'Findings and next steps reported back to the client contact',
    ],
    serviceLink: '/services/',
    serviceLabel: 'IT Support',
  },
  {
    sector: 'Illustrative Scenario · Contract Staffing',
    title: 'Extra Engineering Capacity for a Defined Assignment',
    summary:
      'A team needs additional IT support capacity for a set period, such as a rollout or a busy season. The assignment scope, working pattern, and duration are agreed upfront, with any extension discussed in advance.',
    outcomes: [
      'Assignment scope and duration agreed before the start',
      'Working pattern and location confirmed with the client',
      'Extensions or changes discussed rather than assumed',
    ],
    serviceLink: '/compare/',
    serviceLabel: 'Contract Staffing',
  },
];

export default function CaseStudies() {
  return (
    <div className="flex flex-col w-full">
      <SEOHead
        title="Illustrative Staffing Scenarios | MIHORA.TECH"
        description="Worked examples showing how MIHORA.TECH dispatch, permanent placement, and IT support requests are handled. Illustrative scenarios only — no client names or claimed results."
        canonicalPath="/case-studies"
      />

      {/* Header */}
      <section className="w-full obsidian-band obsidian-grid border-b border-white/10 py-14 lg:py-22 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <Breadcrumbs items={[{ label: 'Illustrative Scenarios' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <Reveal>
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-amber-400 font-semibold">
                  Illustrative Scenarios — Not Client Engagements
                </div>
              </Reveal>
              <MaskTextReveal delay={0.05}>
                <h1 className="font-headline font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
                  How Dispatch, Permanent, and IT Support Requests Work in Practice
                </h1>
              </MaskTextReveal>
              <Reveal delay={0.1}>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  These worked examples show how a request moves from a stated requirement to a
                  confirmed arrangement. They are illustrative only: they do not describe named
                  clients, and they claim no measured results.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Tilt3DFrame maxTilt={4}>
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/40 shadow-2xl">
                  <img
                    src={VISUAL_ASSETS.fieldEngineeringEdge}
                    alt="Field engineer providing onsite IT support at a client site"
                    className="w-full aspect-[16/10] object-cover"
                  />
                </div>
              </Tilt3DFrame>
            </div>
          </div>

          {/* Summary Hairline Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15 border border-white/15 bg-black/35 rounded-xl overflow-hidden">
            <div className="p-5 space-y-1">
              <div className="text-xs font-mono uppercase text-slate-400">Dispatch Employees</div>
              <div className="font-headline text-2xl sm:text-3xl font-extrabold text-white">
                <AnimatedCounter target={180} />
              </div>
            </div>
            <div className="p-5 space-y-1">
              <div className="text-xs font-mono uppercase text-slate-400">Engagement Routes</div>
              <div className="font-headline text-2xl sm:text-3xl font-extrabold text-white">
                <AnimatedCounter target={3} />
              </div>
            </div>
            <div className="p-5 space-y-1">
              <div className="text-xs font-mono uppercase text-slate-400">Service Area</div>
              <div className="font-headline text-2xl sm:text-3xl font-extrabold text-amber-400">
                United States
              </div>
            </div>
            <div className="p-5 space-y-1">
              <div className="text-xs font-mono uppercase text-slate-400">Start a Request</div>
              <div className="font-headline text-lg sm:text-xl font-extrabold text-emerald-400 break-all">
                dispatch@mihora.tech
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Illustrative Scenarios */}
      <section className="w-full bg-surface py-16 px-4 sm:px-6 lg:px-8 border-b border-outline/20">
        <div className="max-w-7xl mx-auto space-y-8">
          <Reveal>
            <div className="space-y-2 max-w-3xl">
              <div className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                Worked Examples
              </div>
              <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface">
                From Stated Requirement to Confirmed Arrangement
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Each scenario below is an illustration of process, written to help you prepare a
                request. Availability of an engineer in a given area is always checked and
                confirmed for the specific request.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ILLUSTRATIVE_SCENARIOS.map((scenario) => (
              <div
                key={scenario.title}
                className="p-7 rounded-2xl bg-surface-container-lowest border border-outline/25 space-y-5 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                    {scenario.sector}
                  </div>
                  <h3 className="font-headline text-xl font-bold text-on-surface">{scenario.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{scenario.summary}</p>
                  <div className="space-y-2 pt-2">
                    {scenario.points.map((point) => (
                      <div key={point} className="flex items-start gap-2.5 text-sm text-on-surface">
                        <CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-outline/15">
                  <Link
                    to={scenario.serviceLink}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    <span>Explore {scenario.serviceLabel}</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Illustrative Scenarios */}
      <section className="w-full bg-surface-container-low py-16 px-4 sm:px-6 lg:px-8 border-b border-outline/20">
        <div className="max-w-7xl mx-auto space-y-8">
          <Reveal>
            <div className="space-y-2 max-w-3xl">
              <div className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                More Worked Examples
              </div>
              <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface">
                IT Support and Contract Staffing Scenarios
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ADDITIONAL_SCENARIOS.map((dep) => (
              <div
                key={dep.title}
                className="p-7 rounded-2xl bg-surface-container-lowest border border-outline/25 space-y-5 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                    {dep.sector}
                  </div>
                  <h3 className="font-headline text-xl font-bold text-on-surface">{dep.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{dep.summary}</p>
                  <div className="space-y-2 pt-2">
                    {dep.outcomes.map((o) => (
                      <div key={o} className="flex items-start gap-2.5 text-sm text-on-surface">
                        <CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" />
                        <span>{o}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-outline/15 flex items-center justify-between">
                  <Link
                    to={dep.serviceLink}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    <span>Explore {dep.serviceLabel}</span>
                    <ArrowRight size={13} />
                  </Link>
                  <Link to="/faq/" className="text-xs text-on-surface-variant hover:text-on-surface">
                    Common questions →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion CTA */}
      <section className="w-full bg-surface py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto p-8 sm:p-10 rounded-2xl obsidian-band obsidian-grid border border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-amber-400 font-semibold">
              <ShieldCheck size={14} />
              <span>Start With Your Requirement</span>
            </div>
            <h2 className="font-headline text-2xl font-extrabold text-white">
              Have an IT Support Requirement at a US Site?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Tell us what you need, where the site is, and when. We will check for a related
              engineer available in the area and confirm next steps with you. Email{' '}
              <a href="mailto:dispatch@mihora.tech" className="text-amber-400 font-semibold hover:underline">
                dispatch@mihora.tech
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/tools/"
              className="px-5 py-2.5 bg-white/[0.06] border border-white/20 hover:bg-white/[0.12] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5"
            >
              <Layers size={14} />
              <span>Request Planner</span>
            </Link>
            <Link
              to="/contact/"
              className="px-5 py-2.5 btn-primary-gradient text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5"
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
