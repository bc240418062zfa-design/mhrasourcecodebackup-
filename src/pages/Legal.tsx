import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, Scale, Cookie, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { Reveal } from '../components/MotionPrimitives';
import { playUiChime } from '../utils/audio';

type LegalSection = 'all' | 'privacy' | 'terms' | 'disclaimer' | 'security';

export default function Legal() {
  const location = useLocation();
  const [selectedTab, setSelectedTab] = useState<LegalSection>('all');

  useEffect(() => {
    if (location.pathname === '/privacy') setSelectedTab('privacy');
    else if (location.pathname === '/terms') setSelectedTab('terms');
    else if (location.pathname === '/disclaimer') setSelectedTab('disclaimer');
    else setSelectedTab('all');
  }, [location.pathname]);

  const currentBreadcrumbLabel =
    selectedTab === 'privacy'
      ? 'Privacy Policy'
      : selectedTab === 'terms'
      ? 'Terms of Service'
      : selectedTab === 'disclaimer'
      ? 'Disclaimer'
      : 'Legal & Policies';

  const pageHeading =
    selectedTab === 'privacy'
      ? 'Privacy Policy'
      : selectedTab === 'terms'
      ? 'Terms of Service'
      : selectedTab === 'disclaimer'
      ? 'Disclaimer & Service Scope'
      : 'Legal, Privacy & Service Terms';

  const showSection = (id: Exclude<LegalSection, 'all'>) =>
    selectedTab === 'all' || selectedTab === id;

  return (
    <div className="flex flex-col w-full">
      <SEOHead
        title="Legal, Privacy & Service Terms | MIHORA.TECH"
        description="Privacy policy, terms of service, and disclaimer for MIHORA.TECH dispatch roles, permanent placement, and IT support staffing in the United States."
        canonicalPath="/legal"
      />
      <section className="w-full bg-surface-container-lowest py-14 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-outline/20">
        <div className="max-w-4xl mx-auto space-y-6">
          <Breadcrumbs items={[{ label: currentBreadcrumbLabel }]} />
          <Reveal>
            <div className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              Legal &amp; Policies
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-headline font-extrabold text-3xl sm:text-5xl text-on-surface tracking-tight">
              {pageHeading}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Privacy, service terms, and scope disclosures for MIHORA.TECH dispatch roles,
              permanent placement, and IT support staffing.
            </p>
          </Reveal>

          <div className="flex flex-wrap gap-2 pt-2">
            {[
              { id: 'all', label: 'All Policies', path: '/legal' },
              { id: 'privacy', label: 'Privacy Policy', path: '/privacy' },
              { id: 'terms', label: 'Terms of Service', path: '/terms' },
              { id: 'disclaimer', label: 'Disclaimer', path: '/disclaimer' },
            ].map((tab) => {
              const active = selectedTab === tab.id;
              return (
                <Link
                  key={tab.id}
                  to={tab.path}
                  onClick={() => playUiChime('click')}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-surface-container border border-outline/25 text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="w-full bg-surface py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-14">
          {showSection('privacy') && (
            <div id="privacy" className="space-y-4 scroll-mt-24">
              <div className="flex items-center gap-3 text-primary">
                <ShieldCheck size={26} />
                <h2 className="font-headline text-2xl font-bold text-on-surface">Privacy Policy</h2>
              </div>
              <div className="text-on-surface-variant text-base leading-relaxed space-y-4">
                <p>
                  MIHORA.TECH processes the information you provide — such as contact details, site
                  details, requirement descriptions, and candidate background information — to
                  respond to inquiries, check engineer availability, coordinate dispatch visits,
                  and discuss permanent or contract roles.
                </p>
                <p>
                  Information is shared only as needed to handle your request: for example, site
                  and task details with the engineer assigned to a confirmed visit, or candidate
                  details with a hiring organization where a placement discussion is underway.
                  Please do not send sensitive information that a request does not require.
                </p>
                <p>
                  Requests about your information, including access, correction, or deletion, may
                  be directed to{' '}
                  <a href="mailto:support@mihora.tech" className="text-primary font-semibold hover:underline">
                    support@mihora.tech
                  </a>
                  . Candidate inquiries may also be sent to{' '}
                  <a href="mailto:hr@mihora.tech" className="text-primary font-semibold hover:underline">
                    hr@mihora.tech
                  </a>
                  .
                </p>
              </div>
            </div>
          )}

          {showSection('terms') && (
            <div id="terms" className="space-y-4 scroll-mt-24 pt-10 border-t border-outline/20 first:pt-0 first:border-t-0">
              <div className="flex items-center gap-3 text-primary">
                <Scale size={26} />
                <h2 className="font-headline text-2xl font-bold text-on-surface">Terms of Service</h2>
              </div>
              <div className="text-on-surface-variant text-base leading-relaxed space-y-4">
                <p>
                  MIHORA.TECH provides staffing and support services: dispatch roles (field
                  engineer dispatch), permanent roles (permanent placement), and IT support with
                  related staffing, for clients in the United States. Each engagement is scoped
                  and confirmed for the specific requirement, site, and timing.
                </p>
                <p>
                  Engineer availability depends on location, timing, and skills required, and is
                  confirmed for each request before a visit or assignment is agreed. Fees and
                  other commercial terms are confirmed in writing for the specific arrangement
                  before work begins; where a signed agreement exists between MIHORA.TECH and a
                  client, that agreement governs the engagement.
                </p>
                <p>
                  Clients are responsible for accurate requirement details, safe site access, site
                  rules and instructions, and a site contact who can confirm the task. Engineers
                  follow client instructions and site rules while onsite, with access limited to
                  the agreed task. For permanent placement, interviews, selection, and employment
                  terms rest with the hiring organization.
                </p>
                <p>
                  These terms are framed under the laws of the United States; the specific
                  governing law and venue for an engagement are as stated in the written agreement
                  for that engagement.
                </p>
              </div>
            </div>
          )}

          {showSection('disclaimer') && (
            <div id="disclaimer" className="space-y-4 scroll-mt-24 pt-10 border-t border-outline/20 first:pt-0 first:border-t-0">
              <div className="flex items-center gap-3 text-primary">
                <AlertCircle size={26} />
                <h2 className="font-headline text-2xl font-bold text-on-surface">Disclaimer</h2>
              </div>
              <div className="text-on-surface-variant text-base leading-relaxed space-y-4">
                <p>
                  Website content, including illustrative scenarios, checklists, and planning
                  helpers, is provided for general guidance in preparing a request. Scenarios are
                  worked examples only; they do not describe named clients and do not promise
                  particular outcomes, availability, or timing.
                </p>
                <p>
                  Helper outputs are based on the information you enter and are not guarantees.
                  A dispatch visit, assignment, or placement exists only once it has been
                  confirmed in writing for the specific requirement.
                </p>
              </div>
            </div>
          )}

          {(selectedTab === 'all' || selectedTab === 'privacy') && (
            <div id="cookie" className="space-y-4 scroll-mt-24 pt-10 border-t border-outline/20">
              <div className="flex items-center gap-3 text-primary">
                <Cookie size={26} />
                <h2 className="font-headline text-2xl font-bold text-on-surface">Cookie Notice</h2>
              </div>
              <div className="text-on-surface-variant text-base leading-relaxed space-y-4">
                <p>
                  This site stores minimal client preferences (such as theme selection and audio
                  cue state) locally in browser storage, alongside aggregate first-party
                  measurement tags used to understand page use and improve content.
                </p>
              </div>
            </div>
          )}

          {(selectedTab === 'all' || selectedTab === 'security') && (
            <div id="security" className="space-y-4 scroll-mt-24 pt-10 border-t border-outline/20">
              <div className="flex items-center gap-3 text-primary">
                <Lock size={26} />
                <h2 className="font-headline text-2xl font-bold text-on-surface">Security &amp; Conduct</h2>
              </div>
              <div className="text-on-surface-variant text-base leading-relaxed space-y-4">
                <p>
                  Engineers attending a client site follow the client instructions and site rules,
                  and access to areas, systems, and information is limited to what the agreed task
                  requires. Site-specific requirements, such as check-in procedures or additional
                  paperwork, are agreed in writing before a visit.
                </p>
                <p>
                  Concerns about a visit, assignment, or this website may be reported to{' '}
                  <a href="mailto:support@mihora.tech" className="text-primary font-semibold hover:underline">
                    support@mihora.tech
                  </a>
                  . Dispatch-specific matters may be sent to{' '}
                  <a href="mailto:dispatch@mihora.tech" className="text-primary font-semibold hover:underline">
                    dispatch@mihora.tech
                  </a>
                  .
                </p>
              </div>
            </div>
          )}

          <div className="pt-8 border-t border-outline/20 flex items-center justify-between">
            <span className="text-xs font-mono text-on-surface-variant">
              MIHORA.TECH · UNITED STATES
            </span>
            <Link
              to="/contact/"
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>Legal Inquiries</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
