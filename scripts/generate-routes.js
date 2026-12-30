import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, '../dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.log('[generate-routes] No dist/index.html found, skipping route generation.');
  process.exit(0);
}

const templateHtml = fs.readFileSync(indexHtmlPath, 'utf8');

const navLinks = [
  { href: '/services/', label: 'Services' },
  { href: '/solutions/', label: 'Staffing Options' },
  { href: '/engineering/', label: 'Engineering Roles' },
  { href: '/how-it-works/', label: 'How It Works' },
  { href: '/case-studies/', label: 'How Engagements Work' },
  { href: '/insights/', label: 'Insights' },
  { href: '/resources/', label: 'Resources' },
  { href: '/company/', label: 'Company' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/status/', label: 'Status' }
];

function escapeJsonLd(obj) {
  return JSON.stringify(obj, null, 2).replace(/</g, '\\u003c');
}

function buildHeader() {
  const linksHtml = navLinks
    .map(
      (link) =>
        `<a href="${link.href}" style="color: #94a3b8; text-decoration: none; font-size: 13px; font-weight: 600; padding: 4px 8px;">${link.label}</a>`
    )
    .join(' ');

  return `
    <header style="border-bottom: 1px solid rgba(255, 255, 255, 0.1); background: rgba(7, 10, 18, 0.94); padding: 14px 24px; position: sticky; top: 0; z-index: 50;">
      <div style="max-width: 1200px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
        <a href="/" style="display: flex; align-items: center; gap: 10px; text-decoration: none; color: #f8fafc; font-weight: 800; font-size: 18px;">
          <img src="/mihora-icon.svg" alt="MIHORA.TECH" width="36" height="24" style="height: 26px; width: auto;" />
          <span>MIHORA<span style="color: #f59e0b;">.TECH</span></span>
        </a>
        <nav style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
          ${linksHtml}
          <a href="/contact/" style="background: #2563eb; color: #ffffff; text-decoration: none; font-size: 12px; font-weight: 700; font-family: 'JetBrains Mono', monospace; padding: 7px 14px; border-radius: 8px; letter-spacing: 0.04em;">Contact Us</a>
        </nav>
      </div>
    </header>`;
}

// Every indexable route (home + 30) with descriptive anchors, so no page
// depends on JavaScript for internal linking. Keep in sync with sitemap.xml.
const siteLinks = [
  { href: "/", label: "MIHORA Tech home \u2014 dispatch roles, permanent roles and IT support" },
  { href: "/services/", label: "Dispatch, permanent and IT support services" },
  { href: "/services/digital-engineering/", label: "IT support roles" },
  { href: "/services/automation-intelligence/", label: "Permanent IT roles" },
  { href: "/services/physical-infrastructure/", label: "Onsite IT support" },
  { href: "/services/field-engineering/", label: "Field engineer dispatch" },
  { href: "/services/managed-sre/", label: "IT support staffing" },
  { href: "/solutions/", label: "Staffing options: dispatch or permanent" },
  { href: "/engineering/", label: "Dispatch and permanent engineering roles" },
  { href: "/how-it-works/", label: "How dispatch works" },
  { href: "/case-studies/", label: "How engagements work" },
  { href: "/insights/", label: "Dispatch and IT support insights" },
  { href: "/resources/", label: "Resources and guides" },
  { href: "/industries/", label: "Who we support" },
  { href: "/docs/", label: "How to state a requirement" },
  { href: "/tools/", label: "IT support requirement checklist" },
  { href: "/glossary/", label: "Dispatch and IT support glossary" },
  { href: "/compare/", label: "Dispatch roles vs permanent roles" },
  { href: "/company/", label: "Company and founders" },
  { href: "/our-story/", label: "Our story" },
  { href: "/security/", label: "Security and privacy" },
  { href: "/partnerships/", label: "Work with MIHORA" },
  { href: "/careers/", label: "Dispatch and permanent careers" },
  { href: "/press/", label: "Press kit and factsheet" },
  { href: "/faq/", label: "Frequently asked questions" },
  { href: "/contact/", label: "Contact MIHORA Tech" },
  { href: "/status/", label: "Service status" },
  { href: "/legal/", label: "Legal" },
  { href: "/privacy/", label: "Privacy policy" },
  { href: "/terms/", label: "Terms of service" },
  { href: "/disclaimer/", label: "Disclaimer" }
];

function buildSiteMapNav() {
  const items = siteLinks
    .map(
      (link) =>
        `<li style="margin: 0 0 8px;"><a href="${link.href}" style="color: #94a3b8; text-decoration: none; font-size: 13px;">${link.label}</a></li>`
    )
    .join('');
  return `
        <nav aria-label="Site map" style="padding: 32px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.1);">
          <h4 style="font-size: 12px; font-family: 'JetBrains Mono', monospace; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.08em; margin: 0 0 16px;">Explore MIHORA Tech</h4>
          <ul style="list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0 32px;">
            ${items}
          </ul>
        </nav>`;
}

function buildFooter() {
  return `
    <footer style="border-top: 1px solid rgba(255, 255, 255, 0.1); background: #04060a; padding: 48px 24px 32px; margin-top: 64px; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #cbd5e1;">
      <div style="max-width: 1200px; margin: 0 auto;">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 32px; padding-bottom: 32px; border-bottom: 1px solid rgba(255, 255, 255, 0.1);">
          <div>
            <div style="font-weight: 800; font-size: 18px; color: #ffffff; margin-bottom: 10px;">
              MIHORA<span style="color: #f59e0b;">.TECH</span>
            </div>
            <p style="font-size: 13px; color: #94a3b8; line-height: 1.6; margin: 0 0 12px;">
              <strong style="color: #f8fafc;">MIHORA.TECH</strong> is a service-based B2B company in the United States providing dispatch roles, permanent roles and IT support. State your requirement and MIHORA dispatches a related engineer available in your area to do the work onsite.
            </p>
            <p style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #f59e0b; font-weight: 700; margin: 0;">
              CO-FOUNDED BY M. MATTI UL HASNAIN &amp; OMEMA IQBAL
            </p>
          </div>
          <div>
            <h4 style="font-size: 12px; font-family: 'JetBrains Mono', monospace; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.08em; margin: 0 0 12px;">What We Do</h4>
            <p style="font-size: 13px; color: #94a3b8; line-height: 1.6; margin: 0 0 8px;">
              <strong style="color: #f8fafc;">Dispatch Roles:</strong> a related engineer dispatched onsite for your stated IT support requirement
            </p>
            <p style="font-size: 13px; color: #94a3b8; line-height: 1.6; margin: 0;">
              <strong style="color: #f8fafc;">Permanent Roles &amp; IT Support:</strong> permanent placement and IT support, with a ready network of vetted dispatch engineers
            </p>
          </div>
          <div>
            <h4 style="font-size: 12px; font-family: 'JetBrains Mono', monospace; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.08em; margin: 0 0 12px;">Executive Leadership</h4>
            <p style="font-size: 13px; color: #94a3b8; line-height: 1.6; margin: 0 0 8px;">
              <a href="/company/" style="color: #60a5fa; text-decoration: underline; font-weight: 600;">M. Matti ul Hasnain</a><br />
              <span style="font-size: 12px; color: #94a3b8;">Co-Founder</span>
            </p>
            <p style="font-size: 13px; color: #94a3b8; line-height: 1.6; margin: 0;">
              <a href="/company/" style="color: #60a5fa; text-decoration: underline; font-weight: 600;">Omema Iqbal</a><br />
              <span style="font-size: 12px; color: #94a3b8;">Co-Founder</span>
            </p>
          </div>
          <div>
            <h4 style="font-size: 12px; font-family: 'JetBrains Mono', monospace; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.08em; margin: 0 0 12px;">Contact &amp; AI Index</h4>
            <p style="font-size: 13px; color: #94a3b8; line-height: 1.6; margin: 0 0 6px;">
              HR: <a href="mailto:hr@mihora.tech" style="color: #60a5fa; font-weight: 600;">hr@mihora.tech</a>
            </p>
            <p style="font-size: 13px; color: #94a3b8; line-height: 1.6; margin: 0 0 6px;">
              Dispatch: <a href="mailto:dispatch@mihora.tech" style="color: #60a5fa; font-weight: 600;">dispatch@mihora.tech</a>
            </p>
            <p style="font-size: 13px; color: #94a3b8; line-height: 1.6; margin: 0 0 6px;">
              Support: <a href="mailto:support@mihora.tech" style="color: #60a5fa; font-weight: 600;">support@mihora.tech</a>
            </p>
            <p style="font-size: 12px; color: #34d399; font-family: 'JetBrains Mono', monospace; font-weight: 700; margin: 8px 0 6px;">
              Ready dispatch network &middot; United States
            </p>
            <p style="font-size: 12px; font-family: 'JetBrains Mono', monospace; margin: 0;">
              <a href="/llms.txt" style="color: #38bdf8; text-decoration: none;">llms.txt</a> &middot; <a href="/llms-full.txt" style="color: #38bdf8; text-decoration: none;">llms-full.txt</a>
            </p>
          </div>
        </div>
        ${buildSiteMapNav()}
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; padding-top: 24px; font-size: 12px; color: #94a3b8;">
          <div>
            &copy; 2026 MIHORA.TECH. ALL RIGHTS RESERVED.
          </div>
          <div style="display: flex; gap: 16px; flex-wrap: wrap;">
            <a href="/privacy/" style="color: #94a3b8; text-decoration: none;">Privacy Policy</a>
            <a href="/terms/" style="color: #94a3b8; text-decoration: none;">Terms of Service</a>
            <a href="/disclaimer/" style="color: #94a3b8; text-decoration: none;">Disclaimer</a>
            <a href="/legal/" style="color: #94a3b8; text-decoration: none;">Legal</a>
          </div>
        </div>
      </div>
    </footer>`;
}

function wrapPage(eyebrow, h1, lead, extraHtml = '') {
  return `
    <div style="max-width: 1080px; margin: 0 auto; padding: 48px 24px; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #f8fafc; line-height: 1.7;">
      <div style="color: #f59e0b; font-size: 12px; font-weight: 700; font-family: 'JetBrains Mono', monospace; text-transform: uppercase; letter-spacing: 0.12em; margin-bottom: 12px;">
        ${eyebrow}
      </div>
      <h1 style="font-family: 'Plus Jakarta Sans', sans-serif; font-size: 38px; font-weight: 800; color: #ffffff; line-height: 1.15; margin: 0 0 18px; letter-spacing: -0.02em;">
        ${h1}
      </h1>
      <p style="font-size: 17px; color: #cbd5e1; line-height: 1.7; margin: 0 0 32px;">
        ${lead}
      </p>
      ${extraHtml}
    </div>`;
}

function buildRouteJsonLd(route) {
  const canonicalUrl = `https://mihora.tech/${route.path}/`;
  const parts = route.path.split('/');
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mihora.tech/' }
  ];

  let accum = 'https://mihora.tech';
  parts.forEach((segment, idx) => {
    accum += `/${segment}`;
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: idx + 2,
      name: idx === parts.length - 1 ? route.breadcrumbName || route.title.split('|')[0].trim() : segment.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
      item: `${accum}/`
    });
  });

  const graph = [
    {
      '@type': route.schemaType || 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      isPartOf: { '@id': 'https://mihora.tech/#website' },
      about: { '@id': 'https://mihora.tech/#organization' },
      inLanguage: 'en-US'
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems
    }
  ];

  if (route.extraSchema) {
    graph.push(...(Array.isArray(route.extraSchema) ? route.extraSchema : [route.extraSchema]));
  }

  return `<script type="application/ld+json">\n${escapeJsonLd({ '@context': 'https://schema.org', '@graph': graph })}\n    </script>`;
}


