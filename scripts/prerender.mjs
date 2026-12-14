// Runs after `vite build`. Renders the homepage to plain HTML and puts it
// inside dist/index.html, so crawlers and AI tools can read the text
// without running JavaScript. The look of the site does not change.
import { createServer } from 'vite'
import fs from 'node:fs'
import path from 'node:path'
import { faqs } from '../src/data/faqs.js'

const distIndex = path.resolve('dist/index.html')
const html = fs.readFileSync(distIndex, 'utf8')

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

try {
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx')
  const markup = await render()
  if (!markup || markup.length < 500) throw new Error('Prerender output is too small')
  if (!html.includes('<div id="root"></div>')) throw new Error('Root element not found in dist/index.html')
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  const faqTag = `<script type="application/ld+json">${JSON.stringify(faqLd).replace(/</g, '\\u003c')}</script>\n  </head>`
  let out = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
  out = out.replace('</head>', faqTag)
  fs.writeFileSync(distIndex, out)
  // the pre-compressed copies of index.html are now out of date
  for (const ext of ['.gz', '.br']) fs.rmSync(distIndex + ext, { force: true })
  console.log(`Prerendered homepage: ${markup.length} characters of HTML`)
} finally {
  await server.close()
}
