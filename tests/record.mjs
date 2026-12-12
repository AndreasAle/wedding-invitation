import { chromium } from 'playwright'
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']})
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,
  recordVideo:{dir:'rec',size:{width:390,height:844}}})
const p=await ctx.newPage()
await p.goto('http://127.0.0.1:5180/',{waitUntil:'networkidle'})
await p.waitForTimeout(1500)
await p.locator('button[aria-label="Tap the seal to open"]').click({force:true})
await p.waitForTimeout(5200)
for(let y=0;y<7000;y+=450){ await p.evaluate(v=>window.scrollTo({top:v,behavior:'instant'}),y); await p.waitForTimeout(140) }
await p.waitForTimeout(800)
await ctx.close(); await b.close()
