import { useEffect, useState, useMemo, useRef } from 'react';
import {
  Menu, X, Search, ArrowRight, Sun, Moon, Bot, Zap,
  ChevronDown, Layers, BookOpen, HelpCircle,
  FileText, Building, Activity, Server, Cpu, Briefcase, Workflow,
  Compass, Handshake, ShieldCheck
} from 'lucide-react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import clsx from 'clsx';
import { BrandLogo } from './BrandLogo';
import { SEOHead } from './SEOHead';
import { ScrollProgressBar, Pressable, MotionPageLayer } from './MotionPrimitives';
import GsapLayer from './GsapAnimations';
import AnimeLayer from './AnimeAnimations';
import PixiLayer from './PixiAnimations';
import { queryAIEngine, type AIResponse } from './AIEngine';
import { FOOTER_CONTACT_EMAILS } from '../config/contact';

interface SearchItem {
  title: string;
  category: string;
  path: string;
  description: string;
}

const SEARCH_CATALOG: SearchItem[] = [
  { title: 'Permanent IT Roles & Placement', category: 'Permanent Roles', path: '/services/digital-engineering/', description: 'Long-term desktop, help-desk, network support, and field engineering roles' },
  { title: 'Help Desk & Desktop Support Staffing', category: 'IT Support', path: '/services/automation-intelligence/', description: 'Desktop and help-desk engineers dispatched onsite or placed permanently' },
  { title: 'Network Support Staffing', category: 'IT Support', path: '/services/physical-infrastructure/', description: 'Onsite connectivity checks, port and patching tasks, and smart-hands work' },
  { title: 'Field Engineer Dispatch', category: 'Dispatch Roles', path: '/services/field-engineering/', description: 'State the requirement; a related engineer available in the area attends onsite' },
  { title: 'IT Support & Project Staffing', category: 'IT Support', path: '/services/managed-sre/', description: 'Rollouts, office moves, refresh projects, and recurring onsite cover' },
  { title: 'How It Works — Requirement-Led Process', category: 'Process', path: '/how-it-works/', description: 'State the requirement, availability is checked, engineer dispatched or role matched' },
  { title: 'Illustrative Engagement Scenarios', category: 'Scenarios', path: '/case-studies/', description: 'Examples of dispatch, permanent placement, and project staffing — not named clients' },
  { title: 'Resources & Guides', category: 'Resources', path: '/resources/', description: 'Guides on stating a dispatch requirement and planning permanent IT roles' },
  { title: 'Staffing & Dispatch Partnerships', category: 'Company', path: '/partnerships/', description: 'Partnership enquiries for dispatch, permanent placement, and IT support staffing' },
  { title: 'Dispatch Request Builder', category: 'Permanent Roles', path: '/solutions/#requirement-builder', description: 'Set out a dispatch or placement requirement and prepare an email to MIHORA' },
  { title: 'Roles & Support Areas', category: 'IT Support', path: '/engineering/#architecture', description: 'Field dispatch, permanent roles, desktop, help-desk, and network support areas' },
  { title: 'Coverage & Role Explorer', category: 'IT Support', path: '/engineering/#role-showcase', description: 'How availability works: engineer available in the area, confirmed per request' },
  { title: 'Sectors & Sites We Support', category: 'Industries', path: '/industries/', description: 'Business sites in the United States needing onsite IT support staffing' },
  { title: 'Founders & Company', category: 'Company', path: '/company/#leadership', description: 'Co-founded by M. Matti ul Hasnain & Omema Iqbal' },
  { title: 'Guides & Documentation', category: 'Docs', path: '/docs/', description: 'What to include in a requirement and how availability is confirmed' },
  { title: 'IT Staffing & Support Insights', category: 'Insights', path: '/insights/', description: 'Notes on dispatch, permanent IT hiring, and planning onsite support' },
  { title: 'Frequently Asked Questions', category: 'FAQ', path: '/faq/', description: 'Answers on dispatch, permanent placement, availability, and contacting MIHORA' },
  { title: 'Service Status', category: 'Status', path: '/status/', description: 'Status information for dispatch, placement, and support enquiries' },
  { title: 'Careers — Dispatch & Permanent Roles', category: 'Careers', path: '/careers/', description: 'Field engineer dispatch and permanent IT support roles in the United States' },
  { title: 'Contact — Dispatch, Support & HR', category: 'Contact', path: '/contact/', description: 'dispatch@mihora.tech, support@mihora.tech, and hr@mihora.tech' },
  { title: 'Our Story', category: 'Company', path: '/our-story/', description: 'How MIHORA came to focus on dispatch and permanent IT roles' },
  { title: 'Security, Site Access & Confidentiality', category: 'Security', path: '/security/', description: 'Site access and confidentiality agreed as part of the requirement' },
  { title: 'Dispatch Request Tools', category: 'Tools', path: '/tools/', description: 'Tools to set out a requirement before emailing MIHORA' },
  { title: 'Dispatch & IT Support Glossary', category: 'Resources', path: '/glossary/', description: 'Definitions for dispatch, break-fix, smart-hands, and permanent placement' },
  { title: 'Dispatch vs. Permanent vs. Project Staffing', category: 'Compare', path: '/compare/', description: 'Which engagement type fits your stated IT support requirement' },
  { title: 'Press Kit & Company Facts', category: 'Company', path: '/press/', description: 'Company boilerplate and founder information' },
  { title: 'Privacy Policy', category: 'Legal', path: '/privacy/', description: 'How information in dispatch, support, and placement enquiries is handled' },
  { title: 'Terms of Service', category: 'Legal', path: '/terms/', description: 'Terms for the website and dispatch, placement, and support enquiries' },
  { title: 'Disclaimer', category: 'Legal', path: '/disclaimer/', description: 'Scope of published information, including illustrative scenarios' },
];

