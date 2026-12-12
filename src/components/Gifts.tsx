import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { weddingConfig } from '../config/wedding'
import { useLocale } from '../lib/useLocale'
import { useReveal } from '../lib/useReveal'
import { Section, SectionTitle } from './Section'

export default function Gifts() {
  const { t } = useLocale()
  const ref = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.1 })
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    const value = weddingConfig.gifts.accountNumber
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = value; document.body.appendChild(ta); ta.select()
      document.execCommand('copy'); ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <Section className="bg-blush" pad="pb-16 pt-4">
      <div ref={ref} className="text-center">
        <SectionTitle>{t.gifts}</SectionTitle>

        <img data-reveal src="img/gift.png" alt=""
             className="mx-auto mt-4 w-[40%] max-w-[150px]" />

        <p data-reveal className="mx-auto mt-4 max-w-[330px] text-[13px] leading-[1.65] text-ink-soft">
          {t.giftsBody}
        </p>

        <div data-reveal className="mx-auto mt-5 max-w-[340px]">
          <p className="text-[8.5px] uppercase tracking-luxe text-ink-soft/80">
            {weddingConfig.gifts.accountLabel}
          </p>
          <div className="mt-1.5 flex items-center justify-center gap-2.5">
            <code className="font-mono text-[13px] tracking-[.08em] text-ink">
              {weddingConfig.gifts.accountNumber}
            </code>
            <button type="button" onClick={copy}
                    aria-label={copied ? t.copied : t.copy}
                    className="rounded-full border border-rose-line/70 p-1.5 text-ink-soft
                               transition-colors hover:text-terracotta">
              {copied ? <Check size={13} /> : <Copy size={13} />}
            </button>
          </div>
          <p className="mt-1.5 h-4 text-[10px] uppercase tracking-wide-sm text-terracotta">
            {copied ? t.copied : ''}
          </p>
        </div>

        <a data-reveal href={weddingConfig.gifts.registryUrl} target="_blank" rel="noopener noreferrer"
           className="mt-2 inline-block rounded-full bg-terracotta px-6 py-2.5 text-[12px]
                      text-white shadow-[0_4px_12px_rgba(215,80,43,.28)]
                      transition-transform hover:scale-[1.03] active:scale-95">
          {t.registry}
        </a>
      </div>
    </Section>
  )
}
