import { Link } from 'react-router-dom';
import { Scale, Check, Minus, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { MaskTextReveal, Reveal } from '../components/MotionPrimitives';
import { playUiChime } from '../utils/audio';
import { VISUAL_ASSETS } from '../assets/visuals';

const COMPARISON_ROWS = [
  {
    criterion: 'What it is',
    dispatch:
      'A field engineer is dispatched onsite for a defined IT support requirement at your US site',
    permanent: 'A candidate is placed into a long-term role on your own team',
    contract: 'An engineer supports your team for an agreed assignment period',
  },
  {
    criterion: 'Best suited to',
    dispatch: 'Specific onsite tasks, site visits, and hands-on support needs as they arise',
    permanent: 'Ongoing roles where continuity and team membership matter most',
    contract: 'Defined projects, cover, or added capacity for a set period',
  },
  {
    criterion: 'How it starts',
    dispatch: 'You state the requirement, site location, and timing; availability in the area is checked',
    permanent: 'You share the role profile; suitable candidates are discussed with you',
    contract: 'You share the assignment scope, skills needed, and expected duration',
  },
  {
    criterion: 'Who directs the work',
    dispatch: 'Your team defines the task and site rules; the engineer works to your instructions onsite',
    permanent: 'You employ and manage the person as part of your team',
    contract: 'Day-to-day direction is agreed between you and MIHORA before the assignment starts',
  },
  {
    criterion: 'Commitment',
    dispatch: 'Per request — each dispatch is scoped and confirmed individually',
    permanent: 'Long-term, as a permanent member of your organization',
    contract: 'For the agreed assignment period, with any extension discussed in advance',
  },
  {
    criterion: 'What to prepare',
    dispatch: 'Site address area, access instructions, task details, and preferred timing',
    permanent: 'Role responsibilities, required experience, location, and hiring process',
    contract: 'Assignment goals, working pattern, location, and start and end expectations',
  },
];

export default function Compare() {
  return (
    <div className="flex flex-col w-full">
      <SEOHead
        title="Dispatch vs. Permanent vs. Contract Staffing | MIHORA.TECH"
        description="Compare MIHORA.TECH dispatch roles, permanent placement, and contract IT staffing to choose the right model for your US site or team."
        canonicalPath="/compare"
      />

      <section className="w-full bg-surface-container-lowest py-14 lg:py-20 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary font-semibold">
                  <Scale size={14} />
                  <span>Choosing an Engagement Model</span>
                </div>
              </Reveal>

              <MaskTextReveal delay={0.05}>
                <h1 className="font-headline font-extrabold text-4xl sm:text-5xl text-on-surface tracking-tight leading-[1.08]">
                  Dispatch, Permanent, or Contract: Which Fits Your Need?
                </h1>
              </MaskTextReveal>

              <Reveal delay={0.12}>
                <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                  MIHORA.TECH is a service-based B2B staffing and support provider. Tell us the IT
                  support requirement, and we can dispatch a related engineer available in the area
                  to your site, help you hire permanently, or discuss contract support. This page
                  compares the three models so you can choose with confidence.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-outline/25 shadow-lg">
                <img
                  src={VISUAL_ASSETS.fieldEngineeringEdge}
                  alt="Field engineer providing onsite IT support"
                  className="w-full h-full object-cover"
                />
                <div data-photo-overlay="true" className="contents">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 font-mono text-[11px] uppercase tracking-wider text-amber-400 font-bold">
                    Onsite Dispatch &middot; Permanent Roles &middot; IT Support
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Comparison Table */}
      <section className="w-full bg-surface py-14 lg:py-20 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <div className="overflow-x-auto rounded-2xl border border-outline/25 bg-surface-container-lowest shadow-sm">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="border-b border-outline/20 bg-surface-container-low">
                    <th className="p-5 font-mono text-xs uppercase tracking-wider text-on-surface-variant font-bold w-1/4">
                      Evaluation Dimension
                    </th>
                    <th className="p-5 font-headline text-base font-extrabold text-primary w-1/4 bg-primary/5">
                      Dispatch Roles
                    </th>
                    <th className="p-5 font-headline text-sm font-bold text-on-surface w-1/4">
                      Permanent Roles
                    </th>
                    <th className="p-5 font-headline text-sm font-bold text-on-surface w-1/4">
                      Contract Staffing
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline/15 text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.criterion} className="hover:bg-surface-container-low/50 transition-colors">
                      <td className="p-5 font-semibold text-on-surface align-top">{row.criterion}</td>
                      <td className="p-5 text-on-surface bg-primary/[0.03] align-top">
                        <div className="flex items-start gap-2">
                          <Check size={16} className="text-primary mt-0.5 shrink-0" />
                          <span className="font-medium leading-relaxed">{row.dispatch}</span>
                        </div>
                      </td>
                      <td className="p-5 text-on-surface-variant align-top">
                        <div className="flex items-start gap-2">
                          <Minus size={15} className="text-outline mt-0.5 shrink-0" />
                          <span className="leading-relaxed">{row.permanent}</span>
                        </div>
                      </td>
                      <td className="p-5 text-on-surface-variant align-top">
                        <div className="flex items-start gap-2">
                          <Minus size={15} className="text-outline mt-0.5 shrink-0" />
                          <span className="leading-relaxed">{row.contract}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* When each model fits */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <Reveal>
              <div className="surface-card rounded-2xl p-7 space-y-3 h-full">
                <div className="font-mono text-xs font-bold uppercase text-primary">
                  Best Fit · Dispatch Roles
                </div>
                <h2 className="font-headline text-xl font-bold text-on-surface">
                  When You Need Hands Onsite for a Defined Requirement
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  State the IT support requirement, the site location, and the timing you need.
                  MIHORA checks for a related engineer available in the area and confirms the
                  arrangement with you before anyone travels. Email{' '}
                  <a href="mailto:dispatch@mihora.tech" className="text-primary font-semibold hover:underline">
                    dispatch@mihora.tech
                  </a>{' '}
                  to start a request.
                </p>
                <Link
                  to="/tools/"
                  onClick={() => playUiChime('click')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline pt-1"
                >
                  <span>Prepare Your Dispatch Request</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="surface-card rounded-2xl p-7 space-y-3 h-full">
                <div className="font-mono text-xs font-bold uppercase text-secondary">
                  Best Fit · Permanent &amp; Contract
                </div>
                <h2 className="font-headline text-xl font-bold text-on-surface">
                  Building a Team, or Adding Capacity for a Period?
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  For a long-term hire, permanent placement puts the person on your own team. For a
                  defined assignment, contract staffing adds support for an agreed period. Share
                  the role profile with{' '}
                  <a href="mailto:hr@mihora.tech" className="text-primary font-semibold hover:underline">
                    hr@mihora.tech
                  </a>{' '}
                  and we will discuss suitable next steps.
                </p>
                <Link
                  to="/services/"
                  onClick={() => playUiChime('click')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline pt-1"
                >
                  <span>Explore Staffing Services</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