interface MegaMenuItem {
  label: string;
  desc: string;
  path: string;
  badge?: string;
}

interface NavGroup {
  id: string;
  label: string;
  primaryPath: string;
  items: MegaMenuItem[];
  featured: {
    kicker: string;
    title: string;
    detail: string;
    ctaLabel: string;
    ctaPath: string;
  };
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'services',
    label: 'Dispatch Roles',
    primaryPath: '/services/',
    items: [
      { label: 'All Role & Support Areas', desc: 'Dispatch, permanent, and IT support areas at a glance', path: '/services/' },
      { label: '01 · Permanent IT Roles', desc: 'Long-term desktop, help-desk, network, and field roles', path: '/services/digital-engineering/' },
      { label: '02 · Help Desk & Desktop', desc: 'Desktop and help-desk engineers dispatched onsite', path: '/services/automation-intelligence/' },
      { label: '03 · Network Support', desc: 'Onsite connectivity, port, and smart-hands tasks', path: '/services/physical-infrastructure/' },
      { label: '04 · Field Engineer Dispatch', desc: 'Related engineer available in the area attends onsite', path: '/services/field-engineering/' },
      { label: '05 · IT Support & Projects', desc: 'Project staffing and recurring onsite cover', path: '/services/managed-sre/' },
    ],
    featured: {
      kicker: 'Requirement-Led Dispatch',
      title: 'State the Requirement, We Check the Area',
      detail: 'Tell MIHORA the IT support requirement and site location. Availability of a related engineer in the area is confirmed per request.',
      ctaLabel: 'Explore Dispatch Roles',
      ctaPath: '/services/',
    },
  },
  {
    id: 'solutions',
    label: 'Permanent Roles',
    primaryPath: '/solutions/',
    items: [
      { label: 'Permanent Roles Overview', desc: 'Long-term IT support and field engineering placement', path: '/solutions/' },
      { label: 'How It Works', desc: 'Requirement-led dispatch and placement process', path: '/how-it-works/', badge: 'Process' },
      { label: 'Engagement Scenarios', desc: 'Illustrative examples — not named clients or results', path: '/case-studies/' },
      { label: 'Sectors & Sites We Support', desc: 'Business sites needing onsite IT support staffing', path: '/industries/' },
      { label: 'Dispatch Request Builder', desc: 'Set out a requirement and prepare an email to MIHORA', path: '/solutions/#requirement-builder' },
    ],
    featured: {
      kicker: 'Permanent Placement',
      title: 'Fill the Role, Not Just the Visit',
      detail: 'When support demand is ongoing, MIHORA matches candidates to the stated role. Contact hr@mihora.tech.',
      ctaLabel: 'Open Request Builder',
      ctaPath: '/solutions/#requirement-builder',
    },
  },
  {
    id: 'engineering',
    label: 'IT Support',
    primaryPath: '/engineering/',
    items: [
      { label: 'Roles & Support Areas', desc: 'Dispatch, permanent, desktop, help-desk, and network areas', path: '/engineering/#architecture' },
      { label: 'Security & Site Access', desc: 'Access and confidentiality agreed per requirement', path: '/security/', badge: 'Trust' },
      { label: 'Coverage & Role Explorer', desc: 'Engineer available in the area, confirmed per request', path: '/engineering/#role-showcase' },
      { label: 'Dispatch vs. Permanent vs. Project', desc: 'Which engagement type fits the requirement', path: '/compare/' },
      { label: 'Service Status', desc: 'Status for dispatch, placement, and support enquiries', path: '/status/' },
    ],
    featured: {
      kicker: 'Ready Dispatch Network',
      title: 'Engineers Dispatched to Stated Requirements',
      detail: 'Break-fix visits, smart-hands tasks, desktop and network support — matched to the requirement and confirmed per request.',
      ctaLabel: 'Explore IT Support',
      ctaPath: '/engineering/',
    },
  },
  {
    id: 'company',
    label: 'Company',
    primaryPath: '/company/',
    items: [
      { label: 'Company & Founders', desc: 'M. Matti ul Hasnain & Omema Iqbal', path: '/company/' },
      { label: 'Our Story', desc: 'How MIHORA came to focus on dispatch and permanent roles', path: '/our-story/', badge: 'Story' },
      { label: 'Staffing Partnerships', desc: 'Dispatch, placement, and IT support staffing enquiries', path: '/partnerships/' },
      { label: 'Press Kit & Company Facts', desc: 'Company boilerplate and founder information', path: '/press/' },
      { label: 'Careers', desc: 'Dispatch and permanent IT support roles', path: '/careers/' },
    ],
    featured: {
      kicker: 'Service-Based B2B',
      title: 'Dispatch, Permanent Roles & IT Support',
      detail: 'MIHORA dispatches related engineers to stated IT support requirements and fills permanent IT roles in the United States.',
      ctaLabel: 'Meet the Founders',
      ctaPath: '/company/#leadership',
    },
  },
  {
    id: 'resources',
    label: 'Resources',
    primaryPath: '/resources/',
    items: [
      { label: 'Dispatch Request Tools', desc: 'Set out a requirement before emailing MIHORA', path: '/tools/', badge: 'Interactive' },
      { label: 'Guides & Resources', desc: 'Stating requirements and planning permanent roles', path: '/resources/' },
      { label: 'Glossary (A–Z)', desc: 'Dispatch, break-fix, smart-hands, and placement terms', path: '/glossary/' },
      { label: 'Guides & Documentation', desc: 'Availability confirmation and placement process', path: '/docs/' },
      { label: 'Insights', desc: 'Notes on dispatch and permanent IT hiring', path: '/insights/' },
      { label: 'Frequently Asked Questions', desc: 'Dispatch, placement, availability, and contact answers', path: '/faq/' },
    ],
    featured: {
      kicker: 'Plain Guidance',
      title: 'Know What to State Before You Email',
      detail: 'Requirement, site location, timing, and site access details help MIHORA check engineer availability in the area.',
      ctaLabel: 'Open Request Tools',
      ctaPath: '/tools/',
    },
  },
];

