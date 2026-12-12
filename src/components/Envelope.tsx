import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useLocale } from '../lib/useLocale'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Envelope({ onDone }: { onDone: () => void }) {
  const { t } = useLocale()
  const root = useRef<HTMLDivElement>(null)
  const flap = useRef<HTMLDivElement>(null)
  const seal = useRef<HTMLButtonElement>(null)
  const shade = useRef<HTMLDivElement>(null)
  const inside = useRef<HTMLDivElement>(null)
  const throat = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const [opening, setOpening] = useState(false)

  /* Idle breathing on the wax seal until it is touched. */
  useEffect(() => {
    if (reduced() || opening) return
    const tw = gsap.to(seal.current, {
      scale: 1.035,
      duration: 2.1,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    })
    return () => { tw.kill() }
  }, [opening])

  const finish = () => {
    document.documentElement.classList.remove('no-scroll')
    document.body.classList.remove('no-scroll')
    onDone()
  }

  const open = (skip = false) => {
    if (opening) return
    setOpening(true)
    gsap.killTweensOf(seal.current)

    if (skip || reduced()) {
      gsap.to(root.current, {
        opacity: 0, duration: 0.5, ease: 'power2.out', onComplete: finish,
      })
      return
    }

    const tl = gsap.timeline({ onComplete: finish })
    tl
      // 1 — the seal answers the touch
      .to(seal.current, { scale: 1.12, duration: 0.22, ease: 'power2.out' })
      .to(seal.current, { scale: 0.99, duration: 0.14, ease: 'power2.in' })
      // 2 — wax breaks away from the paper
      .to(seal.current, {
        y: 26, x: 14, rotation: 24, scale: 0.86, opacity: 0,
        duration: 0.62, ease: 'power2.in',
      }, '+=0.04')
      // 3 — the triangular flap unfolds on its hinge
      .to(flap.current, {
        rotateX: -172,
        duration: 1.25,
        ease: 'power2.inOut',
      }, '-=0.34')
      .to(shade.current, { opacity: 1, duration: 0.6, ease: 'sine.inOut' }, '<')
      .to(inside.current, { opacity: 1, duration: 0.18, ease: 'none' }, '<+=0.58')
      .to(throat.current, { opacity: 1, duration: 0.7, ease: 'sine.out' }, '<-=0.3')
      .to(shade.current, { opacity: 0.18, duration: 0.6, ease: 'sine.inOut' }, '>')
      // 4 — the card inside rises out of the envelope
      .to(card.current, { y: '-18%', opacity: 1, duration: 1.0, ease: 'power2.out' }, '-=0.85')
      .to(card.current, { scale: 1.9, duration: 1.0, ease: 'power2.in' }, '-=0.3')
      // 5 — dissolve into the invitation
      .to(root.current, { opacity: 0, duration: 0.7, ease: 'power1.inOut' }, '-=0.55')
  }

  const paper = {
    backgroundImage: 'url(img/paper.png)',
    backgroundSize: '208px 208px',
    backgroundColor: '#F4EFEA',
  } as const

  return (
    <div ref={root} className="fixed inset-0 z-50 flex items-center justify-center bg-[#EBD3CB] md:py-10">
    <div
      className="relative h-full w-full overflow-hidden bg-[#F6EFE8] md:h-[min(100svh,860px)]
                 md:max-w-[560px] md:rounded-[26px] md:shadow-[0_18px_60px_rgba(150,110,95,.22)]"
      style={{ perspective: '1400px' }}
    >
      {/* envelope back / body */}
      <div className="absolute inset-0" style={paper} />
      {/* side + bottom folds, suggested with the faintest shading */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom right, rgba(140,110,95,.07) 0 50%, transparent 50%),' +
            'linear-gradient(to bottom left, rgba(140,110,95,.07) 0 50%, transparent 50%)',
          maskImage: 'linear-gradient(to bottom, transparent 30%, #000 42%, #000 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 30%, #000 42%, #000 100%)',
        }}
      />

      {/* the invitation card tucked inside */}
      <div
        ref={card}
        className="absolute inset-x-[7%] top-[40%] h-[56%] rounded-[3px] opacity-0"
        style={{
          background: 'linear-gradient(180deg,#FFF9F4,#FBEEE6)',
          boxShadow: '0 -10px 26px rgba(120,90,75,.16)',
        }}
      />

      {/* top flap — hinged at the very top edge */}
      <div
        ref={flap}
        className="absolute inset-x-0 top-0 h-[46%]"
        style={{
          transformOrigin: 'top center',
          transformStyle: 'preserve-3d',
          filter: 'drop-shadow(0 3px 5px rgba(140,108,92,.28))',
        }}
      >
        <div
          className="absolute inset-0"
          style={{ ...paper, clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
        />
        {/* light raking across the fold */}
        <div
          className="absolute inset-0"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            background:
              'linear-gradient(185deg, rgba(255,255,255,.60) 0%, rgba(255,255,255,.16) 46%,' +
              'rgba(170,140,124,.16) 84%, rgba(150,118,102,.26) 100%)',
          }}
        />
        {/* shading that deepens as the flap lifts */}
        <div
          ref={shade}
          className="absolute inset-0 opacity-0"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)', background: 'rgba(120,92,78,.30)' }}
        />
        {/* the plain underside of the paper, seen once the flap passes vertical */}
        <div
          ref={inside}
          className="absolute inset-0 opacity-0"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            background: 'linear-gradient(0deg,#F7F1EA 0%,#EDE2D8 58%,#E3D5C9 100%)',
          }}
        />
      </div>

      {/* depth inside the open envelope */}
      <div
        ref={throat}
        className="pointer-events-none absolute inset-x-0 top-0 h-[46%] opacity-0"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
          background: 'linear-gradient(180deg, rgba(92,68,57,.34), rgba(92,68,57,.05) 72%, transparent)',
        }}
      />

      {/* wax seal */}
      <button
        ref={seal}
        type="button"
        onClick={() => open(false)}
        aria-label={t.tapToOpen}
        className="absolute left-1/2 top-[46%] z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer
                   transition-transform duration-200 active:scale-95"
        style={{ width: 'min(31vw, 148px)' }}
      >
        <img src="img/seal.png" alt="" className="w-full select-none"
             style={{ filter: 'drop-shadow(0 6px 10px rgba(120,80,55,.3))' }} />
      </button>

      <p className="absolute inset-x-0 top-[56%] text-center text-[10px] tracking-wide-sm
                    uppercase text-ink-soft/70">
        {t.tapToOpen}
      </p>

      {/* skip */}
      <button
        type="button"
        onClick={() => open(true)}
        className="absolute bottom-[14%] left-1/2 -translate-x-1/2 rounded-full border
                   border-ink-soft/35 px-5 py-2 text-[9.5px] uppercase tracking-luxe
                   text-ink-soft/80 backdrop-blur-[1px] transition-colors
                   hover:border-ink-soft/60 hover:text-ink"
      >
        {t.skipIntro}
      </button>
    </div>
    </div>
  )
}
