// Post-build step: writes a static HTML file for every route so crawlers (and link
// previews) that do not run JavaScript still get the right title, description,
// canonical URL, Open Graph tags and crawlable links. React replaces the fallback on load.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ORIGIN = 'https://leomi-repair.vercel.app'
const BRAND = 'Leomi Appliances'
const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const src = (p) => readFileSync(fileURLToPath(new URL(`../src/${p}`, import.meta.url)), 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const unq = (s) => s.replace(/\\'/g, "'")

// Pages: [path, title, description] taken from each page's <Seo> props.
const pages = []
for (const [file, , ] of [['About'], ['Brands'], ['CareGuide'], ['Contact'], ['FAQs'], ['HowItWorks'], ['Pricing'], ['ServiceAreas'], ['Services']]) {
  const t = src(`pages/${file}.jsx`)
  const m = t.match(/<Seo\s+title="([^"]+)"\s+description="([^"]+)"\s+path="([^"]+)"/)
  if (!m) throw new Error(`Could not read <Seo> props from ${file}.jsx`)
  pages.push({ path: m[3], title: m[1], description: m[2] })
}
const svc = src('data/services.js')
const re = /path: '(\/services\/[^']+)',[\s\S]*?seoTitle: '((?:[^'\\]|\\.)*)',\s*seoDescription:\s*'((?:[^'\\]|\\.)*)'/g
let m
while ((m = re.exec(svc))) pages.push({ path: m[1], title: unq(m[2]), description: unq(m[3]) })
if (pages.length !== 14) throw new Error(`Expected 14 pages, found ${pages.length}`)
pages.unshift({
  path: '/',
  title: null,
  description: src('pages/Home.jsx').match(/<Seo\s+description="([^"]+)"/)[1],
})

const template = readFileSync(join(dist, 'index.html'), 'utf8')
const NAV = [
  ['/', 'Home'], ['/services', 'Our Services'], ['/about', 'About Us'], ['/contact', 'Contact'],
  ['/how-it-works', 'How It Works'], ['/pricing-and-quotes', 'Pricing & Quotes'], ['/brands', 'Brands We Repair'],
  ['/care-guide', 'Appliance Care Guide'], ['/service-areas', 'Service Areas'], ['/faqs', 'FAQs'],
]
const serviceLinks = pages.filter((p) => p.path.startsWith('/services/'))

function render(page) {
  const title = page.title ? `${page.title} | ${BRAND}` : `${BRAND} | Appliance Repair in Nairobi & Kiambu`
  const url = ORIGIN + (page.path === '/' ? '/' : page.path)
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(page.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<link rel="alternate" hreflang="en-KE" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(page.description)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(page.description)}$2`)
  // The LocalBusiness JSON-LD describes the whole business, so it stays on the home page only.
  if (page.path !== '/') html = html.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')

  const h1 = page.title || 'Appliance Repair in Nairobi & Kiambu'
  const fallback = `<div id="seo-fallback" hidden><h1>${esc(h1)}</h1><p>${esc(page.description)}</p>` +
    `<p>Call <a href="tel:+254796844777">0796 844 777</a> or <a href="https://wa.me/254796844777">WhatsApp us</a>. Monday to Saturday, 7:00 AM to 7:00 PM.</p>` +
    `<nav aria-label="Site pages"><ul>${NAV.map(([p, l]) => `<li><a href="${p}">${esc(l)}</a></li>`).join('')}` +
    `${serviceLinks.map((s) => `<li><a href="${s.path}">${esc(s.title)}</a></li>`).join('')}</ul></nav></div>`
  return html.replace('<div id="root"></div>', `<div id="root">${fallback}</div>`)
}

for (const page of pages) {
  const out = page.path === '/' ? join(dist, 'index.html') : join(dist, page.path, 'index.html')
  if (page.path !== '/') mkdirSync(join(dist, page.path), { recursive: true })
  writeFileSync(out, render(page))
}
console.log(`Pre-rendered ${pages.length} routes`)
