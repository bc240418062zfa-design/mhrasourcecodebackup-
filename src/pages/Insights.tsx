import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight, BookOpen, FileText, Search, X, Check, Copy, Printer,
  Mail, ArrowRight, ShieldCheck, Terminal
} from 'lucide-react';
import { playUiChime } from '../utils/audio';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { VISUAL_ASSETS } from '../assets/visuals';

interface InsightArticle {
  id: string;
  category: string;
  type: 'PAPER' | 'CASE_STUDY' | 'ANALYSIS';
  title: string;
  summary: string;
  author: string;
  date: string;
  classification: string;
  metrics: { label: string; value: string; delta: string }[];
  sections: { heading: string; body: string }[];
  schematic?: string;
  conclusion: string;
}

const articles: Record<string, InsightArticle> = {
  featured: {
    id: 'TOPIC-01',
    category: 'DISPATCH ROLES',
    type: 'ANALYSIS',
    title: 'How Field Engineer Dispatch Works',
    summary:
      'A plain explanation of the dispatch model: a client states an IT support requirement, and MIHORA dispatches a related engineer available in the area onsite to the client site.',
    author: 'MIHORA Team',
    date: 'Resource Guide',
    classification: 'Company Focus',
    metrics: [
      { label: 'Role Type', value: 'Dispatch', delta: 'Onsite at client sites' },
      { label: 'Starts With', value: 'Requirement', delta: 'Stated by the client' },
      { label: 'Matched On', value: 'Skill & Area', delta: 'Related engineer' },
      { label: 'Focus', value: 'United States', delta: 'Business clients' },
    ],
    sections: [
      {
        heading: '1. The Client States the Requirement',
        body: 'Dispatch begins with a clear statement of need: the role type, the skill required, the location area, and how urgent the requirement is. The clearer the brief, the better the match.',
      },
      {
        heading: '2. A Related Engineer Is Matched',
        body: 'MIHORA reviews the requirement against dispatch engineers available in the area. Engineers are people matched to roles, so skill and location area both matter to the match.',
      },
      {
        heading: '3. The Engineer Attends Onsite',
        body: 'The dispatched field engineer attends the client site onsite and works on the stated IT support requirement with the client team.',
      },
    ],
    schematic: `Client states requirement (role type, skill, location area, urgency)
        |
        v
MIHORA reviews engineers available in the area
        |
        v
Related field engineer dispatched onsite to the client site`,
    conclusion:
      'Dispatch works best when the requirement is stated clearly first. Role type, skill, location area, and urgency are the four details that make a good match possible.',
  },
  'clear-requirement': {
    id: 'TOPIC-02',
    category: 'IT SUPPORT',
    type: 'ANALYSIS',
    title: 'Writing a Clear IT Support Requirement',
    summary:
      'What to include in a requirement brief so a dispatch, permanent, or IT support role can be matched well: role type, skill, location area, urgency, and a short description.',
    author: 'MIHORA Team',
    date: 'Resource Guide',
    classification: 'Resource Topic',
    metrics: [
      { label: 'Include', value: 'Role Type', delta: 'Dispatch, permanent, or support' },
      { label: 'Include', value: 'Skill', delta: 'Help desk, desktop, network' },
      { label: 'Include', value: 'Location Area', delta: 'Where support is needed' },
      { label: 'Include', value: 'Urgency', delta: 'How soon it is needed' },
    ],
    sections: [
      {
        heading: '1. Name the Role Type and Skill',
        body: 'Say whether the need is a dispatch role, a permanent role, or IT support, and name the skill involved — for example help desk, desktop support, or network support.',
      },
      {
        heading: '2. Give the Location Area and Urgency',
        body: 'Dispatch matching depends on engineers available in the area, so the city or area matters. Urgency helps MIHORA understand how the requirement should be prioritised in discussion.',
      },
    ],
    schematic: `Role type + Skill + Location area + Urgency + Description
        |
        v
A brief MIHORA can match against available engineers`,
    conclusion:
      'A short, specific brief beats a long, vague one. Five clear details are enough to start a useful conversation about any requirement.',
  },
  'choosing-skill': {
    id: 'TOPIC-03',
    category: 'IT SUPPORT',
    type: 'ANALYSIS',
    title: 'Help Desk, Desktop & Network Support: Choosing the Right Skill',
    summary:
      'How the three common IT support skills differ, and how to tell which one a requirement actually calls for before requesting dispatch or placement.',
    author: 'MIHORA Team',
    date: 'Resource Guide',
    classification: 'Resource Topic',
    metrics: [
      { label: 'Help Desk', value: 'First Contact', delta: 'User issues & requests' },
      { label: 'Desktop', value: 'Workstations', delta: 'Devices & setup onsite' },
      { label: 'Network', value: 'Connectivity', delta: 'Network support tasks' },
      { label: 'Matched On', value: 'Skill', delta: 'Stated in the brief' },
    ],
    sections: [
      {
        heading: '1. Help Desk and Desktop Support',
        body: 'Help desk support handles user issues and requests, while desktop support focuses on workstations and devices, often onsite. Many requirements involve elements of both.',
      },
      {
        heading: '2. Network Support',
        body: 'Network support covers connectivity-related tasks. Naming the skill accurately in the brief helps MIHORA match a related engineer to the requirement.',
      },
    ],
    conclusion:
      'Choosing the right skill label is not about jargon — it is how the right engineer gets matched to the right requirement.',
  },
  'dispatch-vs-permanent': {
    id: 'TOPIC-04',
    category: 'DISPATCH & PERMANENT ROLES',
    type: 'ANALYSIS',
    title: 'Dispatch vs Permanent Placement: Which Fits the Need?',
    summary:
      'Dispatch suits a defined onsite requirement; permanent placement suits an ongoing role. A guide to choosing between the two routes.',
    author: 'MIHORA Team',
    date: 'Resource Guide',
    classification: 'Resource Topic',
    metrics: [
      { label: 'Dispatch', value: 'Onsite Visit', delta: 'Defined requirement' },
      { label: 'Permanent', value: 'Ongoing Role', delta: 'Permanent placement' },
      { label: 'Both Start', value: 'With a Brief', delta: 'Role, skill, area, urgency' },
      { label: 'Focus', value: 'United States', delta: 'Business clients' },
    ],
    sections: [
      {
        heading: '1. When Dispatch Fits',
        body: 'If a client site needs an engineer onsite for a stated IT support requirement, dispatch is the direct route: a related engineer available in the area attends the site.',
      },
      {
        heading: '2. When Permanent Placement Fits',
        body: 'If the need is an ongoing IT role rather than a single requirement, permanent placement matches a candidate to the role, skill, and location area described.',
      },
    ],
    conclusion:
      'The choice depends on the shape of the need. Stating the requirement clearly makes the right route obvious.',
  },
  'staffing-brief': {
    id: 'TOPIC-05',
    category: 'STAFFING REQUESTS',
    type: 'ANALYSIS',
    title: 'What to Include in a Staffing Request Brief',
    summary:
      'The practical details that make a dispatch or staffing request easy to act on, from role type and skill to location area and timing.',
    author: 'MIHORA Team',
    date: 'Resource Guide',
    classification: 'Resource Topic',
    metrics: [
      { label: 'Role Type', value: 'Dispatch / Permanent', delta: 'Or IT support' },
      { label: 'Skill', value: 'Named Clearly', delta: 'Related engineer match' },
      { label: 'Location Area', value: 'City / Area', delta: 'United States' },
      { label: 'Description', value: 'Short & Specific', delta: 'Tasks and timing' },
    ],
    sections: [
      {
        heading: '1. The Essentials',
        body: 'Role type, skill, location area, and urgency are the essentials. Together they describe who is needed, where, and how soon.',
      },
      {
        heading: '2. A Short Description',
        body: 'A few sentences on the tasks involved and any timing details help MIHORA discuss the requirement accurately before arranging anything.',
      },
    ],
    conclusion:
      'A complete brief shortens the conversation between a requirement and a matched engineer or candidate.',
  },
  'onsite-prep': {
    id: 'TOPIC-06',
    category: 'ONSITE SUPPORT',
    type: 'ANALYSIS',
    title: 'Preparing a Client Site for an Onsite Engineer Visit',
    summary:
      'Simple preparation that helps a dispatched field engineer work effectively onsite: a named contact, site access details, and the requirement description.',
    author: 'MIHORA Team',
    date: 'Resource Guide',
    classification: 'Resource Topic',
    metrics: [
      { label: 'Named Contact', value: 'Onsite', delta: 'Who the engineer meets' },
      { label: 'Site Access', value: 'Arranged', delta: 'Entry details shared' },
      { label: 'Requirement', value: 'Described', delta: 'Tasks stated upfront' },
      { label: 'Role Type', value: 'Dispatch', delta: 'Field engineer onsite' },
    ],
    sections: [
      {
        heading: '1. Before the Visit',
        body: 'Confirm who the engineer should ask for on arrival, how site access works, and where the work will take place. Sharing this in advance avoids delays at the door.',
      },
      {
        heading: '2. During the Visit',
        body: 'A clear description of the requirement, and access to the relevant devices or areas, lets the dispatched engineer focus on the stated IT support tasks.',
      },
    ],
    conclusion:
      'Good preparation is simple: a named contact, arranged access, and a clear requirement description.',
  },
  'permanent-roles': {
    id: 'TOPIC-07',
    category: 'PERMANENT ROLES',
    type: 'ANALYSIS',
    title: 'Permanent IT Roles: Defining the Role Before Placement',
    summary:
      'Why defining a permanent IT role clearly — skill, location area, and responsibilities — leads to a better placement match.',
    author: 'MIHORA Team',
    date: 'Resource Guide',
    classification: 'Resource Topic',
    metrics: [
      { label: 'Role', value: 'Defined First', delta: 'Responsibilities stated' },
      { label: 'Skill', value: 'Named', delta: 'Help desk, desktop, network' },
      { label: 'Location Area', value: 'Stated', delta: 'Where the role is based' },
      { label: 'Route', value: 'Permanent', delta: 'Permanent placement' },
    ],
    sections: [
      {
        heading: '1. Define the Role, Not Just the Title',
        body: 'Two roles with the same title can involve different work. Describing the responsibilities and skill involved gives placement matching something real to work with.',
      },
      {
        heading: '2. State the Location Area',
        body: 'Permanent roles are typically based at a client site, so the location area is part of the role definition from the start.',
      },
    ],
    conclusion:
      'A well-defined role is the foundation of a good permanent placement.',
  },
  'skill-area-urgency': {
    id: 'TOPIC-08',
    category: 'DISPATCH ROLES',
    type: 'ANALYSIS',
    title: 'Why Skill, Location Area & Urgency Matter in Dispatch',
    summary:
      'The three details that decide whether a dispatch match works: a related skill, an engineer available in the area, and an honest urgency.',
    author: 'MIHORA Team',
    date: 'Resource Guide',
    classification: 'Resource Topic',
    metrics: [
      { label: 'Skill', value: 'Related', delta: 'Matched to requirement' },
      { label: 'Location Area', value: 'In the Area', delta: 'Engineer availability' },
      { label: 'Urgency', value: 'Stated Honestly', delta: 'Prioritisation in discussion' },
      { label: 'Dispatch Network', value: 'Ready', delta: 'Vetted dispatch engineers' },
    ],
    sections: [
      {
        heading: '1. Skill and Area Together',
        body: 'A dispatch match needs both: an engineer with a related skill who is available in the area of the client site. Either detail alone is not enough.',
      },
      {
        heading: '2. Urgency Sets Expectations',
        body: 'Stating urgency honestly — urgent, soon, planned, or exploring — helps MIHORA discuss the requirement realistically with the client.',
      },
    ],
    conclusion:
      'Skill, location area, and urgency are small details that carry the whole dispatch match.',
  },
  'support-roles': {
    id: 'TOPIC-09',
    category: 'IT SUPPORT',
    type: 'ANALYSIS',
    title: 'IT Support Roles Explained: Help Desk to Network Support',
    summary:
      'A short tour of the IT support roles MIHORA staffs and dispatches, and how each relates to a client requirement.',
    author: 'MIHORA Team',
    date: 'Resource Guide',
    classification: 'Resource Topic',
    metrics: [
      { label: 'Help Desk', value: 'User Support', delta: 'Issues & requests' },
      { label: 'Desktop', value: 'Workstation Support', delta: 'Devices onsite' },
      { label: 'Network', value: 'Network Support', delta: 'Connectivity tasks' },
      { label: 'Field Engineer', value: 'Dispatch', delta: 'Onsite at client sites' },
    ],
    sections: [
      {
        heading: '1. The Support Roles',
        body: 'Help desk, desktop support, and network support cover most day-to-day IT support needs. Field engineers bring those skills onsite to a client site through dispatch.',
      },
      {
        heading: '2. Matching Role to Requirement',
        body: 'Each client requirement points to a role type and skill. Naming both in the brief is how MIHORA matches people to the work.',
      },
    ],
    conclusion:
      'Understanding the roles makes it easier to state a requirement that can be matched well.',
  },
};

