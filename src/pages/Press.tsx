import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Newspaper, Copy, Check, ArrowRight, Download } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { MaskTextReveal, Reveal } from '../components/MotionPrimitives';
import { playUiChime } from '../utils/audio';
import { VISUAL_ASSETS } from '../assets/visuals';

const OFFICIAL_CITATIONS = [
  {
    id: 'company-description',
    title: 'Standard Company Description (For Directories & Press)',
    text: 'MIHORA is a service-based B2B dispatch, staffing, and IT support company in the United States, co-founded by M. Matti ul Hasnain and Omema Iqbal. A client states an IT support requirement, and MIHORA dispatches a related engineer available in the area onsite. MIHORA also supports permanent placement and IT support roles, including help desk, desktop, and network support, with a ready network of vetted dispatch engineers. Dispatch requests: dispatch@mihora.tech. Support: support@mihora.tech. HR: hr@mihora.tech.',
  },
  {
    id: 'company-focus',
    title: 'Short Company Focus Summary',
    text: 'MIHORA — dispatch roles, permanent placement, and IT support for business clients in the United States. Field engineers are dispatched onsite to client sites based on the stated requirement, skill, location area, and urgency. Website: https://mihora.tech',
  },
];

export default function Press() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyBlock = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    playUiChime('success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex flex-col w-full">
      <SEOHead
        title="Press & Company Information | MIHORA"
        description="Company information for MIHORA, a service-based B2B dispatch, staffing, and IT support company in the United States: company focus, leadership, and contact details for press and directories."
        canonicalPath="/press"
      />

      <section className="w-full bg-surface-container-lowest py-14 lg:py-20 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary font-semibold">
                  <Newspaper size={14} />
                  <span>Press &amp; Company Information</span>
                </div>
              </Reveal>

              <MaskTextReveal delay={0.05}>
                <h1 className="font-headline font-extrabold text-4xl sm:text-5xl text-on-surface tracking-tight leading-[1.08]">
                  Company Focus &amp; Contact Information
                </h1>
              </MaskTextReveal>

              <Reveal delay={0.12}>
                <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                  A plain summary of what MIHORA does, who leads it, and how to reach the right team —
                  for journalists, directories, and anyone checking the company focus.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-outline/25 shadow-lg">
                <img
                  src={VISUAL_ASSETS.commandStudio}
                  alt="MIHORA dispatch field engineer supporting a client onsite in the United States"
                  className="w-full h-full object-cover"
                />
                <div data-photo-overlay="true" className="contents">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 font-mono text-[11px] uppercase tracking-wider text-amber-400 font-bold">
                    Company Information
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Information Grid */}
      <section className="w-full bg-surface py-14 lg:py-20 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 surface-card rounded-2xl p-7 space-y-4">
              <div className="font-mono text-xs font-bold uppercase text-primary">
                Company Record
              </div>
              <dl className="divide-y divide-outline/15 text-sm">
                {[
                  { k: 'Company', v: 'MIHORA' },
                  { k: 'Website', v: 'https://mihora.tech' },
                  { k: 'Co-Founder', v: 'M. Matti ul Hasnain' },
                  { k: 'Co-Founder & Operations Director', v: 'Omema Iqbal' },
                  { k: 'Focus', v: 'Dispatch Roles, Permanent Placement & IT Support' },
                  { k: 'Service Area', v: 'United States' },
                  { k: 'Dispatch Network', v: 'Ready network of vetted engineers' },
                  { k: 'Dispatch Contact', v: 'dispatch@mihora.tech' },
                  { k: 'Support Contact', v: 'support@mihora.tech' },
                  { k: 'HR Contact', v: 'hr@mihora.tech' },
                ].map((row) => (
                  <div key={row.k} className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-mono text-xs text-on-surface-variant">{row.k}</dt>
                    <dd className="font-semibold text-on-surface text-right">{row.v}</dd>
                  </div>
                ))}
              </dl>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="/mihora-logo.svg"
                  download
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-surface-container border border-outline/25 hover:border-primary rounded-lg text-xs font-semibold text-on-surface transition-colors"
                >
                  <Download size={14} className="text-primary" />
                  <span>Download Vector Mark (.SVG)</span>
                </a>
                <Link
                  to="/company/"
                  onClick={() => playUiChime('click')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline px-2 py-2.5"
                >
                  <span>Leadership Profiles</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {OFFICIAL_CITATIONS.map((cit) => (
                <div key={cit.id} className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="font-headline text-lg font-bold text-on-surface">{cit.title}</h2>
                    <button
                      type="button"
                      onClick={() => copyBlock(cit.id, cit.text)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container border border-outline/20 hover:border-primary text-xs font-mono font-semibold text-primary cursor-pointer"
                    >
                      {copiedId === cit.id ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedId === cit.id ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre className="p-4 rounded-xl bg-surface-container-low border border-outline/15 text-xs text-on-surface-variant font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto">
                    {cit.text}
                  </pre>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
