import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Terminal, CheckCircle2, Copy, Check, BookOpen, ChevronRight
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { Reveal } from '../components/MotionPrimitives';

interface Chapter {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  content: string[];
  specs?: { label: string; value: string }[];
  codeSnippet?: { title: string; language: string; code: string };
}

const DOC_CHAPTERS: Chapter[] = [
  {
    id: 'overview',
    title: 'What MIHORA.TECH Does',
    category: 'Overview',
    readTime: '3 min',
    summary:
      'A plain-language overview of MIHORA.TECH as a service-based B2B staffing and IT support provider in the United States.',
    content: [
      'MIHORA.TECH is a service-based B2B provider focused on three closely related services: dispatch roles (field engineer dispatch), permanent roles (permanent placement), and IT support with related staffing.',
      'The model is simple. A client states an IT support requirement, and MIHORA dispatches a related engineer who is available in the area to attend the client site onsite. Our engineers are people providing a service, and every arrangement is scoped and confirmed for the specific request.',
      'MIHORA has a ready network of vetted dispatch engineers. Availability for a particular site, date, and skill set is always checked and confirmed before a visit is agreed — it is never assumed.',
    ],
    specs: [
      { label: 'Services', value: 'Dispatch Roles · Permanent Roles · IT Support' },
      { label: 'Service Area', value: 'United States' },
      { label: 'Dispatch Network', value: 'Ready network of vetted engineers' },
      { label: 'Dispatch Requests', value: 'dispatch@mihora.tech' },
    ],
    codeSnippet: {
      title: 'Dispatch Request Template',
      language: 'text',
      code: `To: dispatch@mihora.tech
Subject: Onsite dispatch request — [city, state]

Requirement: [what IT support task is needed]
Site area: [city and state of the site]
Preferred timing: [date and time window]
Site contact: [name and how to reach them]
Access notes: [check-in, escort, or site rules]
Task details: [equipment, tools, or preparation needed]`,
    },
  },
  {
    id: 'dispatch-process',
    title: 'How a Dispatch Request Works',
    category: 'Dispatch Roles',
    readTime: '4 min',
    summary:
      'The step-by-step process from stating a requirement to an engineer attending your site onsite.',
    content: [
      'Step 1 — State the requirement. Email dispatch@mihora.tech with the IT support task, the site area, your preferred timing, and a site contact. The clearer the requirement, the easier it is to match the right engineer.',
      'Step 2 — Availability is checked. MIHORA checks for a related engineer available in the area for the timing you need. If the timing or scope needs adjustment, that is discussed with you openly.',
      'Step 3 — The visit is confirmed. Scope, timing, site access instructions, and any preparation are agreed before travel. Nothing is left to assumption on the day.',
      'Step 4 — Onsite attendance and report-back. The engineer attends site, works to your instructions and site rules, and findings or next steps are reported back to your contact.',
    ],
    specs: [
      { label: 'Start a Request', value: 'dispatch@mihora.tech' },
      { label: 'You Provide', value: 'Requirement, site area, timing, site contact' },
      { label: 'MIHORA Confirms', value: 'Engineer availability, scope, and visit details' },
    ],
  },
  {
    id: 'permanent-roles',
    title: 'Permanent Roles and Placement',
    category: 'Permanent Roles',
    readTime: '3 min',
    summary:
      'How permanent placement works when you want a long-term member of your own team rather than a dispatched engineer.',
    content: [
      'Permanent placement is for roles you intend to fill long-term. You share the role profile — responsibilities, required experience, location, and how your hiring process works — and MIHORA discusses suitable candidates with you.',
      'Interviews and the final selection decision remain with your organization. Placement terms are confirmed in writing before the start date, so expectations are clear on both sides.',
      'To discuss a permanent role, email hr@mihora.tech with the role profile. Candidates interested in roles can also reach the team at the same address.',
    ],
    codeSnippet: {
      title: 'Permanent Role Brief Template',
      language: 'text',
      code: `To: hr@mihora.tech
Subject: Permanent role — [role title, city, state]

Role responsibilities: [what the person will do]
Required experience: [skills and background needed]
Location: [site or working pattern]
Hiring process: [interview steps and decision makers]
Preferred start: [timing]`,
    },
  },
  {
    id: 'it-support',
    title: 'IT Support and Related Staffing',
    category: 'IT Support',
    readTime: '3 min',
    summary:
      'How IT support requests are scoped, and how contract staffing fits alongside dispatch and permanent roles.',
    content: [
      'IT support requests start with the requirement: what is not working, what needs to change, or what hands-on help the site needs. Where a task can be prepared remotely, that preparation helps the onsite visit go smoothly.',
      'When the need is added capacity for a defined period rather than a single visit or a permanent hire, contract staffing can be discussed. The assignment scope, working pattern, location, and duration are agreed upfront.',
      'General IT support inquiries can be sent to support@mihora.tech. If the need is specifically an onsite engineer, dispatch@mihora.tech is the direct route.',
    ],
    specs: [
      { label: 'General Support', value: 'support@mihora.tech' },
      { label: 'Onsite Dispatch', value: 'dispatch@mihora.tech' },
      { label: 'Permanent & Contract Roles', value: 'hr@mihora.tech' },
    ],
  },
  {
    id: 'preparing-your-site',
    title: 'Preparing Your Site for an Engineer Visit',
    category: 'Dispatch Roles',
    readTime: '3 min',
    summary:
      'What to have ready so an onsite visit is effective: access, contacts, task details, and site rules.',
    content: [
      'Name a site contact who can meet the engineer, confirm the task, and answer questions during the visit. Share check-in procedures, escort requirements, parking or entry instructions, and any site safety rules in advance.',
      'Describe the task in practical terms: what equipment is involved, what outcome you need, and anything the engineer should bring or be aware of. Photos or notes about the setup, where appropriate, help preparation.',
      'If anything changes — timing, access, or scope — tell us as early as possible so the arrangement can be updated and reconfirmed rather than improvised on arrival.',
    ],
  },
  {
    id: 'working-together',
    title: 'Expectations, Conduct, and Communication',
    category: 'Working Together',
    readTime: '3 min',
    summary:
      'General expectations for engineer conduct onsite, client responsibilities, and how changes are handled.',
    content: [
      'Engineers attending your site work to your instructions and your site rules. Access to systems, areas, and information is limited to what the agreed task requires, and anything site-specific — such as additional checks or paperwork — is agreed in writing before the visit.',
      'In return, the client provides accurate requirement details, safe site access, and a contact who can confirm the task and accept the completed work.',
      'If a requirement changes or a concern arises during an assignment, raise it promptly with MIHORA so it can be addressed directly. Clear communication on both sides is what makes dispatch and staffing arrangements work well.',
    ],
    specs: [
      { label: 'Onsite Conduct', value: 'Follows client instructions and site rules' },
      { label: 'Access', value: 'Limited to the agreed task' },
      { label: 'Changes', value: 'Discussed and reconfirmed, never assumed' },
    ],
  },
];

