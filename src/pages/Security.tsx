import { useState } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import {
  ShieldCheck,
  Lock,
  KeyRound,
  Eye,
  FileCheck2,
  ArrowRight,
  CheckCircle2,
  Users,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { VISUAL_ASSETS } from '../assets/visuals';
import {
  MaskTextReveal,
  Reveal,
  ParallaxFrame,
  SpotlightSurface,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { playUiChime } from '../utils/audio';

const CONTROL_LAYERS = [
  {
    id: 'vetting',
    code: 'SEC-01 · Engineer Vetting',
    title: 'Matching the Right Engineer to the Requirement',
    controls: [
      'Engineers are matched to a request by relevant experience, location, and availability',
      'Role fit and task expectations are discussed before a visit or assignment is confirmed',
      'Any site-specific checks or paperwork your organization requires are agreed in writing in advance',
      'If a requirement cannot be matched as stated, that is raised openly rather than substituted silently',
    ],
  },
  {
    id: 'access',
    code: 'SEC-02 · Site Access & Confidentiality',
    title: 'Access Limited to the Agreed Task',
    controls: [
      'You control site access: check-in, escort, and area restrictions follow your procedures',
      'Access to systems and information is limited to what the agreed task requires',
      'Client information encountered during a visit is treated as confidential and used only for the task',
      'Credentials or access granted for a visit should be time-limited and revoked by you afterwards',
    ],
  },
  {
    id: 'conduct',
    code: 'SEC-03 · Onsite Conduct & Accountability',
    title: 'Professional Conduct Under Your Site Rules',
    controls: [
      'Engineers follow your instructions, safety rules, and site conduct expectations',
      'A named site contact confirms the task and accepts the completed work',
      'Changes in scope or timing are discussed and reconfirmed, never assumed',
      'Concerns during a visit or assignment can be raised promptly with MIHORA for direct follow-up',
    ],
  },
];

const SCHEMA_SECURITY = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How does MIHORA.TECH handle site access for dispatched engineers?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The client controls site access. Check-in, escort, and area restrictions follow client procedures, access is limited to the agreed task, and any site-specific requirements are agreed in writing before the visit.',
      },
    },
    {
      '@type': 'Question',
      name: 'How are engineers matched to a dispatch request?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Engineers are matched by relevant experience, location, and availability for the stated requirement. Availability is checked and confirmed for each specific request before a visit is agreed.',
      },
    },
  ],
};

