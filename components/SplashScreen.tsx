'use client'

import { useEffect, useRef, useState } from 'react'
import { easeOut, prefersReducedMotion } from '@/lib/motion'
import { introOpened, introSeen, openIntro } from '@/lib/intro'

type Phase = 'loading' | 'reveal' | 'done'

/** Compteur puis rideau qui s'ouvre au milieu. Joué une seule fois par visite. */
export default function SplashScreen({ minDuration = 800 }: { minDuration?: number }) {
  const [phase, setPhase] = useState<Phase>(() => (introOpened() ? 'done' : 'loading'))
  const counterRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (introSeen() || prefersReducedMotion()) {
      openIntro()
      setPhase('done')
      return
    }

    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const unlock = () => { document.documentElement.style.overflow = prevOverflow }

    // Le compteur s'écrit directement dans la page : aucun recalcul React à chaque image.
    let raf = 0
    let ready = false
    const start = performance.now()
    document.fonts?.ready.then(() => { ready = true })
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / minDuration)
      const done = t === 1 && (ready || now - start > minDuration + 1200)
      const value = done ? 100 : Math.min(99, Math.floor(easeOut(t) * 100))
      if (counterRef.current) counterRef.current.textContent = `${value}%`
      if (!done) { raf = requestAnimationFrame(tick); return }
      unlock()
      setPhase('reveal')
      openIntro()
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); unlock() }
  }, [minDuration])

  // Retire le rideau même si le navigateur ne signale pas la fin de la transition.
  useEffect(() => {
    if (phase !== 'reveal') return
    const id = window.setTimeout(() => setPhase('done'), 1000)
    return () => clearTimeout(id)
  }, [phase])

  if (phase === 'done') return null

  const open = phase === 'reveal'
  const panel = 'absolute inset-x-0 h-[50.5%] bg-black transition-transform duration-[900ms] ease-[cubic-bezier(0.83,0,0.17,1)]'

  return (
    <div className={`splash fixed inset-0 z-[100] ${open ? 'pointer-events-none' : ''}`} aria-hidden="true">
      <div className={`${panel} top-0 ${open ? '-translate-y-full' : 'translate-y-0'}`} />
      <div className={`${panel} bottom-0 ${open ? 'translate-y-full' : 'translate-y-0'}`} />
      <div className={`absolute inset-0 grid place-items-center transition-opacity duration-200 ${open ? 'opacity-0' : 'opacity-100'}`}>
        <span ref={counterRef} className="text-6xl md:text-7xl font-medium tracking-widest text-white tabular-nums">0%</span>
      </div>
    </div>
  )
}
