import { useState } from 'react';
import { Building2, CheckCircle2 } from 'lucide-react';
import { playUiChime } from '../utils/audio';
import { VISUAL_ASSETS } from '../assets/visuals';

interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  clientSector: string;
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  solution: string;
  architecture: string[];
  metrics: { label: string; value: string; desc: string }[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'scenario-dispatch-visit',
    tag: 'Illustrative Scenario · Dispatch Roles',
    title: 'A Site States a Desktop Support Requirement and an Engineer Attends Onsite',
    clientSector: 'Illustrative example — not a named client or measured result',
    image: VISUAL_ASSETS.fieldEngineeringEdge,
    imageAlt: 'Field engineer providing onsite desktop support',
    summary:
      'Example of how a dispatch engagement works: a business states an IT support requirement and site location, MIHORA checks for a related engineer available in the area, and the engineer attends onsite.',
    challenge:
      'In this illustrative scenario, several workstations at a site need hands-on attention and the internal team cannot be there in person. The requirement, location, and timing are stated up front so the right engineer can be matched.',
    solution:
      'MIHORA checks availability of a related desktop support engineer in the area, confirms the visit, and dispatches the engineer onsite to work through the stated issues with the site team.',
    architecture: [
      'Requirement stated: issue, site location, timing, and site access details',
      'Availability checked for a related engineer in the area',
      'Visit confirmed before dispatch — no blanket coverage promise',
      'Engineer attends onsite and works to the stated requirement',
    ],
    metrics: [
      { label: 'Engagement Type', value: 'Dispatch', desc: 'Engineer attends the client site' },
      { label: 'Matching Basis', value: 'Requirement-led', desc: 'Skills matched to the stated issue' },
      { label: 'Contact', value: 'dispatch@', desc: 'dispatch@mihora.tech' },
    ],
  },
  {
    id: 'scenario-permanent-role',
    tag: 'Illustrative Scenario · Permanent Roles',
    title: 'A Recurring Help-Desk Need Becomes a Permanent Role',
    clientSector: 'Illustrative example — not a named client or measured result',
    image: VISUAL_ASSETS.commandStudio,
    imageAlt: 'MIHORA coordinating permanent IT role placement',
    summary:
      'Example of permanent placement: when IT support demand is ongoing rather than a single visit, the requirement is set out as a long-term role and candidates are matched to it.',
    challenge:
      'In this illustrative scenario, help-desk demand has become a permanent workload. The duties, location, working pattern, and must-have skills are recorded before matching begins.',
    solution:
      'MIHORA matches engineers suited to permanent placement against the stated role and coordinates introductions. Dispatched cover can be discussed while the hire is arranged, subject to availability in the area.',
    architecture: [
      'Role stated: duties, location, working pattern, must-have skills',
      'Candidates matched to the role, not sent as a generic list',
      'Introductions coordinated between the business and candidates',
      'Interim dispatched cover discussed if needed while hiring',
    ],
    metrics: [
      { label: 'Engagement Type', value: 'Permanent', desc: 'Long-term role placement' },
      { label: 'Role Areas', value: 'IT Support', desc: 'Desktop, help-desk, network, field' },
      { label: 'Contact', value: 'hr@', desc: 'hr@mihora.tech' },
    ],
  },
  {
    id: 'scenario-project-staffing',
    tag: 'Illustrative Scenario · IT Support',
    title: 'Project Staffing for a Workstation Refresh Across Stated Sites',
    clientSector: 'Illustrative example — not a named client or measured result',
    image: VISUAL_ASSETS.fieldEngineeringEdge,
    imageAlt: 'Engineer supporting a workstation refresh onsite',
    summary:
      'Example of project staffing: engineers matched to a defined project and sites for the period stated, such as a workstation refresh, office move support, or busy-period help-desk cover.',
    challenge:
      'In this illustrative scenario, a refresh project creates more onsite support work than the permanent team can absorb at the stated sites and dates.',
    solution:
      'The project, sites, skills, and period are stated, availability is checked per location, and engineers are staffed to the project. If the need continues, permanent placement can be discussed.',
    architecture: [
      'Project stated: scope, sites, skills, and period',
      'Availability checked and confirmed per location',
      'Engineers staffed to the project for the stated period',
      'Permanent placement discussed if the need continues',
    ],
    metrics: [
      { label: 'Engagement Type', value: 'Project', desc: 'Staffing for a defined period' },
      { label: 'Setting', value: 'Onsite', desc: 'Matched per site location' },
      { label: 'Contact', value: 'support@', desc: 'support@mihora.tech' },
    ],
  },
];