export default function Security() {
  const [activeLayer, setActiveLayer] = useState(0);
  const current = CONTROL_LAYERS[activeLayer];

  return (
    <div className="flex flex-col w-full">
      <SEOHead
        title="Security, Vetting & Onsite Conduct | MIHORA.TECH"
        description="How MIHORA.TECH approaches engineer vetting, site access, confidentiality, and onsite conduct for dispatch, permanent, and IT support staffing."
        canonicalPath="/security"
        schemaData={SCHEMA_SECURITY}
      />

      {/* Hero Split */}
      <section className="w-full bg-surface-container-lowest py-16 lg:py-24 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary font-semibold">
                <ShieldCheck size={14} />
                <span>Trust, Access &amp; Onsite Conduct</span>
              </div>
            </Reveal>

            <MaskTextReveal delay={0.05}>
              <h1 className="font-headline font-extrabold text-4xl sm:text-5xl text-on-surface tracking-tight leading-[1.08]">
                The Right Engineer, Clear Access, Professional Conduct
              </h1>
            </MaskTextReveal>

            <Reveal delay={0.14}>
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                When an engineer attends your site, trust matters. Our general approach is
                straightforward: match the engineer to the requirement, keep access limited to
                the agreed task under your site rules, and agree anything site-specific in
                writing before the visit.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex flex-wrap gap-4 pt-1">
                <Link
                  to="/contact/"
                  onClick={() => playUiChime('click')}
                  className="inline-flex items-center gap-2 px-6 py-3 btn-primary-gradient rounded-lg text-sm font-semibold"
                >
                  <span>Discuss Your Requirements</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/legal/"
                  onClick={() => playUiChime('click')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-surface-container border border-outline/30 hover:border-primary text-on-surface rounded-lg text-sm font-semibold transition-colors"
                >
                  <span>Legal &amp; Service Terms</span>
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal direction="left" delay={0.1}>
              <div className="rounded-2xl overflow-hidden border border-outline/25 shadow-2xl">
                <ParallaxFrame offset={18} className="aspect-[16/10]">
                  <img
                    src={VISUAL_ASSETS.commandStudio}
                    alt="MIHORA team coordinating engineer dispatch requests"
                    className="w-full h-full object-cover"
                  />
                </ParallaxFrame>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Control Matrix */}
      <section className="w-full bg-surface py-16 lg:py-24 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-primary font-semibold">
              Our General Approach
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-extrabold text-on-surface tracking-tight">
              Vetting, Access, and Conduct
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {CONTROL_LAYERS.map((layer, idx) => (
              <button
                key={layer.id}
                type="button"
                onClick={() => {
                  setActiveLayer(idx);
                  playUiChime('click');
                }}
                className={clsx(
                  'p-5 rounded-xl border text-left transition-all cursor-pointer space-y-1',
                  activeLayer === idx
                    ? 'bg-primary text-white border-primary shadow-md'
                    : 'bg-surface-container-low hover:bg-surface-container border-outline/25 text-on-surface'
                )}
              >
                <div
                  className={clsx(
                    'font-mono text-[11px] uppercase tracking-wider font-bold',
                    activeLayer === idx ? 'text-white/85' : 'text-primary'
                  )}
                >
                  {layer.code}
                </div>
                <div className="font-headline font-bold text-base">{layer.title}</div>
              </button>
            ))}
          </div>

          <div className="surface-card rounded-2xl p-7 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-outline/15">
              <div>
                <div className="font-mono text-xs font-bold text-primary uppercase">{current.code}</div>
                <h3 className="font-headline text-2xl font-bold text-on-surface mt-0.5">
                  {current.title}
                </h3>
              </div>
              <span className="font-mono text-xs text-on-surface-variant">
                Agreed Before Every Visit
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {current.controls.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-surface-container-low border border-outline/15 flex items-start gap-3"
                >
                  <CheckCircle2 size={17} className="text-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-on-surface leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Trust Pillars */}
      <section className="w-full bg-surface-container-lowest py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StaggerItem>
              <SpotlightSurface className="surface-card rounded-2xl p-6 h-full space-y-3">
                <KeyRound size={20} className="text-primary" />
                <h3 className="font-headline text-lg font-bold text-on-surface">
                  You Control Access
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Check-in, escort, and area access follow your procedures. Grant only what the
                  task needs, for only as long as it needs it.
                </p>
              </SpotlightSurface>
            </StaggerItem>

            <StaggerItem>
              <SpotlightSurface className="surface-card rounded-2xl p-6 h-full space-y-3">
                <Lock size={20} className="text-primary" />
                <h3 className="font-headline text-lg font-bold text-on-surface">
                  Confidentiality
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Information encountered during a visit or assignment is treated as confidential
                  and used only to carry out the agreed work.
                </p>
              </SpotlightSurface>
            </StaggerItem>

            <StaggerItem>
              <SpotlightSurface className="surface-card rounded-2xl p-6 h-full space-y-3">
                <Eye size={20} className="text-primary" />
                <h3 className="font-headline text-lg font-bold text-on-surface">
                  Clear Accountability
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  A named site contact confirms the task and accepts completed work, and findings
                  are reported back after the visit.
                </p>
              </SpotlightSurface>
            </StaggerItem>

            <StaggerItem>
              <SpotlightSurface className="surface-card rounded-2xl p-6 h-full space-y-3">
                <FileCheck2 size={20} className="text-primary" />
                <h3 className="font-headline text-lg font-bold text-on-surface">
                  Agreed in Writing
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Site-specific checks, paperwork, or conduct requirements are agreed in writing
                  before a visit or assignment begins.
                </p>
              </SpotlightSurface>
            </StaggerItem>
          </StaggerGrid>

          <div className="pt-6 border-t border-outline/15 flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="text-on-surface-variant">
              Related guidance:{' '}
              <Link to="/docs/" className="text-primary font-semibold hover:underline">
                Service Guide
              </Link>{' '}
              ·{' '}
              <Link to="/glossary/" className="text-primary font-semibold hover:underline">
                Staffing Glossary
              </Link>
            </div>
            <Link
              to="/services/"
              onClick={() => playUiChime('click')}
              className="inline-flex items-center gap-1.5 text-primary font-semibold hover:underline"
            >
              <Users size={15} />
              <span>Explore Dispatch &amp; Staffing Services</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
