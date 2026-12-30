import { Link } from 'react-router-dom';
import {
  Building, Globe, Users, Target, ShieldCheck, Zap, ArrowRight, MapPin, Shield
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { VISUAL_ASSETS } from '../assets/visuals';
import {
  Reveal,
  MaskTextReveal,
  SpotlightSurface,
  Tilt3DFrame,
  StaggerGrid,
  StaggerItem,
  AnimatedCounter,
} from '../components/MotionPrimitives';
import { playUiChime } from '../utils/audio';

export default function Company() {
  return (
    <div className="flex flex-col w-full">
      {/* Company Hero */}
      <section id="about" className="w-full obsidian-band obsidian-grid border-b border-white/10 py-14 lg:py-22 px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-10">
          <Breadcrumbs items={[{ label: 'Company & Founders' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">
                  <Building size={14} />
                  <span>About MIHORA · United States</span>
                </div>
              </Reveal>
              <MaskTextReveal delay={0.05}>
                <h1 className="font-headline font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.08]">
                  Dispatch Engineers, Permanent Placement &amp; IT Support
                </h1>
              </MaskTextReveal>
              <Reveal delay={0.1}>
                <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                  MIHORA at mihora.tech is a service-based B2B dispatch, staffing, and IT support company in the United States, distinct from MIHORA VU Study at study.mihora.tech and MIHORA Works at mihora.works. A client states an IT support requirement, and MIHORA dispatches a related engineer available in the area onsite. MIHORA also supports permanent placement and IT support roles, with a ready network of vetted dispatch engineers.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="pt-2 flex items-center gap-4 border-t border-white/15">
                  <div className="h-12 px-3.5 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center shrink-0">
                    <BrandLogo className="h-7 w-auto aspect-[3/2]" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-amber-400 font-bold uppercase tracking-wider">
                      Founded by M. Matti ul Hasnain &amp; Omema Iqbal
                    </p>
                    <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                      Dispatch Roles · Permanent Roles · IT Support
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Tilt3DFrame maxTilt={4}>
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/40 shadow-2xl">
                  <img
                    src={VISUAL_ASSETS.fieldEngineeringEdge}
                    alt="MIHORA dispatch field engineer supporting a client onsite in the United States"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              </Tilt3DFrame>
            </div>
          </div>

          {/* Company Focus Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15 border border-white/15 bg-black/35 rounded-xl overflow-hidden">
            <div className="p-5 space-y-1">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Dispatch Network</div>
              <div className="font-headline text-2xl sm:text-3xl font-extrabold text-white">
                <span>Ready</span>
              </div>
            </div>
            <div className="p-5 space-y-1">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Service Lines</div>
              <div className="font-headline text-2xl sm:text-3xl font-extrabold text-white">
                <AnimatedCounter target={3} />
              </div>
            </div>
            <div className="p-5 space-y-1">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Focus</div>
              <div className="font-headline text-2xl sm:text-3xl font-extrabold text-amber-400">United States</div>
            </div>
            <div className="p-5 space-y-1">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Model</div>
              <div className="font-headline text-2xl sm:text-3xl font-extrabold text-emerald-400">Service-Based B2B</div>
            </div>
          </div>
        </div>
      </section>

      {/* Founders & Executive Leadership */}
      <section id="leadership" className="w-full bg-surface py-16 lg:py-24 px-4 sm:px-6 lg:px-8 border-b border-outline/20 scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-12">
          <Reveal>
            <div className="text-center space-y-2 max-w-3xl mx-auto">
              <div className="font-mono text-xs text-primary uppercase tracking-widest font-semibold">
                Founders &amp; Leadership
              </div>
              <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-extrabold tracking-tight">
                Founded by M. Matti ul Hasnain &amp; Omema Iqbal
              </h2>
              <p className="text-base text-on-surface-variant">
                MIHORA was established by <strong className="text-on-surface">M. Matti ul Hasnain</strong> and{' '}
                <strong className="text-on-surface">Omema Iqbal</strong> as a service-based B2B company focused on dispatch roles, permanent placement, and IT support in the United States.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <StaggerItem>
              <SpotlightSurface className="surface-card rounded-2xl overflow-hidden h-full flex flex-col">
                <div className="p-7 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-4">
                      <img
                        src="/founder-matti.jpg"
                        alt="M. Matti ul Hasnain, Co-Founder of MIHORA"
                        width={80}
                        height={80}
                        className="w-20 h-20 rounded-2xl object-cover border border-outline/25 shrink-0 shadow-md"
                      />
                      <div className="text-right font-mono text-xs">
                        <div className="text-primary font-bold uppercase tracking-wider">Co-Founder</div>
                        <div className="text-on-surface-variant mt-1">United States</div>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-headline text-2xl sm:text-3xl text-on-surface font-extrabold">
                        M. Matti ul Hasnain
                      </h3>
                      <p className="font-mono text-xs text-primary font-semibold mt-1">
                        Dispatch &amp; IT Support
                      </p>
                    </div>
                    <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                      <strong className="text-on-surface">M. Matti ul Hasnain</strong> leads MIHORA&apos;s dispatch, permanent placement, and IT support focus: understanding each client requirement and matching it to a related engineer or role.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-outline/15 flex items-center justify-between font-mono text-xs text-on-surface-variant">
                    <span>Dispatch Roles · Permanent Roles · IT Support</span>
                    <Link to="/our-story/" onClick={() => playUiChime('click')} className="text-primary font-semibold hover:underline shrink-0 ml-2">
                      Our Story →
                    </Link>
                  </div>
                </div>
              </SpotlightSurface>
            </StaggerItem>

            <StaggerItem>
              <SpotlightSurface className="surface-card rounded-2xl overflow-hidden h-full flex flex-col">
                <div className="p-7 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-4">
                      <img
                        src="/founder-omema.jpg"
                        alt="Omema Iqbal, Co-Founder and Operations Director of MIHORA"
                        width={80}
                        height={80}
                        className="w-20 h-20 rounded-2xl object-cover border border-outline/25 shrink-0 shadow-md"
                      />
                      <div className="text-right font-mono text-xs">
                        <div className="text-primary font-bold uppercase tracking-wider">Co-Founder · Operations Director</div>
                        <div className="text-on-surface-variant mt-1">Operations &amp; Staffing Coordination</div>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-headline text-2xl sm:text-3xl text-on-surface font-extrabold">
                        Omema Iqbal
                      </h3>
                      <p className="font-mono text-xs text-primary font-semibold mt-1">
                        Operations &amp; Client Coordination
                      </p>
                    </div>
                    <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                      <strong className="text-on-surface">Omema Iqbal</strong> directs MIHORA&apos;s operations, staffing coordination, and client requirement intake for dispatch, permanent, and IT support roles.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-outline/15 flex items-center justify-between font-mono text-xs text-on-surface-variant">
                    <span>Client Requirements · Engineer Dispatch · Support Coordination</span>
                    <Link to="/partnerships/" onClick={() => playUiChime('click')} className="text-primary font-semibold hover:underline shrink-0 ml-2">
                      Partnerships →
                    </Link>
                  </div>
                </div>
              </SpotlightSurface>
            </StaggerItem>
          </StaggerGrid>

          <Reveal>
            <div className="obsidian-band border border-white/10 rounded-2xl p-7 sm:p-8 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 text-left">
                <div className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-amber-400 shrink-0">
                  <Shield size={24} />
                </div>
                <div>
                  <h3 className="font-headline text-lg font-bold text-white">
                    Direct, Service-Based Engagement
                  </h3>
                  <p className="text-sm text-slate-300">
                    Business clients state an IT support requirement — role type, skill, location area, and urgency — and MIHORA responds with a dispatch, permanent placement, or IT support option.
                  </p>
                </div>
              </div>
              <Link
                to="/contact/"
                onClick={() => playUiChime('click')}
                className="px-6 py-3 btn-primary-gradient text-xs font-semibold rounded-lg transition-all shrink-0 inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Request Dispatch or Staffing</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section id="philosophy" className="w-full bg-surface-container-low py-16 lg:py-24 px-4 sm:px-6 lg:px-8 border-b border-outline/20 scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-10">
          <Reveal>
            <div className="space-y-2 max-w-3xl">
              <div className="font-mono text-xs text-primary uppercase tracking-widest font-semibold">
                How We Work
              </div>
              <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-extrabold tracking-tight">
                Our Approach
              </h2>
              <p className="text-base text-on-surface-variant">
                We start from the client requirement and match people to it: the right skill, in the right area, for the type of role needed.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StaggerItem>
              <SpotlightSurface className="surface-card p-7 rounded-2xl space-y-3 h-full">
                <Target className="text-primary" size={26} />
                <h3 className="font-headline text-xl text-on-surface font-bold">Clear Requirements First</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Role type, skill, location area, and urgency are stated upfront, so the engineer or candidate matched to a requirement fits what was actually asked for.
                </p>
              </SpotlightSurface>
            </StaggerItem>
            <StaggerItem>
              <SpotlightSurface className="surface-card p-7 rounded-2xl space-y-3 h-full">
                <ShieldCheck className="text-primary" size={26} />
                <h3 className="font-headline text-xl text-on-surface font-bold">Onsite Where Needed</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  For dispatch roles, a related engineer available in the area attends the client site onsite to work on the stated IT support requirement.
                </p>
              </SpotlightSurface>
            </StaggerItem>
            <StaggerItem>
              <SpotlightSurface className="surface-card p-7 rounded-2xl space-y-3 h-full">
                <Zap className="text-primary" size={26} />
                <h3 className="font-headline text-xl text-on-surface font-bold">Engineers Are People</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  MIHORA is a staffing and support service. Engineers are people matched to roles, and every engagement is arranged around the client requirement.
                </p>
              </SpotlightSurface>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Service Lines */}
      <section id="service-lines" className="w-full bg-surface py-16 lg:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-10">
          <Reveal>
            <div className="text-center space-y-2 max-w-3xl mx-auto">
              <div className="font-mono text-xs text-primary uppercase font-semibold tracking-widest">
                Service Lines
              </div>
              <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-extrabold tracking-tight">
                What MIHORA Does
              </h2>
              <p className="text-base text-on-surface-variant">
                Three closely related service lines for business clients in the United States.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StaggerItem>
              <SpotlightSurface className="surface-card p-7 rounded-2xl space-y-3 h-full">
                <div className="flex items-center justify-between font-mono text-xs text-primary font-bold uppercase">
                  <span>United States · Dispatch</span>
                  <MapPin size={14} />
                </div>
                <h3 className="font-headline text-xl text-on-surface font-bold">Dispatch Roles</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Field engineer dispatch: a client states an IT support requirement, and MIHORA dispatches a related engineer available in the area onsite.
                </p>
              </SpotlightSurface>
            </StaggerItem>

            <StaggerItem>
              <SpotlightSurface className="surface-card p-7 rounded-2xl space-y-3 h-full">
                <div className="flex items-center justify-between font-mono text-xs text-primary font-bold uppercase">
                  <span>United States · Permanent</span>
                  <MapPin size={14} />
                </div>
                <h3 className="font-headline text-xl text-on-surface font-bold">Permanent Roles</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Permanent placement for IT roles, matched to the role, skill, and location area a client requirement describes.
                </p>
              </SpotlightSurface>
            </StaggerItem>

            <StaggerItem>
              <SpotlightSurface className="surface-card p-7 rounded-2xl space-y-3 h-full">
                <div className="flex items-center justify-between font-mono text-xs text-primary font-bold uppercase">
                  <span>United States · IT Support</span>
                  <Globe size={14} />
                </div>
                <h3 className="font-headline text-xl text-on-surface font-bold">IT Support</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Help desk, desktop support, and network support for business clients, arranged around the stated requirement.
                </p>
              </SpotlightSurface>
            </StaggerItem>
          </StaggerGrid>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 pt-2 text-sm">
            <span>
              <span className="text-on-surface-variant">Dispatch: </span>
              <a href="mailto:dispatch@mihora.tech" className="text-primary font-semibold hover:underline">dispatch@mihora.tech</a>
            </span>
            <span>
              <span className="text-on-surface-variant">Support: </span>
              <a href="mailto:support@mihora.tech" className="text-primary font-semibold hover:underline">support@mihora.tech</a>
            </span>
            <span>
              <span className="text-on-surface-variant">HR: </span>
              <a href="mailto:hr@mihora.tech" className="text-primary font-semibold hover:underline">hr@mihora.tech</a>
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <Link
              to="/our-story/"
              className="px-5 py-2.5 bg-surface-container-lowest border border-outline/25 hover:border-primary/50 text-on-surface text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Read Our Story</span>
            </Link>
            <Link
              to="/security/"
              className="px-5 py-2.5 bg-surface-container-lowest border border-outline/25 hover:border-primary/50 text-on-surface text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors"
            >
              <ShieldCheck size={14} className="text-primary" />
              <span>Security</span>
            </Link>
            <Link
              to="/press/"
              className="px-5 py-2.5 bg-surface-container-lowest border border-outline/25 hover:border-primary/50 text-on-surface text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Press &amp; Company Information</span>
            </Link>
            <Link
              to="/partnerships/"
              className="px-5 py-2.5 bg-surface-container-lowest border border-outline/25 hover:border-primary/50 text-on-surface text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors"
            >
              <Globe size={14} className="text-primary" />
              <span>Staffing &amp; Support Partnerships</span>
            </Link>
            <Link
              to="/careers/"
              className="px-5 py-2.5 bg-surface-container-lowest border border-outline/25 hover:border-primary/50 text-on-surface text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors"
            >
              <Users size={14} className="text-primary" />
              <span>Careers in Dispatch &amp; IT Support</span>
            </Link>
            <Link
              to="/how-it-works/"
              className="px-5 py-2.5 btn-primary-gradient text-xs font-semibold rounded-lg inline-flex items-center gap-1.5"
            >
              <span>How Dispatch Works</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
