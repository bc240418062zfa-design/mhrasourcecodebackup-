import {
  PixiWaveBand, AnimeHeadline, AnimeCounter, AnimeMorphShapes,
  HorizontalShowcase, MotionCta, MotionOrbs, AnimeMotionPath, MOTION_TOKENS,
} from '../components/AnimationSuite';

/** Dev-only motion lab (route registered only when import.meta.env.DEV). */
export default function MotionLab() {
  return (
    <div className="w-full">
      <section className="relative obsidian-band obsidian-grid overflow-hidden py-24 px-6">
        <AnimeMorphShapes />
        <MotionOrbs />
        <AnimeMotionPath />
        <div className="relative z-10 max-w-5xl mx-auto space-y-6">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-amber-400">Motion Lab · dev only</div>
          <AnimeHeadline text="Every Engine One Language" className="font-headline text-5xl font-extrabold text-white" />
          <div className="text-3xl font-extrabold text-white"><AnimeCounter target={99.999} decimals={3} suffix="%" /></div>
          <MotionCta><span className="inline-block px-6 py-3 rounded-xl bg-sky-600 text-white font-semibold">Spring CTA</span></MotionCta>
          <pre className="text-xs text-slate-300 bg-black/40 rounded-xl p-4 overflow-auto">
            {JSON.stringify(MOTION_TOKENS, null, 2)}
          </pre>
        </div>
      </section>
      <div className="relative h-52 obsidian-band overflow-hidden">
        <PixiWaveBand />
      </div>
      <HorizontalShowcase items={[
        { label: 'Core Quorum Availability', metric: '99.999% SLA' },
        { label: 'Certified Optical Span', metric: '250,000+ m' },
        { label: 'London — US Hub Watchdesk', metric: '24/7/365' },
      ]} />
    </div>
  );
}
