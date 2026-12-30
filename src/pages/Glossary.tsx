import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { BookMarked, Search, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { MaskTextReveal, Reveal } from '../components/MotionPrimitives';

interface GlossaryTerm {
  term: string;
  category: 'Dispatch' | 'Permanent & Contract' | 'IT Support' | 'Working Together';
  definition: string;
  mihoraNote: string;
  relatedPath: string;
  relatedLabel: string;
}

const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Dispatch (Field Engineer Dispatch)',
    category: 'Dispatch',
    definition:
      'Sending a field engineer onsite to a client location to carry out a defined IT support requirement, such as hands-on installation help, equipment changes, or in-person troubleshooting.',
    mihoraNote: 'You state the requirement; availability in the area is checked and the visit is confirmed before travel.',
    relatedPath: '/services/',
    relatedLabel: 'Dispatch Roles',
  },
  {
    term: 'Field Engineer',
    category: 'Dispatch',
    definition:
      'An engineer who works at client sites in person rather than only remotely, handling the physical and hands-on side of IT support tasks.',
    mihoraNote: 'MIHORA has a ready network of vetted dispatch engineers; the engineer matched to a request depends on location, timing, and skills.',
    relatedPath: '/docs/',
    relatedLabel: 'How Dispatch Works',
  },
  {
    term: 'Requirement',
    category: 'Dispatch',
    definition:
      'The client-stated description of the IT support help needed: the task, the site, the timing, and any access or preparation details. A clear requirement makes matching an engineer straightforward.',
    mihoraNote: 'Send requirements to dispatch@mihora.tech with site area and preferred timing.',
    relatedPath: '/tools/',
    relatedLabel: 'Request Readiness Checklist',
  },
  {
    term: 'Site Contact',
    category: 'Working Together',
    definition:
      'The named person at the client site who meets the engineer, confirms the task, answers questions during the visit, and accepts the completed work.',
    mihoraNote: 'Naming a site contact in your request helps the visit run smoothly.',
    relatedPath: '/docs/',
    relatedLabel: 'Preparing Your Site',
  },
  {
    term: 'Permanent Placement',
    category: 'Permanent & Contract',
    definition:
      'Recruiting a candidate into a long-term role as a permanent member of the hiring organization, rather than for a single visit or a fixed assignment period.',
    mihoraNote: 'Share the role profile with hr@mihora.tech; selection stays with your organization.',
    relatedPath: '/compare/',
    relatedLabel: 'Compare Engagement Models',
  },
  {
    term: 'Role Profile',
    category: 'Permanent & Contract',
    definition:
      'A description of a vacancy covering responsibilities, required experience, location or working pattern, and the hiring process. It is the basis for discussing suitable candidates.',
    mihoraNote: 'A clear role profile leads to better-matched candidate discussions.',
    relatedPath: '/docs/',
    relatedLabel: 'Permanent Roles Guide',
  },
  {
    term: 'Contract Staffing',
    category: 'Permanent & Contract',
    definition:
      'Engaging an engineer for an agreed assignment period to add capacity — for example during a rollout, a project, or a busy season — without a permanent hire.',
    mihoraNote: 'Scope, working pattern, and duration are agreed upfront; extensions are discussed in advance.',
    relatedPath: '/compare/',
    relatedLabel: 'Contract vs. Dispatch vs. Permanent',
  },
  {
    term: 'Assignment',
    category: 'Permanent & Contract',
    definition:
      'A defined piece of work with an agreed scope, location, and duration, carried out by a dispatched or contract engineer for a client.',
    mihoraNote: 'Changes to an assignment are discussed and reconfirmed, never assumed.',
    relatedPath: '/faq/',
    relatedLabel: 'Staffing FAQ',
  },
  {
    term: 'IT Support',
    category: 'IT Support',
    definition:
      'Help with day-to-day technology needs: resolving issues, setting up or changing equipment, and supporting the people who rely on those systems. Some tasks need hands onsite; others can be prepared in advance.',
    mihoraNote: 'General inquiries: support@mihora.tech. Onsite engineer requests: dispatch@mihora.tech.',
    relatedPath: '/services/',
    relatedLabel: 'IT Support Services',
  },
  {
    term: 'Onsite Attendance',
    category: 'IT Support',
    definition:
      'An engineer physically attending a client site to carry out agreed tasks, following the client instructions and site rules for the duration of the visit.',
    mihoraNote: 'Access is limited to what the agreed task requires.',
    relatedPath: '/security/',
    relatedLabel: 'Access and Conduct',
  },
  {
    term: 'Availability Check',
    category: 'Dispatch',
    definition:
      'Confirming whether a suitable engineer is available in the area of a site for the timing and skills a request needs, before any visit is agreed.',
    mihoraNote: 'Availability is checked per request — it is confirmed, not assumed.',
    relatedPath: '/status/',
    relatedLabel: 'Request Channels and Guidance',
  },
  {
    term: 'Escalation',
    category: 'Working Together',
    definition:
      'Raising a concern, change, or unexpected issue to the responsible team promptly so it can be addressed, rather than letting it wait until after a visit or assignment.',
    mihoraNote: 'Raise changes early so arrangements can be updated and reconfirmed.',
    relatedPath: '/contact/',
    relatedLabel: 'Contact MIHORA',
  },
];

