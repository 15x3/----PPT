// Capture every slide of the local build.
//   node scripts/shots.mjs <outDir> [from] [to] [baseUrl]
//
import fs from 'node:fs'
import pkg from '/home/ubuntu/技能竞赛/node_modules/playwright-chromium/index.js'

const { chromium } = pkg
const out = process.argv[2] || 'preview/audit2'
const from = Number(process.argv[3] || 1)
const to = Number(process.argv[4] || 46)
const base = process.argv[5] || 'http://127.0.0.1:5000'

fs.mkdirSync(out, { recursive: true })

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })

const notes = []

for (let n = from; n <= to; n++) {
  await page.goto(`${base}/#/${n}`, { waitUntil: 'load' })
  await page.waitForTimeout(220)
  const ok = await page.evaluate(() => {
    const root = [...document.querySelectorAll('.slidev-page')]
      .find(e => e.getBoundingClientRect().width > 100)
    return !!root
  })
  if (!ok) break
  await page.addStyleTag({
    content: '*{animation-duration:0.001s !important;animation-delay:0s !important;transition:none !important}',
  })
  await page.waitForTimeout(3800)
  // P5 is the news clip: let it run past the bumper so the still shows footage
  if (n === 5) await page.waitForTimeout(6500)
  const file = `${out}/p${String(n).padStart(2, '0')}.png`
  await page.screenshot({ path: file })

  // crude overflow check: any element whose content exceeds its box
  const overflow = await page.evaluate(() => {
    const root = [...document.querySelectorAll('.slidev-page')]
      .find(e => e.getBoundingClientRect().width > 100)
    if (!root) return []
    const bad = []
    for (const el of root.querySelectorAll('*')) {
      const cs = getComputedStyle(el)
      if (cs.overflow !== 'visible' && cs.overflow !== 'hidden') continue
      if (el.scrollHeight - el.clientHeight > 4 && el.clientHeight > 20) {
        const t = (el.textContent || '').trim().slice(0, 20)
        if (t) bad.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} +${el.scrollHeight - el.clientHeight}px :: ${t}`)
      }
    }
    return bad.slice(0, 4)
  })
  if (overflow.length) notes.push({ n, overflow })
  process.stdout.write(`${n} `)
}

console.log('\noverflow pages:')
for (const n of notes) console.log(` slide ${n.n}: ${n.overflow.join(' | ')}`)

await browser.close()
