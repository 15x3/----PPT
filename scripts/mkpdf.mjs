// Assemble the per-page screenshots in preview/final2 into the deliverable PDF.
//
//   node scripts/mkpdf.mjs [screenshotDir] [out.pdf]
import fs from 'node:fs'
import pkg from '/home/ubuntu/技能竞赛/node_modules/playwright-chromium/index.js'

const { chromium } = pkg

const dir = process.argv[2] || 'preview/final2'
const out = process.argv[3] || 'exports/侦火驰援-graphic.pdf'
const files = fs.readdirSync(dir).filter(f => /^p\d+\.png$/.test(f)).sort()

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@page { size: 13.333in 7.5in; margin: 0 }
html,body{margin:0;padding:0;background:#12171a}
img{display:block;width:13.333in;height:7.5in;object-fit:fill;page-break-after:always}
img:last-child{page-break-after:auto}
</style></head><body>${files.map(f => `<img src="file://${process.cwd()}/${dir}/${f}">`).join('')}</body></html>`

fs.writeFileSync('/tmp/deck.html', html)

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const page = await browser.newPage()
await page.goto('file:///tmp/deck.html', { waitUntil: 'load' })
await page.waitForTimeout(1500)
await page.pdf({
  path: out,
  width: '13.333in',
  height: '7.5in',
  printBackground: true,
  margin: { top: '0', bottom: '0', left: '0', right: '0' },
})
await browser.close()
console.log(`${out}  pages ${files.length}`)