export default function Docs() {
  const [activeChapterId, setActiveChapterId] = useState<string>('overview');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const activeChapter = DOC_CHAPTERS.find((c) => c.id === activeChapterId) || DOC_CHAPTERS[0];

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="w-full pb-20 bg-surface">
      <SEOHead
        title="Documentation: Dispatch, Permanent Roles & IT Support | MIHORA.TECH"
        description="How MIHORA.TECH dispatch requests, permanent placement, and IT support staffing work, with request templates and site preparation guidance."
        keywords="MIHORA documentation, field engineer dispatch, permanent placement, IT support staffing, dispatch request process"
        canonicalPath="/docs"
      />

      {/* Hero Banner */}
      <section className="w-full border-b border-outline/20 bg-surface-container-lowest py-14 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-5">
          <Breadcrumbs items={[{ label: 'Resources', path: '/resources' }, { label: 'Documentation' }]} />
          <Reveal>
            <div className="flex items-center gap-2 text-primary font-mono text-xs tracking-wider uppercase font-semibold">
              <Terminal size={14} />
              <span>MIHORA Service Guide</span>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-headline text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight leading-tight">
              Dispatch, Permanent Roles &amp; IT Support — How It Works
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-on-surface-variant max-w-3xl leading-relaxed text-base sm:text-lg">
              Practical documentation for stating a requirement, preparing your site, and working
              with a dispatched engineer or a permanent placement.
            </p>
          </Reveal>
          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono text-on-surface-variant">
            <span className="px-2.5 py-1 bg-surface-container rounded-md border border-outline/25 font-semibold text-secondary">
              Ready Dispatch Network
            </span>
            <span className="px-2.5 py-1 bg-surface-container rounded-md border border-outline/25">
              United States
            </span>
            <span className="px-2.5 py-1 bg-primary/10 text-primary font-semibold rounded-md border border-primary/25">
              dispatch@mihora.tech
            </span>
          </div>
        </div>
      </section>

      {/* Main Documentation Body */}
      <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Chapter Navigation Sidebar */}
          <aside className="lg:col-span-4 bg-surface-container-lowest border border-outline/20 rounded-2xl p-5 shadow-sm sticky top-24">
            <div className="flex items-center justify-between pb-4 border-b border-outline/15 mb-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase font-bold text-on-surface">
                <BookOpen size={14} className="text-primary" />
                <span>Service Guide Chapters</span>
              </div>
              <span className="text-[11px] font-mono text-on-surface-variant">
                {DOC_CHAPTERS.length} Chapters
              </span>
            </div>

            <nav className="space-y-1.5" aria-label="Documentation chapters">
              {DOC_CHAPTERS.map((chapter) => {
                const isActive = chapter.id === activeChapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => setActiveChapterId(chapter.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm transition-all flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'bg-primary text-white font-semibold shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container/70'
                    }`}
                  >
                    <div className="truncate pr-2">
                      <div className="text-[10px] font-mono uppercase tracking-wider opacity-80">
                        {chapter.category}
                      </div>
                      <div className="truncate font-medium">{chapter.title}</div>
                    </div>
                    <ChevronRight
                      size={14}
                      className={`shrink-0 transition-transform ${isActive ? 'translate-x-0.5' : 'opacity-40'}`}
                    />
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 pt-5 border-t border-outline/15 space-y-3">
              <div className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider font-bold">
                Start a Dispatch Request
              </div>
              <p className="text-xs text-on-surface-variant">
                State your IT support requirement and site area, and we will check engineer
                availability in the area.
              </p>
              <Link
                to="/contact/"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-surface-container hover:bg-surface-container-high border border-outline/25 rounded-lg text-xs font-semibold text-primary transition-all"
              >
                <span>Contact MIHORA</span>
                <ChevronRight size={12} />
              </Link>
            </div>
          </aside>

          {/* Active Chapter Content Viewer (Semantic Article — never nested <main>) */}
          <article className="lg:col-span-8 bg-surface-container-lowest border border-outline/20 rounded-2xl p-6 sm:p-8 shadow-sm space-y-8">
            <div className="space-y-3 pb-6 border-b border-outline/15">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="text-secondary uppercase font-semibold">{activeChapter.category}</span>
                <span className="text-on-surface-variant">·</span>
                <span className="text-on-surface-variant font-medium">{activeChapter.readTime} read</span>
              </div>
              <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface">
                {activeChapter.title}
              </h2>
              <p className="text-on-surface-variant leading-relaxed text-sm sm:text-base">
                {activeChapter.summary}
              </p>
            </div>

            <div className="space-y-4 text-on-surface leading-relaxed text-sm sm:text-base">
              {activeChapter.content.map((paragraph, index) => (
                <p key={index} className="text-on-surface-variant">
                  {paragraph}
                </p>
              ))}
            </div>

            {activeChapter.specs && (
              <div className="p-5 bg-surface-container rounded-xl border border-outline/20 space-y-3">
                <div className="font-mono text-xs uppercase font-bold text-primary tracking-wider flex items-center gap-2">
                  <CheckCircle2 size={14} />
                  <span>Key Details</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {activeChapter.specs.map((spec, i) => (
                    <div key={i} className="p-3 bg-surface-container-lowest rounded-lg border border-outline/15 space-y-1">
                      <div className="text-[11px] font-mono text-on-surface-variant uppercase">{spec.label}</div>
                      <div className="text-xs sm:text-sm font-semibold text-on-surface">{spec.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeChapter.codeSnippet && (
              <div className="rounded-xl border border-outline/30 overflow-hidden bg-[#090d16] text-slate-200">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#0e1422] border-b border-slate-800 text-xs font-mono">
                  <span className="text-slate-300 font-semibold">{activeChapter.codeSnippet.title}</span>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(activeChapter.codeSnippet!.code)}
                    className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-[11px] transition-all cursor-pointer"
                    title="Copy template"
                  >
                    {copiedCode ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed text-emerald-400">
                  <code>{activeChapter.codeSnippet.code}</code>
                </pre>
              </div>
            )}

            <div className="pt-6 border-t border-outline/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-on-surface-variant">
              <div>
                <span>Questions: </span>
                <a href="mailto:support@mihora.tech" className="text-primary font-semibold hover:underline">
                  support@mihora.tech
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Link to="/faq/" className="text-primary hover:underline flex items-center gap-1">
                  <span>View FAQ</span>
                  <ChevronRight size={12} />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
