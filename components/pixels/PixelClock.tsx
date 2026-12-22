'use client'

import { useEffect, useState } from 'react'

const hour = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Paris' })

/** L'heure de Paris en pixels, et ce qu'elle dit de mes chances de répondre. */
export default function PixelClock() {
  // Vide au premier rendu : le serveur ne connaît pas l'heure du visiteur.
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    const tick = () => setTime(hour.format(new Date()))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])
  const [h, m] = (time ?? '--:--').split(':')
  const awake = time === null || (Number(h) >= 8 && Number(h) < 22)
  return (
    <>
      <time className="flex font-pixel text-[clamp(130px,23vw,330px)] font-medium leading-[0.72] text-cyan" aria-label={time ? `${h} h ${m} à Paris` : undefined}>
        <span>{h}</span>
        <span className="blink">:</span>
        <span>{m}</span>
      </time>
      <p className="max-w-[16em] text-2xl font-semibold leading-snug">
        {awake ? 'À Paris, je suis sûrement réveillé. Écrivez-moi.' : 'À Paris, je dors sûrement. Laissez un message, je réponds au réveil.'}
      </p>
    </>
  )
}
