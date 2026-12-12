import { useLocale } from '../lib/useLocale'
import { useReveal } from '../lib/useReveal'
import { Section, SectionTitle } from './Section'

/* Small watercolour-tinted line icons drawn to match the reference badges. */
const icons = [
  <path key="h" d="M12 20.5s-7-4.6-7-9.3A4.1 4.1 0 0 1 12 8.6a4.1 4.1 0 0 1 7 2.6c0 4.7-7 9.3-7 9.3Z" />,
  <g key="c">
    <path d="M5.5 9h11v5.2A4.3 4.3 0 0 1 12.2 18h-2.4A4.3 4.3 0 0 1 5.5 13.7Z" />
    <path d="M16.5 10.2h1.6a2 2 0 0 1 0 4h-1.6" />
    <path d="M8.4 6.3c.7-.8.1-1.6 0-2M11.6 6.3c.7-.8.1-1.6 0-2M14.8 6.3c.7-.8.1-1.6 0-2" />
  </g>,
  <g key="r">
    <circle cx="12" cy="14.6" r="4.6" />
    <path d="m9.6 9.8 2.4-3 2.4 3" />
  </g>,
]

export default function Story() {
  const { t } = useLocale()
  const ref = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.14 })

  return (
    <Section className="bg-blush" pad="pb-16 pt-6">
      <div ref={ref}
           className="rounded-[22px] border border-rose-line/55 bg-card/85 px-5 pb-9 pt-8 shadow-[0_1px_20px_rgba(170,130,115,.08)]">
        <SectionTitle>{t.story}</SectionTitle>

        <ol className="mt-7 space-y-0">
          {t.storyItems.map((item, i) => (
            <li data-reveal key={item.title} className="relative flex gap-4 pb-8 last:pb-0">
              {/* dotted connector */}
              {i < t.storyItems.length - 1 && (
                <span
                  className="absolute left-[17px] top-[40px] bottom-1 w-px"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(to bottom,#C89587 0 3px,transparent 3px 8px)',
                  }}
                  aria-hidden="true"
                />
              )}

              <span className="relative z-10 mt-0.5 grid size-[35px] shrink-0 place-items-center rounded-full
                               border border-rose-line/70 bg-[#FBE2DA]"
                    style={{ boxShadow: '0 0 0 5px rgba(243,210,200,.4)' }}
                    aria-hidden="true">
                <svg viewBox="0 0 24 24" className="size-[17px]" fill="none"
                     stroke="#C9674A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                  {icons[i % icons.length]}
                </svg>
              </span>

              <div className="pt-0.5">
                <h3 className="font-serif text-[1.12rem] font-medium leading-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.62] text-ink-soft">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
