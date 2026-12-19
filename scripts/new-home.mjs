// Runs after the normal build. Puts the new homepage design (home/index.html)
// in dist/index.html, keeping the site's SEO tags, Google Analytics and FAQ data.
import fs from 'node:fs'
import path from 'node:path'

const src = fs.readFileSync(path.resolve('home/index.html'), 'utf8')
const old = fs.readFileSync(path.resolve('index.html'), 'utf8')
const app = fs.readFileSync(path.resolve('public/app.js'), 'utf8')

// SEO + analytics part of the old <head> (everything except the React entry)
const oldHead = old.slice(old.indexOf('<head>') + 6, old.indexOf('</head>'))
  .replace(/<script>\s*try \{\s*if \(localStorage\.getItem\("theme"\)[\s\S]*?<\/script>/, '')

// FAQ structured data from the FAQ list the page shows
const fq = eval(app.match(/const FQ = (\[[\s\S]*?\]\]);/)[1])
const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: fq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }

let head = src.slice(src.indexOf('<head>') + 6, src.indexOf('</head>'))
  .replace(/<meta charset[^>]*>\s*/, '')
  .replace(/<meta name="viewport"[^>]*>\s*/, '')
  .replace(/<title>[\s\S]*?<\/title>\s*/, '')
  .replace(/<meta name="description"[^>]*>\s*/, '')
  .replace(/<meta (property="og:|name="twitter:)[^>]*>\s*/g, '')
  .replace(/<meta name="theme-color"[^>]*>\s*/g, '')
  .replace(/<link rel="icon"[^>]*>\s*/, '')
  .replace(/href="app\.css"/, 'href="/app.css"')

let out = src.slice(0, src.indexOf('<head>') + 6) + oldHead + head +
  `<script type="application/ld+json">${JSON.stringify(faqLd).replace(/</g, '\\u003c')}</script>\n` +
  src.slice(src.indexOf('</head>'))
out = out.replace(/src="(data|app|lock)\.js"/g, 'src="/$1.js"')

const dist = path.resolve('dist/index.html')
fs.writeFileSync(dist, out)
for (const ext of ['.gz', '.br']) fs.rmSync(dist + ext, { force: true })
console.log('New homepage design placed in dist/index.html')
