import React, { useState } from 'react';
import {
  Calculator, CheckCircle2,
  ArrowRight, Printer, Send
} from 'lucide-react';
import { playUiChime } from '../utils/audio';

interface RequestState {
  engagement: 'Field Engineer Dispatch' | 'Permanent IT Placement' | 'Desktop & Help Desk Support' | 'Network Support Staffing';
  setting: 'Onsite at Client Site (US)' | 'Permanent Role at Client Site (US)' | 'Project-Based Onsite Support (US)';
  siteCount: number;
  engineersPerSite: number;
  duration: 'Single Visit' | 'Short-Term Project' | 'Recurring Cover' | 'Permanent Role';
  skillFocus: 'Desktop & End-User Support' | 'Network & Connectivity Support' | 'General IT Support' | 'Help Desk Support';
  siteAccessReady: boolean;
}

/**
 * Dispatch request builder. It helps a client set out a requirement and
 * prepares an email to dispatch@mihora.tech. It does not confirm engineer
 * availability, pricing, or response times — availability of a related
 * engineer in the area is confirmed per request after the email is sent.
 * The section id is kept so existing links to this anchor keep working.
 */
export function DispatchRequestBuilder() {
  const [request, setRequest] = useState<RequestState>({
    engagement: 'Field Engineer Dispatch',
    setting: 'Onsite at Client Site (US)',
    siteCount: 1,
    engineersPerSite: 1,
    duration: 'Single Visit',
    skillFocus: 'General IT Support',
    siteAccessReady: false
  });

  const [activeStep, setActiveStep] = useState<number>(1);
  const [generatedRefId, setGeneratedRefId] = useState<string>('MHR-DISPATCH-DRAFT');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [clientContact, setClientContact] = useState({ name: '', organization: '', email: '' });

  const totalEngineers = request.siteCount * request.engineersPerSite;
  const contactEmail = request.engagement === 'Permanent IT Placement' || request.duration === 'Permanent Role'
    ? 'hr@mihora.tech'
    : 'dispatch@mihora.tech';

  const handleNextStep = () => {
    playUiChime('click');
    if (activeStep === 3) {
      const randomCode = Math.floor(1000 + Math.random() * 9000);
      setGeneratedRefId(`MHR-DISPATCH-${randomCode}`);
    }
    setActiveStep(prev => Math.min(prev + 1, 4));
  };

  const handlePrevStep = () => {
    playUiChime('click');
    setActiveStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    playUiChime('success');
    const subject = encodeURIComponent(`MIHORA requirement ${generatedRefId}: ${request.engagement}`);
    const body = encodeURIComponent([
      `Name: ${clientContact.name}`,
      `Organization: ${clientContact.organization}`,
      `Email: ${clientContact.email}`,
      '',
      `Engagement: ${request.engagement}`,
      `Setting: ${request.setting}`,
      `Sites: ${request.siteCount}`,
      `Engineers per site: ${request.engineersPerSite} (total ${totalEngineers})`,
      `Duration: ${request.duration}`,
      `Skill focus: ${request.skillFocus}`,
      `Site access details ready to share: ${request.siteAccessReady ? 'Yes' : 'Not yet'}`,
      '',
      'Site location(s) and IT support requirement:',
      '(Please add the site location and describe the requirement here.)',
    ].join('\n'));
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handlePrint = () => {
    playUiChime('click');
    window.print();
  };

  return (
    <section id="requirement-builder" className="w-full bg-surface px-margin-mobile lg:px-margin py-space-xl border-b border-outline/20">
      <div className="max-w-7xl mx-auto space-y-space-lg">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-high rounded-lg text-primary font-mono text-xs font-bold uppercase tracking-widest border border-outline/30">
            <Calculator size={13} className="text-secondary" />
            <span>DISPATCH &amp; PERMANENT ROLES • REQUIREMENT BUILDER</span>
          </div>
          <h2 className="font-headline-lg text-headline-lg font-black uppercase text-on-surface tracking-tight">
            Dispatch Request Builder
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Set out your IT support requirement — engagement type, sites, engineers, and skill focus — then send it to MIHORA. Availability of a related engineer in the area is confirmed per request.
          </p>
        </div>

        {/* Step Indicator Bar */}
        <div className="max-w-3xl mx-auto grid grid-cols-4 gap-2 font-mono text-xs">
          {[
            { step: 1, label: 'Engagement' },
            { step: 2, label: 'Sites & Engineers' },
            { step: 3, label: 'Duration & Skills' },
            { step: 4, label: 'Request Summary' }
          ].map((s) => (
            <button
              key={s.step}
              onClick={() => {
                playUiChime('click');
                setActiveStep(s.step);
              }}
              className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                activeStep === s.step
                  ? 'bg-primary text-on-primary font-bold border-primary shadow-sm'
                  : activeStep > s.step
                  ? 'bg-surface-container-high text-emerald-500 border-emerald-500/40'
                  : 'bg-surface-container text-outline border-outline/20'
              }`}
            >
              <div className="text-[10px] uppercase">Step 0{s.step}</div>
              <div className="truncate font-semibold">{s.label}</div>
            </button>
          ))}
        </div>

        {/* Wizard Container */}
        <div className="max-w-4xl mx-auto p-space-lg bg-surface-container-lowest rounded-2xl border border-outline/30 shadow-md">

          {/* STEP 1: ENGAGEMENT & SETTING */}
          {activeStep === 1 && (
            <div className="space-y-space-md">
              <div className="space-y-1 border-b border-outline/20 pb-space-xs">
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-extrabold">
                  Step 1: Select Engagement Type &amp; Setting
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Dispatch sends a related engineer available in the area to your site. Permanent placement fills a long-term role.
                </p>
              </div>

              {/* Engagement Selection */}
              <div className="space-y-2">
                <label className="font-mono text-xs text-outline font-bold uppercase">
                  Engagement Type:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-xs">
                  {[
                    'Field Engineer Dispatch',
                    'Permanent IT Placement',
                    'Desktop & Help Desk Support',
                    'Network Support Staffing'
                  ].map((eng) => (
                    <button
                      key={eng}
                      type="button"
                      onClick={() => setRequest({ ...request, engagement: eng as RequestState['engagement'] })}
                      className={`p-space-sm rounded-xl border text-left transition-all cursor-pointer ${
                        request.engagement === eng
                          ? 'bg-surface-container-highest border-primary text-primary font-bold shadow-sm'
                          : 'bg-surface-container-low border-outline/20 text-on-surface hover:border-outline/40'
                      }`}
                    >
                      <div className="font-headline-sm text-sm">{eng}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Setting Selection */}
              <div className="space-y-2">
                <label className="font-mono text-xs text-outline font-bold uppercase">
                  Work Setting:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-xs">
                  {[
                    'Onsite at Client Site (US)',
                    'Permanent Role at Client Site (US)',
                    'Project-Based Onsite Support (US)'
                  ].map((setting) => (
                    <button
                      key={setting}
                      type="button"
                      onClick={() => setRequest({ ...request, setting: setting as RequestState['setting'] })}
                      className={`p-space-sm rounded-xl border text-left transition-all cursor-pointer ${
                        request.setting === setting
                          ? 'bg-surface-container-highest border-primary text-primary font-bold shadow-sm'
                          : 'bg-surface-container-low border-outline/20 text-on-surface hover:border-outline/40'
                      }`}
                    >
                      <div className="font-headline-sm text-xs">{setting}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: SITES & ENGINEERS */}
          {activeStep === 2 && (
            <div className="space-y-space-md">
              <div className="space-y-1 border-b border-outline/20 pb-space-xs">
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-extrabold">
                  Step 2: Sites &amp; Engineers Needed
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Availability is checked per site location, so the number of sites and engineers per site shapes the requirement.
                </p>
              </div>

              {/* Site Count Slider */}
              <div className="space-y-2 p-space-sm bg-surface-container-low rounded-xl border border-outline/20">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-outline font-bold uppercase">Number of Sites:</span>
                  <span className="text-base font-black text-primary">{request.siteCount} {request.siteCount === 1 ? 'Site' : 'Sites'}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="1"
                  value={request.siteCount}
                  onChange={(e) => setRequest({ ...request, siteCount: parseInt(e.target.value) })}
                  className="w-full accent-primary cursor-pointer"
                />
                <div className="flex justify-between font-mono text-[10px] text-outline">
                  <span>1 Site</span>
                  <span>5 Sites</span>
                  <span>20 Sites</span>
                </div>
              </div>

              {/* Engineers Per Site Slider */}
              <div className="space-y-2 p-space-sm bg-surface-container-low rounded-xl border border-outline/20">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-outline font-bold uppercase">Engineers per Site:</span>
                  <span className="text-base font-black text-secondary">{request.engineersPerSite} {request.engineersPerSite === 1 ? 'Engineer' : 'Engineers'}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={request.engineersPerSite}
                  onChange={(e) => setRequest({ ...request, engineersPerSite: parseInt(e.target.value) })}
                  className="w-full accent-secondary cursor-pointer"
                />
                <div className="flex justify-between font-mono text-[10px] text-outline">
                  <span>1 Engineer</span>
                  <span>5 Engineers</span>
                  <span>10 Engineers</span>
                </div>
              </div>

              {/* Summary Box */}
              <div className="grid grid-cols-3 gap-space-xs font-mono text-xs text-center">
                <div className="p-3 bg-surface-container rounded-xl border border-outline/20">
                  <div className="text-[10px] text-outline uppercase font-bold">Sites</div>
                  <div className="text-base font-black text-on-surface">{request.siteCount}</div>
                </div>
                <div className="p-3 bg-surface-container rounded-xl border border-outline/20">
                  <div className="text-[10px] text-outline uppercase font-bold">Engineers / Site</div>
                  <div className="text-base font-black text-emerald-500">{request.engineersPerSite}</div>
                </div>
                <div className="p-3 bg-surface-container rounded-xl border border-outline/20">
                  <div className="text-[10px] text-outline uppercase font-bold">Total Engineers</div>
                  <div className="text-base font-black text-primary">{totalEngineers}</div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: DURATION & SKILLS */}
          {activeStep === 3 && (
            <div className="space-y-space-md">
              <div className="space-y-1 border-b border-outline/20 pb-space-xs">
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-extrabold">
                  Step 3: Duration &amp; Skill Focus
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  How long is support needed, and which skills should the engineer bring to the stated requirement?
                </p>
              </div>

              {/* Duration Selection */}
              <div className="space-y-2">
                <label className="font-mono text-xs text-outline font-bold uppercase">
                  Duration:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-xs">
                  {[
                    'Single Visit',
                    'Short-Term Project',
                    'Recurring Cover',
                    'Permanent Role'
                  ].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setRequest({ ...request, duration: d as RequestState['duration'] })}
                      className={`p-space-sm rounded-xl border text-left transition-all cursor-pointer ${
                        request.duration === d
                          ? 'bg-surface-container-highest border-primary text-primary font-bold shadow-sm'
                          : 'bg-surface-container-low border-outline/20 text-on-surface hover:border-outline/40'
                      }`}
                    >
                      <div className="font-headline-sm text-sm">{d}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Skill Focus Selection */}
              <div className="space-y-2">
                <label className="font-mono text-xs text-outline font-bold uppercase">
                  Skill Focus:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-xs">
                  {[
                    'Desktop & End-User Support',
                    'Network & Connectivity Support',
                    'General IT Support',
                    'Help Desk Support'
                  ].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRequest({ ...request, skillFocus: s as RequestState['skillFocus'] })}
                      className={`p-space-sm rounded-xl border text-left transition-all cursor-pointer ${
                        request.skillFocus === s
                          ? 'bg-surface-container-highest border-primary text-primary font-bold shadow-sm'
                          : 'bg-surface-container-low border-outline/20 text-on-surface hover:border-outline/40'
                      }`}
                    >
                      <div className="font-headline-sm text-sm">{s}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Site Access Checkbox */}
              <div className="p-space-sm bg-surface-container-low rounded-xl border border-outline/20 flex items-center justify-between cursor-pointer"
                   onClick={() => setRequest({ ...request, siteAccessReady: !request.siteAccessReady })}>
                <div className="space-y-0.5">
                  <div className="font-headline-sm text-sm font-bold text-on-surface">
                    Site access details are ready to share
                  </div>
                  <div className="font-body-sm text-xs text-on-surface-variant">
                    Access and confidentiality expectations are agreed as part of the requirement before an engineer attends.
                  </div>
                </div>
                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${
                  request.siteAccessReady ? 'bg-primary border-primary text-on-primary' : 'border-outline/40'
                }`}>
                  {request.siteAccessReady && <CheckCircle2 size={14} />}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: REQUEST SUMMARY */}
          {activeStep === 4 && (
            <div className="space-y-space-md print:space-y-2">

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs border-b border-outline/20 pb-space-xs">
                <div>
                  <span className="text-[11px] font-mono text-primary font-bold tracking-widest uppercase">
                    Requirement Summary
                  </span>
                  <h3 className="font-headline-md text-headline-md text-on-surface font-black">
                    Dispatch / Placement Request
                  </h3>
                </div>
                <div className="font-mono text-xs px-3 py-1.5 bg-surface-container rounded-lg border border-outline/30 text-on-surface font-bold">
                  DRAFT REF: <span className="text-secondary">{generatedRefId}</span>
                </div>
              </div>

              {/* Summary Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-sm font-mono text-xs">
                <div className="p-3 bg-surface-container-low rounded-xl border border-outline/20 space-y-1">
                  <div className="text-outline uppercase text-[10px] font-bold">Engagement</div>
                  <div className="font-bold text-on-surface">{request.engagement}</div>
                </div>

                <div className="p-3 bg-surface-container-low rounded-xl border border-outline/20 space-y-1">
                  <div className="text-outline uppercase text-[10px] font-bold">Setting</div>
                  <div className="font-bold text-on-surface">{request.setting}</div>
                </div>

                <div className="p-3 bg-surface-container-low rounded-xl border border-outline/20 space-y-1">
                  <div className="text-outline uppercase text-[10px] font-bold">Sites &amp; Engineers</div>
                  <div className="font-bold text-primary">{request.siteCount} {request.siteCount === 1 ? 'site' : 'sites'} • {totalEngineers} {totalEngineers === 1 ? 'engineer' : 'engineers'} total</div>
                </div>

                <div className="p-3 bg-surface-container-low rounded-xl border border-outline/20 space-y-1">
                  <div className="text-outline uppercase text-[10px] font-bold">Send To</div>
                  <div className="font-bold text-emerald-500">{contactEmail}</div>
                </div>

                <div className="p-3 bg-surface-container-low rounded-xl border border-outline/20 space-y-1">
                  <div className="text-outline uppercase text-[10px] font-bold">Duration</div>
                  <div className="font-bold text-on-surface">{request.duration}</div>
                </div>

                <div className="p-3 bg-surface-container-low rounded-xl border border-outline/20 space-y-1">
                  <div className="text-outline uppercase text-[10px] font-bold">Skill Focus</div>
                  <div className="font-bold text-secondary">{request.skillFocus}</div>
                </div>
              </div>

              <p className="font-body-sm text-xs text-on-surface-variant">
                This builder prepares an email only. It does not confirm engineer availability, pricing, or response times — MIHORA checks for a related engineer available in the area and confirms per request.
              </p>

              {/* Email Preparation */}
              {!submitted ? (
                <form onSubmit={handleSubmitRequest} className="p-space-md bg-surface-container rounded-xl border border-outline/20 space-y-space-sm">
                  <div className="font-mono text-xs text-on-surface font-bold uppercase">
                    Prepare Email to {contactEmail}:
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-xs font-mono text-xs">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={clientContact.name}
                      onChange={(e) => setClientContact({ ...clientContact, name: e.target.value })}
                      className="px-3 py-2 bg-surface-container-highest rounded-lg border border-outline/30 text-on-surface focus:outline-none focus:border-primary"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Organization"
                      value={clientContact.organization}
                      onChange={(e) => setClientContact({ ...clientContact, organization: e.target.value })}
                      className="px-3 py-2 bg-surface-container-highest rounded-lg border border-outline/30 text-on-surface focus:outline-none focus:border-primary"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Work Email"
                      value={clientContact.email}
                      onChange={(e) => setClientContact({ ...clientContact, email: e.target.value })}
                      className="px-3 py-2 bg-surface-container-highest rounded-lg border border-outline/30 text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-space-xs pt-2 border-t border-outline/20">
                    <button
                      type="button"
                      onClick={handlePrint}
                      className="inline-flex items-center gap-1.5 px-3 py-2 bg-surface-container-low hover:bg-surface-container-high border border-outline/30 rounded-lg font-mono text-xs font-bold text-on-surface cursor-pointer"
                    >
                      <Printer size={14} />
                      <span>PRINT / SAVE SUMMARY</span>
                    </button>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-on-primary font-mono text-xs font-bold rounded-xl transition-all cursor-pointer shadow-md active:scale-95"
                    >
                      <Send size={14} />
                      <span>OPEN EMAIL TO {contactEmail.toUpperCase()}</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="p-space-md bg-emerald-500/10 border border-emerald-500/30 rounded-xl space-y-2 text-center font-mono">
                  <div className="inline-flex p-2 bg-emerald-500 text-white rounded-full">
                    <CheckCircle2 size={24} />
                  </div>
                  <h4 className="text-base font-bold text-emerald-600 dark:text-emerald-400">
                    EMAIL DRAFT PREPARED: {generatedRefId}
                  </h4>
                  <p className="text-xs text-on-surface-variant max-w-lg mx-auto font-sans">
                    Your email app should have opened with the requirement addressed to {contactEmail}. Add the site location and requirement details, then send it. Nothing is confirmed until MIHORA replies and checks engineer availability in the area.
                  </p>
                </div>
              )}

            </div>
          )}

          {/* Navigation Controls */}
          {activeStep < 4 && (
            <div className="flex items-center justify-between pt-space-md border-t border-outline/20 mt-space-md">
              <button
                type="button"
                onClick={handlePrevStep}
                disabled={activeStep === 1}
                className="px-4 py-2 bg-surface-container hover:bg-surface-container-high text-on-surface rounded-xl font-mono text-xs font-bold transition-all disabled:opacity-30 cursor-pointer"
              >
                PREVIOUS
              </button>

              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-2 px-5 py-2 bg-primary hover:bg-primary/90 text-on-primary rounded-xl font-mono text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <span>{activeStep === 3 ? 'VIEW REQUEST SUMMARY' : 'NEXT STEP'}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
