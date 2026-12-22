'use client'

import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '@/lib/pixels'
import { useInView } from '@/lib/useInView'

const STEPS = 18
const STEP_MS = 55

/** Un chiffre qui défile par paliers jusqu'à sa valeur ; la vraie valeur est toujours celle du HTML d'origine. */
export default function CountUp({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>('0px 0px -10% 0px')
  const [shown, setShown] = useState(value)
  const format = (n: number) => new Intl.NumberFormat('fr-FR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(n).replace(/\u202f/g, '\u00a0')

  useEffect(() => {
    if (!seen || prefersReducedMotion()) return
    let i = 0
    setShown(0)
    const id = window.setInterval(() => {
      i += 1
      setShown(i >= STEPS ? value : value * (1 - Math.pow(1 - i / STEPS, 3)))
      if (i >= STEPS) window.clearInterval(id)
    }, STEP_MS)
    return () => window.clearInterval(id)
  }, [seen, value])

  return (
    <span ref={ref} className="relative inline-block whitespace-nowrap">
      {/* La valeur finale réserve la place et sert aux lecteurs d'écran. */}
      <span className="opacity-0">{format(value) + suffix}</span>
      <span aria-hidden="true" className="absolute left-0 top-0">
        {format(shown) + suffix}
      </span>
    </span>
  )
}
