// Runs after `vite build`. Makes one plain HTML page per phone model at
// /models/<model-name>/, links them all from /supported-models/, and adds
// them to sitemap.xml, so a search for a model can find its page.
import fs from 'node:fs'
import path from 'node:path'
import { MODELS } from '../src/data/models.js'

const SITE = 'https://mibootloaderunlock.com'
const TG = 'Papi1232'
const today = new Date().toISOString().slice(0, 10)
const dist = path.resolve('dist')

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const slugify = (s) =>
  s.toLowerCase().replace(/\+/g, '-plus').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// one entry per model; a name listed twice keeps its first group
const seen = new Map()
for (const [group, names] of Object.entries(MODELS)) {
  for (const name of names) {
    const slug = slugify(name)
    if (!seen.has(slug)) seen.set(slug, { name, group, slug })
  }
}
const all = [...seen.values()]
const byGroup = {}
for (const m of all) (byGroup[m.group] ||= []).push(m)

// head and footer copied from the existing plain pages
const head = (title, desc, url, extra = '') => `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="MiUnlock">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<script>try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch(e){document.documentElement.classList.add("light")}</script>
<link rel="stylesheet" href="/pages.css">
<script>
  window.loadAnalytics = function () {
    if (window.analyticsLoaded) return;
    window.analyticsLoaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=G-X27JZ0HP00";
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", "G-X27JZ0HP00");
  };
  try {
    if (localStorage.getItem("cookie-consent") === "accepted") window.loadAnalytics();
  } catch (e) {}
</script>
${extra}</head>
<body>
<header><a href="/">Mi<span>Unlock</span></a></header>
<main>
`
const foot = `</main>
<footer><a href="/">Home</a><a href="/services/bootloader-unlock/">Bootloader Unlock</a><a href="/services/custom-rom/">Custom ROM</a><a href="/services/root/">Root</a><a href="/supported-models/">Phone models</a><a href="/refund-policy/">Refund policy</a><a href="/about/">About</a><p>Not affiliated with Xiaomi Corp. All trademarks belong to their respective owners.</p></footer>
</body>
</html>
`
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>\n`

function modelPage(m) {
  const china = m.group === 'China models'
  const url = `${SITE}/models/${m.slug}/`
  const title = `${m.name} Bootloader Unlock, Root & Custom ROM | MiUnlock`
  const desc = `Instant bootloader unlock for ${m.name}, plus root and custom ROM. Fixed price, usually done in 15 to 25 minutes. Message me on Telegram.`
  const msg = `Hello, I want to unlock my ${m.name}. Please share the details and price.`
  const tg = `https://t.me/${TG}?text=${encodeURIComponent(msg)}`
  const unlockPrice = china ? '$33' : '$22'
  const group = byGroup[m.group]
  const i = group.indexOf(m)
  const related = group.filter((x) => x !== m).slice(Math.max(0, i - 4), Math.max(0, i - 4) + 8)

  const extra =
    ld({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${m.name} Bootloader Unlock`,
      serviceType: 'Bootloader unlock',
      url,
      provider: { '@type': 'Person', name: 'Pulok Nath', url: SITE + '/' },
      areaServed: 'Worldwide',
      offers: { '@type': 'Offer', price: unlockPrice.slice(1), priceCurrency: 'USD' },
    }) +
    ld({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Phone models', item: SITE + '/supported-models/' },
        { '@type': 'ListItem', position: 3, name: m.name, item: url },
      ],
    })

  return (
    head(title, desc, url, extra) +
    `<p><a href="/">Home</a> / <a href="/supported-models/">Phone models</a> / ${esc(m.name)}</p>
<h1>${esc(m.name)} Bootloader Unlock</h1>
<p>I unlock the bootloader of the ${esc(m.name)} with instant unlock. No waiting period. I can also root it or install a custom ROM.</p>
<h2>Price for ${esc(m.name)}</h2>
<ul>${
      china
        ? `<li>Bootloader unlock (China model): $33</li>`
        : `<li>Bootloader unlock, Global ROM: $22</li><li>Bootloader unlock, China ROM: $33</li>`
    }<li>Custom ROM: $16</li><li>Root: $12</li></ul>
<p>Price fixed, no negotiation.</p>
<h2>Time</h2>
<p>Instant unlock usually takes 15 to 25 minutes.</p>
<h2>How it works</h2>
<ol><li>Send me your model and region on Telegram.</li><li>I check your ${esc(m.name)} and confirm the price.</li><li>You pay, and I unlock the bootloader.</li></ol>
<h2>Before you start</h2>
<p>Unlocking erases your data and carries some risk. Back up first. Support depends on the region and software version of your phone, so message me before you pay. If I cannot unlock it, I refund within 48 hours. See the <a href="/refund-policy/">refund policy</a>.</p>
<h2>Order or ask</h2>
<p><a href="${tg}">Message me on Telegram about the ${esc(m.name)}</a></p>
${
  related.length
    ? `<h2>Other ${esc(m.group)} models</h2>\n<ul>${related.map((r) => `<li><a href="/models/${r.slug}/">${esc(r.name)}</a></li>`).join('')}</ul>\n`
    : ''
}` +
    foot
  )
}

for (const m of all) {
  const dir = path.join(dist, 'models', m.slug)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), modelPage(m))
}

// list of all models, each linked to its page
const listUrl = `${SITE}/supported-models/`
const listTitle = 'Xiaomi, Redmi and Poco Phone Models | MiUnlock'
const listDesc = 'Xiaomi, Redmi and Poco models you can ask me about for bootloader unlock, custom ROM and root.'
let list = head(listTitle, listDesc, listUrl) +
  `<h1>Phone models</h1>\n<p>Support depends on the model and region. Message me before you pay. Tap a model to see its price.</p>\n`
for (const [group, ms] of Object.entries(byGroup)) {
  list += `<h2>${esc(group)}</h2>\n<ul>${ms.map((m) => `<li><a href="/models/${m.slug}/">${esc(m.name)}</a></li>`).join('')}</ul>\n`
}
list += `<h2>Order or ask</h2>\n<p>Send your phone model and region on <a href="https://t.me/${TG}">Telegram</a>. Ask before you pay.</p>\n` + foot
fs.mkdirSync(path.join(dist, 'supported-models'), { recursive: true })
fs.writeFileSync(path.join(dist, 'supported-models', 'index.html'), list)

// sitemap: keep the existing entries, add the model pages
const smPath = path.join(dist, 'sitemap.xml')
let sm = fs.readFileSync(smPath, 'utf8')
const add = all.map((m) => `  <url><loc>${SITE}/models/${m.slug}/</loc><lastmod>${today}</lastmod></url>`).join('\n')
sm = sm.replace('</urlset>', add + '\n</urlset>')
fs.writeFileSync(smPath, sm)

for (const f of [smPath, path.join(dist, 'supported-models', 'index.html')])
  for (const ext of ['.gz', '.br']) fs.rmSync(f + ext, { force: true })

console.log(`Model pages: ${all.length}`)
