import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import {
  Calculator,
  ClipboardCheck,
  Users,
  MapPin,
  ArrowRight,
  Copy,
  Check,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { MaskTextReveal, Reveal } from '../components/MotionPrimitives';
import { playUiChime } from '../utils/audio';
import { VISUAL_ASSETS } from '../assets/visuals';

const READINESS_ITEMS = [
  { id: 'task', label: 'Task described in practical terms' },
  { id: 'site', label: 'Site city and state known' },
  { id: 'timing', label: 'Preferred date and time window chosen' },
  { id: 'contact', label: 'Named site contact identified' },
  { id: 'access', label: 'Access and check-in instructions ready' },
  { id: 'equipment', label: 'Equipment involved noted' },
  { id: 'rules', label: 'Site rules or safety notes gathered' },
  { id: 'outcome', label: 'Desired outcome defined' },
];

const NEED_TYPES = [
  { id: 'onsite-task', label: 'Onsite task or visit' },
  { id: 'long-term', label: 'Long-term team member' },
  { id: 'defined-period', label: 'Help for a defined period' },
] as const;

type NeedType = (typeof NEED_TYPES)[number]['id'];

const SCHEMA_TOOLS = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'MIHORA Dispatch and Staffing Planning Helpers',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'All',
  url: 'https://mihora.tech/tools/',
  description:
    'Planning helpers for MIHORA.TECH dispatch and staffing requests: a dispatch request readiness checklist, a role matcher, and a multi-site request planner.',
  author: {
    '@id': 'https://mihora.tech/#organization',
  },
};

