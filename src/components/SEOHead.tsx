import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  schemaData?: Record<string, unknown> | Record<string, unknown>[];
}

const ROUTE_SEO: Record<string, { label: string; title: string; description: string; keywords?: string }> = {
  '/': {
    label: 'Home',
    title: 'MIHORA.TECH — Field Engineer Dispatch, Permanent IT Roles & IT Support',
    description: 'MIHORA is a service-based B2B company in the United States: field engineer dispatch, permanent IT role placement, and IT support staffing, with a ready network of vetted dispatch engineers. State your IT support requirement and a related engineer available in the area attends onsite.',
    keywords: 'MIHORA, MIHORA.TECH, field engineer dispatch, permanent IT roles, IT support staffing, desktop support, help desk, network support',
  },
  '/company': {
    label: 'Company & Founders',
    title: 'Company & Founders | M. Matti ul Hasnain & Omema Iqbal | MIHORA.TECH',
    description: 'About MIHORA.TECH, co-founded by M. Matti ul Hasnain and Omema Iqbal — a service-based B2B company for field engineer dispatch, permanent IT placement, and IT support staffing in the United States.',
    keywords: 'M. Matti ul Hasnain, Omema Iqbal, MIHORA founders, MIHORA.TECH, field engineer dispatch',
  },
  '/our-story': {
    label: 'Our Story',
    title: 'Our Story | MIHORA.TECH',
    description: 'How MIHORA.TECH, co-founded by M. Matti ul Hasnain and Omema Iqbal, came to focus on dispatching related engineers to stated IT support requirements and filling permanent IT roles.',
  },
  '/security': {
    label: 'Security & Trust',
    title: 'Security, Site Access & Confidentiality | MIHORA.TECH',
    description: 'How site access and confidentiality expectations are agreed as part of a dispatch or permanent placement requirement before an engineer attends.',
  },
  '/tools': {
    label: 'Tools',
    title: 'Dispatch Request Builder & Role Tools | MIHORA.TECH',
    description: 'Tools to set out a dispatch, permanent placement, or IT support staffing requirement before emailing MIHORA. Availability is confirmed per request.',
  },
  '/glossary': {
    label: 'Glossary',
    title: 'Dispatch, Permanent Roles & IT Support Glossary | MIHORA.TECH',
    description: 'Plain definitions for field engineer dispatch, break-fix visits, smart-hands tasks, permanent placement, help-desk, desktop, and network support staffing.',
  },
  '/compare': {
    label: 'Compare Engagement Types',
    title: 'Dispatch vs. Permanent Placement vs. Project Staffing | MIHORA.TECH',
    description: 'Compare engagement types: dispatched engineer visits, permanent IT role placement, and project staffing — and which fits your stated IT support requirement.',
  },
  '/press': {
    label: 'Press Kit',
    title: 'Press Kit & Company Facts | MIHORA.TECH',
    description: 'Company boilerplate and founder information for MIHORA.TECH, a service-based B2B field engineer dispatch, permanent IT placement, and IT support staffing company.',
  },
  '/engineering': {
    label: 'Roles & Support Areas',
    title: 'Dispatch Roles, Permanent Roles & IT Support Areas | MIHORA.TECH',
    description: 'Explore MIHORA role and support areas: field engineer dispatch, permanent IT placement, desktop and help-desk support, network support, and project staffing in the United States.',
  },
  '/services': {
    label: 'Dispatch Roles',
    title: 'Dispatch Roles, Permanent Roles & IT Support | MIHORA.TECH',
    description: 'Five role and support areas: permanent IT placement, help-desk and desktop support staffing, network support staffing, field engineer dispatch, and IT support project staffing.',
  },
  '/services/digital-engineering': {
    label: 'Permanent Roles',
    title: 'Permanent IT Roles & Placement | MIHORA.TECH',
    description: 'Permanent placement for desktop support, help-desk, network support, IT technician, and field engineering roles in the United States. Contact hr@mihora.tech.',
  },
  '/services/automation-intelligence': {
    label: 'Help Desk & Desktop',
    title: 'Help Desk & Desktop Support Staffing | MIHORA.TECH',
    description: 'Desktop and help-desk support engineers dispatched onsite, cover for busy periods, or permanent help-desk placement. Contact dispatch@mihora.tech.',
  },
  '/services/physical-infrastructure': {
    label: 'Network Support',
    title: 'Network Support Staffing & Onsite Connectivity Help | MIHORA.TECH',
    description: 'Network support engineers dispatched onsite for connectivity troubleshooting, port and patching tasks, and smart-hands work, or placed permanently.',
  },
  '/services/field-engineering': {
    label: 'Dispatch Roles',
    title: 'Field Engineer Dispatch — Onsite IT Support | MIHORA.TECH',
    description: 'State the IT support requirement and site location; MIHORA dispatches a related engineer available in the area onsite. A ready network of vetted dispatch engineers. Contact dispatch@mihora.tech.',
  },
  '/services/managed-sre': {
    label: 'IT Support',
    title: 'IT Support & Project Staffing | MIHORA.TECH',
    description: 'IT support staffing for rollouts, office moves, refresh projects, cover periods, and recurring onsite needs, with permanent placement when the need continues.',
  },
  '/solutions': {
    label: 'Permanent Roles',
    title: 'Permanent Roles, Dispatch & Staffing Solutions | MIHORA.TECH',
    description: 'Choose the engagement that fits the requirement: field engineer dispatch, permanent IT placement, or IT support project staffing, with a dispatch request builder.',
  },
  '/how-it-works': {
    label: 'How It Works',
    title: 'How It Works — Requirement-Led Dispatch & Placement | MIHORA.TECH',
    description: 'State the IT support requirement and location, MIHORA checks for a related engineer available in the area, confirms availability, and dispatches them onsite or coordinates permanent placement.',
  },
  '/case-studies': {
    label: 'Engagement Scenarios',
    title: 'Illustrative Engagement Scenarios | MIHORA.TECH',
    description: 'Illustrative scenarios showing how field engineer dispatch, permanent placement, and project staffing work. Examples only — not named clients or measured results.',
  },
  '/industries': {
    label: 'Sectors We Support',
    title: 'Sectors & Sites We Support | MIHORA.TECH',
    description: 'Onsite IT support staffing for business sites in the United States that need desktop, help-desk, network support, or field engineers dispatched to a stated requirement.',
  },
  '/insights': {
    label: 'Insights',
    title: 'IT Staffing & Support Insights | MIHORA.TECH',
    description: 'Notes and guides on field engineer dispatch, permanent IT hiring, help-desk and desktop support, and planning onsite IT support requirements.',
  },
  '/resources': {
    label: 'Resources',
    title: 'Dispatch & Permanent Placement Resources | MIHORA.TECH',
    description: 'Guides on stating a dispatch requirement, planning permanent IT roles, and preparing site access details for an engineer visit.',
  },
  '/partnerships': {
    label: 'Partnerships',
    title: 'Staffing & Dispatch Partnerships | MIHORA.TECH',
    description: 'Partnership enquiries for IT support staffing, field engineer dispatch, and permanent placement. Contact dispatch@mihora.tech with the requirement.',
  },
  '/careers': {
    label: 'Careers',
    title: 'Dispatch & Permanent IT Support Careers | MIHORA.TECH',
    description: 'Field engineer dispatch and permanent desktop, help-desk, network support, and IT technician roles in the United States. Contact hr@mihora.tech.',
  },
  '/contact': {
    label: 'Contact',
    title: 'Contact MIHORA — Dispatch, Support & HR',
    description: 'Email dispatch@mihora.tech for field engineer dispatch, support@mihora.tech for IT support enquiries, and hr@mihora.tech for permanent roles and applications.',
  },
  '/docs': {
    label: 'Guides',
    title: 'Dispatch & Placement Guides | MIHORA.TECH',
    description: 'Guides covering what to include in a dispatch requirement, how availability is confirmed, and how permanent IT placement works.',
  },
  '/faq': {
    label: 'FAQ',
    title: 'Frequently Asked Questions | MIHORA.TECH',
    description: 'Answers on field engineer dispatch, permanent IT placement, IT support staffing, availability confirmation, and how to contact MIHORA.',
  },
  '/status': {
    label: 'Status',
    title: 'Service Status | MIHORA.TECH',
    description: 'Current status information for MIHORA.TECH dispatch, permanent placement, and IT support staffing enquiries.',
  },
  '/legal': {
    label: 'Legal',
    title: 'Legal Information | MIHORA.TECH',
    description: 'Legal information for MIHORA.TECH field engineer dispatch, permanent IT placement, and IT support staffing services.',
  },
  '/privacy': {
    label: 'Privacy Policy',
    title: 'Privacy Policy | MIHORA.TECH',
    description: 'How MIHORA.TECH handles information shared in dispatch, support, and permanent placement enquiries.',
  },
  '/terms': {
    label: 'Terms of Service',
    title: 'Terms of Service | MIHORA.TECH',
    description: 'Terms governing use of the MIHORA.TECH website and dispatch, permanent placement, and IT support staffing enquiries.',
  },
  '/disclaimer': {
    label: 'Disclaimer',
    title: 'Disclaimer | MIHORA.TECH',
    description: 'Scope and limits of information published on MIHORA.TECH, including illustrative engagement scenarios and per-request availability confirmation.',
  },
};

