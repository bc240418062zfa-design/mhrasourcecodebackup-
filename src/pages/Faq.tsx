import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  HelpCircle, ChevronDown, ChevronUp, Search,
  Award, ArrowRight, BookOpen
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { Reveal } from '../components/MotionPrimitives';

interface FAQItem {
  id: string;
  category: 'About MIHORA' | 'Dispatch Roles' | 'Permanent Roles' | 'IT Support & Contact';
  question: string;
  answer: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    id: 'what-is-mihora',
    category: 'About MIHORA',
    question: 'What is MIHORA.TECH and what does the company do?',
    answer:
      'MIHORA.TECH is a service-based B2B staffing and IT support provider in the United States. A client states an IT support requirement, and MIHORA dispatches a related engineer who is available in the area to attend the client site onsite. MIHORA also provides permanent placement and related IT support staffing.',
  },
  {
    id: 'what-services-are-offered',
    category: 'About MIHORA',
    question: 'What services does MIHORA.TECH provide?',
    answer:
      'Three closely related services: (1) Dispatch Roles — field engineer dispatch for defined onsite IT support requirements; (2) Permanent Roles — permanent placement for long-term hires on your own team; and (3) IT Support — IT support and related staffing, including contract assignments for an agreed period.',
  },
  {
    id: 'how-dispatch-works',
    category: 'Dispatch Roles',
    question: 'How does field engineer dispatch work?',
    answer:
      'You state the requirement, the site area, and your preferred timing by emailing dispatch@mihora.tech. MIHORA checks for a related engineer available in the area, then confirms the scope, timing, and site access details with you before the visit. The engineer attends onsite and works to your instructions and site rules.',
  },
  {
    id: 'dispatch-availability',
    category: 'Dispatch Roles',
    question: 'Is an engineer guaranteed to be available in my area?',
    answer:
      'Availability depends on the site location, timing, and skills required, so it is checked for each specific request and confirmed with you before anything is agreed. MIHORA has a ready network of vetted dispatch engineers, and if a request cannot be matched as stated, that is discussed openly so alternatives can be considered.',
  },
  {
    id: 'what-to-include',
    category: 'Dispatch Roles',
    question: 'What should I include in a dispatch request?',
    answer:
      'Include the IT support task in practical terms, the site city and state, your preferred date and time window, a named site contact, and any access instructions or site rules. Mention equipment involved and anything the engineer should bring or prepare. The dispatch readiness checklist on our Tools page can help you prepare.',
  },
  {
    id: 'multiple-sites',
    category: 'Dispatch Roles',
    question: 'Can you support more than one site?',
    answer:
      'Yes — each site is treated as its own request, with its own location, contact, timing, and access details. That way the engineer and visit details are confirmed site by site rather than assumed to be the same everywhere.',
  },
  {
    id: 'permanent-placement',
    category: 'Permanent Roles',
    question: 'How does permanent placement work?',
    answer:
      'Share the role profile with hr@mihora.tech: responsibilities, required experience, location, and how your hiring process works. MIHORA discusses suitable candidates with you, interviews and selection remain with your organization, and placement terms are confirmed in writing before the start date.',
  },
  {
    id: 'dispatch-vs-permanent',
    category: 'Permanent Roles',
    question: 'Should I choose dispatch, permanent, or contract staffing?',
    answer:
      'Dispatch suits defined onsite tasks as they arise. Permanent placement suits an ongoing role on your own team. Contract staffing suits added capacity for an agreed assignment period. Our Compare page sets out the differences side by side.',
  },
  {
    id: 'careers',
    category: 'Permanent Roles',
    question: 'I am an engineer — how do I express interest in roles?',
    answer:
      'Email hr@mihora.tech with your background, the type of work you are interested in (dispatch, permanent, or contract), and the area you are based in. If a suitable requirement arises, the team can discuss it with you.',
  },
  {
    id: 'it-support-scope',
    category: 'IT Support & Contact',
    question: 'What kind of IT support requirements can I raise?',
    answer:
      'Raise the requirement in practical terms — what is not working, what needs to change, or what hands-on help the site needs. Where preparation can be done before the visit, that helps the onsite work go smoothly. General inquiries go to support@mihora.tech; onsite engineer requests go to dispatch@mihora.tech.',
  },
  {
    id: 'onsite-conduct',
    category: 'IT Support & Contact',
    question: 'How are site access and engineer conduct handled?',
    answer:
      'Engineers follow your instructions and site rules, and access is limited to what the agreed task requires. Anything site-specific, such as check-in procedures, escort requirements, or additional paperwork, is agreed in writing before the visit. See our Security page for the general approach.',
  },
  {
    id: 'pricing',
    category: 'IT Support & Contact',
    question: 'How is pricing handled?',
    answer:
      'Pricing depends on the requirement, location, and engagement model, so it is discussed and confirmed in writing for the specific arrangement before work begins. Email the relevant team with your requirement to start that conversation.',
  },
  {
    id: 'where-served',
    category: 'About MIHORA',
    question: 'Which areas does MIHORA.TECH serve?',
    answer:
      'MIHORA.TECH serves clients in the United States. Because dispatch depends on an engineer being available in the area of your site, availability is checked and confirmed for each request rather than promised in advance for every location.',
  },
  {
    id: 'how-to-contact',
    category: 'IT Support & Contact',
    question: 'How do I contact MIHORA.TECH?',
    answer:
      'For onsite dispatch requests, email dispatch@mihora.tech. For general IT support inquiries, email support@mihora.tech. For permanent roles, contract staffing, and candidate inquiries, email hr@mihora.tech.',
  },
];

