import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';

export const PAPERS = [
  {
    path: '/research/measuring-before-claiming-open-practice-bank/',
    title: 'Measuring Before Claiming: Corpus Structure, Fairness, and a Responsible Evaluation Design for AI Explanations in a 317,948-Item Open Practice Bank',
    meta: 'Empirical corpus study · 28 December 2026 · Version 3.0 · Not peer reviewed',
    summary: 'A complete-census measurement of 317,948 published practice items — 269,224 multiple-choice questions across 435 subjects and 11,067 topics, plus 48,724 subjective questions — covering coverage concentration, answer-position balance, duplicate redundancy, marks-aligned answer discipline, and a pre-registered, fairness-floored evaluation design for AI-generated explanations.',
  },
  {
    path: '/research/third-party-software-assessment-controls-case-study/',
    title: 'Third-Party Software and Assessment Controls in Online Higher Education: A Static-Analysis Case Study of a Learning-Management-System Companion Tool',
    meta: 'Static-analysis case study · 28 December 2026 · Version 2.0 · Not peer reviewed',
    summary: 'A full static-analysis investigation of a third-party learning-management-system companion tool: 2,066 of 2,066 classes, 9,601 methods and all 27 script payloads read, five finding classes evidenced, and demonstrated client-side functionality strictly distinguished from confirmed institutional compromise.',
  },
];

export default function Research() {
  return (
    <div className="w-full bg-surface">
      <SEOHead
        title="Research | MIHORA.TECH"
        description="MIHORA research papers by Muhammad Matti Ul Hasnain, independent researcher and founder-engineer: measured corpus fairness for AI explanations, and a static-analysis case study of third-party software and assessment controls. Not peer reviewed."
        canonicalPath="/research/"
        schemaData={{ '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': 'https://mihora.tech/research/#collection', url: 'https://mihora.tech/research/', name: 'MIHORA Research', hasPart: PAPERS.map((p) => ({ '@id': `https://mihora.tech${p.path}#article` })) }}
      />
      <section className="w-full bg-surface-container-lowest py-14 lg:py-20 border-b border-outline/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Research' }]} className="mb-6" />
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-primary mb-4">MIHORA Research</p>
          <h1 className="font-headline font-extrabold text-4xl sm:text-5xl text-on-surface tracking-tight leading-[1.08] mb-5">Research, measured before claimed</h1>
          <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-3xl">
            Detailed research papers by Muhammad Matti Ul Hasnain, independent researcher and founder-engineer of MIHORA.
            Every number is measured from primary data, every method is stated in full, and limitations are named plainly.
            Nothing here is presented as peer reviewed unless it is.
          </p>
        </div>
      </section>
      <section className="w-full py-14 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {PAPERS.map((paper) => (
            <article key={paper.path} className="rounded-2xl border border-outline/20 bg-surface-container-lowest p-6 sm:p-8">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-primary mb-3">{paper.meta}</p>
              <h2 className="font-headline font-bold text-2xl sm:text-3xl text-on-surface tracking-tight leading-tight mb-4">
                <Link to={paper.path} className="hover:text-primary transition-colors">{paper.title}</Link>
              </h2>
              <p className="text-on-surface-variant leading-relaxed mb-6">{paper.summary}</p>
              <Link to={paper.path} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container border border-outline/25 hover:border-primary text-sm font-semibold text-on-surface transition-colors">
                <BookOpen size={16} /> Read the paper <ArrowRight size={16} />
              </Link>
            </article>
          ))}
          <p className="flex items-start gap-2 text-sm text-on-surface-variant leading-relaxed">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-primary" />
            <span>AI-assistance disclosure: these papers were drafted with AI assistance under the author&apos;s direction, from primary data and evidence stated in each paper. The full disclosure is printed on each paper page.</span>
          </p>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Related: <Link to="/insights/" className="text-primary hover:underline">Engineering Papers &amp; Insights</Link>
            {' · '}<Link to="/resources/" className="text-primary hover:underline">Knowledge Hub &amp; Standards</Link>
            {' · '}<Link to="/press/" className="text-primary hover:underline">Press Kit &amp; Citations</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
