import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Globe,
  ShieldCheck,
  Terminal,
  Server,
  Layers,
  Building2,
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
  AnimatedCounter,
} from '../components/MotionPrimitives';
import { playUiChime } from '../utils/audio';

const CHAPTERS = [
  {
    phase: 'Principle 01 · Start With the Requirement',
    title: 'The Client States the IT Support Requirement',
    summary:
      'Every engagement starts with what the client actually needs: the role type, the skill required, the location area, and how urgent the requirement is.',
    detail:
      'MIHORA is a service-based B2B dispatch, staffing, and IT support company. Stating the requirement clearly first is what allows a related engineer or candidate to be matched to it.',
    link: { label: 'Submit a Request Brief', path: '/contact/' },
  },
  {
    phase: 'Principle 02 · Right Engineer, Onsite',
    title: 'Dispatching an Engineer Available in the Area',
    summary:
      'For dispatch roles, MIHORA dispatches a related engineer available in the area onsite to the client site to work on the stated requirement.',
    detail:
      'With a ready network of vetted dispatch engineers, dispatch is the core of the service. When a need is ongoing rather than a single visit, permanent placement is the alternative route.',
    link: { label: 'How Dispatch Works', path: '/how-it-works/' },
  },
  {
    phase: 'Principle 03 · Support That Fits the Role',
    title: 'Help Desk, Desktop, Network & Permanent IT Roles',
    summary:
      'IT support needs differ by role, so help desk, desktop support, network support, and permanent IT roles are each matched on skill and location area.',
    detail:
      'Engineers are people matched to roles, not items picked from a catalogue. Each dispatch, placement, and support arrangement is built around the client requirement.',
    link: { label: 'Careers in Dispatch & IT Support', path: '/careers/' },
  },
];

const SCHEMA_OUR_STORY = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': 'https://mihora.tech/our-story/#about',
  url: 'https://mihora.tech/our-story/',
  name: 'Our Story — MIHORA Dispatch, Permanent Placement & IT Support',
  description:
    'MIHORA is a service-based B2B dispatch, staffing, and IT support company in the United States with a ready network of vetted dispatch engineers.',
  mainEntity: {
    '@id': 'https://mihora.tech/#organization',
  },
};