const SCHEMA_GLOSSARY = {
  '@context': 'https://schema.org',
  '@type': 'DefinedTermSet',
  name: 'MIHORA Dispatch, Permanent Roles and IT Support Glossary',
  url: 'https://mihora.tech/glossary/',
  hasDefinedTerm: GLOSSARY_TERMS.map((item) => ({
    '@type': 'DefinedTerm',
    name: item.term,
    description: item.definition,
  })),
};

export default function Glossary() {
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('All');

  const categories = ['All', 'Dispatch', 'Permanent & Contract', 'IT Support', 'Working Together'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const catMatch = selectedCat === 'All' || item.category === selectedCat;
      const textMatch =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.mihoraNote.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [query, selectedCat]);

  return (
    <div className="flex flex-col w-full">
      <SEOHead
        title="Dispatch & IT Support Glossary | MIHORA.TECH"
        description="Plain-language definitions of field engineer dispatch, permanent placement, contract staffing, and IT support terms used by MIHORA.TECH."
        canonicalPath="/glossary"
        schemaData={SCHEMA_GLOSSARY}
      />

      {/* Header */}
      <section className="w-full bg-surface-container-lowest py-14 lg:py-20 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Reveal>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary font-semibold">
              <BookMarked size={14} />
              <span>Staffing &amp; Support Terminology</span>
            </div>
          </Reveal>

          <MaskTextReveal delay={0.05}>
            <h1 className="font-headline font-extrabold text-4xl sm:text-5xl text-on-surface tracking-tight leading-[1.08] max-w-4xl">
              Dispatch, Permanent Roles &amp; IT Support Glossary
            </h1>
          </MaskTextReveal>

          <Reveal delay={0.12}>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-3xl leading-relaxed">
              Clear definitions of the terms used across MIHORA.TECH services, so a requirement
              can be stated precisely and an arrangement understood by everyone involved.
            </p>
          </Reveal>

          {/* Search & Category Bar */}
          <div className="flex flex-col lg:flex-row gap-4 pt-2 items-stretch lg:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter terms (e.g., dispatch, placement, assignment)..."
                className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low border border-outline/25 rounded-xl text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-xs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={clsx(
                    'px-3 py-2 rounded-lg border transition-all cursor-pointer font-semibold',
                    selectedCat === cat
                      ? 'bg-primary text-white border-primary'
                      : 'bg-surface-container-low border-outline/20 text-on-surface-variant hover:text-on-surface'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Definitions List */}
      <section className="w-full bg-surface py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="font-mono text-xs text-on-surface-variant">
            Showing <strong className="text-on-surface">{filtered.length}</strong> staffing and support definitions
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((item) => (
              <Reveal key={item.term}>
                <article className="surface-card rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="font-mono text-[11px] uppercase tracking-wider font-bold text-primary">
                      {item.category}
                    </div>
                    <h2 className="font-headline text-xl font-bold text-on-surface leading-snug">
                      {item.term}
                    </h2>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {item.definition}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-outline/15 space-y-2">
                    <div className="font-mono text-xs text-on-surface font-medium">
                      <span className="text-primary font-bold">At MIHORA: </span>
                      {item.mihoraNote}
                    </div>
                    <Link
                      to={item.relatedPath}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      <span>{item.relatedLabel}</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
