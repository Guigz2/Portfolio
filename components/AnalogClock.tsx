'use client'

import { useEffect, useRef, useState } from 'react'
import { DotGothic16 } from 'next/font/google'
import { easeOut, onVisibility, prefersReducedMotion } from '@/lib/motion'

const dot = DotGothic16({ subsets: ['latin'], weight: '400' })

const R = 180 // rayon du cadran (SVG 400x400, centre (200,200))
const rad = (deg: number) => ((deg - 90) * Math.PI) / 180
const at = (r: number, deg: number) => ({
  x: Math.round((200 + r * Math.cos(rad(deg))) * 100) / 100,
  y: Math.round((200 + r * Math.sin(rad(deg))) * 100) / 100,
})

// Toujours l'heure de Paris, quel que soit le pays du visiteur
const paris = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', timeZoneName: 'short',
})

function readParis(now: Date) {
  const get = (type: string) => paris.formatToParts(now).find((p) => p.type === type)?.value ?? ''
  return { h: Number(get('hour')), m: Number(get('minute')), s: Number(get('second')) + now.getMilliseconds() / 1000, tz: get('timeZoneName') }
}

type Label = { time: string; tz: string; status: string }

export default function AnalogClock() {
  const rootRef = useRef<HTMLElement>(null)
  const hRef = useRef<SVGGElement>(null)
  const mRef = useRef<SVGGElement>(null)
  const sRef = useRef<SVGGElement>(null)
  const [label, setLabel] = useState<Label | null>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const reduce = prefersReducedMotion()
    let raf = 0
    let started = 0
    let base = { ...readParis(new Date()), t: 0 }
    let shown = ''

    // Les aiguilles sont tournées directement ; React ne redessine le texte qu'à chaque nouvelle minute.
    const draw = (t: number) => {
      const now = new Date()
      if (t - base.t > 1000 || !base.t) base = { ...readParis(now), t }
      const total = base.h * 3600 + base.m * 60 + base.s + (t - base.t) / 1000
      const k = reduce ? 1 : easeOut(Math.min(1, (t - started) / 1600))
      const sec = reduce ? Math.floor(total) : total
      const set = (el: SVGGElement | null, deg: number) => el?.setAttribute('transform', `rotate(${deg * k} 200 200)`)
      set(hRef.current, (total / 120) % 360)
      set(mRef.current, (total / 10) % 360)
      set(sRef.current, (sec * 6) % 360)

      const time = `${String(base.h).padStart(2, '0')}:${String(base.m).padStart(2, '0')}`
      if (time !== shown) {
        shown = time
        setLabel({
          time,
          tz: base.tz,
          status:
            base.h >= 8 && base.h < 22
              ? 'Je dois sûrement être réveillé. Contactez-moi.'
              : 'Je dois sûrement dormir, mais envoyez-moi un message et je vous répondrai dès que possible.',
        })
      }
      raf = requestAnimationFrame(draw)
    }

    // Les aiguilles partent de midi et rejoignent l'heure quand l'horloge arrive à l'écran, puis pause hors écran.
    const stop = onVisibility(root, (visible) => {
      cancelAnimationFrame(raf)
      if (!visible) return
      if (!started) started = performance.now()
      base.t = 0
      raf = requestAnimationFrame(draw)
    }, '-10% 0px')
    return () => { stop(); cancelAnimationFrame(raf) }
  }, [])

  const side = `hidden md:block absolute bottom-1/2 translate-y-1/2 text-4xl lg:text-5xl transition-opacity duration-700 ${dot.className} ${label ? 'opacity-100' : 'opacity-0'}`

  return (
    <section ref={rootRef} className="relative py-6 md:py-12">
      <div className="mx-auto max-w-[600px] px-4 pb-3 md:pb-6 flex flex-col items-center text-center gap-1">
        <p className="tracking-[.2em] text-sm md:text-base text-black">BASED IN PARIS</p>
        <p className="tracking-[.2em] text-xs text-zinc-500">MY CURRENT LOCAL TIME</p>
        <p className={`min-h-10 md:min-h-5 tracking-[.1em] text-xs md:text-[13px] text-zinc-600 transition-opacity duration-700 ${label ? 'opacity-100' : 'opacity-0'}`}>
          {label?.status}
        </p>
      </div>

      <div className={`${side} left-6`}>{label?.time}</div>
      <div className={`${side} right-6`}>{label?.tz}</div>

      <div className="mx-auto max-w-[600px] px-4">
        <div className="mx-auto w-[min(70vw,480px)] md:w-[min(55vw,480px)] aspect-square rounded-full bg-white shadow-[0_20px_60px_rgba(0,0,0,0.12)] ring-1 ring-black/10 grid place-items-center">
          <svg viewBox="0 0 400 400" className="w-[92%] drop-shadow-sm" role="img" aria-label={label ? `Il est ${label.time} à Paris` : 'Horloge'}>
            <circle cx="200" cy="200" r={R} fill="#fff" stroke="#d4d4d8" strokeWidth="2" />

            {/* graduations (60) */}
            {Array.from({ length: 60 }, (_, i) => {
              const major = i % 5 === 0
              const a = at(R - (major ? 16 : 10), i * 6)
              const b = at(R - 2, i * 6)
              return (
                <line
                  key={i}
                  x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                  stroke="#9ca3af"
                  strokeWidth={major ? 2 : 1}
                  opacity={major ? 0.8 : 0.45}
                  strokeLinecap="round"
                />
              )
            })}

            {/* chiffres 1..12 */}
            {Array.from({ length: 12 }, (_, i) => {
              const { x, y } = at(R - 38, (i + 1) * 30)
              return (
                <text
                  key={i}
                  x={x}
                  y={y + 6}
                  textAnchor="middle"
                  fontSize="18"
                  fill="#111827"
                  fontFamily="system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial"
                >
                  {i + 1}
                </text>
              )
            })}

            {/* aiguilles */}
            <g ref={hRef}><line x1="200" y1="215" x2="200" y2="120" stroke="#111827" strokeWidth="6" strokeLinecap="round" /></g>
            <g ref={mRef}><line x1="200" y1="210" x2="200" y2="80" stroke="#111827" strokeWidth="4" strokeLinecap="round" /></g>
            <g ref={sRef}><line x1="200" y1="210" x2="200" y2="60" stroke="#f97316" strokeWidth="2" strokeLinecap="round" /></g>

            {/* axe central */}
            <circle cx="200" cy="200" r="6" fill="#fff" stroke="#111827" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </section>
  )
}
