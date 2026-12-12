import { useCallback, useEffect, useRef, useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { weddingConfig } from '../config/wedding'
import { useLocale } from '../lib/useLocale'
import { useReveal } from '../lib/useReveal'
import { Section, SectionTitle } from './Section'

export default function Pictures() {
  const { t } = useLocale()
  const ref = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.1 })
  const [open, setOpen] = useState<number | null>(null)
  const touch = useRef<number | null>(null)
  const items = weddingConfig.gallery

  const go = useCallback((d: number) => {
    setOpen((i) => (i === null ? i : (i + d + items.length) % items.length))
  }, [items.length])

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.classList.add('no-scroll')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('no-scroll')
    }
  }, [open, go])

  return (
    <Section className="bg-blush" pad="pb-16 pt-4">
      <div ref={ref}>
        <SectionTitle>{t.pictures}</SectionTitle>
        <p data-reveal className="mt-2 text-center font-serif text-[15px] italic text-ink-soft">
          {t.picturesSub}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-2.5">
          {items.map((g, i) => (
            <button
              data-reveal key={g.key} type="button" onClick={() => setOpen(i)}
              aria-label={`${t.pictures} ${i + 1}`}
              className="group overflow-hidden rounded-[14px] border border-white/60
                         shadow-[0_2px_10px_rgba(170,130,115,.12)]"
            >
              <img src={g.src} alt="" loading="lazy"
                   className="aspect-[4/5] w-full object-cover transition-transform duration-700
                              group-hover:scale-[1.04]" />
            </button>
          ))}
        </div>
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#3B2A24]/88 px-4
                     backdrop-blur-sm"
          role="dialog" aria-modal="true"
          onClick={() => setOpen(null)}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
          onTouchEnd={(e) => {
            if (touch.current === null) return
            const dx = e.changedTouches[0].clientX - touch.current
            if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1)
            touch.current = null
          }}
        >
          <img src={items[open].src} alt=""
               onClick={(e) => e.stopPropagation()}
               className="max-h-[78svh] w-auto max-w-full rounded-xl shadow-2xl" />

          <button type="button" aria-label="Close" onClick={() => setOpen(null)}
                  className="absolute right-4 top-5 rounded-full bg-white/15 p-2 text-white">
            <X size={20} />
          </button>
          <button type="button" aria-label="Previous"
                  onClick={(e) => { e.stopPropagation(); go(-1) }}
                  className="absolute left-2 rounded-full bg-white/12 p-2 text-white">
            <ChevronLeft size={22} />
          </button>
          <button type="button" aria-label="Next"
                  onClick={(e) => { e.stopPropagation(); go(1) }}
                  className="absolute right-2 rounded-full bg-white/12 p-2 text-white">
            <ChevronRight size={22} />
          </button>
          <p className="absolute bottom-6 text-[11px] tracking-wide-sm text-white/70">
            {open + 1} / {items.length}
          </p>
        </div>
      )}
    </Section>
  )
}
