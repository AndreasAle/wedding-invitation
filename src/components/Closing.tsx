import { Heart } from 'lucide-react'
import { weddingConfig } from '../config/wedding'
import { useLocale } from '../lib/useLocale'
import { useReveal } from '../lib/useReveal'

export default function Closing() {
  const { t } = useLocale()
  const ref = useReveal<HTMLElement>({ selector: '[data-reveal]', stagger: 0.12 })

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="bg-blush px-6 pb-8 pt-4 text-center">
        <p data-reveal className="font-serif text-[clamp(1.05rem,4.8vw,1.3rem)] italic text-ink">
          {t.closing}
        </p>
        <Heart data-reveal size={13} className="mx-auto mt-3 text-rose" strokeWidth={1.4} />
      </div>

      <div className="relative">
        <img src="img/closing.jpg" alt=""
             className="h-[42svh] w-full object-cover object-center" />
        <div className="pointer-events-none absolute inset-0"
             style={{ background: 'linear-gradient(180deg, var(--color-blush) 0%, rgba(247,231,224,0) 22%, rgba(90,60,45,.12) 100%)' }} />

        <div className="absolute inset-x-0 bottom-7 text-center text-white
                        drop-shadow-[0_2px_8px_rgba(120,70,40,.55)]">
          <p className="font-serif text-[11px] italic opacity-90">{t.withLove}</p>
          <p className="font-script text-[clamp(1.6rem,8vw,2.2rem)] leading-tight">
            {weddingConfig.couple.partnerA} &amp; {weddingConfig.couple.partnerB}
          </p>
        </div>
      </div>

      <footer className="bg-blush px-6 py-6 text-center">
        <img src="img/divider.png" alt="" className="mx-auto w-[48%] max-w-[200px] opacity-80" />
      </footer>
    </section>
  )
}