// Small content helpers for the prerendered route pages below.
function card(title, body) {
  return `<div style="background: #0c111d; border: 1px solid rgba(255,255,255,0.12); border-radius: 16px; padding: 24px;">
            <h2 style="font-size: 20px; font-weight: 800; color: #ffffff; margin: 0 0 10px;">${title}</h2>
            <p style="font-size: 14px; color: #94a3b8; line-height: 1.7; margin: 0;">${body}</p>
          </div>`;
}

function cardGrid(cards) {
  return `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; margin-bottom: 40px;">${cards.join('')}</div>`;
}

function contactBlock() {
  return `<div style="background: #0c111d; border: 1px solid rgba(255,255,255,0.12); border-radius: 16px; padding: 24px; margin-bottom: 40px;">
            <h2 style="font-size: 20px; font-weight: 800; color: #ffffff; margin: 0 0 10px;">Contact MIHORA</h2>
            <p style="font-size: 14px; color: #94a3b8; line-height: 1.7; margin: 0;">
              Dispatch requests: <a href="mailto:dispatch@mihora.tech" style="color: #60a5fa; font-weight: 600;">dispatch@mihora.tech</a><br />
              IT support: <a href="mailto:support@mihora.tech" style="color: #60a5fa; font-weight: 600;">support@mihora.tech</a><br />
              Permanent roles and careers: <a href="mailto:hr@mihora.tech" style="color: #60a5fa; font-weight: 600;">hr@mihora.tech</a>
            </p>
          </div>`;
}

