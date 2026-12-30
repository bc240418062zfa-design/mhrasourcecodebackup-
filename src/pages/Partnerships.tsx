import { Link } from 'react-router-dom';
import { Globe, Server, Cpu, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import {
  Reveal,
  MaskTextReveal,
  Tilt3DFrame,
  SpotlightSurface,
  StaggerGrid,
  StaggerItem,
  ParallaxFrame,
} from '../components/MotionPrimitives';
import { VISUAL_ASSETS } from '../assets/visuals';
import { playUiChime } from '../utils/audio';

const ALLIANCE_TRACKS = [
  {
    icon: Globe,
    title: 'Staffing & Recruitment Partners',
    description:
      'Staffing and recruitment firms can work with MIHORA on dispatch and permanent IT roles for business clients in the United States.',
    points: [
      'Role type, skill, location area, and urgency stated upfront',
      'Dispatch roles and permanent placement enquiries',
      'Clear requirement briefs before any matching begins',
    ],
  },
  {
    icon: Server,
    title: 'IT Support Service Partners',
    description:
      'IT support providers can partner with MIHORA where a client requirement calls for help desk, desktop support, or network support.',
    points: [
      'Help desk, desktop, and network support requirements',
      'Onsite support at client sites in the United States',
      'Support enquiries routed to support@mihora.tech',
    ],
  },
  {
    icon: Cpu,
    title: 'Field Engineer Partners',
    description:
      'Field engineers and engineer teams interested in dispatch assignments can connect with MIHORA about roles matched to their skill and area.',
    points: [
      'Dispatch assignments onsite at client sites',
      'Roles matched on skill and location area',
      'Careers and HR enquiries routed to hr@mihora.tech',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Business Clients & Referral Partners',
    description:
      'Businesses that need dispatch engineers, permanent IT placement, or IT support — or that refer clients who do — can start with a requirement brief.',
    points: [
      'Dispatch requests routed to dispatch@mihora.tech',
      'Permanent and IT support requirements welcome',
      'Requirement discussed before any engagement is arranged',
    ],
  },
];

export default function Partnerships() {
  return (
    <div className="flex flex-col w-full">
      <SEOHead canonicalPath="/partnerships" />

      {/* Obsidian Hero */}
      <section className="w-full obsidian-band obsidian-grid border-b border-white/10 py-14 lg:py-22 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <Breadcrumbs
            items={[
              { label: 'Company', path: '/company' },
              { label: 'Partnerships' },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <Reveal>
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-amber-400 font-semibold">
                  Staffing &amp; Support Partnerships
                </div>
              </Reveal>
              <MaskTextReveal delay={0.05}>
                <h1 className="font-headline font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.08]">
                  Partner With MIHORA on Dispatch &amp; IT Support
                </h1>
              </MaskTextReveal>
              <Reveal delay={0.1}>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  MIHORA is a service-based B2B dispatch, staffing, and IT support company in the United States with a ready network of vetted dispatch engineers. We welcome partnerships with staffing firms, IT support providers, field engineers, and businesses that need dispatch, permanent placement, or IT support.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    to="/contact/"
                    onClick={() => playUiChime('click')}
                    className="inline-flex items-center gap-2 px-6 py-3 btn-primary-gradient font-semibold rounded-lg text-sm transition-all cursor-pointer"
                  >
                    <span>Propose a Partnership</span>
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    to="/company/"
                    onClick={() => playUiChime('click')}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-white/[0.06] border border-white/20 hover:bg-white/[0.12] text-white font-semibold rounded-lg text-sm transition-all cursor-pointer"
                  >
                    <span>Company Leadership</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Tilt3DFrame maxTilt={4}>
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/40 shadow-2xl">
                  <ParallaxFrame offset={18} className="aspect-[4/3] w-full">
                    <img
                      src={VISUAL_ASSETS.fieldEngineeringEdge}
                      alt="MIHORA dispatch field engineer supporting a client onsite in the United States"
                      className="w-full h-full object-cover"
                    />
                  </ParallaxFrame>
                </div>
              </Tilt3DFrame>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Tracks */}
      <section className="w-full bg-surface py-16 lg:py-24 px-4 sm:px-6 lg:px-8 border-b border-outline/20">
        <div className="max-w-7xl mx-auto space-y-10">
          <Reveal>
            <div className="space-y-2 max-w-3xl">
              <div className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                Collaboration Tracks
              </div>
              <h2 className="font-headline text-2xl sm:text-4xl font-extrabold text-on-surface tracking-tight">
                Four Ways Partners Work With MIHORA
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ALLIANCE_TRACKS.map((track) => {
              const Icon = track.icon;
              return (
                <StaggerItem key={track.title}>
                  <SpotlightSurface className="surface-card p-7 sm:p-8 rounded-2xl space-y-5 h-full flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                        <Icon size={22} />
                      </div>
                      <h3 className="font-headline text-xl font-bold text-on-surface">{track.title}</h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">{track.description}</p>
                    </div>
                    <div className="space-y-2 pt-4 border-t border-outline/15">
                      {track.points.map((p) => (
                        <div key={p} className="flex items-start gap-2.5 text-sm text-on-surface">
                          <CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" />
                          <span>{p}</span>
                        </div>
                      ))}
                    </div>
                  </SpotlightSurface>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Partner CTA */}
      <section className="w-full obsidian-band obsidian-grid py-16 lg:py-22 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Reveal>
            <h2 className="font-headline text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Discuss a Staffing or Support Partnership
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-base text-slate-300 max-w-2xl mx-auto">
              For dispatch and staffing partnerships, email{' '}
              <a href="mailto:dispatch@mihora.tech" className="text-amber-400 font-semibold hover:underline">
                dispatch@mihora.tech
              </a>
              . For IT support partnerships, email support@mihora.tech, and for careers or HR
              enquiries, email hr@mihora.tech — or submit a requirement brief through our contact page.
            </p>
          </Reveal>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              to="/contact/"
              onClick={() => playUiChime('click')}
              className="px-6 py-3 btn-primary-gradient font-semibold rounded-lg text-sm inline-flex items-center gap-2"
            >
              <span>Contact Partner Desk</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/careers/"
              onClick={() => playUiChime('click')}
              className="px-6 py-3 bg-white/[0.06] border border-white/20 hover:bg-white/[0.12] text-white font-semibold rounded-lg text-sm transition-colors"
            >
              Careers in Dispatch &amp; IT Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