export function CaseStudiesSection() {
  const [activeCaseId, setActiveCaseId] = useState<string>('scenario-dispatch-visit');
  const activeCase = CASE_STUDIES.find((c) => c.id === activeCaseId) || CASE_STUDIES[0];

  return (
    <section
      id="field-case-studies"
      className="w-full bg-surface-container-low px-4 sm:px-6 lg:px-8 py-16 border-b border-outline/20"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline/20 pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              <Building2 size={14} />
              <span>Illustrative Engagement Scenarios</span>
            </div>
            <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
              How Dispatch, Permanent &amp; Project Engagements Work
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant max-w-3xl">
              Illustrative examples of the engagement process. These scenarios explain how MIHORA works — they are not named clients, testimonials, or measured results.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CASE_STUDIES.map((c) => {
            const isSelected = activeCaseId === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  playUiChime('click');
                  setActiveCaseId(c.id);
                }}
                className={`p-5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                  isSelected
                    ? 'bg-surface-container-lowest border-primary shadow-md'
                    : 'bg-surface-container-lowest/60 border-outline/20 hover:border-outline/40'
                }`}
              >
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold block">
                    {c.tag}
                  </span>
                  <div className="font-headline text-sm font-bold text-on-surface leading-snug">
                    {c.title}
                  </div>
                </div>
                <div className="font-mono text-[11px] text-on-surface-variant pt-2 border-t border-outline/15">
                  {c.clientSector}
                </div>
              </button>
            );
          })}
        </div>

        <div className="p-6 sm:p-8 bg-surface-container-lowest rounded-2xl border border-outline/25 space-y-6 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-b border-outline/15 pb-6">
            <div className="lg:col-span-7 space-y-2">
              <div className="font-mono text-xs uppercase tracking-widest text-primary font-semibold">
                {activeCase.tag}
              </div>
              <h3 className="font-headline text-xl sm:text-2xl text-on-surface font-extrabold">
                {activeCase.title}
              </h3>
              <p className="font-mono text-xs text-on-surface-variant font-medium">
                {activeCase.clientSector}
              </p>
              <p className="text-sm sm:text-base text-on-surface-variant pt-1 leading-relaxed">
                {activeCase.summary}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-outline/20 shadow-md">
                <img
                  src={activeCase.image}
                  alt={activeCase.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div data-photo-overlay="true" className="contents">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-3.5 right-3.5 font-mono text-[11px] text-amber-400 font-semibold truncate">
                    {activeCase.tag}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-on-surface-variant">
            <div className="p-5 bg-surface-container-low rounded-xl border border-outline/20 space-y-2">
              <div className="font-mono text-xs text-amber-600 dark:text-amber-400 font-bold uppercase tracking-wider">
                The Stated Requirement
              </div>
              <p className="leading-relaxed">{activeCase.challenge}</p>
            </div>

            <div className="p-5 bg-surface-container-low rounded-xl border border-outline/20 space-y-2">
              <div className="font-mono text-xs text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider">
                How MIHORA Handles It
              </div>
              <p className="leading-relaxed">{activeCase.solution}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="font-mono text-xs text-on-surface-variant font-bold uppercase tracking-wider">
              How the Engagement Is Structured
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeCase.architecture.map((arch) => (
                <div
                  key={arch}
                  className="p-3.5 bg-surface-container rounded-xl border border-outline/20 font-mono text-xs text-on-surface flex items-start gap-2.5"
                >
                  <CheckCircle2 size={15} className="text-primary mt-0.5 shrink-0" />
                  <span>{arch}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-outline/15 space-y-3">
            <div className="font-mono text-xs text-on-surface-variant font-bold uppercase tracking-wider">
              Engagement at a Glance
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {activeCase.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-4 bg-surface-container-low rounded-xl border border-outline/20 text-center space-y-1"
                >
                  <div className="font-mono text-[11px] text-on-surface-variant uppercase font-semibold">
                    {m.label}
                  </div>
                  <div className="font-headline text-2xl font-extrabold text-primary tabular-nums">
                    {m.value}
                  </div>
                  <div className="text-xs text-on-surface-variant">{m.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