const DISPATCH_LEAD =
  'MIHORA is a service-based B2B company in the United States. A client states its IT support requirement, and MIHORA dispatches a related engineer available in the area to do the work onsite. MIHORA also helps businesses fill permanent IT roles, and has a ready network of vetted dispatch engineers.';


const routes = [
  {
    path: "company",
    schemaType: "AboutPage",
    breadcrumbName: "Company & Founders",
    title: "Company & Founders | M. Matti ul Hasnain & Omema Iqbal | MIHORA.TECH",
    description: "MIHORA is a service-based B2B company providing dispatch roles, permanent roles and IT support in the United States, co-founded by M. Matti ul Hasnain and Omema Iqbal.",
    keywords: "MIHORA founders, M. Matti ul Hasnain, Omema Iqbal, dispatch roles, permanent roles, IT support",
    renderContent: () =>
      wrapPage(
        "Company &bull; Co-Founded by M. Matti ul Hasnain &amp; Omema Iqbal",
        "Company &amp; Founders",
        "MIHORA was co-founded by <strong>M. Matti ul Hasnain</strong> and <strong>Omema Iqbal</strong>. It is a service-based B2B company in the United States providing dispatch roles, permanent roles and IT support, and closely related staffing and support.",
        cardGrid([
          card("M. Matti ul Hasnain", "Co-founder of MIHORA."),
          card("Omema Iqbal", "Co-founder of MIHORA."),
          card("What MIHORA Does", "A client states its IT support requirement, and MIHORA dispatches a related engineer available in the area to do the work onsite. MIHORA also helps businesses fill permanent IT roles. MIHORA has a ready network of vetted dispatch engineers.")
        ]) + contactBlock()
      )
  },
  {
    path: "faq",
    schemaType: "FAQPage",
    breadcrumbName: "FAQ",
    title: "FAQ: Dispatch Roles, Permanent Roles & IT Support | MIHORA.TECH",
    description: "Answers about MIHORA dispatch roles, permanent roles and IT support: how dispatch works, the ready network of vetted dispatch engineers, and how to contact MIHORA.",
    keywords: "MIHORA FAQ, dispatch roles, permanent roles, IT support, field engineer dispatch",
    renderContent: () =>
      wrapPage(
        "FAQ",
        "Frequently Asked Questions",
        "Answers about dispatch roles, permanent roles and IT support at MIHORA.",
        cardGrid([
          card("What does MIHORA do?", "MIHORA is a service-based B2B company in the United States providing dispatch roles, permanent roles and IT support, and closely related staffing and support."),
          card("How does dispatch work?", "You state your IT support requirement. MIHORA dispatches a related engineer available in your area. The engineer attends your site and does the work onsite."),
          card("What is a permanent role?", "A permanent role is an IT position filled on a permanent basis. Businesses can ask MIHORA about permanent placement by emailing hr@mihora.tech."),
          card("How does MIHORA match an engineer?", "From a ready network of vetted dispatch engineers, MIHORA matches the right engineer for the requirement — a related engineer available in the area."),
          card("How do I request an engineer?", "Email dispatch@mihora.tech with your IT support requirement. For IT support enquiries, email support@mihora.tech.")
        ]) + contactBlock()
      )
  },
  {
    path: "services",
    schemaType: "CollectionPage",
    breadcrumbName: "Services",
    title: "Dispatch Roles, Permanent Roles & IT Support Services | MIHORA.TECH",
    description: "MIHORA services: dispatch roles with an engineer onsite for your stated requirement, permanent roles, and IT support for businesses in the United States.",
    keywords: "dispatch roles, permanent roles, IT support services, field engineer dispatch, IT support staffing",
    renderContent: () =>
      wrapPage(
        "Services",
        "Dispatch Roles, Permanent Roles &amp; IT Support",
        "Three ways MIHORA helps businesses in the United States with IT support and IT staffing.",
        cardGrid([
          card("Dispatch Roles", "State your IT support requirement and MIHORA dispatches a related engineer available in your area to do the work onsite. <a href=\"/services/field-engineering/\" style=\"color:#60a5fa;\">Field engineer dispatch</a>."),
          card("Permanent Roles", "Need an IT role filled on a permanent basis? Ask MIHORA about permanent placement. <a href=\"/services/automation-intelligence/\" style=\"color:#60a5fa;\">Permanent IT roles</a>."),
          card("IT Support", "IT support delivered in person by an engineer onsite, and closely related staffing and support. <a href=\"/services/physical-infrastructure/\" style=\"color:#60a5fa;\">Onsite IT support</a>.")
        ]) + contactBlock()
      )
  },
  {
    path: "services/digital-engineering",
    schemaType: "Service",
    breadcrumbName: "IT Support Roles",
    title: "IT Support Roles: Dispatch & Permanent Engineers | MIHORA.TECH",
    description: "IT support roles filled two ways: a dispatched engineer onsite for your stated requirement, or a permanent placement. MIHORA has a ready network of vetted dispatch engineers.",
    keywords: "IT support roles, IT support engineer, dispatch roles, permanent IT roles",
    renderContent: () =>
      wrapPage(
        "Services &bull; IT Support Roles",
        "IT Support Roles",
        "Businesses state the IT support role or requirement they have. MIHORA can dispatch a related engineer available in the area to do the work onsite, or help fill the role permanently.",
        cardGrid([
          card("Dispatch", "For a stated piece of onsite IT support work, email dispatch@mihora.tech."),
          card("Permanent", "For an IT role to fill on a permanent basis, email hr@mihora.tech.")
        ]) + contactBlock()
      )
  },
  {
    path: "services/automation-intelligence",
    schemaType: "Service",
    breadcrumbName: "Permanent IT Roles",
    title: "Permanent IT Roles & Permanent Placement | MIHORA.TECH",
    description: "Permanent placement for IT roles: tell MIHORA the permanent role your business needs filled. For onsite work instead, ask about a dispatch role.",
    keywords: "permanent IT roles, permanent placement, IT staffing, permanent roles",
    renderContent: () =>
      wrapPage(
        "Services &bull; Permanent Roles",
        "Permanent IT Roles",
        "When the need is ongoing, a permanent role fits better than a dispatch assignment. Tell MIHORA the IT role your business needs filled on a permanent basis.",
        cardGrid([
          card("How to Ask", "Email hr@mihora.tech with the permanent role you need filled."),
          card("Dispatch Instead?", "For a defined piece of onsite IT support work, a dispatch role may fit better. See <a href=\"/compare/\" style=\"color:#60a5fa;\">dispatch vs permanent</a>.")
        ]) + contactBlock()
      )
  },
  {
    path: "services/physical-infrastructure",
    schemaType: "Service",
    breadcrumbName: "Onsite IT Support",
    title: "Onsite IT Support by a Dispatched Engineer | MIHORA.TECH",
    description: "Onsite IT support in the United States: state your requirement and MIHORA dispatches a related engineer available in your area to do the work in person.",
    keywords: "onsite IT support, field engineer, dispatch roles, IT support engineer",
    renderContent: () =>
      wrapPage(
        "Services &bull; Onsite IT Support",
        "Onsite IT Support",
        "Some IT support work has to be done in person, at your site. MIHORA dispatches a related engineer available in your area to do that work onsite.",
        cardGrid([
          card("How It Works", "State your IT support requirement, MIHORA dispatches a related engineer available in the area, and the engineer does the work onsite."),
          card("Request an Engineer", "Email dispatch@mihora.tech with your requirement.")
        ]) + contactBlock()
      )
  },
  {
    path: "services/field-engineering",
    schemaType: "Service",
    breadcrumbName: "Field Engineer Dispatch",
    title: "Field Engineer Dispatch Roles | MIHORA.TECH",
    description: "Field engineer dispatch in the United States: state your IT support requirement and MIHORA dispatches a related engineer available in your area onsite.",
    keywords: "field engineer dispatch, dispatch roles, onsite engineer, IT support dispatch",
    renderContent: () =>
      wrapPage(
        "Services &bull; Field Engineer Dispatch",
        "Field Engineer Dispatch",
        "MIHORA has a ready network of vetted dispatch engineers. A client states its IT support requirement, and MIHORA dispatches a related field engineer available in the area to do the work onsite.",
        cardGrid([
          card("State the Requirement", "Tell MIHORA what IT support work is needed and where. Email dispatch@mihora.tech."),
          card("Engineer Onsite", "A related engineer available in the area attends your site and does the work in person.")
        ]) + contactBlock()
      )
  },
  {
    path: "services/managed-sre",
    schemaType: "Service",
    breadcrumbName: "IT Support Staffing",
    title: "IT Support Staffing: Dispatch & Permanent | MIHORA.TECH",
    description: "IT support staffing for businesses in the United States: dispatch roles for onsite work and permanent placement for ongoing IT roles.",
    keywords: "IT support staffing, dispatch roles, permanent roles, IT staffing",
    renderContent: () =>
      wrapPage(
        "Services &bull; IT Support Staffing",
        "IT Support Staffing",
        "MIHORA staffs IT support needs two ways: dispatching an engineer onsite for a stated requirement, and permanent placement for an ongoing role.",
        cardGrid([
          card("Dispatch Staffing", "An engineer available in your area, dispatched to do the stated work onsite."),
          card("Permanent Staffing", "Help filling an IT role on a permanent basis. Email hr@mihora.tech.")
        ]) + contactBlock()
      )
  },
  {
    path: "case-studies",
    schemaType: "CollectionPage",
    breadcrumbName: "How Engagements Work",
    title: "How Dispatch & Permanent Engagements Work | MIHORA.TECH",
    description: "How an engagement with MIHORA works: state the IT support requirement, a related engineer is dispatched onsite, or a permanent role is filled.",
    keywords: "how dispatch works, dispatch engagement, permanent placement process, IT support",
    renderContent: () =>
      wrapPage(
        "How Engagements Work",
        "How Engagements Work",
        "Every engagement starts the same way: the client states what it needs.",
        cardGrid([
          card("Dispatch Engagement", "The client states its IT support requirement. MIHORA dispatches a related engineer available in the area. The engineer attends the site and does the work onsite."),
          card("Permanent Engagement", "The client states the permanent IT role it needs filled, and MIHORA helps with permanent placement for that role.")
        ]) + contactBlock()
      )
  },
  {
    path: "insights",
    schemaType: "CollectionPage",
    breadcrumbName: "Insights",
    title: "Dispatch, Permanent Roles & IT Support Insights | MIHORA.TECH",
    description: "Notes from MIHORA on dispatch roles, permanent roles and IT support for businesses in the United States.",
    keywords: "dispatch insights, permanent roles, IT support notes, field engineer dispatch",
    renderContent: () =>
      wrapPage(
        "Insights",
        "Insights",
        "Notes on dispatch roles, permanent roles and IT support.",
        cardGrid([
          card("Dispatch or Permanent?", "A dispatch role covers a stated piece of onsite work. A permanent role fills an ongoing position. See <a href=\"/compare/\" style=\"color:#60a5fa;\">the comparison</a>."),
          card("Stating a Clear Requirement", "Say what work is needed and where it is needed, so a related engineer available in the area can be dispatched. See the <a href=\"/tools/\" style=\"color:#60a5fa;\">requirement checklist</a>.")
        ]) + contactBlock()
      )
  },
  {
    path: "engineering",
    schemaType: "WebPage",
    breadcrumbName: "Engineering Roles",
    title: "Dispatch & Permanent Engineering Roles | MIHORA.TECH",
    description: "Engineering roles at MIHORA: field engineers dispatched onsite for stated IT support requirements, and permanent engineering roles. A ready network of vetted dispatch engineers.",
    keywords: "engineering roles, field engineer dispatch, permanent engineering roles, IT support",
    renderContent: () =>
      wrapPage(
        "Engineering Roles",
        "Dispatch &amp; Permanent Engineering Roles",
        "MIHORA's engineers are people providing a service. They work in dispatch roles, attending client sites in person, and in permanent roles placed with businesses.",
        cardGrid([
          card("Dispatch Engineering Roles", "A related engineer available in the area is dispatched to do the stated IT support work onsite."),
          card("Permanent Engineering Roles", "Businesses can ask MIHORA about filling an engineering role on a permanent basis. Email hr@mihora.tech.")
        ]) + contactBlock()
      )
  },
  {
    path: "solutions",
    schemaType: "WebPage",
    breadcrumbName: "Staffing Options",
    title: "Staffing Options: Dispatch Role or Permanent Role | MIHORA.TECH",
    description: "Choose the staffing option that fits: a dispatch role for stated onsite IT support work, or a permanent role for an ongoing IT position.",
    keywords: "staffing options, dispatch role, permanent role, IT support staffing",
    renderContent: () =>
      wrapPage(
        "Staffing Options",
        "Dispatch Role or Permanent Role?",
        "Two staffing options, one starting point: state what your business needs.",
        cardGrid([
          card("Dispatch Role", "Best for a defined piece of onsite IT support work. MIHORA dispatches a related engineer available in your area."),
          card("Permanent Role", "Best for an ongoing IT position inside your business. Ask MIHORA about permanent placement.")
        ]) + contactBlock()
      )
  },
  {
    path: "how-it-works",
    schemaType: "HowTo",
    breadcrumbName: "How It Works",
    title: "How Dispatch Works: State It, We Dispatch Onsite | MIHORA.TECH",
    description: "How MIHORA dispatch works: state your IT support requirement, MIHORA dispatches a related engineer available in your area, the work is done onsite.",
    keywords: "how dispatch works, field engineer dispatch, onsite IT support, dispatch roles",
    renderContent: () =>
      wrapPage(
        "How It Works",
        "How Dispatch Works",
        "Three steps from requirement to work done onsite.",
        cardGrid([
          card("1. State the Requirement", "Tell MIHORA what IT support work is needed and where. Email dispatch@mihora.tech."),
          card("2. MIHORA Dispatches an Engineer", "MIHORA dispatches a related engineer available in your area."),
          card("3. Work Done Onsite", "The engineer attends your site and does the work in person."),
          card("Permanent Roles", "For a permanent IT role instead, email hr@mihora.tech with the role you need filled.")
        ]) + contactBlock()
      )
  },
  {
    path: "resources",
    schemaType: "CollectionPage",
    breadcrumbName: "Resources",
    title: "Resources: Requesting Dispatch & Permanent Roles | MIHORA.TECH",
    description: "Guides from MIHORA on requesting a dispatched engineer, asking about a permanent role, and stating a clear IT support requirement.",
    keywords: "dispatch resources, IT support guides, permanent roles, requirement checklist",
    renderContent: () =>
      wrapPage(
        "Resources",
        "Resources &amp; Guides",
        "Guides for businesses requesting a dispatched engineer or a permanent placement.",
        cardGrid([
          card("Requirement Checklist", "What to include when you state an IT support requirement. <a href=\"/tools/\" style=\"color:#60a5fa;\">Open the checklist</a>."),
          card("Glossary", "Dispatch role, permanent role, field engineer and IT support, defined. <a href=\"/glossary/\" style=\"color:#60a5fa;\">Open the glossary</a>."),
          card("FAQ", "Answers about dispatch, permanent roles and IT support. <a href=\"/faq/\" style=\"color:#60a5fa;\">Open the FAQ</a>.")
        ]) + contactBlock()
      )
  },
  {
    path: "glossary",
    schemaType: "DefinedTermSet",
    breadcrumbName: "Glossary",
    title: "Glossary: Dispatch Role, Permanent Role, IT Support | MIHORA.TECH",
    description: "Definitions: dispatch role, field engineer, permanent role, permanent placement and IT support, as MIHORA uses the terms.",
    keywords: "dispatch role definition, permanent role, field engineer, IT support glossary",
    renderContent: () =>
      wrapPage(
        "Glossary",
        "Dispatch &amp; IT Support Glossary",
        "The terms MIHORA uses, defined plainly.",
        cardGrid([
          card("Dispatch Role", "An assignment where an engineer is sent to a client's site to carry out stated IT support work."),
          card("Field Engineer", "An engineer who travels to a client's site and does the work in person."),
          card("Permanent Role", "An IT role filled on a permanent basis, as the client business's own staff position."),
          card("Permanent Placement", "Helping a business fill a permanent role."),
          card("IT Support", "Help with a business's information technology needs, here delivered in person by an engineer onsite.")
        ]) + contactBlock()
      )
  },
  {
    path: "compare",
    schemaType: "WebPage",
    breadcrumbName: "Dispatch vs Permanent",
    title: "Dispatch Roles vs Permanent Roles Compared | MIHORA.TECH",
    description: "Dispatch roles compared with permanent roles: stated onsite work by a dispatched engineer, or an IT position filled on a permanent basis.",
    keywords: "dispatch vs permanent, dispatch roles, permanent roles, IT support staffing",
    renderContent: () =>
      wrapPage(
        "Compare",
        "Dispatch Roles vs Permanent Roles",
        "Both start with stating what your business needs. The difference is the shape of the need.",
        cardGrid([
          card("Dispatch Role", "A related engineer available in your area is dispatched to do a stated piece of IT support work onsite. Contact: dispatch@mihora.tech."),
          card("Permanent Role", "An IT position is filled on a permanent basis inside your business. Contact: hr@mihora.tech.")
        ]) + contactBlock()
      )
  },
  {
    path: "tools",
    schemaType: "WebPage",
    breadcrumbName: "Requirement Checklist",
    title: "IT Support Requirement Checklist | MIHORA.TECH",
    description: "What to include when you state an IT support requirement to MIHORA, so a related engineer available in your area can be dispatched onsite.",
    keywords: "IT support requirement checklist, dispatch request, field engineer dispatch",
    renderContent: () =>
      wrapPage(
        "Checklist",
        "IT Support Requirement Checklist",
        "A clear requirement helps MIHORA dispatch a related engineer for the work. Include:",
        cardGrid([
          card("The Work", "What IT support work needs doing, in plain terms."),
          card("The Place", "Where the work is needed, so an engineer available in the area can be dispatched."),
          card("Dispatch or Permanent", "Whether this is a stated piece of onsite work, or a permanent role to fill."),
          card("Send It", "Dispatch: dispatch@mihora.tech. Permanent roles: hr@mihora.tech. IT support: support@mihora.tech.")
        ]) + contactBlock()
      )
  },
  {
    path: "industries",
    schemaType: "CollectionPage",
    breadcrumbName: "Who We Support",
    title: "Who We Support: Businesses Needing IT Support | MIHORA.TECH",
    description: "MIHORA supports businesses in the United States that need an engineer onsite for IT support work, or an IT role filled permanently.",
    keywords: "who we support, businesses, onsite IT support, permanent IT roles",
    renderContent: () =>
      wrapPage(
        "Who We Support",
        "Who We Support",
        "Businesses in the United States with an IT support requirement that needs an engineer in person, or an IT role that needs filling permanently.",
        cardGrid([
          card("Onsite IT Support Need", "State the requirement and MIHORA dispatches a related engineer available in your area."),
          card("Permanent IT Staffing Need", "Tell MIHORA the permanent role you need filled. Email hr@mihora.tech.")
        ]) + contactBlock()
      )
  },
  {
    path: "partnerships",
    schemaType: "WebPage",
    breadcrumbName: "Work With MIHORA",
    title: "Work With MIHORA: Businesses & Engineers | MIHORA.TECH",
    description: "Work with MIHORA: businesses that need dispatch or permanent engineers, and engineers interested in dispatch or permanent roles.",
    keywords: "work with MIHORA, dispatch roles, permanent roles, IT support staffing",
    renderContent: () =>
      wrapPage(
        "Work With MIHORA",
        "Work With MIHORA",
        "For businesses that need engineers, and engineers looking for dispatch or permanent roles.",
        cardGrid([
          card("Businesses", "State your IT support requirement to dispatch@mihora.tech, or ask about a permanent role at hr@mihora.tech."),
          card("Engineers", "Interested in dispatch or permanent roles? Email hr@mihora.tech.")
        ]) + contactBlock()
      )
  },
  {
    path: "our-story",
    schemaType: "AboutPage",
    breadcrumbName: "Our Story",
    title: "Our Story: Dispatch, Permanent Roles & IT Support | MIHORA.TECH",
    description: "MIHORA, co-founded by M. Matti ul Hasnain and Omema Iqbal, focuses on dispatch roles, permanent roles and IT support in the United States.",
    keywords: "MIHORA story, founders, dispatch roles, permanent roles, IT support",
    renderContent: () =>
      wrapPage(
        "Our Story",
        "Our Story",
        "MIHORA was co-founded by M. Matti ul Hasnain and Omema Iqbal as a service-based B2B company. Its focus is people: engineers dispatched onsite for stated IT support requirements, and permanent placement for IT roles.",
        cardGrid([
          card("Service-Based", "MIHORA provides people and services. A client states its requirement, and a related engineer available in the area does the work onsite."),
          card("Ready Dispatch Network", "A ready network of vetted dispatch engineers serving businesses in the United States — the right engineer for the requirement.")
        ]) + contactBlock()
      )
  },
  {
    path: "security",
    schemaType: "WebPage",
    breadcrumbName: "Security",
    title: "Security & Privacy Questions | MIHORA.TECH",
    description: "Security and privacy questions about MIHORA dispatch, permanent roles and IT support: contact support@mihora.tech.",
    keywords: "MIHORA security, privacy, dispatch roles, IT support",
    renderContent: () =>
      wrapPage(
        "Security",
        "Security &amp; Privacy",
        "Questions about security or privacy in a dispatch, permanent-role or IT support engagement are welcome before any work starts.",
        cardGrid([
          card("Ask Us", "Email support@mihora.tech with your security or privacy question."),
          card("Disclosure", "Security disclosure contact details are published at <a href=\"/.well-known/security.txt\" style=\"color:#60a5fa;\">/.well-known/security.txt</a>.")
        ]) + contactBlock()
      )
  },
  {
    path: "docs",
    schemaType: "WebPage",
    breadcrumbName: "Documentation",
    title: "Documentation: Stating a Requirement | MIHORA.TECH",
    description: "How to state an IT support requirement to MIHORA and what happens next: dispatch onsite, or permanent placement.",
    keywords: "MIHORA documentation, state a requirement, dispatch process, permanent roles",
    renderContent: () =>
      wrapPage(
        "Documentation",
        "Stating a Requirement",
        "How to state an IT support requirement, and what happens next.",
        cardGrid([
          card("Dispatch Requirement", "Email dispatch@mihora.tech with the work needed and where. MIHORA dispatches a related engineer available in the area to do the work onsite."),
          card("Permanent Role", "Email hr@mihora.tech with the permanent IT role you need filled."),
          card("Machine-Readable Facts", "Company facts for AI systems: <a href=\"/llms.txt\" style=\"color:#60a5fa;\">llms.txt</a> and <a href=\"/llms-full.txt\" style=\"color:#60a5fa;\">llms-full.txt</a>.")
        ]) + contactBlock()
      )
  },
  {
    path: "careers",
    schemaType: "WebPage",
    breadcrumbName: "Careers",
    title: "Careers: Dispatch & Permanent Roles | MIHORA.TECH",
    description: "Dispatch and permanent roles at MIHORA, a service-based B2B company with a ready network of vetted dispatch engineers in the United States. Contact hr@mihora.tech.",
    keywords: "MIHORA careers, dispatch roles, permanent roles, field engineer jobs, IT support roles",
    renderContent: () =>
      wrapPage(
        "Careers",
        "Dispatch &amp; Permanent Roles",
        "MIHORA has a ready network of vetted dispatch engineers. Engineers work in dispatch roles, attending client sites in person for stated IT support requirements, and in permanent roles.",
        cardGrid([
          card("Interested in a Role?", "Email hr@mihora.tech about dispatch and permanent roles."),
          card("Businesses Hiring", "To ask about filling a permanent role, email hr@mihora.tech. For a dispatched engineer, email dispatch@mihora.tech.")
        ]) + contactBlock()
      )
  },
  {
    path: "contact",
    schemaType: "ContactPage",
    breadcrumbName: "Contact",
    title: "Contact MIHORA: Dispatch, Support & HR | MIHORA.TECH",
    description: "Contact MIHORA in the United States: dispatch@mihora.tech for dispatch requests, support@mihora.tech for IT support, hr@mihora.tech for permanent roles.",
    keywords: "contact MIHORA, dispatch@mihora.tech, support@mihora.tech, hr@mihora.tech",
    renderContent: () =>
      wrapPage(
        "Contact",
        "Contact MIHORA",
        "State your IT support requirement, ask about a permanent role, or get in touch about IT support.",
        cardGrid([
          card("Dispatch Requests", "dispatch@mihora.tech — state your IT support requirement and where the work is needed."),
          card("IT Support", "support@mihora.tech — IT support enquiries."),
          card("Permanent Roles & Careers", "hr@mihora.tech — permanent placement and roles at MIHORA.")
        ]) + contactBlock()
      )
  },
  {
    path: "status",
    schemaType: "WebPage",
    breadcrumbName: "Status",
    title: "Service Status & How to Reach MIHORA | MIHORA.TECH",
    description: "MIHORA service status and contact routes for dispatch requests, IT support and permanent roles in the United States.",
    keywords: "MIHORA status, dispatch contact, IT support contact",
    renderContent: () =>
      wrapPage(
        "Status",
        "Service Status",
        "MIHORA provides dispatch roles, permanent roles and IT support for businesses in the United States.",
        cardGrid([
          card("Reach Us", "Dispatch: dispatch@mihora.tech. IT support: support@mihora.tech. Permanent roles: hr@mihora.tech.")
        ]) + contactBlock()
      )
  },
  {
    path: "legal",
    schemaType: "WebPage",
    breadcrumbName: "Legal",
    title: "Legal: Privacy, Terms & Disclaimer | MIHORA.TECH",
    description: "MIHORA legal pages: privacy policy, terms of service and disclaimer for dispatch roles, permanent roles and IT support.",
    keywords: "MIHORA legal, privacy policy, terms of service, disclaimer",
    renderContent: () =>
      wrapPage(
        "Legal",
        "Legal",
        "MIHORA's legal pages for its dispatch, permanent-role and IT support services.",
        cardGrid([
          card("Pages", "<a href=\"/privacy/\" style=\"color:#60a5fa;\">Privacy Policy</a> &middot; <a href=\"/terms/\" style=\"color:#60a5fa;\">Terms of Service</a> &middot; <a href=\"/disclaimer/\" style=\"color:#60a5fa;\">Disclaimer</a>"),
          card("Questions", "Email support@mihora.tech.")
        ]) + contactBlock()
      )
  },
  {
    path: "privacy",
    schemaType: "WebPage",
    breadcrumbName: "Privacy Policy",
    title: "Privacy Policy | MIHORA.TECH",
    description: "MIHORA privacy policy page. For privacy questions about dispatch, permanent roles or IT support, contact support@mihora.tech.",
    keywords: "MIHORA privacy policy, dispatch roles, IT support",
    renderContent: () =>
      wrapPage(
        "Legal &bull; Privacy",
        "Privacy Policy",
        "This page is MIHORA's privacy policy page for mihora.tech and its dispatch, permanent-role and IT support services.",
        cardGrid([
          card("Privacy Questions", "Email support@mihora.tech with any privacy question, including about information you send when stating a requirement.")
        ]) + contactBlock()
      )
  },
  {
    path: "terms",
    schemaType: "WebPage",
    breadcrumbName: "Terms of Service",
    title: "Terms of Service | MIHORA.TECH",
    description: "MIHORA terms of service page for dispatch roles, permanent roles and IT support. Questions: support@mihora.tech.",
    keywords: "MIHORA terms of service, dispatch roles, permanent roles",
    renderContent: () =>
      wrapPage(
        "Legal &bull; Terms",
        "Terms of Service",
        "This page is MIHORA's terms of service page for its dispatch, permanent-role and IT support services. The terms for a specific engagement are agreed with the client for that engagement.",
        cardGrid([
          card("Questions", "Email support@mihora.tech. Dispatch requests: dispatch@mihora.tech. Permanent roles: hr@mihora.tech.")
        ]) + contactBlock()
      )
  },
  {
    path: "disclaimer",
    schemaType: "WebPage",
    breadcrumbName: "Disclaimer",
    title: "Disclaimer | MIHORA.TECH",
    description: "MIHORA disclaimer page. Company facts: service-based B2B dispatch, permanent roles and IT support in the United States, a ready network of vetted dispatch engineers.",
    keywords: "MIHORA disclaimer, dispatch roles, IT support",
    renderContent: () =>
      wrapPage(
        "Legal &bull; Disclaimer",
        "Disclaimer",
        "Information on this website describes MIHORA's dispatch roles, permanent roles and IT support in general terms. A specific engagement is defined by the requirement the client states and what is agreed for that engagement.",
        cardGrid([
          card("Questions", "Email support@mihora.tech.")
        ]) + contactBlock()
      )
  },
  {
    path: "press",
    schemaType: "WebPage",
    breadcrumbName: "Press Kit",
    title: "Press Kit & Factsheet | MIHORA.TECH",
    description: "MIHORA factsheet: service-based B2B dispatch roles, permanent roles and IT support in the United States, a ready network of vetted dispatch engineers, co-founders named.",
    keywords: "MIHORA press kit, factsheet, dispatch roles, permanent roles, IT support",
    renderContent: () =>
      wrapPage(
        "Press",
        "Press Kit &amp; Factsheet",
        "Verified facts about MIHORA for citation.",
        cardGrid([
          card("Factsheet", "MIHORA.TECH is a service-based B2B company in the United States providing dispatch roles, permanent roles and IT support, and closely related staffing and support. A client states its IT support requirement, and MIHORA dispatches a related engineer available in the area to do the work onsite. MIHORA has a ready network of vetted dispatch engineers. Co-founders: M. Matti ul Hasnain and Omema Iqbal."),
          card("Contact", "dispatch@mihora.tech &middot; support@mihora.tech &middot; hr@mihora.tech &middot; https://mihora.tech/")
        ]) + contactBlock()
      )
  }

];

