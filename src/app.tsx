import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import content from './content.json';
import { AnimeTitle, PixiField, ScrollProgress, Spring, useGsapChoreography } from './motion';

type Block = { tag: string; text: string };
type Page = { route: string; title: string; description: string; blocks: Block[] };
const pages = content as Page[];
const byRoute = new Map(pages.map((p) => [p.route, p]));

const NAV: [string, string][] = [
  ['Engineering', '/engineering/'], ['Services', '/services/'], ['Solutions', '/solutions/'],
  ['Company', '/company/'], ['Insights', '/insights/'], ['Careers', '/careers/'],
];
const ALL: [string, string][] = [
  ['Home', '/'], ['Engineering', '/engineering/'], ['Services', '/services/'],
  ['Digital Engineering', '/services/digital-engineering/'], ['Physical Infrastructure', '/services/physical-infrastructure/'],
  ['Field Engineering', '/services/field-engineering/'], ['Managed SRE', '/services/managed-sre/'],
  ['Automation & Intelligence', '/services/automation-intelligence/'], ['Solutions', '/solutions/'],
  ['Industries', '/industries/'], ['How It Works', '/how-it-works/'], ['Case Studies', '/case-studies/'],
  ['Resources', '/resources/'], ['Partnerships', '/partnerships/'], ['Company', '/company/'],
  ['Our Story', '/our-story/'], ['Security', '/security/'], ['Tools', '/tools/'], ['Glossary', '/glossary/'],
  ['Compare', '/compare/'], ['Press', '/press/'], ['Insights', '/insights/'], ['Careers', '/careers/'],
  ['Contact', '/contact/'], ['Docs', '/docs/'], ['FAQ', '/faq/'], ['Status', '/status/'], ['Legal', '/legal/'],
];
const EMAILS = ['hello@mihora.tech', 'contact@mihora.tech', 'support@mihora.tech', 'sales@mihora.tech',
  'careers@mihora.tech', 'hr@mihora.tech', 'marketing@mihora.tech', 'dispatch@mihora.tech', 'info@mihora.tech'];

function useMeta(page?: Page) {
  const loc = useLocation();
  useEffect(() => {
    if (page) {
      document.title = page.title;
      const set = (sel: string, val: string) => document.querySelector(sel)?.setAttribute('content', val);
      set('meta[name="description"]', page.description);
      set('meta[property="og:title"]', page.title);
      set('meta[property="og:description"]', page.description);
      set('meta[property="og:url"]', 'https://mihora.tech' + page.route);
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://mihora.tech' + page.route);
    }
    window.scrollTo({ top: 0 });
    const w = window as unknown as { gtag?: (...a: unknown[]) => void };
    w.gtag?.('config', 'G-FRDMX9QZH8', { page_path: loc.pathname, page_title: document.title });
  }, [page, loc.pathname]);
}

function Clocks() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  const fmt = (tz: string) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: tz }).format(now);
  return <span>London {fmt('Europe/London')} · US Hub {fmt('America/New_York')}</span>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);
  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>
      <ScrollProgress />
      <header className="top">
        <Link className="wordmark" to="/" aria-label="MIHORA.TECH home">
          MIHORA<b>.TECH</b><span>SIGNAL ATLAS</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          {NAV.map(([label, to]) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>{label}</NavLink>
          ))}
        </nav>
        <Link className="cta" to="/contact/">Contact Us</Link>
        <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </header>
      <AnimatePresence>
        {open && (
          <Spring.nav className="drawer" aria-label="All pages"
            initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}>
            {ALL.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}
          </Spring.nav>
        )}
      </AnimatePresence>
    </>
  );
}

function Footer() {
  const cols: [string, [string, string][]][] = [
    ['Services', ALL.slice(3, 8)], ['Company', [['Company', '/company/'], ['Our Story', '/our-story/'], ['Careers', '/careers/'], ['Press', '/press/'], ['Contact', '/contact/']]],
    ['Explore', [['Engineering', '/engineering/'], ['Solutions', '/solutions/'], ['Industries', '/industries/'], ['Case Studies', '/case-studies/'], ['Insights', '/insights/']]],
    ['Resources', [['Tools', '/tools/'], ['Docs', '/docs/'], ['Glossary', '/glossary/'], ['FAQ', '/faq/'], ['Status', '/status/']]],
  ];
  return (
    <footer>
      <div className="foot">
        <div className="foot-big">MIHORA<b>.TECH</b></div>
        <p>London (United Kingdom) and US Hub. One accountable team architecting custom software,
          OTDR-verified optical fiber networks, bare-metal datacenters, and 24/7 operational custody.</p>
        <p style={{ fontFamily: 'var(--mono)', fontSize: 13 }}><Clocks /></p>
        <div className="foot-cols">
          {cols.map(([h, links]) => (
            <div key={h}><h4>{h}</h4>{links.map(([l, to]) => <Link key={to} to={to}>{l}</Link>)}</div>
          ))}
          <div><h4>Email</h4>{EMAILS.map((e) => <a key={e} href={'mailto:' + e}>{e}</a>)}</div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} MIHORA.TECH</span>
          <Link to="/privacy/">Privacy</Link><Link to="/terms/">Terms</Link>
          <Link to="/disclaimer/">Disclaimer</Link><Link to="/legal/">Legal</Link>
          <Link to="/security/">Security</Link>
        </div>
      </div>
    </footer>
  );
}

