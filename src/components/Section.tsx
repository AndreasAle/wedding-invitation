import type { ReactNode } from 'react'
import Ornament from './Ornament'

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div data-reveal className="text-center">
      <h2 className="section-title text-[clamp(1.05rem,4.6vw,1.35rem)]">{children}</h2>
      <Ornament />
    </div>
  )
}

export function Section({
  id, children, className = '', pad = 'py-16',
}: { id?: string; children: ReactNode; className?: string; pad?: string }) {
  return (
    <section id={id} className={`relative overflow-hidden px-6 ${pad} ${className}`}>
      <div className="mx-auto w-full max-w-[460px] md:max-w-[620px]">{children}</div>
    </section>
  )
}