export default function Insights() {
  const [selectedArticleKey, setSelectedArticleKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const activeArticle = selectedArticleKey ? articles[selectedArticleKey] : null;

  const handleOpenArticle = (key: string) => {
    playUiChime('click');
    setSelectedArticleKey(key);
  };

  const handleCopyCitation = (article: InsightArticle) => {
    playUiChime('success');
    const citation = `MIHORA RESOURCE:
${article.title} (${article.id})
${article.author} | ${article.category}
URL: https://mihora.tech/insights/

Summary: ${article.summary}`;
    navigator.clipboard.writeText(citation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handlePrint = () => {
    playUiChime('click');
    window.print();
  };

  return (
    <div className="flex flex-col w-full">
      <SEOHead canonicalPath="/insights" />

      {/* Hero Section */}
      <section className="relative w-full bg-surface-container-lowest overflow-hidden px-4 sm:px-6 lg:px-8 py-14 lg:py-20 border-b border-outline/20">
        <div className="max-w-7xl mx-auto space-y-8">
          <Breadcrumbs items={[{ label: 'Insights & Resources' }]} />

          <div className="space-y-3 max-w-3xl">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-widest">
                <Terminal size={14} />
                <span>Dispatch, Staffing &amp; IT Support Topics</span>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="font-headline text-3xl sm:text-5xl text-on-surface font-extrabold tracking-tight leading-tight">
                Insights &amp; Resources
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                General resources about how dispatch, permanent placement, and IT support work at MIHORA. Select any topic below to read more.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Featured Resource Hero Card */}
            <div
              onClick={() => handleOpenArticle('featured')}
              className="lg:col-span-7 bg-surface-container-low rounded-2xl overflow-hidden flex flex-col justify-between border border-outline/25 hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="relative aspect-[21/9] w-full overflow-hidden border-b border-outline/15">
                <img
                  src={VISUAL_ASSETS.fieldEngineeringEdge}
                  alt="MIHORA dispatch field engineer supporting a client onsite in the United States"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div data-photo-overlay="true" className="contents">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-6 font-mono text-[11px] uppercase tracking-wider text-amber-400 font-bold">
                    Featured Resource &middot; Field Engineer Dispatch
                  </span>
                </div>
              </div>
              <div className="p-7 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 flex-wrap text-xs font-mono">
                    <span className="px-2.5 py-0.5 bg-primary text-white font-semibold rounded-md uppercase tracking-wider">
                      Featured Resource
                    </span>
                    <span className="text-secondary font-semibold">· Resource guide</span>
                  </div>
                  <h2 className="font-headline text-2xl sm:text-3xl text-on-surface font-extrabold group-hover:text-primary transition-colors leading-snug">
                    How Field Engineer Dispatch Works
                  </h2>
                  <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    A plain explanation of the dispatch model: a client states an IT support requirement, and MIHORA dispatches a related engineer available in the area onsite to the client site.
                  </p>
                </div>

                <div className="pt-5 border-t border-outline/15 flex items-center justify-between gap-4 font-mono text-xs">
                <span className="text-on-surface-variant font-semibold">MIHORA Team · United States</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenArticle('featured');
                  }}
                  className="px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 rounded-lg flex items-center gap-1.5 font-semibold transition-all cursor-pointer"
                >
                  <span>Read Resource</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
              </div>
            </div>

            {/* Side Highlights */}
            <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
              <div
                onClick={() => handleOpenArticle('clear-requirement')}
                className="bg-surface-container-low p-6 rounded-2xl space-y-2 hover:bg-surface-container hover:border-primary/40 border border-outline/25 transition-all cursor-pointer group flex-1 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-secondary font-semibold uppercase tracking-wider">
                      Resource · IT Support
                    </span>
                    <ArrowUpRight size={15} className="text-outline group-hover:text-primary transition-colors" />
                  </div>
                  <h2 className="font-headline text-lg text-on-surface font-bold group-hover:text-primary transition-colors">
                    Writing a Clear IT Support Requirement
                  </h2>
                  <p className="text-sm text-on-surface-variant line-clamp-2">
                    Role type, skill, location area, urgency, and a short description — the details that make a requirement easy to match.
                  </p>
                </div>
                <div className="text-xs font-mono text-primary font-semibold pt-2 inline-flex items-center gap-1">
                  <span>Read Resource</span>
                  <ArrowRight size={12} />
                </div>
              </div>

              <div
                onClick={() => handleOpenArticle('choosing-skill')}
                className="bg-surface-container-low p-6 rounded-2xl space-y-2 hover:bg-surface-container hover:border-primary/40 border border-outline/25 transition-all cursor-pointer group flex-1 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-secondary font-semibold uppercase tracking-wider">
                      Resource · IT Support Skills
                    </span>
                    <ArrowUpRight size={15} className="text-outline group-hover:text-primary transition-colors" />
                  </div>
                  <h2 className="font-headline text-lg text-on-surface font-bold group-hover:text-primary transition-colors">
                    Help Desk, Desktop &amp; Network Support: Choosing the Right Skill
                  </h2>
                  <p className="text-sm text-on-surface-variant line-clamp-2">
                    How the three common IT support skills differ, and how to tell which one a requirement calls for.
                  </p>
                </div>
                <div className="text-xs font-mono text-primary font-semibold pt-2 inline-flex items-center gap-1">
                  <span>Read Resource</span>
                  <ArrowRight size={12} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resource Guides Section */}
      <section id="technical-papers" className="w-full bg-surface px-4 sm:px-6 lg:px-8 py-16 scroll-mt-24 border-b border-outline/20">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-primary">
              <FileText size={22} />
              <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
                Resource Guides
              </h2>
            </div>
            <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wider hidden sm:inline">
              Dispatch, Permanent &amp; IT Support Topics
            </span>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem>
              <div
                onClick={() => handleOpenArticle('dispatch-vs-permanent')}
                className="bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container hover:border-primary/40 border border-outline/25 transition-all cursor-pointer group space-y-3 h-full flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-primary font-semibold">TOPIC-04</span>
                    <span className="text-secondary font-semibold uppercase">Dispatch vs Permanent</span>
                  </div>
                  <h3 className="font-headline text-lg text-on-surface font-bold group-hover:text-primary transition-colors">
                    Dispatch vs Permanent Placement: Which Fits the Need?
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Dispatch suits a defined onsite requirement; permanent placement suits an ongoing role. A guide to choosing between the two routes.
                  </p>
                </div>
                <div className="pt-3 border-t border-outline/15 flex items-center justify-between text-xs font-mono">
                  <span className="text-on-surface-variant">Resource guide</span>
                  <span className="text-primary font-semibold group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                    <span>Read Resource</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div
                onClick={() => handleOpenArticle('staffing-brief')}
                className="bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container hover:border-primary/40 border border-outline/25 transition-all cursor-pointer group space-y-3 h-full flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-primary font-semibold">TOPIC-05</span>
                    <span className="text-secondary font-semibold uppercase">Staffing Requests</span>
                  </div>
                  <h3 className="font-headline text-lg text-on-surface font-bold group-hover:text-primary transition-colors">
                    What to Include in a Staffing Request Brief
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    The practical details that make a dispatch or staffing request easy to act on, from role type and skill to location area and timing.
                  </p>
                </div>
                <div className="pt-3 border-t border-outline/15 flex items-center justify-between text-xs font-mono">
                  <span className="text-on-surface-variant">Resource guide</span>
                  <span className="text-primary font-semibold group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                    <span>Read Resource</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Staffing & Onsite Support Resources Section */}
      <section id="case-studies" className="w-full bg-surface-container-lowest px-4 sm:px-6 lg:px-8 py-16 scroll-mt-24 border-b border-outline/20">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-secondary">
              <BookOpen size={22} />
              <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
                Staffing &amp; Onsite Support Resources
              </h2>
            </div>
            <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wider hidden sm:inline">
              Practical Guidance for Business Clients
            </span>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem>
              <div
                onClick={() => handleOpenArticle('onsite-prep')}
                className="bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container hover:border-secondary/40 border border-outline/25 transition-all cursor-pointer group space-y-3 h-full flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-secondary font-semibold">TOPIC-06</span>
                    <span className="text-primary font-semibold uppercase">Onsite Support</span>
                  </div>
                  <h3 className="font-headline text-lg text-on-surface font-bold group-hover:text-secondary transition-colors">
                    Preparing a Client Site for an Onsite Engineer Visit
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Simple preparation that helps a dispatched field engineer work effectively onsite: a named contact, site access details, and the requirement description.
                  </p>
                </div>
                <div className="pt-3 border-t border-outline/15 flex items-center justify-between text-xs font-mono">
                  <span className="text-on-surface-variant">Resource guide</span>
                  <span className="text-secondary font-semibold group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                    <span>Read Resource</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div
                onClick={() => handleOpenArticle('permanent-roles')}
                className="bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container hover:border-secondary/40 border border-outline/25 transition-all cursor-pointer group space-y-3 h-full flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-secondary font-semibold">TOPIC-07</span>
                    <span className="text-primary font-semibold uppercase">Permanent Roles</span>
                  </div>
                  <h3 className="font-headline text-lg text-on-surface font-bold group-hover:text-secondary transition-colors">
                    Permanent IT Roles: Defining the Role Before Placement
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Why defining a permanent IT role clearly — skill, location area, and responsibilities — leads to a better placement match.
                  </p>
                </div>
                <div className="pt-3 border-t border-outline/15 flex items-center justify-between text-xs font-mono">
                  <span className="text-on-surface-variant">Resource guide</span>
                  <span className="text-secondary font-semibold group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                    <span>Read Resource</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Company Focus Section */}
      <section id="industrial-analysis" className="w-full bg-surface px-4 sm:px-6 lg:px-8 py-16 scroll-mt-24">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-amber-500">
              <Search size={22} />
              <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
                Company Focus
              </h2>
            </div>
            <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wider hidden sm:inline">
              Dispatch, Permanent Placement &amp; IT Support
            </span>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem>
              <div
                onClick={() => handleOpenArticle('skill-area-urgency')}
                className="bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container hover:border-amber-500/40 border border-outline/25 transition-all cursor-pointer group space-y-3 h-full flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-amber-600 dark:text-amber-400 font-semibold">TOPIC-08</span>
                    <span className="text-on-surface-variant font-semibold uppercase">Dispatch Roles</span>
                  </div>
                  <h3 className="font-headline text-lg text-on-surface font-bold group-hover:text-amber-500 transition-colors">
                    Why Skill, Location Area &amp; Urgency Matter in Dispatch
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    The three details that decide whether a dispatch match works: a related skill, an engineer available in the area, and an honest urgency.
                  </p>
                </div>
                <div className="pt-3 border-t border-outline/15 flex items-center justify-between text-xs font-mono">
                  <span className="text-on-surface-variant">Resource guide</span>
                  <span className="text-amber-600 dark:text-amber-400 font-semibold group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                    <span>Read Resource</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div
                onClick={() => handleOpenArticle('support-roles')}
                className="bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container hover:border-amber-500/40 border border-outline/25 transition-all cursor-pointer group space-y-3 h-full flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-amber-600 dark:text-amber-400 font-semibold">TOPIC-09</span>
                    <span className="text-on-surface-variant font-semibold uppercase">IT Support</span>
                  </div>
                  <h3 className="font-headline text-lg text-on-surface font-bold group-hover:text-amber-500 transition-colors">
                    IT Support Roles Explained: Help Desk to Network Support
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    A short tour of the IT support roles MIHORA staffs and dispatches, and how each relates to a client requirement.
                  </p>
                </div>
                <div className="pt-3 border-t border-outline/15 flex items-center justify-between text-xs font-mono">
                  <span className="text-on-surface-variant">Resource guide</span>
                  <span className="text-amber-600 dark:text-amber-400 font-semibold group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                    <span>Read Resource</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Resource Article Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-4xl bg-surface-container-lowest border border-outline/30 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => {
                  playUiChime('click');
                  setSelectedArticleKey(null);
                }}
                className="absolute top-5 right-5 w-9 h-9 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface flex items-center justify-center transition-colors cursor-pointer border border-outline/30 z-10"
                aria-label="Close article modal"
              >
                <X size={18} />
              </button>

              <div className="space-y-2 pr-12 border-b border-outline/20 pb-4">
                <div className="flex items-center gap-2 font-mono text-xs flex-wrap">
                  <span className="px-2 py-0.5 rounded bg-primary/15 text-primary font-semibold">
                    {activeArticle.id}
                  </span>
                  <span className="text-outline">·</span>
                  <span className="text-secondary font-semibold">{activeArticle.category}</span>
                  <span className="text-outline">·</span>
                  <span className="text-on-surface-variant">{activeArticle.date}</span>
                  <span className="text-outline">·</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{activeArticle.classification}</span>
                </div>
                <h2 className="font-headline text-2xl sm:text-3xl text-on-surface font-extrabold tracking-tight leading-snug">
                  {activeArticle.title}
                </h2>
                <div className="font-mono text-xs text-on-surface-variant flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-primary" />
                  <span>Author: {activeArticle.author}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-surface-container-low border border-outline/25 space-y-1.5">
                <div className="font-mono text-xs text-primary font-semibold uppercase tracking-wider">
                  Summary
                </div>
                <p className="text-sm sm:text-base text-on-surface leading-relaxed font-medium">
                  {activeArticle.summary}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                {activeArticle.metrics.map((m, idx) => (
                  <div key={idx} className="p-3 bg-surface-container rounded-xl border border-outline/25">
                    <div className="text-[11px] text-on-surface-variant uppercase">{m.label}</div>
                    <div className="text-base font-extrabold text-primary mt-0.5">{m.value}</div>
                    <div className="text-[11px] text-secondary font-medium mt-0.5">{m.delta}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-5">
                {activeArticle.sections.map((sec, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <h3 className="font-headline text-lg text-on-surface font-bold">
                      {sec.heading}
                    </h3>
                    <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                      {sec.body}
                    </p>
                  </div>
                ))}

                {activeArticle.schematic && (
                  <div className="space-y-1.5">
                    <div className="font-mono text-xs text-secondary font-semibold uppercase tracking-wider">
                      How It Works
                    </div>
                    <pre className="p-4 bg-surface-container-high rounded-xl font-mono text-xs text-on-surface overflow-x-auto border border-outline/25 leading-relaxed">
                      {activeArticle.schematic}
                    </pre>
                  </div>
                )}

                <div className="p-4 rounded-xl bg-surface-container border border-outline/25 space-y-1.5">
                  <div className="font-mono text-xs text-primary font-semibold uppercase tracking-wider">
                    Key Point
                  </div>
                  <p className="text-sm text-on-surface leading-relaxed italic">
                    "{activeArticle.conclusion}"
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-outline/20 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyCitation(activeArticle)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-surface-container hover:bg-surface-container-high border border-outline/30 text-on-surface rounded-lg font-mono text-xs font-semibold transition-all cursor-pointer"
                  >
                    {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                    <span>{copied ? 'Citation Copied' : 'Copy Citation'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-surface-container hover:bg-surface-container-high border border-outline/30 text-on-surface rounded-lg font-mono text-xs font-semibold transition-all cursor-pointer"
                  >
                    <Printer size={14} />
                    <span>Print / Export</span>
                  </button>
                </div>

                <a
                  href={`mailto:dispatch@mihora.tech?subject=Inquiry%20Regarding%20${activeArticle.id}%20(${activeArticle.title})&body=Hello%20MIHORA%20team,%0A%0AWe%20have%20a%20dispatch%2C%20permanent%20placement%2C%20or%20IT%20support%20requirement%20to%20discuss.`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 font-mono text-xs uppercase font-semibold text-white rounded-lg transition-all shadow-sm"
                >
                  <Mail size={14} />
                  <span>Email Dispatch (dispatch@mihora.tech)</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
