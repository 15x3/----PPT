// Export one slide as a desktop wallpaper PNG.
//
//   node scripts/wallpaper.mjs [slide] [out.png] [deviceScaleFactor]
//
// Defaults: slide 48, exports/侦火驰援-wallpaper.png, 2.4x of a 1600x900 viewport
// (the 980x551 canvas is clipped so no letterbox margin ends up in the image).
import fs from 'node:fs'
import path from 'node:path'
import pkg from '/home/ubuntu/技能竞赛/node_modules/playwright-chromium/index.js'

const { chromium } = pkg

const slide = Number(process.argv[2] || 48)
const out = process.argv[3] || 'exports/侦火驰援-wallpaper.png'
const dsf = Number(process.argv[4] || 2.4)
const base = process.env.DECK_URL || 'http://127.0.0.1:5000'

fs.mkdirSync(path.dirname(out), { recursive: true })

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: dsf })
await page.goto(`${base}/#/${slide}`, { waitUntil: 'load' })
await page.waitForTimeout(300)
// freeze every reveal so the export lands on the final state
await page.addStyleTag({
  content: '*{animation-duration:0.001s !important;animation-delay:0s !important;transition:none !important}',
})
await page.waitForTimeout(3800)

const rect = await page.evaluate(() => {
  const el = [...document.querySelectorAll('.slidev-page')].find(e => e.getBoundingClientRect().width > 100)
  const b = el.getBoundingClientRect()
  return [b.x, b.y, b.width, b.height]
})

await page.screenshot({ path: out, clip: { x: rect[0], y: rect[1], width: rect[2], height: rect[3] } })
console.log(`${out}  ${Math.round(rect[2] * dsf)}x${Math.round(rect[3] * dsf)}`)
await browser.close()
