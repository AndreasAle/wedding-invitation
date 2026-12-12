import { chromium } from 'playwright'
const URL='http://127.0.0.1:5180/'
const sizes=[[320,650],[375,667],[390,844],[430,932],[768,1024],[1440,900]]
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']})
for(const [w,h] of sizes){
  const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:w<700,hasTouch:w<700})
  const p=await ctx.newPage()
  const errs=[]; p.on('pageerror',e=>errs.push(e.message))
  await p.goto(URL,{waitUntil:'networkidle'})
  await p.waitForTimeout(600)
  await p.screenshot({path:`shots/w${w}-env.png`})
  await p.locator('button[aria-label="Tap the seal to open"]').click({force:true})
  await p.waitForTimeout(4200)
  await p.screenshot({path:`shots/w${w}-hero.png`})
  const of=await p.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth)
  // full-page stitched at a few anchors
  await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight))
  await p.waitForTimeout(900)
  await p.screenshot({path:`shots/w${w}-end.png`})
  const of2=await p.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth)
  console.log(w, 'overflowPx:', of, of2, 'errors:', errs.length?errs[0]:'none')
  await ctx.close()
}
await b.close()
