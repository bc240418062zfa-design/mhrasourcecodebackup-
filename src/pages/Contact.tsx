import React, { useState } from 'react';
import { Mail, MapPin, Globe, CheckCircle2, Send, Terminal, Shield, RefreshCw } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import {
  Reveal,
  MaskTextReveal,
  SpotlightSurface,
  MagneticWrapper,
} from '../components/MotionPrimitives';
import { playUiChime } from '../utils/audio';
import { VISUAL_ASSETS } from '../assets/visuals';

interface ContactFormData {
  fullName: string;
  email: string;
  organization: string;
  discipline: string;
  skill: string;
  locationArea: string;
  budget: string;
  message: string;
}

const INITIAL_FORM: ContactFormData = {
  fullName: '',
  email: '',
  organization: '',
  discipline: 'Dispatch Role',
  skill: '',
  locationArea: '',
  budget: 'Planned',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [ticketId, setTicketId] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playUiChime('click');
    setFormStatus('submitting');

    setTimeout(() => {
      const generatedTicket = `MIH-${Math.floor(100000 + Math.random() * 900000)}`;
      setTicketId(generatedTicket);
      setFormStatus('success');
      playUiChime('success');
    }, 850);
  };

  const handleReset = () => {
    playUiChime('click');
    setFormData(INITIAL_FORM);
    setFormStatus('idle');
  };

  return (
    <div className="flex flex-col w-full">
      <SEOHead canonicalPath="/contact" />

      {/* Dispatch & Staffing Hero Header */}
      <section className="w-full obsidian-band obsidian-grid border-b border-white/10 py-14 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <Breadcrumbs items={[{ label: 'Contact & Dispatch' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <Reveal>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-amber-400 font-semibold">
                  <Shield size={14} />
                  <span>Dispatch &amp; Staffing · United States</span>
                </div>
              </Reveal>
              <MaskTextReveal delay={0.05}>
                <h1 className="font-headline text-3xl sm:text-5xl text-white tracking-tight leading-[1.08] font-extrabold">
                  Request a Dispatch Engineer or IT Support
                </h1>
              </MaskTextReveal>
              <Reveal delay={0.1}>
                <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                  Tell us the IT support requirement, the skill needed, and the location area. MIHORA dispatches a related engineer available in the area onsite, and also supports permanent placement and IT support roles.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 divide-x divide-white/15 border border-white/15 bg-black/35 rounded-xl overflow-hidden">
              <div className="p-4">
                <div className="text-[11px] font-mono uppercase text-slate-400">Dispatch Employees</div>
                <div className="font-headline text-2xl font-extrabold text-amber-400 mt-0.5 tabular-nums">
                  180
                </div>
              </div>
              <div className="p-4">
                <div className="text-[11px] font-mono uppercase text-slate-400">Service Focus</div>
                <div className="font-headline text-2xl font-extrabold text-white mt-0.5 tabular-nums">
                  United States
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Contact Desk */}
      <section className="relative w-full bg-surface px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-4">
              <SpotlightSurface className="surface-card rounded-2xl overflow-hidden">
                <div className="relative h-28 w-full overflow-hidden border-b border-outline/15">
                  <img
                    src={VISUAL_ASSETS.commandStudio}
                    alt="MIHORA dispatch field engineer supporting a client onsite in the United States"
                    className="w-full h-full object-cover"
                  />
                  <div data-photo-overlay="true" className="contents">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-5 font-mono text-[11px] uppercase tracking-wider text-amber-400 font-bold">
                      United States &middot; Onsite at Client Sites
                    </span>
                  </div>
                </div>
                <div className="p-6 flex gap-4 items-start">
                  <MapPin className="text-primary mt-0.5 shrink-0" size={22} />
                  <div className="space-y-1">
                    <div className="font-mono text-[11px] text-primary uppercase tracking-wider font-semibold">
                      Dispatch Roles · United States
                    </div>
                    <h2 className="font-headline text-base text-on-surface font-bold">
                      Field Engineer Dispatch
                    </h2>
                    <p className="text-sm text-on-surface-variant">
                      A client states an IT support requirement, and MIHORA dispatches a related engineer available in the area onsite at the client site.
                    </p>
                    <p className="font-mono text-[11px] text-on-surface-variant pt-0.5 tabular-nums">
                      United States
                    </p>
                  </div>
                </div>
              </SpotlightSurface>

              <SpotlightSurface className="surface-card rounded-2xl overflow-hidden">
                <div className="relative h-28 w-full overflow-hidden border-b border-outline/15">
                  <img
                    src={VISUAL_ASSETS.systemsEngineeringHub}
                    alt="MIHORA IT support engineer assisting a client onsite in the United States"
                    className="w-full h-full object-cover"
                  />
                  <div data-photo-overlay="true" className="contents">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-5 font-mono text-[11px] uppercase tracking-wider text-amber-400 font-bold">
                      United States &middot; Permanent &amp; IT Support
                    </span>
                  </div>
                </div>
                <div className="p-6 flex gap-4 items-start">
                  <MapPin className="text-primary mt-0.5 shrink-0" size={22} />
                  <div className="space-y-1">
                    <div className="font-mono text-[11px] text-primary uppercase tracking-wider font-semibold">
                      Permanent Roles &amp; IT Support · United States
                    </div>
                    <h2 className="font-headline text-base text-on-surface font-bold">
                      Permanent Placement &amp; IT Support
                    </h2>
                    <p className="text-sm text-on-surface-variant">
                      Permanent placement for IT roles, plus help desk, desktop support, and network support matched to the stated requirement.
                    </p>
                    <p className="font-mono text-[11px] text-on-surface-variant pt-0.5 tabular-nums">
                      United States
                    </p>
                  </div>
                </div>
              </SpotlightSurface>

              <SpotlightSurface className="surface-card p-6 rounded-2xl flex gap-4 items-start">
                <Globe className="text-primary mt-0.5 shrink-0" size={22} />
                <div className="space-y-1">
                  <h2 className="font-headline text-base text-on-surface font-bold">How Dispatch Works</h2>
                  <p className="text-sm text-on-surface-variant">
                    State the role type, skill, location area, and urgency in the brief, and MIHORA reviews the requirement against engineers available in the area.
                  </p>
                </div>
              </SpotlightSurface>

              <SpotlightSurface className="surface-card p-6 rounded-2xl flex gap-4 items-start">
                <Mail className="text-primary mt-0.5 shrink-0" size={22} />
                <div className="space-y-1">
                  <h2 className="font-headline text-base text-on-surface font-bold">Direct Contact Directory</h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 font-mono text-sm pt-1">
                    <li>
                      <span className="block text-[11px] uppercase tracking-wider text-on-surface-variant">Dispatch · Dispatch &amp; staffing requests</span>
                      <a href="mailto:dispatch@mihora.tech" className="text-primary hover:underline font-semibold break-all">
                        dispatch@mihora.tech
                      </a>
                    </li>
                    <li>
                      <span className="block text-[11px] uppercase tracking-wider text-on-surface-variant">Support · IT support enquiries</span>
                      <a href="mailto:support@mihora.tech" className="text-primary hover:underline font-semibold break-all">
                        support@mihora.tech
                      </a>
                    </li>
                    <li>
                      <span className="block text-[11px] uppercase tracking-wider text-on-surface-variant">HR · Careers &amp; HR</span>
                      <a href="mailto:dispatch@mihora.tech" className="text-primary hover:underline font-semibold break-all">
                        hr@mihora.tech
                      </a>
                    </li>
                  </ul>
                  <p className="font-mono text-[11px] text-on-surface-variant pt-0.5">
                    Dispatch requests: dispatch@mihora.tech · Support: support@mihora.tech · Careers: hr@mihora.tech
                  </p>
                </div>
              </SpotlightSurface>
            </div>

            <div className="lg:col-span-7 flex items-start justify-center">
              <div className="w-full surface-card p-6 sm:p-8 lg:p-10 rounded-2xl shadow-lg">
                {formStatus === 'success' ? (
                  <div className="flex flex-col items-center text-center space-y-5 py-8">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 flex items-center justify-center text-emerald-500">
                      <CheckCircle2 size={36} />
                    </div>
                    <div className="space-y-2">
                      <span className="font-mono text-xs text-primary font-semibold tracking-widest uppercase">
                        Request Brief Noted
                      </span>
                      <h2 className="font-headline text-2xl sm:text-3xl text-on-surface font-extrabold">
                        Thank You — Brief Received
                      </h2>
                      <p className="text-sm sm:text-base text-on-surface-variant max-w-md">
                        Your dispatch and staffing brief has been noted. For a dispatch request, you can also email the same details to dispatch@mihora.tech so the dispatch team receives them directly.
                      </p>
                    </div>

                    <div className="w-full max-w-md bg-surface-container-low p-5 rounded-xl font-mono text-xs text-left space-y-2 border border-outline/20">
                      <div className="flex justify-between">
                        <span className="text-on-surface-variant">Reference:</span>
                        <span className="text-primary font-bold">{ticketId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-on-surface-variant">Organization:</span>
                        <span className="text-on-surface">{formData.organization || 'Not provided'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-on-surface-variant">Role Type:</span>
                        <span className="text-secondary font-semibold">{formData.discipline}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-on-surface-variant">Skill:</span>
                        <span className="text-on-surface">{formData.skill || 'Not provided'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-on-surface-variant">Location Area:</span>
                        <span className="text-on-surface">{formData.locationArea || 'Not provided'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-on-surface-variant">Urgency:</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{formData.budget}</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                      <button
                        onClick={handleReset}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-surface-container hover:bg-surface-container-high border border-outline/30 text-on-surface text-xs font-semibold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                        type="button"
                      >
                        <RefreshCw size={15} />
                        <span>Submit Another Brief</span>
                      </button>
                      <a
                        href="mailto:hr@mihora.tech"
                        className="inline-flex items-center gap-2 px-5 py-2.5 btn-primary-gradient text-xs font-semibold uppercase tracking-wider rounded-lg transition-all"
                      >
                        <Terminal size={15} />
                        <span>Email Dispatch Directly</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="border-b border-outline/20 pb-4 flex items-center justify-between">
                      <div>
                        <span className="font-mono text-xs text-primary tracking-wider uppercase font-semibold">
                          Dispatch &amp; Staffing Intake
                        </span>
                        <h2 className="font-headline text-xl sm:text-2xl text-on-surface font-extrabold mt-0.5">
                          Dispatch &amp; Staffing Request Brief
                        </h2>
                      </div>
                      <Shield className="text-primary w-6 h-6 hidden sm:block shrink-0" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="contact-fullName" className="text-xs uppercase font-mono font-semibold text-on-surface-variant block">
                          Full Name *
                        </label>
                        <input
                          id="contact-fullName"
                          type="text"
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Your name"
                          className="w-full bg-surface-container-low border border-outline/25 focus:border-primary p-3 rounded-xl text-on-surface text-sm focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="contact-email" className="text-xs uppercase font-mono font-semibold text-on-surface-variant block">
                          Work Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@organization.com"
                          className="w-full bg-surface-container-low border border-outline/25 focus:border-primary p-3 rounded-xl text-on-surface text-sm focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="contact-organization" className="text-xs uppercase font-mono font-semibold text-on-surface-variant block">
                          Company / Organization
                        </label>
                        <input
                          id="contact-organization"
                          type="text"
                          name="organization"
                          value={formData.organization}
                          onChange={handleChange}
                          placeholder="Company or organization name"
                          className="w-full bg-surface-container-low border border-outline/25 focus:border-primary p-3 rounded-xl text-on-surface text-sm focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="discipline-select" className="text-xs uppercase font-mono font-semibold text-on-surface-variant block">
                          Role Type
                        </label>
                        <select
                          id="discipline-select"
                          name="discipline"
                          value={formData.discipline}
                          onChange={handleChange}
                          className="w-full bg-surface-container-low border border-outline/25 focus:border-primary p-3 rounded-xl text-on-surface text-sm focus:outline-none transition-colors"
                        >
                          <option value="Dispatch Role">Dispatch Role — field engineer onsite</option>
                          <option value="Permanent Role">Permanent Role — permanent placement</option>
                          <option value="IT Support">IT Support — help desk / desktop / network</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="contact-skill" className="text-xs uppercase font-mono font-semibold text-on-surface-variant block">
                          Skill Required *
                        </label>
                        <input
                          id="contact-skill"
                          type="text"
                          name="skill"
                          required
                          value={formData.skill}
                          onChange={handleChange}
                          placeholder="e.g. Desktop support, network support"
                          className="w-full bg-surface-container-low border border-outline/25 focus:border-primary p-3 rounded-xl text-on-surface text-sm focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="contact-locationArea" className="text-xs uppercase font-mono font-semibold text-on-surface-variant block">
                          Location Area *
                        </label>
                        <input
                          id="contact-locationArea"
                          type="text"
                          name="locationArea"
                          required
                          value={formData.locationArea}
                          onChange={handleChange}
                          placeholder="City / area in the United States"
                          className="w-full bg-surface-container-low border border-outline/25 focus:border-primary p-3 rounded-xl text-on-surface text-sm focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="budget-select" className="text-xs uppercase font-mono font-semibold text-on-surface-variant block">
                        Urgency
                      </label>
                      <select
                        id="budget-select"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full bg-surface-container-low border border-outline/25 focus:border-primary p-3 rounded-xl text-on-surface text-sm focus:outline-none transition-colors"
                      >
                        <option value="Urgent">Urgent — support needed as soon as possible</option>
                        <option value="Soon">Soon — support needed in the near term</option>
                        <option value="Planned">Planned — upcoming requirement</option>
                        <option value="Exploring">Exploring — discussing options first</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-message" className="text-xs uppercase font-mono font-semibold text-on-surface-variant block">
                        Requirement Description *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Describe the IT support requirement, the client site, the tasks involved, and any timing details..."
                        className="w-full bg-surface-container-low border border-outline/25 focus:border-primary p-3 rounded-xl text-on-surface text-sm focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="font-mono text-xs text-on-surface-variant">
                        Dispatch requests: <span className="text-primary font-semibold">dispatch@mihora.tech</span>
                      </div>
                      <MagneticWrapper className="w-full sm:w-auto">
                        <button
                          type="submit"
                          disabled={formStatus === 'submitting'}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 btn-primary-gradient text-xs uppercase tracking-widest font-semibold rounded-lg transition-all disabled:opacity-50 cursor-pointer"
                        >
                          {formStatus === 'submitting' ? (
                            <>
                              <RefreshCw size={15} className="animate-spin" />
                              <span>Sending...</span>
                            </>
                          ) : (
                            <>
                              <Send size={15} />
                              <span>Submit Request</span>
                            </>
                          )}
                        </button>
                      </MagneticWrapper>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
