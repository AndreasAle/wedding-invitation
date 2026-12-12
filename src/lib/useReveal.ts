import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const reduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Gentle scroll-triggered reveal: small upward move + fade, optionally
 * staggered across children matching `selector`.
 */
export function useReveal<T extends HTMLElement>(
  opts: { selector?: string; y?: number; stagger?: number; delay?: number } = {},
) {
  const ref = useRef<T>(null)
  const { selector, y = 18, stagger = 0.09, delay = 0 } = opts

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const targets: Element[] = selector ? Array.from(el.querySelectorAll(selector)) : [el]
    if (!targets.length) return

    if (reduced()) {
      gsap.set(targets, { opacity: 1, y: 0 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 1.05,
          delay,
          ease: 'power2.out',
          stagger,
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        },
      )
    }, el)
    return () => ctx.revert()
  }, [selector, y, stagger, delay])

  return ref
}