export default function Faq() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    'what-is-mihora': true,
    'what-services-are-offered': true,
    'how-dispatch-works': true,
    'permanent-placement': true,
  });
  const [searchQuery, setSearchQuery] = useState('');

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredFaqs = useMemo(() => {
    return FAQ_DATA.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch = !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_DATA.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="w-full pb-20 bg-surface">
      <SEOHead
        title="FAQ: Dispatch, Permanent Roles & IT Support | MIHORA.TECH"
        description="Answers about MIHORA.TECH field engineer dispatch, permanent placement, contract staffing, and IT support in the United States."
        keywords="MIHORA FAQ, field engineer dispatch, permanent placement, IT support staffing, contract staffing"
        canonicalPath="/faq"
        schemaData={faqSchema}
      />

      {/* Hero Header */}
      <section className="w-full border-b border-outline/20 bg-surface-container-lowest py-14 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-6">
          <Breadcrumbs items={[{ label: 'FAQ & Knowledge Base' }]} />

          <div className="space-y-4 text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-primary font-mono text-xs tracking-widest uppercase font-semibold">
                <BookOpen size={14} />
                <span>Dispatch · Permanent Roles · IT Support</span>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="font-headline text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight">
                Frequently Asked Questions
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-on-surface-variant max-w-2xl mx-auto leading-relaxed text-base sm:text-lg">
                Plain answers about how dispatch requests, permanent placement, and IT support
                staffing work at MIHORA.TECH.
              </p>
            </Reveal>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto pt-3">
              <div className="relative flex items-center">
                <Search className="absolute left-4 text-on-surface-variant/60" size={18} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dispatch, permanent roles, or IT support..."
                  className="w-full pl-11 pr-4 py-3 bg-surface-container border border-outline/30 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl text-sm text-on-surface placeholder:text-on-surface-variant/60 outline-none transition-all"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="w-full px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pt-10 space-y-8">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {['All', 'About MIHORA', 'Dispatch Roles', 'Permanent Roles', 'IT Support & Contact'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-surface-container-lowest border border-outline/25 text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3.5">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-16 bg-surface-container-lowest rounded-2xl border border-outline/20 p-8 space-y-3">
              <HelpCircle className="mx-auto text-on-surface-variant/40" size={36} />
              <div className="font-bold text-on-surface">No matching questions found</div>
              <p className="text-sm text-on-surface-variant">
                Try searching for "dispatch", "permanent", "availability", or "contact".
              </p>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = !!openItems[faq.id];
              return (
                <div
                  key={faq.id}
                  className="bg-surface-container-lowest border border-outline/25 rounded-2xl overflow-hidden transition-all hover:border-primary/40"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(faq.id)}
                    className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-primary font-semibold">
                        {faq.category}
                      </span>
                      <h2 className="font-headline text-base sm:text-lg font-bold text-on-surface leading-snug">
                        {faq.question}
                      </h2>
                    </div>
                    <div className="shrink-0 p-1.5 rounded-lg bg-surface-container text-on-surface-variant mt-1">
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-3 text-on-surface-variant text-sm sm:text-base leading-relaxed border-t border-outline/10 bg-surface-container-low/40">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Contact Callout */}
        <div className="mt-12 p-6 sm:p-8 bg-surface-container-low rounded-2xl border border-outline/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-mono text-xs uppercase font-semibold text-primary">
              <Award size={16} />
              <span>Still Have a Question?</span>
            </div>
            <h3 className="font-headline text-xl font-extrabold text-on-surface">
              Talk to the Right Team Directly
            </h3>
            <p className="text-sm text-on-surface-variant max-w-xl">
              Dispatch requests: dispatch@mihora.tech · General IT support: support@mihora.tech ·
              Permanent and contract roles: hr@mihora.tech.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/docs/"
              className="px-4 py-2.5 rounded-lg border border-outline/30 hover:bg-surface-container text-xs font-semibold text-on-surface transition-all flex items-center gap-1.5"
            >
              <span>View Service Guide</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/contact/"
              className="px-4 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-white text-xs font-semibold transition-all flex items-center gap-1.5"
            >
              <span>Contact MIHORA</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
