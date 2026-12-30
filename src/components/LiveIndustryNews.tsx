import React, { useState } from 'react';
import {
  Globe, RefreshCw, ShieldCheck,
  Filter, ChevronRight
} from 'lucide-react';
import { playUiChime } from '../utils/audio';

export interface IndustryDispatch {
  id: string;
  title: string;
  source: string;
  category: string;
  publishedDate: string;
  summary: string;
  keyFinding?: string;
  relevance?: string;
  url: string;
}

/**
 * Topic guides on IT staffing and support. These are MIHORA guidance topics,
 * not live news: no dates, sources, or results are invented, and nothing is
 * fetched or presented as a real-time feed.
 */
const TOPIC_GUIDES: IndustryDispatch[] = [
  {
    id: 'topic-dispatch-requirement',
    title: 'What to Include in a Field Engineer Dispatch Requirement',
    source: 'MIHORA topic guide',
    category: 'DISPATCH ROLES',
    publishedDate: 'Topic guide',
    summary:
      'A clear requirement helps match the right engineer: the IT issue or task, site location, timing, site access details, and who the engineer should report to onsite.',
    keyFinding: 'Requirement + location + timing + site access',
    relevance: 'Send dispatch requirements to dispatch@mihora.tech.',
    url: '/services/field-engineering/',
  },
  {
    id: 'topic-break-fix-smart-hands',
    title: 'Break-Fix Visits and Smart-Hands Tasks, Explained',
    source: 'MIHORA topic guide',
    category: 'DISPATCH ROLES',
    publishedDate: 'Topic guide',
    summary:
      'Break-fix means an engineer attends site to work on a reported issue. Smart-hands means physical tasks at the site carried out under your team\u2019s direction, such as checking, swapping, and reconnecting equipment.',
    keyFinding: 'Hands-on work that needs a person at the site',
    relevance: 'Availability of a related engineer in the area is confirmed per request.',
    url: '/services/field-engineering/',
  },
  {
    id: 'topic-permanent-vs-dispatch',
    title: 'Dispatch Visit or Permanent Role: Which Fits the Need?',
    source: 'MIHORA topic guide',
    category: 'PERMANENT ROLES',
    publishedDate: 'Topic guide',
    summary:
      'A single issue or short cover period usually fits dispatch. Ongoing desktop, help-desk, network support, or field engineering workload usually fits a permanent role.',
    keyFinding: 'One-off need: dispatch. Ongoing workload: permanent.',
    relevance: 'Permanent role enquiries go to hr@mihora.tech.',
    url: '/services/digital-engineering/',
  },
  {
    id: 'topic-permanent-role-brief',
    title: 'Writing a Permanent IT Role Brief That Matches Well',
    source: 'MIHORA topic guide',
    category: 'PERMANENT ROLES',
    publishedDate: 'Topic guide',
    summary:
      'State the duties, location, working pattern, and must-have skills for the role. Matching starts from that brief, not from a job title alone.',
    keyFinding: 'Duties + location + pattern + must-have skills',
    relevance: 'Dispatched cover can be discussed while a permanent hire is arranged.',
    url: '/services/digital-engineering/',
  },
  {
    id: 'topic-help-desk-cover',
    title: 'Planning Help-Desk and Desktop Support Cover',
    source: 'MIHORA topic guide',
    category: 'IT SUPPORT',
    publishedDate: 'Topic guide',
    summary:
      'Busy periods, new-starter setup, and office changes create desktop and help-desk demand. State the sites, dates, and type of end-user support needed so engineers can be matched.',
    keyFinding: 'Sites + dates + end-user support type',
    relevance: 'IT support enquiries go to support@mihora.tech.',
    url: '/services/automation-intelligence/',
  },
  {
    id: 'topic-network-site-tasks',
    title: 'Onsite Network Support: Tasks That Need Hands at the Site',
    source: 'MIHORA topic guide',
    category: 'IT SUPPORT',
    publishedDate: 'Topic guide',
    summary:
      'Connectivity checks, port and patching tasks, and equipment swaps often need someone physically present. A dispatched network support engineer can carry out the stated task under your direction.',
    keyFinding: 'State the exact site task when you request dispatch',
    relevance: 'No blanket coverage is claimed; availability is confirmed per request.',
    url: '/services/physical-infrastructure/',
  },
  {
    id: 'topic-project-staffing',
    title: 'Project Staffing for Rollouts, Refreshes, and Office Moves',
    source: 'MIHORA topic guide',
    category: 'IT SUPPORT',
    publishedDate: 'Topic guide',
    summary:
      'Projects create support work a permanent team cannot always absorb. State the project, sites, skills, and period, and engineers are matched for the duration.',
    keyFinding: 'Project + sites + skills + period',
    relevance: 'If the need continues, permanent placement can be discussed.',
    url: '/services/managed-sre/',
  },
  {
    id: 'topic-availability',
    title: 'How Engineer Availability Is Confirmed',
    source: 'MIHORA topic guide',
    category: 'HIRING PROCESS',
    publishedDate: 'Topic guide',
    summary:
      'MIHORA does not promise blanket coverage or response times in advance. For each requirement, availability of a related engineer in the area is checked and confirmed before anything is agreed.',
    keyFinding: 'Confirmed per request, before dispatch',
    relevance: 'MIHORA has a ready network of vetted dispatch engineers.',
    url: '/how-it-works/',
  },
  {
    id: 'topic-site-access',
    title: 'Preparing Site Access for an Engineer Visit',
    source: 'MIHORA topic guide',
    category: 'HIRING PROCESS',
    publishedDate: 'Topic guide',
    summary:
      'Agree site access and confidentiality expectations as part of the requirement before the engineer attends, and share only the access details needed for the task.',
    keyFinding: 'Access scope agreed before the visit',
    relevance: 'Include site access details in the dispatch requirement.',
    url: '/security/',
  },
];

