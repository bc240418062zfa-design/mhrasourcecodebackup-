// Fresh prerender: one static shell per route with its own title, meta,
// canonical, JSON-LD and readable no-JS content, generated from content data.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pages = JSON.parse(readFileSync(join(root, 'src/content.json'), 'utf8'));
const shell = readFileSync(join(root, 'dist/index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

for (const page of pages) {
  const url = 'https://mihora.tech' + page.route;
  const org = {
    '@type': 'Organization', '@id': 'https://mihora.tech/#organization',
    name: 'MIHORA Tech', alternateName: ['MIHORA.TECH', 'MIHORA'],
    legalName: 'MIHORA.TECH (PRIVATE) LIMITED', url: 'https://mihora.tech/',
    logo: 'https://mihora.tech/favicon.svg',
    description: 'MIHORA Tech (mihora.tech) is the MIHORA engineering company: custom software, datacenter infrastructure, optical fiber networks and 24/7 managed SRE. It is not an educational platform; the Virtual University study platform is MIHORA VU Study at study.mihora.tech, and MIHORA Works is at mihora.works.',
    disambiguatingDescription: 'Engineering company website. For Virtual University study material see study.mihora.tech (MIHORA VU Study); for MIHORA Works see mihora.works.',
    email: 'hello@mihora.tech',
    subOrganization: [
      { '@type': 'Organization', name: 'MIHORA VU Study', url: 'https://study.mihora.tech/', description: 'Virtual University (VU) study platform by MIHORA.' },
      { '@type': 'Organization', name: 'MIHORA Works', url: 'https://mihora.works/', description: 'MIHORA Works site.' },
    ],
  };
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      { '@type': 'WebSite', '@id': 'https://mihora.tech/#website', name: 'MIHORA Tech',
        alternateName: 'MIHORA.TECH', url: 'https://mihora.tech/', publisher: { '@id': org['@id'] } },
      { '@type': page.route === '/faq/' ? 'FAQPage' : 'WebPage',
        name: page.title, description: page.description, url,
        isPartOf: { '@id': 'https://mihora.tech/#website' },
        about: { '@id': org['@id'] }, publisher: { '@id': org['@id'] } },
    ],
  };
  const body = page.blocks.slice(0, 40).map((b) =>
    b.tag === 'li' ? `<li>${esc(b.text)}</li>` : `<${b.tag}>${esc(b.text)}</${b.tag}>`).join('\n');
  let html = shell
    .replace(/<title>.*?<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(page.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(page.title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(page.description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace('</head>', `<script type="application/ld+json">${JSON.stringify(ld)}</script></head>`)
    .replace('<div id="root"></div>',
      `<div id="root"><noscript><main><h1>${esc(page.title)}</h1><p>${esc(page.description)}</p>${body}</main></noscript></div>`);
  const dir = page.route === '/' ? join(root, 'dist') : join(root, 'dist', page.route);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}
console.log(`prerendered ${pages.length} routes`);
