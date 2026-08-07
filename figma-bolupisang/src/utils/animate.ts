import { useEffect, useRef, useState } from 'react'

/** Reveal on scroll — element fades in + slides up when it enters the viewport */
export function useScrollReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.unobserve(el) } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return { ref, visible }
}

/** Stagger children — apply sequential delays */
export const stagger = (index: number, base = 100) =>
  ({ transitionDelay: `${index * base}ms` } as React.CSSProperties)