export default function OurStory() {
  return (
    <div className="flex flex-col w-full">
      <SEOHead
        title="Our Story | Dispatch, Permanent Placement & IT Support | MIHORA"
        description="MIHORA is a service-based B2B dispatch, staffing, and IT support company in the United States. A client states an IT support requirement and MIHORA dispatches a related engineer available in the area onsite."
        canonicalPath="/our-story"
        schemaData={SCHEMA_OUR_STORY}
      />

      {/* Editorial Opening Split */}
      <section className="w-full bg-surface-container-lowest py-16 lg:py-24 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary font-semibold">
                  <Compass size={14} />
                  <span>Our Story · MIHORA</span>
                </div>
              </Reveal>

              <MaskTextReveal delay={0.05}>
                <h1 className="font-headline font-extrabold text-4xl sm:text-5xl lg:text-[3.35rem] text-on-surface tracking-tight leading-[1.08]">
                  Built Around Dispatch, Permanent Placement &amp; IT Support
                </h1>
              </MaskTextReveal>

              <Reveal delay={0.14}>
                <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-2xl">
                  Co-founded by{' '}
                  <strong className="text-on-surface font-semibold">M. Matti ul Hasnain</strong> and{' '}
                  <strong className="text-on-surface font-semibold">Omema Iqbal</strong>, MIHORA is a
                  service-based B2B dispatch, staffing, and IT support company in the United States
                  with a ready network of vetted dispatch engineers. A client states an IT support requirement, and MIHORA
                  dispatches a related engineer available in the area onsite.
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-outline/15 text-xs font-mono text-on-surface-variant">
                  <span>DISPATCH ROLES</span>
                  <span className="text-outline">/</span>
                  <span>PERMANENT ROLES</span>
                  <span className="text-outline">/</span>
                  <span className="text-primary font-bold">IT SUPPORT</span>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal direction="left" delay={0.1}>
                <div className="rounded-2xl overflow-hidden border border-outline/25 shadow-xl bg-surface-container-low">
                  <ParallaxFrame offset={20} className="aspect-[16/10]">
                    <img
                      src={VISUAL_ASSETS.commandStudio}
                      alt="MIHORA dispatch field engineer supporting a client onsite in the United States"
                      className="w-full h-full object-cover"
                    />
                  </ParallaxFrame>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Service Lines Visual Band */}
      <section className="w-full bg-surface py-16 lg:py-24 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-widest text-primary font-semibold">
                Service Lines
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-extrabold text-on-surface tracking-tight">
                Dispatch Onsite, Permanent Placement &amp; IT Support
              </h2>
            </div>
            <Link
              to="/company/"
              onClick={() => playUiChime('click')}
              className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1.5"
            >
              <span>Company &amp; Leadership</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Reveal>
              <SpotlightSurface className="surface-card rounded-2xl overflow-hidden h-full flex flex-col">
                <div className="aspect-[16/9] overflow-hidden border-b border-outline/15">
                  <img
                    src={VISUAL_ASSETS.commandStudio}
                    alt="MIHORA field engineer dispatched onsite to a client site in the United States"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between font-mono text-xs text-primary font-bold">
                      <span>Dispatch Roles</span>
                      <span>United States</span>
                    </div>
                    <h3 className="font-headline text-2xl font-bold text-on-surface">
                      Field Engineer Dispatch
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      A client states an IT support requirement — role type, skill, location area, and
                      urgency — and MIHORA dispatches a related engineer available in the area onsite
                      to the client site.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-outline/15 flex items-center justify-between text-xs font-mono text-on-surface-variant">
                    <span>Onsite at client sites · United States</span>
                    <Link to="/contact/" className="text-primary font-semibold hover:underline">
                      Request Dispatch →
                    </Link>
                  </div>
                </div>
              </SpotlightSurface>
            </Reveal>

            <Reveal delay={0.1}>
              <SpotlightSurface className="surface-card rounded-2xl overflow-hidden h-full flex flex-col">
                <div className="aspect-[16/9] overflow-hidden border-b border-outline/15">
                  <img
                    src={VISUAL_ASSETS.systemsEngineeringHub}
                    alt="MIHORA IT support engineer assisting a client onsite in the United States"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between font-mono text-xs text-primary font-bold">
                      <span>Permanent Roles &amp; IT Support</span>
                      <span>United States</span>
                    </div>
                    <h3 className="font-headline text-2xl font-bold text-on-surface">
                      Permanent Placement &amp; IT Support
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Permanent placement for IT roles, plus help desk, desktop support, and network
                      support — each matched to the skill and location area a client requirement
                      describes.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-outline/15 flex items-center justify-between text-xs font-mono text-on-surface-variant">
                    <span>Help desk · Desktop · Network support</span>
                    <Link to="/services/field-engineering/" className="text-primary font-semibold hover:underline">
                      Dispatch &amp; IT Support Roles →
                    </Link>
                  </div>
                </div>
              </SpotlightSurface>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Narrative Chapters */}
      <section className="w-full bg-surface-container-lowest py-16 lg:py-24 border-b border-outline/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-primary font-semibold">
              How We Work
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-extrabold text-on-surface tracking-tight">
              Three Principles Behind Every Request
            </h2>
          </div>

          <div className="divide-y divide-outline/20 border-y border-outline/20">
            {CHAPTERS.map((ch) => (
              <Reveal key={ch.phase}>
                <div className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-4 space-y-1.5">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                      {ch.phase}
                    </div>
                    <h3 className="font-headline text-xl font-bold text-on-surface leading-snug">
                      {ch.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-8 space-y-3">
                    <p className="text-base text-on-surface font-medium leading-relaxed">
                      {ch.summary}
                    </p>
                    <p className="text-sm text-on-surface-variant leading-relaxed">{ch.detail}</p>
                    <div className="pt-1">
                      <Link
                        to={ch.link.path}
                        onClick={() => playUiChime('click')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                      >
                        <span>{ch.link.label}</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Company Focus & Next Steps */}
      <section className="w-full bg-surface py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            <StaggerItem>
              <div className="p-6 rounded-2xl bg-surface-container-low border border-outline/20 space-y-1">
                <div className="font-mono text-xs uppercase text-on-surface-variant">
                  Dispatch Employees
                </div>
                <div className="font-headline text-3xl font-extrabold text-primary">
                  <span>Ready</span>
                </div>
                <div className="text-xs text-on-surface-variant">Field engineers for dispatch roles</div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="p-6 rounded-2xl bg-surface-container-low border border-outline/20 space-y-1">
                <div className="font-mono text-xs uppercase text-on-surface-variant">
                  Service Lines
                </div>
                <div className="font-headline text-3xl font-extrabold text-primary tabular-nums">
                  <AnimatedCounter target={3} />
                </div>
                <div className="text-xs text-on-surface-variant">Dispatch, permanent &amp; IT support</div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="p-6 rounded-2xl bg-surface-container-low border border-outline/20 space-y-1">
                <div className="font-mono text-xs uppercase text-on-surface-variant">
                  Focus
                </div>
                <div className="font-headline text-3xl font-extrabold text-primary">
                  United States
                </div>
                <div className="text-xs text-on-surface-variant">Onsite at client sites</div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="p-6 rounded-2xl bg-surface-container-low border border-outline/20 space-y-1">
                <div className="font-mono text-xs uppercase text-on-surface-variant">
                  Model
                </div>
                <div className="font-headline text-3xl font-extrabold text-primary">
                  Service-Based B2B
                </div>
                <div className="text-xs text-on-surface-variant">Staffing &amp; support for business clients</div>
              </div>
            </StaggerItem>
          </StaggerGrid>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              to="/company/"
              onClick={() => playUiChime('click')}
              className="inline-flex items-center gap-2 px-6 py-3 btn-primary-gradient rounded-lg text-sm font-semibold"
            >
              <Building2 size={16} />
              <span>Meet M. Matti ul Hasnain &amp; Omema Iqbal</span>
            </Link>
            <Link
              to="/tools/"
              onClick={() => playUiChime('click')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-surface-container-lowest border border-outline/30 hover:border-primary text-on-surface rounded-lg text-sm font-semibold transition-colors"
            >
              <Layers size={16} className="text-primary" />
              <span>Open Resources</span>
            </Link>
            <Link
              to="/contact/"
              onClick={() => playUiChime('click')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-surface-container-lowest border border-outline/30 hover:border-primary text-on-surface rounded-lg text-sm font-semibold transition-colors"
            >
              <Globe size={16} className="text-primary" />
              <span>Request Dispatch or IT Support</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
