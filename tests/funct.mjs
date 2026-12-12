import { chromium } from 'playwright'
const URL='http://127.0.0.1:5180/'
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']})
const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,permissions:['clipboard-read','clipboard-write']})
const p=await ctx.newPage()
const errs=[]; p.on('pageerror',e=>errs.push(e.message))
const ok=(n,v)=>console.log((v?'PASS':'FAIL')+' — '+n)

await p.goto(URL,{waitUntil:'networkidle'})
// scroll locked during intro
ok('scroll locked during intro', await p.evaluate(()=>getComputedStyle(document.body).overflow==='hidden'))
// skip intro
await p.getByText('Skip Intro').click({force:true})
await p.waitForTimeout(1200)
ok('skip intro unlocks scroll', await p.evaluate(()=>getComputedStyle(document.body).overflow!=='hidden'))
ok('hero visible', await p.locator('text=Join us to celebrate').first().isVisible())
await p.screenshot({path:'shots/f-hero.png'})

// language switch
await p.locator('button[aria-pressed]',{hasText:/^FR$/i}).first().click()
await p.waitForTimeout(300)
ok('FR translation applied', await p.locator('text=Nous Nous Marions').count()>0)
await p.locator('button',{hasText:/^EN$/i}).first().click()
await p.waitForTimeout(250)

// countdown ticks
const c1=await p.locator('text=Countdown').first().scrollIntoViewIfNeeded()
await p.waitForTimeout(600)
const secA=await p.locator('div:has(> span:text("Seconds")) > span').first().textContent()
await p.waitForTimeout(1600)
const secB=await p.locator('div:has(> span:text("Seconds")) > span').first().textContent()
ok('countdown ticking', secA!==secB)

// lightbox
await p.locator('button[aria-label="Pictures 1"]').scrollIntoViewIfNeeded()
await p.locator('button[aria-label="Pictures 1"]').click()
await p.waitForTimeout(500)
ok('lightbox opens', await p.locator('[role="dialog"]').isVisible())
await p.screenshot({path:'shots/f-lightbox.png'})
await p.locator('button[aria-label="Next"]').click(); await p.waitForTimeout(350)
ok('lightbox next works', (await p.locator('[role="dialog"] p').textContent()).includes('2 /'))
await p.locator('button[aria-label="Close"]').click(); await p.waitForTimeout(350)
ok('lightbox closes', await p.locator('[role="dialog"]').count()===0)

// FAQ accordion
const faqBtn=p.locator('button[aria-controls="faq-1"]')
await faqBtn.scrollIntoViewIfNeeded(); await faqBtn.click(); await p.waitForTimeout(650)
ok('faq expands', await faqBtn.getAttribute('aria-expanded')==='true')
ok('faq answer visible', await p.locator('#faq-1 p').isVisible())
await p.screenshot({path:'shots/f-faq.png'})

// copy IBAN
await p.locator('button[aria-label="Copy"]').scrollIntoViewIfNeeded()
await p.locator('button[aria-label="Copy"]').click(); await p.waitForTimeout(400)
ok('copy feedback shown', (await p.locator('text=Copied!').count())>0)

// maps + registry links
ok('maps link correct', (await p.locator('a:has-text("Open in Maps")').getAttribute('href')).includes('google.com/maps'))
ok('registry link present', (await p.locator('a:has-text("Gift registry")').count())>0)

// RSVP validation
await p.locator('button:has-text("Send RSVP")').scrollIntoViewIfNeeded()
await p.locator('button:has-text("Send RSVP")').click(); await p.waitForTimeout(400)
ok('validation blocks empty submit', (await p.locator('text=Please let us know if you can make it.').count())>0)
await p.locator('button:has-text("Can\'t Wait")').click()
await p.locator('input[id$="-name"]').fill('Jordan Vale')
await p.locator('input[id$="-contact"]').fill('jordan@example.com')
await p.locator('textarea').fill('So happy for you both!')
await p.locator('button:has-text("Send RSVP")').click()
await p.waitForTimeout(1600)
ok('demo submit succeeds + labelled demo', (await p.locator('text=Demo mode').count())>0 && (await p.locator('text=validated locally').count())>0)
await p.screenshot({path:'shots/f-rsvp.png'})

// closing
await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); await p.waitForTimeout(900)
await p.screenshot({path:'shots/f-closing.png'})
ok('no page errors', errs.length===0)
if(errs.length) console.log(errs)
await b.close()