const MOBILE_NAV_LINKS = [
  { label: 'Dispatch Roles', path: '/services/', icon: Server, desc: 'Field dispatch, permanent, and IT support areas' },
  { label: 'Permanent Roles & Request Builder', path: '/solutions/', icon: Layers, desc: 'Permanent placement and requirement builder' },
  { label: 'How It Works', path: '/how-it-works/', icon: Workflow, desc: 'Requirement-led dispatch and placement process' },
  { label: 'Engagement Scenarios', path: '/case-studies/', icon: Compass, desc: 'Illustrative examples, not named clients' },
  { label: 'IT Support Areas', path: '/engineering/', icon: Cpu, desc: 'Roles, support areas, and coverage explorer' },
  { label: 'Security & Site Access', path: '/security/', icon: ShieldCheck, desc: 'Access and confidentiality per requirement' },
  { label: 'Dispatch Request Tools', path: '/tools/', icon: Zap, desc: 'Set out a requirement before emailing' },
  { label: 'Dispatch vs. Permanent vs. Project', path: '/compare/', icon: Compass, desc: 'Which engagement type fits the need' },
  { label: 'Sectors & Sites We Support', path: '/industries/', icon: ShieldCheck, desc: 'Business sites needing onsite IT support' },
  { label: 'Guides & Resources', path: '/resources/', icon: BookOpen, desc: 'Dispatch and permanent placement guides' },
  { label: 'Glossary', path: '/glossary/', icon: BookOpen, desc: 'Dispatch and IT support terminology' },
  { label: 'Guides & Documentation', path: '/docs/', icon: FileText, desc: 'Availability and placement process' },
  { label: 'Insights', path: '/insights/', icon: FileText, desc: 'Dispatch and permanent hiring notes' },
  { label: 'Company & Founders', path: '/company/', icon: Building, desc: 'M. Matti ul Hasnain & Omema Iqbal' },
  { label: 'Our Story', path: '/our-story/', icon: Building, desc: 'Focus on dispatch and permanent roles' },
  { label: 'Staffing Partnerships', path: '/partnerships/', icon: Handshake, desc: 'Dispatch and staffing partnership enquiries' },
  { label: 'Press Kit & Company Facts', path: '/press/', icon: FileText, desc: 'Company boilerplate and founder info' },
  { label: 'Service Status', path: '/status/', icon: Activity, desc: 'Dispatch, placement, and support status' },
  { label: 'Frequently Asked Questions', path: '/faq/', icon: HelpCircle, desc: 'Dispatch, placement, and availability answers' },
  { label: 'Careers at MIHORA', path: '/careers/', icon: Briefcase, desc: 'Dispatch and permanent IT support roles' },
];

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [theme, setTheme] = useState<'cyber' | 'light'>('cyber');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchMode, setSearchMode] = useState<'catalog' | 'ai'>('catalog');
  const [searchQuery, setSearchQuery] = useState('');
  const [aiResponse, setAiResponse] = useState<AIResponse | null>(null);
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [timeUSEast, setTimeUSEast] = useState('');
  const [timeSystems, setTimeSystems] = useState('');

  const navContainerRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      setTimeUSEast(now.toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour12: false }));
      setTimeSystems(now.toLocaleTimeString('en-US', { timeZone: 'America/Chicago', hour12: false }));
    };
    updateClocks();
    const timer = setInterval(updateClocks, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('mihora-theme');
    if (savedTheme === 'light') {
      setTheme('light');
      document.documentElement.setAttribute('data-theme', 'light');
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      setTheme('cyber');
      document.documentElement.setAttribute('data-theme', 'cyber');
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
  }, []);

  const applyTheme = (targetTheme: 'cyber' | 'light') => {
    setTheme(targetTheme);
    localStorage.setItem('mihora-theme', targetTheme);
    if (targetTheme === 'cyber') {
      document.documentElement.setAttribute('data-theme', 'cyber');
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        if (searchOpen) setSearchOpen(false);
        if (activeMegaMenu) setActiveMegaMenu(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen, activeMegaMenu]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveMegaMenu(null);
    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          const y = element.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  const filteredSearchResults = useMemo(() => {
    if (!searchQuery.trim()) {
      return SEARCH_CATALOG.slice(0, 8);
    }
    const q = searchQuery.toLowerCase();
    return SEARCH_CATALOG.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleSelectSearchItem = (path: string) => {
    setSearchOpen(false);
    setSearchQuery('');
    setAiResponse(null);
    navigate(path);
  };

  const handleAskAI = (promptText?: string) => {
    const q = promptText || searchQuery;
    if (!q.trim()) return;
    setIsAiProcessing(true);
    setSearchMode('ai');
    setTimeout(() => {
      const res = queryAIEngine(q);
      setAiResponse(res);
      setIsAiProcessing(false);
    }, 240);
  };

  const handleNavEnter = (id: string) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveMegaMenu(id);
  };

  const handleNavLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setActiveMegaMenu(null);
    }, 160);
  };

  const activeGroup = useMemo(
    () => NAV_GROUPS.find((g) => g.id === activeMegaMenu),
    [activeMegaMenu]
  );

  const isGroupActive = (group: NavGroup) => {
    if (location.pathname === group.primaryPath) return true;
    return group.items.some((item) => {
      const base = item.path.split('#')[0];
      return base !== '/' && location.pathname.startsWith(base);
    });
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-surface text-on-surface">
      <SEOHead />
      <ScrollProgressBar />
      <MotionPageLayer />
      <GsapLayer />
      <AnimeLayer />
      <PixiLayer />

      {/* WCAG Accessibility Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-md focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Header + Desktop Mega Menu */}
      <motion.header
        ref={navContainerRef}
        onMouseLeave={handleNavLeave}
        initial={{ y: -72 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 210, damping: 28 }}
        className="fixed top-0 left-0 w-full z-50 bg-surface/92 backdrop-blur-xl border-b border-outline/20 transition-colors"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between gap-4">
            {/* Zone 1: Brand Identity */}
            <Link
              to="/"
              className="flex items-center gap-2.5 sm:gap-3 group shrink-0 select-none py-1 cursor-pointer"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="MIHORA.TECH Home"
            >
              <BrandLogo className="h-8 sm:h-9 w-auto aspect-[3/2] group-hover:scale-105 transition-transform shrink-0" />
              <div className="flex items-baseline tracking-tight">
                <span className="font-bold text-xl sm:text-2xl text-on-surface tracking-tight font-headline leading-none">
                  MIHORA
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-gold tracking-[0.18em] ml-1 leading-none">
                  .TECH
                </span>
              </div>
            </Link>

            {/* Zone 2: Clean Editorial 5-Group Primary Navigation */}
            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
              {NAV_GROUPS.map((group) => {
                const active = isGroupActive(group);
                const open = activeMegaMenu === group.id;
                return (
                  <div
                    key={group.id}
                    onMouseEnter={() => handleNavEnter(group.id)}
                    className="relative"
                  >
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      onClick={() => setActiveMegaMenu(open ? null : group.id)}
                      aria-expanded={open}
                      data-active={active || open}
                      className={clsx(
                        'nav-link-underline flex items-center gap-1.5 text-sm font-medium transition-colors px-3.5 py-2 whitespace-nowrap cursor-pointer',
                        active || open
                          ? 'text-primary font-semibold'
                          : 'text-on-surface-variant hover:text-on-surface'
                      )}
                    >
                      <span>{group.label}</span>
                      <motion.span
                        animate={{ rotate: open ? 180 : 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-flex"
                      >
                        <ChevronDown size={14} />
                      </motion.span>
                      {(active || open) && (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{ type: 'spring', stiffness: 480, damping: 34 }}
                          className="absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 rounded-full bg-primary"
                        />
                      )}
                    </motion.button>
                  </div>
                );
              })}
            </nav>

            {/* Zone 3: Clean Utilities & Primary Conversion CTA */}
            <div className="flex items-center gap-2.5 shrink-0">
              <motion.button
                whileHover={{ y: -1, scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 bg-surface-container/75 hover:bg-surface-container border border-outline/25 hover:border-primary/40 text-on-surface-variant hover:text-on-surface rounded-lg transition-all cursor-pointer text-xs whitespace-nowrap"
                type="button"
                aria-label="Search dispatch roles, permanent roles, and IT support"
              >
                <Search size={14} className="text-primary shrink-0" />
                <span className="hidden sm:inline font-medium">Search</span>
                <kbd className="hidden md:inline-block px-1.5 py-0.5 bg-surface-container-highest border border-outline/25 text-on-surface-variant rounded font-mono text-[10px]">
                  ⌘K
                </kbd>
              </motion.button>

              <div
                role="group"
                aria-label="Color theme switcher"
                className="inline-flex items-center p-0.5 rounded-full bg-surface-container border border-outline/30 shrink-0"
              >
                <motion.button
                  whileTap={{ scale: 0.93 }}
                  id="theme-toggle-light-btn"
                  type="button"
                  onClick={() => applyTheme('light')}
                  aria-pressed={theme === 'light'}
                  aria-label="Activate Light theme"
                  className={clsx(
                    'relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap',
                    theme === 'light'
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  )}
                >
                  {theme === 'light' && (
                    <motion.span layoutId="theme-pill" transition={{ type: 'spring', stiffness: 500, damping: 36 }} className="absolute inset-0 rounded-full bg-surface-container-lowest shadow-sm" />
                  )}
                  <Sun size={13} className="shrink-0 relative z-10" />
                  <span className="hidden xl:inline relative z-10">Light</span>
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.93 }}
                  id="theme-toggle-header-btn"
                  type="button"
                  onClick={() => applyTheme('cyber')}
                  aria-pressed={theme === 'cyber'}
                  aria-label="Activate Dark Obsidian theme"
                  className={clsx(
                    'relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap',
                    theme === 'cyber'
                      ? 'bg-surface-container-lowest text-amber-400 shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  )}
                >
                  {theme === 'cyber' && (
                    <motion.span layoutId="theme-pill" transition={{ type: 'spring', stiffness: 500, damping: 36 }} className="absolute inset-0 rounded-full bg-surface-container-lowest shadow-sm" />
                  )}
                  <Moon size={13} className="shrink-0 relative z-10" />
                  <span className="hidden xl:inline relative z-10">Dark</span>
                </motion.button>
              </div>

              <span className="hidden sm:inline-flex shrink-0"><Pressable>
                <Link
                  to="/contact/"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg btn-primary-gradient text-xs font-semibold shrink-0 cursor-pointer whitespace-nowrap"
                >
                  <span>Contact Us</span>
                  <ArrowRight size={13} />
                </Link>
              </Pressable></span>

              <motion.button
                whileTap={{ scale: 0.9, rotate: mobileMenuOpen ? 90 : 0 }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden p-2 text-on-surface-variant hover:text-on-surface bg-surface-container/70 border border-outline/25 rounded-lg transition-colors cursor-pointer"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                type="button"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Desktop Mega Menu Drawer */}
        <AnimatePresence>
          {activeGroup && (
            <motion.div
              key={activeGroup.id}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => handleNavEnter(activeGroup.id)}
              className="hidden lg:block absolute left-0 w-full bg-surface-container-low/98 backdrop-blur-2xl border-b border-outline/25 shadow-2xl"
            >
              <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 grid grid-cols-12 gap-8">
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.045, delayChildren: 0.03 } } }}
                  className="col-span-8 grid grid-cols-2 gap-3"
                >
                  {activeGroup.items.map((item) => (
                    <motion.div
                      key={item.path}
                      variants={{
                        hidden: { opacity: 0.25, y: 10 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } },
                      }}
                      whileHover={{ x: 3 }}
                    >
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setActiveMegaMenu(null)}
                      className="group p-3 rounded-xl hover:bg-surface-container border border-transparent hover:border-outline/20 transition-all flex items-start justify-between gap-3 cursor-pointer"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-on-surface group-hover:text-primary transition-colors">
                            {item.label}
                          </span>
                          {item.badge && (
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                              · {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-on-surface-variant leading-relaxed">{item.desc}</p>
                      </div>
                      <ArrowRight
                        size={14}
                        className="text-outline opacity-40 group-hover:opacity-100 group-hover:text-primary group-hover:translate-x-0.5 transition-all mt-1 shrink-0"
                      />
                    </Link>
                    </motion.div>
                  ))}
                </motion.div>

                <div className="col-span-4 bg-surface-container/80 border border-outline/20 rounded-xl p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="font-mono text-[11px] uppercase tracking-widest text-primary font-semibold">
                      {activeGroup.featured.kicker}
                    </div>
                    <h3 className="font-headline-sm text-lg font-bold text-on-surface leading-snug">
                      {activeGroup.featured.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {activeGroup.featured.detail}
                    </p>
                  </div>
                  <Link
                    to={activeGroup.featured.ctaPath}
                    onClick={() => setActiveMegaMenu(null)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    <span>{activeGroup.featured.ctaLabel}</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile / Tablet Navigation Drawer */}
        <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ height: 0, opacity: 0.4 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0.4 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-outline/20 bg-surface/98 shadow-2xl backdrop-blur-2xl"
          >
          <div className="px-4 py-4 max-h-[85vh] overflow-y-auto space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setSearchOpen(true);
              }}
              className="w-full flex items-center justify-between px-3 py-2 bg-surface-container border border-outline/25 rounded-lg text-xs text-on-surface-variant cursor-pointer"
              type="button"
            >
              <div className="flex items-center gap-2">
                <Search size={14} className="text-primary" />
                <span>Search dispatch, permanent roles, or IT support...</span>
              </div>
              <kbd className="px-1.5 py-0.5 bg-surface-container-high rounded text-[10px] font-mono">⌘K</kbd>
            </button>

            <div className="grid grid-cols-2 gap-2 px-2 py-2 bg-surface-container-low rounded-lg border border-outline/20 font-mono text-[11px]">
              <div>
                <span className="text-on-surface-variant">US Eastern: </span>
                <span className="font-bold text-on-surface">{timeUSEast || '00:00:00'}</span>
              </div>
              <div>
                <span className="text-on-surface-variant">US Central: </span>
                <span className="font-bold text-on-surface">{timeSystems || '05:00:00'}</span>
              </div>
            </div>

            <div className="space-y-1">
              {MOBILE_NAV_LINKS.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={clsx(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all cursor-pointer',
                      isActive
                        ? 'bg-primary/10 text-primary font-semibold border border-primary/20'
                        : 'text-on-surface hover:bg-surface-container'
                    )}
                  >
                    <Icon size={16} className={isActive ? 'text-primary shrink-0' : 'text-on-surface-variant shrink-0'} />
                    <div className="flex-1">
                      <div className="font-semibold text-xs sm:text-sm">{item.label}</div>
                      <div className="text-[11px] text-on-surface-variant">{item.desc}</div>
                    </div>
                    <ArrowRight size={13} className="text-outline opacity-50 shrink-0" />
                  </Link>
                );
              })}
            </div>

            <div className="pt-2 border-t border-outline/20 flex flex-col gap-2">
              <Link
                to="/contact/"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 px-4 flex items-center justify-center gap-2 bg-primary text-white font-semibold rounded-lg text-xs shadow-sm"
              >
                <span>Request an Engineer</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
          </motion.div>
        )}
        </AnimatePresence>
      </motion.header>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-2xl bg-surface-container-low border border-outline/30 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-outline/20 bg-surface-container-lowest px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSearchMode('catalog')}
                    className={clsx(
                      'px-3 py-1 rounded-md text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer',
                      searchMode === 'catalog'
                        ? 'bg-primary text-white font-semibold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    )}
                    type="button"
                  >
                    <Search size={13} />
                    <span>Index ({SEARCH_CATALOG.length})</span>
                  </button>
                  <button
                    onClick={() => {
                      setSearchMode('ai');
                      if (searchQuery && !aiResponse) {
                        handleAskAI(searchQuery);
                      }
                    }}
                    className={clsx(
                      'px-3 py-1 rounded-md text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer',
                      searchMode === 'ai'
                        ? 'bg-primary text-white font-semibold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    )}
                    type="button"
                  >
                    <Bot size={13} />
                    <span>Role Assistant</span>
                  </button>
                </div>

                <button
                  onClick={() => setSearchOpen(false)}
                  className="text-on-surface-variant hover:text-on-surface font-mono text-xs bg-surface-container-highest px-2 py-0.5 rounded cursor-pointer"
                  type="button"
                >
                  ESC
                </button>
              </div>

              <div className="flex items-center gap-3 px-4 py-3 bg-surface-container border-b border-outline/20">
                {searchMode === 'ai' ? (
                  <Bot size={19} className="text-primary shrink-0" />
                ) : (
                  <Search size={18} className="text-primary shrink-0" />
                )}

                <input
                  type="text"
                  autoFocus
                  placeholder={
                    searchMode === 'ai'
                      ? "Ask a question: e.g. 'How does field engineer dispatch work?'"
                      : 'Search dispatch roles, permanent roles, IT support, FAQs...'
                  }
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      if (searchMode === 'ai') {
                        handleAskAI();
                      } else if (filteredSearchResults.length > 0) {
                        handleSelectSearchItem(filteredSearchResults[0].path);
                      }
                    }
                  }}
                  className="w-full bg-transparent text-on-surface text-sm placeholder:text-on-surface-variant/70 focus:outline-none"
                />

                {searchMode === 'ai' && (
                  <button
                    onClick={() => handleAskAI()}
                    disabled={!searchQuery.trim() || isAiProcessing}
                    className="px-3 py-1.5 bg-primary text-white font-mono text-xs font-semibold rounded flex items-center gap-1 hover:bg-primary/90 transition-all disabled:opacity-50 cursor-pointer shrink-0"
                    type="button"
                  >
                    <span>Query</span>
                    <ArrowRight size={13} />
                  </button>
                )}
              </div>

              <div className="overflow-y-auto flex-1 p-2 max-h-[60vh]">
                {searchMode === 'catalog' ? (
                  <div className="divide-y divide-outline/10">
                    {filteredSearchResults.length > 0 ? (
                      filteredSearchResults.map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSelectSearchItem(item.path)}
                          className="w-full text-left p-3 hover:bg-surface-container rounded-lg transition-all flex items-start justify-between gap-3 group cursor-pointer"
                          type="button"
                        >
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-on-surface font-semibold group-hover:text-primary transition-colors">
                                {item.title}
                              </span>
                              <span className="font-mono text-[10px] text-primary font-semibold uppercase tracking-wider">
                                · {item.category}
                              </span>
                            </div>
                            <p className="text-xs text-on-surface-variant">{item.description}</p>
                          </div>
                          <ArrowRight
                            size={15}
                            className="text-outline group-hover:text-primary group-hover:translate-x-0.5 transition-all mt-1 shrink-0"
                          />
                        </button>
                      ))
                    ) : (
                      <div className="p-6 text-center text-sm text-on-surface-variant space-y-3">
                        <div>No direct index matches for &ldquo;{searchQuery}&rdquo;.</div>
                        <button
                          onClick={() => handleAskAI(searchQuery)}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-mono text-xs font-semibold cursor-pointer"
                          type="button"
                        >
                          <Bot size={14} />
                          <span>Ask Role Assistant about &ldquo;{searchQuery}&rdquo;</span>
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4 p-3">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-2">
                        Quick Topics
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          'How does field engineer dispatch work?',
                          'Permanent IT roles and placement',
                          'Who founded MIHORA.TECH?',
                          'Help desk and desktop support staffing',
                          'How is engineer availability confirmed?'
                        ].map((prompt, i) => (
                          <button
                            key={i}
                            onClick={() => {
                              setSearchQuery(prompt);
                              handleAskAI(prompt);
                            }}
                            className="px-2.5 py-1 bg-surface-container-high hover:bg-surface-container-highest border border-outline/25 text-[11px] font-mono text-on-surface-variant hover:text-on-surface rounded transition-all text-left cursor-pointer"
                            type="button"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {!isAiProcessing && aiResponse && (
                      <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline/25 space-y-3">
                        <div className="px-3 py-1.5 bg-surface-container border border-outline/20 rounded font-mono text-[11px] text-primary">
                          {aiResponse.telemetryCode}
                        </div>
                        <p className="text-sm text-on-surface leading-relaxed">{aiResponse.summary}</p>
                        <div className="space-y-1.5 pt-2 border-t border-outline/15">
                          {aiResponse.architecturePoints.map((pt, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs text-on-surface-variant">
                              <Zap size={13} className="text-primary mt-0.5 shrink-0" />
                              <span>{pt}</span>
                            </div>
                          ))}
                        </div>
                        <div className="pt-3 border-t border-outline/15 flex justify-end">
                          <button
                            onClick={() => handleSelectSearchItem(aiResponse.recommendedAction.path)}
                            className="px-4 py-2 bg-primary text-white font-mono text-xs font-semibold rounded-lg hover:bg-primary/90 transition-all flex items-center gap-2 cursor-pointer"
                            type="button"
                          >
                            <span>{aiResponse.recommendedAction.label}</span>
                            <ArrowRight size={14} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="px-4 py-2.5 bg-surface-container-lowest border-t border-outline/20 flex items-center justify-between text-[11px] font-mono text-on-surface-variant">
                <span>ENTER TO OPEN · ESC TO CLOSE</span>
                <span className="text-primary font-semibold">MIHORA.TECH INDEX</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Landmark (overflow-x-clip preserves position:sticky across all pages) */}
      <main id="main-content" className="w-full pt-16 bg-surface min-h-screen flex-1 overflow-x-clip">
        <div key={location.pathname} className="w-full">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0.35, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          >
            <Outlet />
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full obsidian-band obsidian-grid border-t border-white/10 py-16 text-slate-100 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 pb-10 border-b border-white/10">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <BrandLogo className="h-9 w-auto aspect-[3/2] shrink-0" />
                <div className="flex items-baseline tracking-tight">
                  <span className="font-headline font-extrabold text-xl tracking-tight text-white leading-none">
                    MIHORA
                  </span>
                  <span className="text-xs font-extrabold text-amber-400 tracking-[0.2em] ml-1 leading-none">
                    .TECH
                  </span>
                </div>
              </div>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-amber-400 font-semibold">
                Field Engineer Dispatch · Permanent Roles · IT Support
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                MIHORA is a service-based B2B company in the United States with a ready network of vetted dispatch engineers. State an IT support requirement and a related engineer available in the area attends onsite, or fill the role permanently.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10 text-xs font-mono bg-white/[0.03] border border-white/10">
              <div className="px-4 py-3">
                <span className="text-slate-400">US Eastern: </span>
                <span className="font-bold text-white tabular-nums">{timeUSEast || '00:00:00'}</span>
                <span className="text-slate-500 ml-1">US Eastern Time</span>
              </div>
              <div className="px-4 py-3">
                <span className="text-slate-400">US Central: </span>
                <span className="font-bold text-white tabular-nums">{timeSystems || '05:00:00'}</span>
                <span className="text-slate-500 ml-1">US Central Time</span>
              </div>
              <div className="px-4 py-3 flex items-center">
                <a href="mailto:dispatch@mihora.tech" className="text-amber-400 font-semibold hover:underline">
                  dispatch@mihora.tech
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            <div data-gsap-footer className="space-y-3">
              <div className="font-mono text-xs uppercase tracking-widest text-amber-400 font-bold">
                Dispatch Roles
              </div>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to="/services/" className="hover:text-white transition-colors">All Role &amp; Support Areas</Link></li>
                <li><Link to="/services/digital-engineering/" className="hover:text-white transition-colors">Permanent IT Roles</Link></li>
                <li><Link to="/services/automation-intelligence/" className="hover:text-white transition-colors">Help Desk &amp; Desktop</Link></li>
                <li><Link to="/services/physical-infrastructure/" className="hover:text-white transition-colors">Network Support</Link></li>
                <li><Link to="/services/field-engineering/" className="hover:text-white transition-colors">Field Engineer Dispatch</Link></li>
                <li><Link to="/services/managed-sre/" className="hover:text-white transition-colors">IT Support &amp; Projects</Link></li>
              </ul>
            </div>

            <div data-gsap-footer className="space-y-3">
              <div className="font-mono text-xs uppercase tracking-widest text-amber-400 font-bold">
                Permanent Roles &amp; Process
              </div>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to="/solutions/" className="hover:text-white transition-colors">Permanent Roles Overview</Link></li>
                <li><Link to="/how-it-works/" className="hover:text-white transition-colors">How It Works</Link></li>
                <li><Link to="/case-studies/" className="hover:text-white transition-colors">Engagement Scenarios</Link></li>
                <li><Link to="/compare/" className="hover:text-white transition-colors">Dispatch vs. Permanent vs. Project</Link></li>
                <li><Link to="/industries/" className="hover:text-white transition-colors">Sectors &amp; Sites We Support</Link></li>
                <li><Link to="/solutions/#requirement-builder" className="text-blue-400 font-medium hover:underline">Dispatch Request Builder</Link></li>
              </ul>
            </div>

            <div data-gsap-footer className="space-y-3">
              <div className="font-mono text-xs uppercase tracking-widest text-amber-400 font-bold">
                IT Support &amp; Resources
              </div>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to="/engineering/" className="hover:text-white transition-colors">Roles &amp; Support Areas</Link></li>
                <li><Link to="/security/" className="hover:text-white transition-colors">Security &amp; Site Access</Link></li>
                <li><Link to="/tools/" className="text-blue-400 font-medium hover:underline">Dispatch Request Tools</Link></li>
                <li><Link to="/glossary/" className="hover:text-white transition-colors">Glossary</Link></li>
                <li><Link to="/resources/" className="hover:text-white transition-colors">Guides &amp; Resources</Link></li>
                <li><Link to="/docs/" className="hover:text-white transition-colors">Guides &amp; Documentation</Link></li>
                <li><Link to="/insights/" className="hover:text-white transition-colors">Insights</Link></li>
              </ul>
            </div>

            <div data-gsap-footer className="space-y-3">
              <div className="font-mono text-xs uppercase tracking-widest text-amber-400 font-bold">
                Company
              </div>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to="/company/" className="hover:text-white transition-colors">Company &amp; Founders</Link></li>
                <li><Link to="/our-story/" className="hover:text-white transition-colors">Our Story</Link></li>
                <li><Link to="/partnerships/" className="hover:text-white transition-colors">Staffing Partnerships</Link></li>
                <li><Link to="/press/" className="hover:text-white transition-colors">Press Kit &amp; Company Facts</Link></li>
                <li><Link to="/careers/" className="hover:text-white transition-colors">Careers</Link></li>
                <li><Link to="/faq/" className="hover:text-white transition-colors">Frequently Asked Questions</Link></li>
                <li><Link to="/status/" className="text-emerald-400 font-medium hover:underline">Service Status</Link></li>
              </ul>
            </div>

            <div className="space-y-3 col-span-2 md:col-span-1">
              <div className="font-mono text-xs uppercase tracking-widest text-amber-400 font-bold">
                Contact &amp; Dispatch
              </div>
              <div className="space-y-2.5 text-sm text-slate-400">
                <div>
                  <div className="font-semibold text-white text-xs">United States</div>
                  <div className="text-xs">Field engineer dispatch, permanent IT roles, and IT support staffing. Availability confirmed per request.</div>
                </div>
                <ul className="space-y-1 pt-1">
                  {FOOTER_CONTACT_EMAILS.map((entry) => (
                    <li key={entry.address} className="text-xs">
                      <span className="text-slate-500">{entry.label}: </span>
                      <a href={`mailto:${entry.address}`} className="text-amber-400 font-semibold hover:underline">
                        {entry.address}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="pt-1">
                  <Link
                    to="/contact/"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:underline"
                  >
                    <span>Request an Engineer</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400">
            <span className="text-slate-500">MIHORA entities:</span>
            <a href="https://mihora.tech/" className="hover:text-white transition-colors">MIHORA Tech — dispatch, permanent roles &amp; IT support</a>
            <a href="https://study.mihora.tech/" className="hover:text-white transition-colors">MIHORA VU Study</a>
            <a href="https://mihora.works/" className="hover:text-white transition-colors">MIHORA Works</a>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-5 text-center md:text-left">
              <span>© {new Date().getFullYear()} MIHORA.TECH. All rights reserved.</span>
              <span className="font-mono font-semibold text-white uppercase tracking-wider text-[11px]">
                Co-Founded by M. Matti ul Hasnain &amp; Omema Iqbal
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5">
              <Link to="/privacy/" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms/" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link to="/disclaimer/" className="hover:text-white transition-colors">Disclaimer</Link>
              <Link to="/legal/" className="hover:text-white transition-colors">Legal</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
