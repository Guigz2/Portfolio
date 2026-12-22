'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { prefersReducedMotion } from '@/lib/pixels'

/**
 * Fait monter un bloc à son arrivée à l'écran. Le bloc n'est masqué qu'une fois le script chargé,
 * et seulement s'il est encore sous l'écran : rien ne disparaît sans JavaScript.
 */
export default function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || el.getBoundingClientRect().top < window.innerHeight) return
    el.dataset.reveal = 'wait'
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        el.dataset.reveal = 'in'
        io.disconnect()
      },
      { rootMargin: '0px 0px -12% 0px' }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      delete el.dataset.reveal
    }
  }, [])

  return (
    <div ref={ref} className={className} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  )
}