export default function Tools() {
  const [activeTool, setActiveTool] = useState<'readiness' | 'matcher' | 'planner'>('readiness');
  const [copiedSpec, setCopiedSpec] = useState(false);

  // 1. Dispatch request readiness checklist state
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({
    task: true,
    site: true,
  });

  // 2. Role matcher state
  const [needType, setNeedType] = useState<NeedType>('onsite-task');
  const [durationWeeks, setDurationWeeks] = useState<number>(2);
  const [siteCount, setSiteCount] = useState<number>(1);

  // 3. Multi-site request planner state
  const [plannerSites, setPlannerSites] = useState<number>(3);
  const [visitsPerSite, setVisitsPerSite] = useState<number>(1);
  const [hoursPerVisit, setHoursPerVisit] = useState<number>(4);

  const readiness = useMemo(() => {
    const done = READINESS_ITEMS.filter((item) => checkedItems[item.id]);
    const missing = READINESS_ITEMS.filter((item) => !checkedItems[item.id]);
    return { doneCount: done.length, total: READINESS_ITEMS.length, missing };
  }, [checkedItems]);

  const matcher = useMemo(() => {
    if (needType === 'long-term') {
      return {
        model: 'Permanent Roles',
        email: 'hr@mihora.tech',
        reason:
          'An ongoing role on your own team points to permanent placement. Share the role profile so suitable candidates can be discussed.',
      };
    }
    if (needType === 'defined-period' && durationWeeks >= 4) {
      return {
        model: 'Contract Staffing',
        email: 'hr@mihora.tech',
        reason:
          'Added capacity over a defined period points to contract staffing. Agree the assignment scope, working pattern, and duration upfront.',
      };
    }
    return {
      model: 'Dispatch Roles',
      email: 'dispatch@mihora.tech',
      reason:
        'A defined onsite requirement points to field engineer dispatch. State the task, site area, and timing so availability in the area can be checked.',
    };
  }, [needType, durationWeeks]);

  const planner = useMemo(() => {
    const totalVisits = plannerSites * visitsPerSite;
    const totalHours = totalVisits * hoursPerVisit;
    return { totalVisits, totalHours };
  }, [plannerSites, visitsPerSite, hoursPerVisit]);

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
    playUiChime('click');
  };

  const handleCopySummary = () => {
    let summary = '';
    if (activeTool === 'readiness') {
      summary = `MIHORA Dispatch Request Readiness | Prepared: ${readiness.doneCount}/${readiness.total} items${
        readiness.missing.length
          ? ` | Still to prepare: ${readiness.missing.map((item) => item.label).join('; ')}`
          : ' | Ready to send to dispatch@mihora.tech'
      } (https://mihora.tech/tools/)`;
    } else if (activeTool === 'matcher') {
      summary = `MIHORA Role Matcher | Suggested route to discuss: ${matcher.model} | Contact: ${matcher.email} | Indicative duration: ${durationWeeks} week(s), ${siteCount} site(s). Suggestion only — final model is agreed for the specific requirement. (https://mihora.tech/tools/)`;
    } else {
      summary = `MIHORA Multi-Site Request Plan | Sites: ${plannerSites} | Visits per site: ${visitsPerSite} | Hours per visit: ${hoursPerVisit} | Total planned visits: ${planner.totalVisits} | Total planned onsite hours: ${planner.totalHours}. Planning arithmetic only — availability is checked per site. (https://mihora.tech/tools/)`;
    }
    navigator.clipboard.writeText(summary);
    setCopiedSpec(true);
    playUiChime('success');
    setTimeout(() => setCopiedSpec(false), 2200);
  };

  return (
    <div className="flex flex-col w-full">
      <SEOHead
        title="Dispatch & Staffing Planning Helpers | MIHORA.TECH"
        description="Prepare a MIHORA.TECH dispatch or staffing request with a readiness checklist, role matcher, and multi-site request planner. Guidance only — availability is confirmed per request."
        canonicalPath="/tools"
        schemaData={SCHEMA_TOOLS}
      />

      {/* Header */}
      <section className="w-full bg-surface-container-lowest py-14 lg:py-20 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <Reveal>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary font-semibold">
                  <Calculator size={14} />
                  <span>Request Planning Helpers</span>
                </div>
              </Reveal>

              <MaskTextReveal delay={0.05}>
                <h1 className="font-headline font-extrabold text-4xl sm:text-5xl text-on-surface tracking-tight leading-[1.08]">
                  Prepare Your Dispatch or Staffing Request
                </h1>
              </MaskTextReveal>

              <Reveal delay={0.12}>
                <p className="text-base sm:text-lg text-on-surface-variant max-w-3xl leading-relaxed">
                  Three simple helpers to prepare a clear requirement: check your dispatch request
                  readiness, match your need to an engagement model, and plan requests across
                  several sites. Outputs are guidance for your inquiry — availability and terms
                  are always confirmed for the specific request.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-4">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-outline/25 shadow-lg">
                <img
                  src={VISUAL_ASSETS.fieldEngineeringEdge}
                  alt="Field engineer providing onsite IT support"
                  className="w-full h-full object-cover"
                />
                <div data-photo-overlay="true" className="contents">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3.5 font-mono text-[11px] uppercase tracking-wider text-amber-400 font-bold">
                    Dispatch · Permanent · IT Support
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Tool Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {[
              { id: 'readiness', label: '01 · Dispatch Readiness Checklist', icon: ClipboardCheck },
              { id: 'matcher', label: '02 · Role Matcher', icon: Users },
              { id: 'planner', label: '03 · Multi-Site Request Planner', icon: MapPin },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTool === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTool(tab.id as typeof activeTool);
                    playUiChime('click');
                  }}
                  className={clsx(
                    'p-4 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer font-headline font-bold text-sm',
                    active
                      ? 'bg-primary text-white border-primary shadow-md'
                      : 'bg-surface-container-low hover:bg-surface-container border-outline/25 text-on-surface'
                  )}
                >
                  <Icon size={18} className={active ? 'text-white' : 'text-primary'} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Helper Workspace */}
      <section className="w-full bg-surface py-14 lg:py-20 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Inputs */}
            <div className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8 space-y-6">
              {activeTool === 'readiness' && (
                <>
                  <div className="space-y-1">
                    <div className="font-mono text-xs text-primary font-bold uppercase">
                      Before You Email dispatch@mihora.tech
                    </div>
                    <h2 className="font-headline text-2xl font-bold text-on-surface">
                      Dispatch Request Readiness Checklist
                    </h2>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Tick what you already have ready. A complete requirement helps availability
                      be checked and the right engineer matched.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {READINESS_ITEMS.map((item) => {
                      const checked = !!checkedItems[item.id];
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-pressed={checked}
                          className={clsx(
                            'p-3 rounded-lg border font-mono text-xs font-semibold text-left transition-all cursor-pointer flex items-start gap-2',
                            checked
                              ? 'bg-primary text-white border-primary'
                              : 'bg-surface-container-low border-outline/20 text-on-surface hover:border-primary/40'
                          )}
                        >
                          {checked ? <Check size={14} className="mt-0.5 shrink-0" /> : <span className="mt-0.5 shrink-0 w-[14px]" />}
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {activeTool === 'matcher' && (
                <>
                  <div className="space-y-1">
                    <div className="font-mono text-xs text-primary font-bold uppercase">
                      Dispatch, Permanent, or Contract?
                    </div>
                    <h2 className="font-headline text-2xl font-bold text-on-surface">
                      Role Matcher
                    </h2>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Describe the shape of your need and get a suggested route to discuss. The
                      final model is always agreed for the specific requirement.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="font-mono text-xs font-semibold text-on-surface-variant uppercase">
                      What best describes your need?
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {NEED_TYPES.map((need) => (
                        <button
                          key={need.id}
                          type="button"
                          onClick={() => {
                            setNeedType(need.id);
                            playUiChime('click');
                          }}
                          className={clsx(
                            'py-2.5 px-3 rounded-lg border font-mono text-xs font-bold cursor-pointer transition-all',
                            needType === need.id
                              ? 'bg-primary text-white border-primary'
                              : 'bg-surface-container-low border-outline/20 text-on-surface'
                          )}
                        >
                          {need.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-on-surface-variant font-semibold">
                          INDICATIVE DURATION (WEEKS)
                        </span>
                        <span className="text-primary font-bold tabular-nums">{durationWeeks} week(s)</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={52}
                        value={durationWeeks}
                        onChange={(e) => setDurationWeeks(Number(e.target.value))}
                        className="w-full accent-primary cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-on-surface-variant font-semibold">NUMBER OF SITES</span>
                        <span className="text-primary font-bold tabular-nums">{siteCount} site(s)</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={20}
                        value={siteCount}
                        onChange={(e) => setSiteCount(Number(e.target.value))}
                        className="w-full accent-primary cursor-pointer"
                      />
                    </div>
                  </div>
                </>
              )}

              {activeTool === 'planner' && (
                <>
                  <div className="space-y-1">
                    <div className="font-mono text-xs text-primary font-bold uppercase">
                      Plan Requests Site by Site
                    </div>
                    <h2 className="font-headline text-2xl font-bold text-on-surface">
                      Multi-Site Request Planner
                    </h2>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Estimate the total visits and onsite hours across your sites so each request
                      can be prepared with its own location, contact, and timing.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-on-surface-variant font-semibold">NUMBER OF SITES</span>
                        <span className="text-primary font-bold tabular-nums">{plannerSites} site(s)</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={50}
                        value={plannerSites}
                        onChange={(e) => setPlannerSites(Number(e.target.value))}
                        className="w-full accent-primary cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-on-surface-variant font-semibold">VISITS PER SITE</span>
                        <span className="text-primary font-bold tabular-nums">
                          {visitsPerSite} visit(s)
                        </span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={10}
                        value={visitsPerSite}
                        onChange={(e) => setVisitsPerSite(Number(e.target.value))}
                        className="w-full accent-primary cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-on-surface-variant font-semibold">
                          PLANNED HOURS PER VISIT
                        </span>
                        <span className="text-primary font-bold tabular-nums">
                          {hoursPerVisit} hour(s)
                        </span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={12}
                        value={hoursPerVisit}
                        onChange={(e) => setHoursPerVisit(Number(e.target.value))}
                        className="w-full accent-primary cursor-pointer"
                      />
                    </div>
                  </div>

                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    This is planning arithmetic from your own inputs only. Engineer availability
                    is checked separately for each site and timing before any visit is confirmed.
                  </p>
                </>
              )}
            </div>

            {/* Output Panel */}
            <div className="lg:col-span-5 surface-card rounded-2xl p-6 sm:p-8 border-primary/30 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-outline/15">
                <span className="font-mono text-xs font-bold uppercase text-primary">
                  Your Planning Summary
                </span>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-primary hover:underline cursor-pointer"
                >
                  {copiedSpec ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedSpec ? 'Copied Summary' : 'Copy Summary'}</span>
                </button>
              </div>

              {activeTool === 'readiness' && (
                <div className="space-y-3 font-mono">
                  <div className="p-4 rounded-xl bg-surface-container-low border border-outline/15">
                    <div className="text-[10px] uppercase text-on-surface-variant">
                      Requirement Items Prepared
                    </div>
                    <div className="text-2xl font-extrabold text-primary mt-0.5 tabular-nums">
                      {readiness.doneCount} / {readiness.total}
                    </div>
                  </div>
                  {readiness.missing.length > 0 ? (
                    <div className="p-4 rounded-xl bg-surface-container-low border border-outline/15 space-y-2">
                      <div className="text-[10px] uppercase text-on-surface-variant">
                        Still to Prepare
                      </div>
                      <ul className="text-xs text-on-surface space-y-1.5 leading-relaxed">
                        {readiness.missing.map((item) => (
                          <li key={item.id}>· {item.label}</li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-xl bg-emerald-600/10 border border-emerald-600/25 text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                      Your requirement looks ready to send to dispatch@mihora.tech.
                    </div>
                  )}
                </div>
              )}

              {activeTool === 'matcher' && (
                <div className="space-y-3 font-mono">
                  <div className="p-4 rounded-xl bg-surface-container-low border border-outline/15">
                    <div className="text-[10px] uppercase text-on-surface-variant">
                      Suggested Route to Discuss
                    </div>
                    <div className="text-2xl font-extrabold text-primary mt-0.5">
                      {matcher.model}
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-surface-container-low border border-outline/15">
                    <div className="text-[10px] uppercase text-on-surface-variant">Why</div>
                    <p className="text-xs text-on-surface mt-1 leading-relaxed">{matcher.reason}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-surface-container-low border border-outline/15">
                    <div className="text-[10px] uppercase text-on-surface-variant">Contact</div>
                    <a
                      href={`mailto:${matcher.email}`}
                      className="text-sm font-extrabold text-primary hover:underline break-all"
                    >
                      {matcher.email}
                    </a>
                  </div>
                </div>
              )}

              {activeTool === 'planner' && (
                <div className="space-y-3 font-mono">
                  <div className="p-4 rounded-xl bg-surface-container-low border border-outline/15">
                    <div className="text-[10px] uppercase text-on-surface-variant">
                      Total Planned Visits
                    </div>
                    <div className="text-2xl font-extrabold text-primary mt-0.5 tabular-nums">
                      {planner.totalVisits}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline/15">
                      <div className="text-[10px] text-on-surface-variant">SITES</div>
                      <div className="text-sm font-bold text-on-surface mt-0.5 tabular-nums">
                        {plannerSites}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline/15">
                      <div className="text-[10px] text-on-surface-variant">PLANNED ONSITE HOURS</div>
                      <div className="text-sm font-bold text-on-surface mt-0.5 tabular-nums">
                        {planner.totalHours}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Prepare one request per site with its own location, contact, and timing.
                    Availability is checked per site before confirmation.
                  </p>
                </div>
              )}

              <Link
                to="/contact/"
                onClick={() => playUiChime('click')}
                className="w-full py-3.5 px-4 btn-primary-gradient rounded-xl font-semibold text-xs text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Send Your Requirement to MIHORA</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Resources Footer Band */}
      <section className="w-full bg-surface-container-lowest py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex flex-wrap gap-5">
            <Link to="/resources/" className="text-primary font-semibold hover:underline">
              Staffing Guides &amp; Reference Tables →
            </Link>
            <Link to="/docs/" className="text-primary font-semibold hover:underline">
              How Dispatch Works →
            </Link>
            <Link to="/compare/" className="text-primary font-semibold hover:underline">
              Compare Dispatch, Permanent &amp; Contract →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
