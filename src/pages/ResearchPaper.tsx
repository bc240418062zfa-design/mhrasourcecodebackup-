import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { MarkdownArticle } from '../components/MarkdownArticle';
import paper1 from '../data/research-paper-1.md?raw';
import paper2 from '../data/research-paper-2.md?raw';

const PAPERS: Record<string, { title: string; description: string; keywords: string; version: string; markdown: string; path: string; label: string }> = {
  paper1: { title: 'Measuring Before Claiming: Corpus Structure, Fairness, and a Responsible Evaluation Design for AI Explanations in a 317,948-Item Open Practice Bank', description: 'Complete-census study of a 317,948-item open practice bank (269,224 MCQs, 435 subjects, 48,724 subjective questions): coverage, fairness, answer-position and duplicate analysis, and a responsible evaluation design for AI explanations. Not peer reviewed.', keywords: 'generative AI, education, AI-generated explanations, multiple-choice questions, corpus analysis, fairness, academic integrity, open learning resources, evaluation design', version: '3.0', markdown: paper1, path: '/research/measuring-before-claiming-open-practice-bank/', label: 'Measuring Before Claiming' },
  paper2: { title: 'Third-Party Software and Assessment Controls in Online Higher Education: A Static-Analysis Case Study of a Learning-Management-System Companion Tool', description: 'Static-analysis case study of a third-party LMS companion tool: 2,066 classes and 27 script payloads read in full, five finding classes, and a strict distinction between demonstrated functionality and confirmed institutional compromise. Not peer reviewed.', keywords: 'academic integrity, online assessment, learning management system, browser extension, static analysis, generative AI, assessment security, higher education', version: '2.0', markdown: paper2, path: '/research/third-party-software-assessment-controls-case-study/', label: 'Assessment Controls Case Study' },
};

export default function ResearchPaper({ paperId }: { paperId: 'paper1' | 'paper2' }) {
  const paper = PAPERS[paperId];
  const url = `https://mihora.tech${paper.path}`;
  return (
    <div className="w-full bg-surface">
      <SEOHead title={`${paper.title} | MIHORA.TECH`} description={paper.description} keywords={paper.keywords} canonicalPath={paper.path} ogType="article"
        schemaData={{ '@context': 'https://schema.org', '@type': 'ScholarlyArticle', '@id': `${url}#article`, url, headline: paper.title, author: { '@type': 'Person', name: 'Muhammad Matti Ul Hasnain', description: 'Independent researcher and founder-engineer of MIHORA' }, publisher: { '@id': 'https://mihora.tech/#organization' }, datePublished: '2026-12-28', dateModified: '2026-12-28', version: paper.version, inLanguage: 'en', isPartOf: { '@id': 'https://mihora.tech/research/#collection' }, keywords: paper.keywords }} />
      <section className="w-full bg-surface-container-lowest py-14 lg:py-20 border-b border-outline/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Research', path: '/research/' }, { label: paper.label }]} className="mb-6" />
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-primary mb-4">MIHORA Research · Research paper · Not peer reviewed</p>
          <h1 className="font-headline font-extrabold text-3xl sm:text-4xl lg:text-5xl text-on-surface tracking-tight leading-[1.12] mb-6">{paper.title}</h1>
          <p className="flex items-start gap-2 rounded-xl border border-outline/25 bg-surface-container px-4 py-3 text-sm text-on-surface-variant leading-relaxed">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-primary" />
            <span><strong className="text-on-surface font-semibold">AI-assistance disclosure:</strong> This paper was drafted with AI assistance under the author&apos;s direction, from the primary data and evidence stated in it. The author is responsible for the content; no AI-generated results, statistics, or references are presented as real.</span>
          </p>
        </div>
      </section>
      <section className="w-full py-12 lg:py-16">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <MarkdownArticle markdown={paper.markdown} skipTitle />
          <div className="mt-12 pt-8 border-t border-outline/20 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <Link to="/research/" className="inline-flex items-center gap-1.5 text-primary hover:underline font-semibold"><ArrowLeft size={15} /> All MIHORA research</Link>
            <Link to="/insights/" className="text-primary hover:underline">Engineering Papers &amp; Insights</Link>
            <Link to="/press/" className="text-primary hover:underline">Press Kit &amp; Citations</Link>
          </div>
        </article>
      </section>
    </div>
  );
}
