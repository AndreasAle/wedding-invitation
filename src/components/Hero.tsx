import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { weddingConfig } from '../config/wedding'
import { useLocale } from '../lib/useLocale'

gsap.registerPlugin(ScrollTrigger)

export default function Hero({ started }: { started: boolean }) {
  const { t } = useLocale()
  const root = useRef<HTMLElement>(null)
  const art = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!started) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.fromTo('[data-hero]',
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 1.3, ease: 'power2.out', stagger: 0.16, delay: 0.15 })
        // very gentle parallax on the artwork only
        gsap.to(art.current, {
          yPercent: 8, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      } else {
        gsap.set('[data-hero]', { opacity: 1, y: 0 })
      }
    }, root)
    return () => ctx.revert()
  }, [started])

  return (
    <section ref={root} className="relative h-[100svh] w-full overflow-hidden md:h-[min(100svh,860px)]">
      <div ref={art} className="absolute inset-0 -top-[4%] h-[108%]">
        <img src="img/hero.jpg" alt=""
             className="h-full w-full object-cover object-[52%_center]" />
      </div>

      {/* readability veil — warm, light, never muddy */}
      <div className="pointer-events-none absolute inset-0"
           style={{ background: 'linear-gradient(180deg, rgba(255,243,230,.34) 0%, rgba(255,238,222,.10) 30%, rgba(90,60,45,.10) 76%, rgba(80,52,40,.24) 100%)' }} />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[62%]"
           style={{ background: 'radial-gradient(120% 70% at 50% 26%, rgba(126,82,58,.26) 0%, rgba(126,82,58,.10) 52%, transparent 76%)' }} />

      <div className="relative z-10 flex h-full flex-col items-center px-7 pt-[11svh] md:pt-[9svh] text-center text-white">
        <p data-hero className="text-[10.5px] font-normal uppercase tracking-luxe opacity-0 md:text-[11px] [text-shadow:0_1px_3px_rgba(110,62,40,.65),0_0_18px_rgba(110,62,40,.45)]">
          {t.heroEyebrow}
        </p>

        <h1 data-hero className="mt-3 opacity-0 [text-shadow:0_2px_8px_rgba(110,62,40,.55),0_0_26px_rgba(110,62,40,.38)]">
          <span className="block font-script text-[clamp(2.8rem,14vw,4.3rem)] leading-[1.05]">
            {weddingConfig.couple.partnerA}
          </span>
          <span className="my-0.5 block font-serif text-[clamp(1.2rem,5vw,1.7rem)] font-light">&amp;</span>
          <span className="block font-script text-[clamp(2.8rem,14vw,4.3rem)] leading-[1.05]">
            {weddingConfig.couple.partnerB}
          </span>
        </h1>

        <svg data-hero viewBox="0 0 160 14" width="124" height="11" aria-hidden="true"
             className="mt-3 opacity-0 drop-shadow-[0_1px_4px_rgba(120,70,40,.4)]">
          <path d="M4 8c8-6 16 4 24 0s16-6 24-1" fill="none" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" opacity=".85"/>
          <path d="M108 7c8-5 16 5 24 1s16-6 24-1" fill="none" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" opacity=".85"/>
          <circle cx="80" cy="7" r="2.4" fill="none" stroke="#fff" strokeWidth="1.2" opacity=".9"/>
        </svg>

        <p data-hero className="mt-3.5 whitespace-pre-line font-serif text-[clamp(1.05rem,4.6vw,1.35rem)]
                                leading-snug opacity-0 [text-shadow:0_1px_4px_rgba(110,62,40,.72),0_0_22px_rgba(110,62,40,.5)]">
          {t.heroSub}
        </p>
      </div>

      <div data-hero className="absolute inset-x-0 bottom-[6svh] z-10 flex flex-col items-center
                                 gap-1.5 text-white opacity-0">
        <span className="scroll-arrow text-xl leading-none drop-shadow-[0_2px_6px_rgba(120,70,40,.5)]">↓</span>
        <span className="text-[9px] uppercase tracking-luxe [text-shadow:0_1px_4px_rgba(110,62,40,.7)]">
          {t.scroll}
        </span>
      </div>

      <style>{`
        @keyframes scrollNudge { 0%,100%{transform:translateY(0);opacity:.85} 50%{transform:translateY(7px);opacity:1} }
        .scroll-arrow { animation: scrollNudge 2.2s ease-in-out infinite; }
      `}</style>
    </section>
  )
}
