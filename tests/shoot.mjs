import { chromium } from 'playwright'

const URL = 'http://127.0.0.1:5180/'
const DEV = { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }

const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const ctx = await b.newContext({ viewport: { width: DEV.width, height: DEV.height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
const p = await ctx.newPage()
const errs = []
p.on('console', m => { if (m.type() === 'error') errs.push(m.text()) })
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message))

await p.goto(URL, { waitUntil: 'networkidle' })
await p.waitForTimeout(1200)
await p.screenshot({ path: 'shots/01-envelope.png' })

// envelope opening
await p.locator('button[aria-label="Tap the seal to open"]').click({ force: true })
for (const t of [350, 700, 1100, 1600, 2200]) {
  await p.waitForTimeout(t === 350 ? 350 : 350)
  await p.screenshot({ path: `shots/open-${t}.png` })
}
await p.waitForTimeout(2200)
await p.screenshot({ path: 'shots/02-hero.png' })

// scroll through
const h = await p.evaluate(() => document.body.scrollHeight)
let i = 3
for (let y = 844; y < h; y += 700) {
  await p.evaluate(_y => window.scrollTo({ top: _y, behavior: 'instant' }), y)
  await p.waitForTimeout(900)
  await p.screenshot({ path: `shots/${String(i).padStart(2,'0')}-scroll.png` })
  i++
}
console.log('height', h, 'shots', i)
// overflow check
const of = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)
console.log('horizontal overflow:', of)
console.log('console errors:', errs.slice(0, 8))
await b.close()
