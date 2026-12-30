import { useState } from 'react';
import {
  ShieldCheck, CheckCircle2, Clock, RefreshCw, Mail
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { playUiChime } from '../utils/audio';
import { VISUAL_ASSETS } from '../assets/visuals';
import { Reveal, MaskTextReveal } from '../components/MotionPrimitives';

interface RequestChannel {
  id: string;
  name: string;
  email: string;
  type: string;
  bestFor: string;
  include: string;
}

const REQUEST_CHANNELS: RequestChannel[] = [
  {
    id: 'channel-dispatch',
    name: 'Dispatch Requests',
    email: 'dispatch@mihora.tech',
    type: 'Field Engineer Dispatch',
    bestFor: 'Onsite IT support requirements at a US site',
    include: 'Task, site city and state, preferred timing, site contact, and access notes',
  },
  {
    id: 'channel-support',
    name: 'IT Support Inquiries',
    email: 'support@mihora.tech',
    type: 'IT Support & General Questions',
    bestFor: 'General IT support questions and existing arrangement follow-ups',
    include: 'Your requirement or question, site area if relevant, and how to reach you',
  },
  {
    id: 'channel-hr',
    name: 'Permanent & Contract Roles',
    email: 'hr@mihora.tech',
    type: 'Permanent Placement & Staffing',
    bestFor: 'Permanent hires, contract assignments, and candidate inquiries',
    include: 'Role profile or your background, location, and preferred timing',
  },
];

const REQUEST_STEPS = [
  {
    label: 'Step 1 · State the requirement',
    detail: 'Email the right channel with the task or role, site area, and preferred timing.',
  },
  {
    label: 'Step 2 · Availability is checked',
    detail: 'For dispatch, a related engineer available in the area is checked for your timing.',
  },
  {
    label: 'Step 3 · Details are confirmed',
    detail: 'Scope, timing, access, and site contact are agreed before any visit or start.',
  },
  {
    label: 'Step 4 · Work and report-back',
    detail: 'The engineer attends onsite or the assignment begins, with findings reported back.',
  },
];

export default function Status() {
  const [lastReviewed, setLastReviewed] = useState('Not yet this visit');
  const [refreshing, setRefreshing] = useState(false);

  const markReviewed = () => {
    setRefreshing(true);
    playUiChime('click');
    setTimeout(() => {
      const now = new Date();
      setLastReviewed(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setRefreshing(false);
      playUiChime('success');
    }, 450);
  };

  return (
    <div className="w-full bg-surface min-h-screen pb-16">
      <SEOHead
        title="Request Channels & Status Guidance | MIHORA.TECH"
        description="How to reach MIHORA.TECH for dispatch, IT support, and permanent roles, and what happens after you send a request."
        canonicalPath="/status"
      />

      {/* Top Banner */}
      <section className="w-full obsidian-band obsidian-grid border-b border-white/10 px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto space-y-6">
          <Breadcrumbs items={[{ label: 'Request Channels & Guidance' }]} />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3">
              <Reveal>
                <div className="inline-flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold uppercase tracking-wider">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  <span>Service Request Channels</span>
                </div>
              </Reveal>
              <MaskTextReveal delay={0.05}>
                <h1 className="font-headline text-3xl sm:text-5xl text-white font-extrabold tracking-tight leading-[1.08]">
                  How to Reach Us &amp; What Happens Next
                </h1>
              </MaskTextReveal>
              <Reveal delay={0.1}>
                <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
                  MIHORA.TECH is a people-based service, so this page is guidance rather than a
                  live systems dashboard: which channel to use, what to include, and how a request
                  is confirmed. Engineer availability is checked and confirmed for each specific
                  request.
                </p>
              </Reveal>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="px-3.5 py-2 rounded-lg bg-black/40 border border-white/15 font-mono text-xs text-slate-300 flex items-center gap-2">
                <Clock size={14} className="text-amber-400" />
                <span>Guidance reviewed: {lastReviewed}</span>
              </div>

              <button
                id="btn-status-refresh"
                type="button"
                onClick={markReviewed}
                disabled={refreshing}
                className="inline-flex items-center gap-2 px-4 py-2 btn-primary-gradient text-white font-mono text-xs font-semibold rounded-lg shadow-sm transition-all cursor-pointer disabled:opacity-50"
              >
                <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
                <span>{refreshing ? 'Checking...' : 'Mark Reviewed'}</span>
              </button>
            </div>
          </div>

          {/* Channel Quick Ticker */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-4 font-mono">
            <div className="p-3.5 bg-black/45 rounded-xl border border-white/15 space-y-1">
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Dispatch Employees</div>
              <div className="text-lg font-extrabold text-emerald-400 tabular-nums">180</div>
              <div className="text-[10px] text-slate-400">Field engineers</div>
            </div>

            <div className="p-3.5 bg-black/45 rounded-xl border border-white/15 space-y-1">
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Service Area</div>
              <div className="text-lg font-extrabold text-sky-400">United States</div>
              <div className="text-[10px] text-slate-400">Availability per request</div>
            </div>

            <div className="p-3.5 bg-black/45 rounded-xl border border-white/15 space-y-1">
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Dispatch</div>
              <div className="text-sm font-extrabold text-amber-400 break-all">dispatch@mihora.tech</div>
              <div className="text-[10px] text-slate-400">Onsite requests</div>
            </div>

            <div className="p-3.5 bg-black/45 rounded-xl border border-white/15 space-y-1">
              <div className="text-[10px] text-slate-400 uppercase font-semibold">IT Support</div>
              <div className="text-sm font-extrabold text-emerald-400 break-all">support@mihora.tech</div>
              <div className="text-[10px] text-slate-400">General inquiries</div>
            </div>

            <div className="p-3.5 bg-black/45 rounded-xl border border-white/15 space-y-1">
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Permanent Roles</div>
              <div className="text-sm font-extrabold text-white break-all">hr@mihora.tech</div>
              <div className="text-[10px] text-slate-400">Placement &amp; candidates</div>
            </div>

            <div className="p-3.5 bg-black/45 rounded-xl border border-white/15 space-y-1">
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Confirmation</div>
              <div className="text-lg font-extrabold text-emerald-400">Per Request</div>
              <div className="text-[10px] text-slate-400">Never assumed</div>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-white/15 aspect-[16/5] sm:aspect-[21/5] bg-[#080d18]">
            <img
              src={VISUAL_ASSETS.fieldEngineeringEdge}
              alt="Field engineer providing onsite IT support at a client site"
              className="w-full h-full object-cover"
            />
            <div data-photo-overlay="true" className="contents">
              <div className="absolute inset-0 bg-gradient-to-r from-[#060a14]/90 via-[#060a14]/55 to-transparent" />
              <div className="absolute inset-y-0 left-5 sm:left-7 flex flex-col justify-center space-y-1 max-w-lg">
                <span className="font-mono text-[11px] uppercase tracking-widest text-amber-400 font-bold">
                  Dispatch Roles · Permanent Roles · IT Support
                </span>
                <span className="font-headline text-base sm:text-xl font-bold text-white">
                  State the requirement — availability is checked in your area
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Request Channels Grid */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-outline/20">
            <h2 className="font-headline text-xl sm:text-2xl text-on-surface font-bold">
              Choose the Right Channel
            </h2>
            <div className="font-mono text-xs text-on-surface-variant flex items-center gap-2">
              <ShieldCheck size={14} className="text-emerald-500" />
              <span>Confirmed per request, in writing</span>
            </div>
          </div>

          <div className="space-y-4">
            {REQUEST_CHANNELS.map((channel) => (
              <div
                key={channel.id}
                id={`status-${channel.id}`}
                className="p-5 sm:p-6 bg-surface-container-lowest rounded-2xl border border-outline/25 hover:border-primary/40 transition-all space-y-4"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="font-headline text-lg text-on-surface font-bold">
                        {channel.name}
                      </h3>
                      <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 font-mono text-[11px] font-semibold uppercase tracking-wider inline-flex items-center gap-1">
                        <Mail size={11} />
                        <span>Email Channel</span>
                      </span>
                    </div>
                    <p className="text-sm text-on-surface-variant">
                      {channel.bestFor} ·{' '}
                      <span className="font-mono text-xs font-semibold text-primary">{channel.type}</span>
                    </p>
                  </div>

                  <div className="font-mono text-xs text-right">
                    <div className="text-on-surface-variant text-[10px]">Send your request to</div>
                    <a
                      href={`mailto:${channel.email}`}
                      className="text-sm font-extrabold text-primary hover:underline break-all"
                    >
                      {channel.email}
                    </a>
                  </div>
                </div>

                <div className="font-mono text-xs text-on-surface-variant bg-surface-container-low px-3.5 py-2 rounded-lg border border-outline/15">
                  <span className="text-primary font-semibold">Include: </span>
                  {channel.include}
                </div>
              </div>
            ))}
          </div>

          {/* What Happens After You Send a Request */}
          <div className="p-6 sm:p-8 bg-surface-container-low rounded-2xl border border-outline/25 space-y-5">
            <div className="flex items-center justify-between border-b border-outline/20 pb-3">
              <h3 className="font-headline text-lg text-on-surface font-bold">
                What Happens After You Send a Request
              </h3>
              <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/25">
                4 Steps
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {REQUEST_STEPS.map((step) => (
                <div
                  key={step.label}
                  className="p-4 bg-surface-container rounded-xl border border-outline/20 space-y-1.5"
                >
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <CheckCircle2 size={14} className="text-primary shrink-0" />
                    <span className="text-primary font-semibold">{step.label}</span>
                  </div>
                  <p className="text-on-surface-variant text-sm leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>

            <p className="text-sm text-on-surface-variant leading-relaxed">
              If timing, scope, or site details change after confirmation, email the same channel
              as early as possible so the arrangement can be updated and reconfirmed.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