export function SEOHead({ title, description, keywords, canonicalPath, ogType = 'website', schemaData }: SEOProps) {
  const location = useLocation();
  const currentPath = location.pathname;
  const normalizedPath = currentPath.length > 1 && currentPath.endsWith('/') ? currentPath.slice(0, -1) : currentPath;
  const config = ROUTE_SEO[normalizedPath] || {
    label: 'Dispatch Roles',
    title: 'MIHORA.TECH — Field Engineer Dispatch, Permanent IT Roles & IT Support',
    description:
      'MIHORA is a service-based B2B company in the United States: field engineer dispatch, permanent IT role placement, and IT support staffing, with a ready network of vetted dispatch engineers.',
  };

  const finalTitle = title || config.title;
  const finalDescription = description || config.description;
  const finalKeywords =
    keywords ||
    config.keywords ||
    'MIHORA, MIHORA.TECH, field engineer dispatch, permanent IT roles, IT support staffing';

  const cleanPath = canonicalPath || normalizedPath;
  let formattedPath = cleanPath.startsWith('/') ? cleanPath : '/' + cleanPath;
  if (formattedPath !== '/' && !formattedPath.endsWith('/')) {
    formattedPath += '/';
  }
  const finalCanonical = `https://mihora.tech${formattedPath}`;

  useEffect(() => {
    document.title = finalTitle;

    const setMeta = (selector: string, attribute: 'name' | 'property', name: string, content: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attribute, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="title"]', 'name', 'title', finalTitle);
    setMeta('meta[name="description"]', 'name', 'description', finalDescription);
    setMeta('meta[name="keywords"]', 'name', 'keywords', finalKeywords);

    setMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'MIHORA Tech');
    setMeta('meta[property="og:title"]', 'property', 'og:title', finalTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', finalDescription);
    setMeta('meta[property="og:url"]', 'property', 'og:url', finalCanonical);
    setMeta('meta[property="og:image"]', 'property', 'og:image', 'https://mihora.tech/og-image.svg');

    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', finalTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', finalDescription);
    setMeta('meta[name="twitter:url"]', 'name', 'twitter:url', finalCanonical);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', 'https://mihora.tech/og-image.svg');

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = finalCanonical;

    const routeScriptId = 'mihora-route-jsonld';
    const prev = document.getElementById(routeScriptId);
    if (prev) prev.remove();

    const basePageSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${finalCanonical}#webpage`,
      url: finalCanonical,
      name: finalTitle,
      description: finalDescription,
      isPartOf: { '@id': 'https://mihora.tech/#website' },
      about: { '@id': 'https://mihora.tech/#organization' },
    };

    const breadcrumbItems: Record<string, unknown>[] = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://mihora.tech/',
      },
    ];
    if (formattedPath !== '/') {
      const segments = formattedPath.replace(/^\/|\/$/g, '').split('/');
      if (segments.length > 1) {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 2,
          name: segments[0].replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
          item: `https://mihora.tech/${segments[0]}/`,
        });
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 3,
          name: config.label,
          item: finalCanonical,
        });
      } else {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 2,
          name: config.label,
          item: finalCanonical,
        });
      }
    }

    const breadcrumbSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${finalCanonical}#breadcrumb`,
      itemListElement: breadcrumbItems,
    };

    const extraSchemas = schemaData
      ? Array.isArray(schemaData)
        ? schemaData
        : [schemaData]
      : [];

    const payload = [basePageSchema, breadcrumbSchema, ...extraSchemas];

    const script = document.createElement('script');
    script.id = routeScriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(payload);
    document.head.appendChild(script);

    return () => {
      const cleanup = document.getElementById(routeScriptId);
      if (cleanup) cleanup.remove();
    };
  }, [finalTitle, finalDescription, finalKeywords, finalCanonical, ogType, schemaData, formattedPath, config.label]);

  return null;
}