export function LiveIndustryNews() {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const categories = [
    'ALL',
    'DISPATCH ROLES',
    'PERMANENT ROLES',
    'IT SUPPORT',
    'HIRING PROCESS'
  ];

  const filteredDispatches = activeCategory === 'ALL'
    ? TOPIC_GUIDES
    : TOPIC_GUIDES.filter(d => d.category.toUpperCase().includes(activeCategory) || activeCategory.includes(d.category.toUpperCase()));

  const resetFilter = () => {
    playUiChime('click');
    setActiveCategory('ALL');
  };

  return (
    <section id="live-industry-dispatches" className="w-full bg-surface-container-low px-margin-mobile lg:px-margin py-space-xl scroll-mt-28 border-b border-outline/20">
      <div className="max-w-7xl mx-auto space-y-space-md">

        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm pb-space-xs border-b border-outline/20">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-widest">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>IT Staffing &amp; Support Topic Guides</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg font-extrabold uppercase tracking-wide text-on-surface">
              Dispatch, Permanent Roles &amp; IT Support Topics
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl leading-relaxed">
              Practical guidance on stating a dispatch requirement, planning permanent IT roles, and preparing onsite IT support. These are MIHORA topic guides, not a live news feed.
            </p>
          </div>

          {/* Filter Reset */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              id="btn-refresh-industry-news"
              onClick={resetFilter}
              className="inline-flex items-center gap-2 px-4 py-2 bg-surface-container-highest hover:bg-surface-container hover:border-primary/50 text-on-surface border border-outline/30 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer active:scale-95 shadow-sm"
              title="Show all topic guides"
            >
              <RefreshCw size={14} className="text-primary" />
              <span>SHOW ALL TOPICS</span>
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <Filter size={14} className="text-outline mr-1 shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                playUiChime('click');
                setActiveCategory(cat);
              }}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold uppercase transition-all shrink-0 cursor-pointer ${
                activeCategory === cat
                  ? 'btn-primary-gradient text-on-primary shadow-sm'
                  : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant border border-outline/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Topic Guide Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
          {filteredDispatches.map((item, idx) => (
            <article
              key={item.id || idx}
              id={`industry-dispatch-${idx}`}
              className="bg-surface-container-lowest p-space-md rounded-2xl border border-outline/30 hover:border-primary/50 hover:shadow-xl transition-all flex flex-col justify-between group space-y-space-sm"
            >
              <div className="space-y-2.5">
                {/* Category & Guide Label */}
                <div className="flex items-center justify-between font-mono text-xs gap-2">
                  <span className="px-2 py-0.5 rounded bg-primary/10 text-primary font-bold tracking-wider">
                    {item.category}
                  </span>
                  <span className="text-outline text-[11px] font-semibold shrink-0">
                    {item.publishedDate}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-extrabold group-hover:text-primary transition-colors leading-snug">
                  {item.title}
                </h3>

                {/* Source Badge */}
                <div className="font-mono text-xs text-secondary font-bold flex items-center gap-1.5">
                  <ShieldCheck size={13} className="text-secondary" />
                  <span>{item.source.toUpperCase()}</span>
                </div>

                {/* Summary */}
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {item.summary}
                </p>

                {/* Key Point Box */}
                {item.keyFinding && (
                  <div className="p-2.5 bg-surface-container-low rounded-xl border border-outline/20 space-y-1">
                    <div className="font-mono text-[10px] text-primary uppercase font-bold tracking-wider">
                      Key Point
                    </div>
                    <div className="font-mono text-xs text-on-surface font-semibold">
                      {item.keyFinding}
                    </div>
                  </div>
                )}

                {/* Relevance */}
                {item.relevance && (
                  <div className="text-xs text-outline font-mono flex items-start gap-1.5 pt-1">
                    <ChevronRight size={13} className="text-primary mt-0.5 shrink-0" />
                    <span className="leading-snug">{item.relevance}</span>
                  </div>
                )}
              </div>

              {/* Footer Link */}
              <div className="pt-space-xs border-t border-outline/20 flex items-center justify-between">
                <span className="text-[11px] font-mono text-outline">
                  TOPIC GUIDE
                </span>

                <a
                  href={item.url}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-container hover:bg-primary hover:text-on-primary text-primary rounded-lg font-mono text-xs font-bold transition-all cursor-pointer active:scale-95 border border-outline/20"
                  aria-label={`Explore topic: ${item.title}`}
                >
                  <span>EXPLORE TOPIC</span>
                  <ChevronRight size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Contact Bar */}
        <div className="p-space-sm bg-surface-container rounded-xl border border-outline/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-xs font-mono text-xs text-outline">
          <div className="flex items-center gap-2">
            <Globe size={14} className="text-primary" />
            <span>State a requirement and MIHORA checks engineer availability in the area:</span>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <a href="mailto:dispatch@mihora.tech" className="hover:text-primary transition-colors underline decoration-outline/40 underline-offset-2">
              dispatch@mihora.tech
            </a>
            <a href="mailto:support@mihora.tech" className="hover:text-primary transition-colors underline decoration-outline/40 underline-offset-2">
              support@mihora.tech
            </a>
            <a href="mailto:hr@mihora.tech" className="hover:text-primary transition-colors underline decoration-outline/40 underline-offset-2">
              hr@mihora.tech
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
