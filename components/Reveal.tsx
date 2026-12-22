'use client'

import { useLayoutEffect, useEffect, useRef, type ReactNode } from 'react'
import { prefersReducedMotion } from '@/lib/motion'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

type Props = {
  children: ReactNode
  className?: string
  /** D'où vient l'élément */
  from?: 'bottom' | 'left' | 'right'
  /** Décalage en ms, pour enchaîner plusieurs éléments côte à côte */
  delay?: number
}

const OFFSET = { bottom: 'translate3d(0,28px,0)', left: 'translate3d(-56px,0,0)', right: 'translate3d(56px,0,0)' }

/**
 * Apparition au défilement. Le contenu est visible par défaut (moteurs de recherche, JS coupé) :
 * on ne cache que ce qui est encore sous l'écran au chargement.
 */
export default function Reveal({ children, className, from = 'bottom', delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useIsoLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return

    el.style.opacity = '0'
    el.style.transform = OFFSET[from]

    let timer = 0
    const show = () => {
      el.style.transition = `opacity .7s ease ${delay}ms, transform .8s cubic-bezier(.16,1,.3,1) ${delay}ms`
      el.style.opacity = '1'
      el.style.transform = 'translate3d(0,0,0)'
      timer = window.setTimeout(clean, 900 + delay)
    }
    const clean = () => {
      el.style.transition = el.style.transform = el.style.opacity = ''
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); show() }
      // Marge immense vers le haut : si on saute en bas de page (touche Fin, ancre), rien ne reste caché
    }, { rootMargin: '100000px 0px -10% 0px' })
    io.observe(el)

    return () => { io.disconnect(); clearTimeout(timer); clean() }
  }, [from, delay])

  return <div ref={ref} className={className}>{children}</div>
}