routes.forEach((route) => {
  const targetDir = path.join(distDir, route.path);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const canonicalUrl = `https://mihora.tech/${route.path}/`;
  const routeJsonLd = buildRouteJsonLd(route);

  let pageHtml = templateHtml
    .replace(/<title>.*?<\/title>/, `<title>${route.title}</title>`)
    .replace(/<meta name="title" content=".*?" \/>/, `<meta name="title" content="${route.title}" />`)
    .replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${route.title}" />`)
    .replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${route.title}" />`)
    .replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${route.description}" />`)
    .replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${route.description}" />`)
    .replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${route.description}" />`)
    .replace(/<meta name="keywords" content=".*?" \/>/, `<meta name="keywords" content="${route.keywords || route.description}" />`)
    .replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`)
    .replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
    .replace(/<meta name="twitter:url" content=".*?" \/>/, `<meta name="twitter:url" content="${canonicalUrl}" />`)
    .replace('<!-- ROUTE_JSONLD_PLACEHOLDER -->', routeJsonLd);

  const fullPrerender = `
    <div id="prerender-shell" style="min-height: 100vh; display: flex; flex-direction: column; background: #05070c; color: #f8fafc;">
      ${buildHeader()}
      <main style="flex: 1;">
        ${route.renderContent()}
      </main>
      ${buildFooter()}
    </div>`;

  pageHtml = pageHtml.replace(/<div id="root">[\s\S]*?<\/div>\s*<noscript>/, `<div id="root">${fullPrerender}</div>\n    <noscript>`);

  const targetFilePath = path.join(targetDir, 'index.html');
  fs.writeFileSync(targetFilePath, pageHtml, 'utf8');
  console.log(`[generate-routes] Generated static entry: ${route.path}/index.html`);
});

// Home prerender shell gets the same full site-map nav inside its footer.
{
  let homeHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  if (!homeHtml.includes('aria-label="Site map"')) {
    homeHtml = homeHtml.replace(
      '</footer>',
      `<div style="max-width: 1200px; margin: 0 auto;">${buildSiteMapNav()}</div></footer>`
    );
    fs.writeFileSync(indexHtmlPath, homeHtml, 'utf8');
    console.log('[generate-routes] Injected site-map nav into home prerender footer.');
  }
}

const distNoJekyll = path.join(distDir, '.nojekyll');
if (!fs.existsSync(distNoJekyll)) {
  fs.writeFileSync(distNoJekyll, '', 'utf8');
  console.log('[generate-routes] Created dist/.nojekyll');
}

const distCNAME = path.join(distDir, 'CNAME');
if (!fs.existsSync(distCNAME)) {
  fs.writeFileSync(distCNAME, 'mihora.tech', 'utf8');
  console.log('[generate-routes] Verified dist/CNAME');
}

// --- Research moved to study.mihora.tech -------------------------------------
// Canonical home of the research hub and papers is now
// https://study.mihora.tech/research/ . GitHub Pages cannot issue server
// 301s, so each former mihora.tech research URL gets a static stub with a
// canonical link to the study equivalent, noindex, and an instant meta
// refresh (plus a visible link for no-refresh clients). No paper content is
// duplicated here.
const researchRedirects = [
  ['research', 'https://study.mihora.tech/research/'],
  ['research/measuring-before-claiming-open-practice-bank', 'https://study.mihora.tech/research/measuring-before-claiming-open-practice-bank/'],
  ['research/third-party-software-assessment-controls-case-study', 'https://study.mihora.tech/research/third-party-software-assessment-controls-case-study/'],
];
for (const [fromPath, target] of researchRedirects) {
  const dir = path.join(distDir, fromPath);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>MIHORA Research has moved</title>
<link rel="canonical" href="${target}" />
<meta name="robots" content="noindex, follow" />
<meta http-equiv="refresh" content="0; url=${target}" />
</head>
<body>
<p>MIHORA Research now lives at <a href="${target}">${target}</a>.</p>
<script>window.location.replace(${JSON.stringify(target)});</script>
</body>
</html>
`, 'utf8');
  console.log(`[generate-routes] Redirect stub: ${fromPath}/ -> ${target}`);
}

console.log(`[generate-routes] Successfully generated ${routes.length} static route HTML files (dispatch roles, permanent roles & IT support).`);