function Hero({ page, home }: { page: Page; home?: boolean }) {
  const h1 = page.blocks.find((b) => b.tag === 'h1')?.text || page.title.split('|')[0].trim();
  return (
    <section className="hero">
      <PixiField />
      <div className="hero-in">
        <div className="kicker">MIHORA.TECH · London — US Hub</div>
        <AnimeTitle text={h1} />
        <p className="lede">{page.description}</p>
        <div className="hero-actions">
          <Spring.span whileHover={{ y: -3 }} whileTap={{ scale: .97 }}>
            <Link className="btn" to="/contact/">Schedule Architecture Review</Link>
          </Spring.span>
          <Spring.span whileHover={{ y: -3 }} whileTap={{ scale: .97 }}>
            <Link className="btn ghost" to="/engineering/">Explore Engineering</Link>
          </Spring.span>
        </div>
        {home && (
          <div className="stats">
            {[['99.999%', 'SLA custody target'], ['24/7', 'Dual-hub operations'], ['9', 'Engineering layers'], ['2', 'Command hubs']].map(([n, l]) => (
              <div className="stat" key={l}><strong>{n}</strong><span>{l}</span></div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Ticker() {
  const words = ['Sovereign Engineering', 'Optical Fiber', 'Bare-Metal Datacenters', 'Managed SRE', 'Field Dispatch', 'Automation', 'Zero-Trust Security', '24/7 Custody'];
  const row = [...words, ...words].map((w, i) => <span key={i}>{w} ✦</span>);
  return <div className="ticker" aria-hidden="true"><div className="ticker-track">{row}</div></div>;
}

function Sections({ page, filter }: { page: Page; filter: string }) {
  const blocks = page.blocks.filter((b) => b.tag !== 'h1')
    .filter((b) => !filter || b.text.toLowerCase().includes(filter.toLowerCase()));
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  let sec = 0;
  const flush = (key: string) => {
    if (list.length) {
      out.push(<ul className="tick" key={key}>{list.map((t, i) => <li key={i}>{t}</li>)}</ul>);
      list = [];
    }
  };
  blocks.forEach((b, i) => {
    if (b.tag === 'h2') {
      flush('l' + i); sec++;
      out.push(
        <div className="sec-head" data-reveal key={i}>
          <span className="sec-num">{String(sec).padStart(2, '0')}</span><h2>{b.text}</h2>
        </div>);
    } else if (b.tag === 'h3') { flush('l' + i); out.push(<h3 data-reveal key={i}>{b.text}</h3>); }
    else if (b.tag === 'li') list.push(b.text);
    else { flush('l' + i); out.push(<p data-reveal key={i}>{b.text}</p>); }
  });
  flush('end');
  return <>{out}</>;
}

function ServiceCards() {
  const services = pages.filter((p) => p.route.startsWith('/services/') && p.route !== '/services/');
  return (
    <div className="grid">
      {services.map((s) => (
        <Link className="card" key={s.route} to={s.route}>
          <h3>{(s.blocks.find((b) => b.tag === 'h1')?.text || s.title).split('|')[0].trim()}</h3>
          <p>{s.description}</p><span className="go">Open service →</span>
        </Link>
      ))}
    </div>
  );
}

function ContactForm() {
  const [done, setDone] = useState('');
  return (
    <form className="panel" onSubmit={(e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      const body = encodeURIComponent([...f.entries()].map(([k, v]) => `${k}: ${v}`).join('\n'));
      location.href = `mailto:contact@mihora.tech?subject=${encodeURIComponent('Architecture Review — MIHORA.TECH')}&body=${body}`;
      setDone('Your email client is opening with the message addressed to contact@mihora.tech. Send it and the team will respond from the London / US Hub command desk.');
    }}>
      <h2 style={{ fontSize: 34 }}>Start the conversation</h2>
      <label htmlFor="cf-name">Full name</label><input id="cf-name" name="name" required autoComplete="name" />
      <label htmlFor="cf-email">Work email</label><input id="cf-email" name="email" type="email" required autoComplete="email" />
      <label htmlFor="cf-org">Organization</label><input id="cf-org" name="organization" autoComplete="organization" />
      <label htmlFor="cf-disc">Discipline</label>
      <select id="cf-disc" name="discipline">
        <option>Digital Engineering</option><option>Physical Infrastructure</option>
        <option>Field Engineering</option><option>Managed SRE</option><option>Automation &amp; Intelligence</option>
      </select>
      <label htmlFor="cf-msg">Message</label><textarea id="cf-msg" name="message" rows={6} required />
      <p><button className="btn" type="submit">Send via email</button></p>
      {done && <div className="notice" role="status">{done}</div>}
    </form>
  );
}

function ToolsPanel() {
  const [sla, setSla] = useState(99.999);
  const [km, setKm] = useState(10);
  const downMin = ((100 - sla) / 100) * 365.25 * 24 * 60;
  const loss = km * 0.22 + 1.5;
  return (
    <div className="panel">
      <h2 style={{ fontSize: 34 }}>Engineering calculators</h2>
      <label htmlFor="sla">SLA target (%)</label>
      <input id="sla" type="number" step="0.001" min="90" max="100" value={sla}
        onChange={(e) => setSla(Number(e.target.value))} />
      <p className="result">{downMin.toFixed(2)} minutes</p>
      <p>Maximum permitted downtime per year at {sla}% availability.</p>
      <label htmlFor="km">Fiber route length (km)</label>
      <input id="km" type="number" min="0" value={km} onChange={(e) => setKm(Number(e.target.value))} />
      <p className="result">{loss.toFixed(2)} dB</p>
      <p>Estimated optical loss at 0.22 dB/km plus 1.5 dB connector and splice allowance.</p>
    </div>
  );
}

function PageView({ route }: { route: string }) {
  const page = byRoute.get(route)!;
  useMeta(page);
  useGsapChoreography(route);
  const [filter, setFilter] = useState('');
  const searchable = ['/glossary/', '/faq/', '/docs/', '/insights/', '/resources/'].includes(route);
  const home = route === '/';
  return (
    <Spring.main key={route} id="main" tabIndex={-1} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .45 }}>
      <Hero page={page} home={home} />
      <Ticker />
      <div className="wrap">
        {home && (<>
          <div className="sec-head" data-reveal><span className="sec-num">01</span><h2>Five disciplines, one custody chain</h2></div>
          <ServiceCards />
        </>)}
        {route === '/services/' && <ServiceCards />}
        {searchable && (
          <div className="searchbar">
            <label htmlFor="page-search">Search this page</label>
            <input id="page-search" type="search" placeholder="Type to filter…" value={filter}
              onChange={(e) => setFilter(e.target.value)} />
          </div>
        )}
        <Sections page={page} filter={filter} />
        {route === '/contact/' && <ContactForm />}
        {route === '/careers/' && (
          <div className="panel"><h2 style={{ fontSize: 34 }}>Apply</h2>
            <p>Send your profile to <a href="mailto:careers@mihora.tech">careers@mihora.tech</a> or
              <a href="mailto:hr@mihora.tech"> hr@mihora.tech</a> with the role in the subject line.</p></div>
        )}
        {route === '/tools/' && <ToolsPanel />}
        {route === '/status/' && (
          <div className="panel"><h2 style={{ fontSize: 34 }}>Command clocks</h2>
            <p className="result"><Clocks /></p>
            <p>London (United Kingdom) and US Hub operations run around the clock.</p></div>
        )}
      </div>
      <section className="paper"><div className="wrap">
        <div className="sec-head" data-reveal><span className="sec-num">→</span><h2>Talk to the command desk</h2></div>
        <p>London (United Kingdom) and US Hub. Write to <a href="mailto:hello@mihora.tech">hello@mihora.tech</a> or
          book an architecture review.</p>
        <p><Link className="btn" to="/contact/">Contact Us</Link></p>
      </div></section>
    </Spring.main>
  );
}

function ServiceRoute() {
  const { slug } = useParams();
  const nav = useNavigate();
  const route = `/services/${slug}/`;
  useEffect(() => { if (!byRoute.has(route)) nav('/services/', { replace: true }); }, [route, nav]);
  return byRoute.has(route) ? <PageView route={route} /> : null;
}

function NotFound() {
  useMeta(undefined);
  return (
    <main id="main"><section className="hero"><PixiField /><div className="hero-in">
      <div className="kicker">404 · Signal lost</div>
      <AnimeTitle text="This route does not exist" />
      <p className="lede">The page you requested is not part of the MIHORA.TECH atlas.</p>
      <div className="hero-actions"><Link className="btn" to="/">Return home</Link></div>
    </div></section></main>
  );
}

export default function App() {
  const routes = useMemo(() => pages.filter((p) => !p.route.startsWith('/services/') || p.route === '/services/'), []);
  return (
    <>
      <Header />
      <Routes>
        {routes.map((p) => <Route key={p.route} path={p.route} element={<PageView route={p.route} />} />)}
        <Route path="/services/:slug" element={<ServiceRoute />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}
