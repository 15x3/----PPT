// Type-size audit for the deck.
// Walks every slide, flags visible Chinese text below 24px on screen
// (i.e. below 0.78rem on the 980x551 canvas) and English labels below 20px.
//
//   node scripts/audit_type.mjs [baseUrl] [maxSlides]
//
import pkg from '/home/ubuntu/技能竞赛/node_modules/playwright-chromium/index.js'

const { chromium } = pkg
const BASE = process.argv[2] || 'http://127.0.0.1:5000'
const MAX = Number(process.argv[3] || 60)

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })

const findings = []

for (let n = 1; n <= MAX; n++) {
  await page.goto(`${BASE}/#/${n}`, { waitUntil: 'load' })
  await page.waitForTimeout(320)

  const slide = await page.evaluate(() => {
    const pages = [...document.querySelectorAll('.slidev-page')]
    const root = pages.find(e => e.getBoundingClientRect().width > 100)
    if (!root) return null
    return { w: root.getBoundingClientRect().width }
  })
  if (!slide) break

  const items = await page.evaluate(() => {
    const ZH = /[\u4e00-\u9fa5]/
    const canvas = [...document.querySelectorAll('.slidev-page')]
      .find(e => e.getBoundingClientRect().width > 100)
    const scale = canvas ? canvas.getBoundingClientRect().width / 980 : 1.633
    const out = []
    const walk = (el) => {
      for (const child of el.children) {
        const tag = child.tagName.toLowerCase()
        if (['script', 'style', 'svg', 'path'].includes(tag)) continue
        walk(child)
      }
      const own = [...el.childNodes]
        .filter(node => node.nodeType === 3)
        .map(node => node.textContent.trim())
        .join('')
        .trim()
      if (!own) return
      const cs = getComputedStyle(el)
      if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) < 0.15) return
      const rect = el.getBoundingClientRect()
      if (rect.width < 2 || rect.height < 2) return
      const px = Number.parseFloat(cs.fontSize)
      const onScreen = px * scale
      const isZh = ZH.test(own)
      const limit = isZh ? 24 : 20
      if (onScreen < limit && own.length > 0) {
        const cls = `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''}`
        const chain = (() => {
          const parts = []
          let cur = el
          for (let i = 0; i < 3 && cur; i++) {
            const c = typeof cur.className === 'string' ? cur.className.trim().split(/\s+/).slice(0, 2).join('.') : ''
            if (c) parts.unshift(`${cur.tagName.toLowerCase()}.${c}`)
            cur = cur.parentElement
          }
          return parts.join(' > ')
        })()
        out.push({
          chain,
          text: own.slice(0, 26),
          cls: cls.slice(0, 90),
          px: Math.round(px * 10) / 10,
          screen: Math.round(onScreen * 10) / 10,
          lang: isZh ? 'zh' : 'en',
        })
      }
    }
    if (canvas) walk(canvas)
    return out
  })

  const seen = new Set()
  const uniq = items.filter(i => {
    const k = `${i.cls}|${i.text}|${i.px}`
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
  if (uniq.length) findings.push({ n, uniq })
}

const total = findings.reduce((a, f) => a + f.uniq.length, 0)
console.log(`slides flagged: ${findings.length}, items: ${total}`)
for (const f of findings) {
  console.log(`\n--- slide ${f.n} (${f.uniq.length})`)
  for (const i of f.uniq) {
    console.log(`  ${i.px}px (${i.screen}px) ${i.lang} ${i.cls} || ${i.chain} :: ${i.text}`)
  }
}

await browser.close()
