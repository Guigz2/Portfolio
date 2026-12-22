'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import { clamp, easeOut, lerp, onScrollFrame, prefersReducedMotion } from '@/lib/motion'

type Props = {
  side: 'image-left' | 'image-right'
  image: { src: string; alt: string }
  title: string
  text: string
  /** course de la photo pendant la traversée de l'écran (px, de -course à +course) */
  travel?: number
  /** zoom dans le cadre à la fin de la traversée */
  zoom?: number
  /** aspect-ratio CSS, ex '4 / 5', '16 / 10' */
  aspect?: string
}

export default function AltParallaxRow({ side, image, title, text, travel = 56, zoom = 1.14, aspect = '4 / 5' }: Props) {
  const rowRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const row = rowRef.current
    const frame = frameRef.current
    const photo = photoRef.current
    const copy = copyRef.current
    if (!row || !frame || !photo || !copy || prefersReducedMotion()) return

    return onScrollFrame(() => {
      const { top, height } = row.getBoundingClientRect()
      const vh = window.innerHeight
      if (top > vh * 1.2 || top + height < -vh * 0.2) return

      // 0 quand la ligne entre par le bas, 1 quand elle sort par le haut
      const p = clamp((vh - top) / (vh + height))
      const y = Math.round(lerp(-travel, travel, p) * devicePixelRatio) / devicePixelRatio // bords nets
      frame.style.transform = `translate3d(0,${y}px,0)`
      photo.style.transform = `scale(${lerp(1.02, zoom, p)})`

      // Le texte est entièrement lisible quand la ligne arrive au milieu de l'écran, et le reste
      const seen = easeOut(clamp((vh * 0.9 - top) / (vh * 0.55)))
      copy.style.opacity = String(seen)
      copy.style.transform = `translate3d(0,${lerp(48, 0, seen) + lerp(24, -24, p)}px,0)`
    })
  }, [travel, zoom])

  const left = side === 'image-left'

  return (
    <div ref={rowRef} className="grid items-center gap-10 py-10 md:grid-cols-12">
      <div className={clsx('md:col-span-7', left ? 'order-1' : 'order-2 md:col-start-6')}>
        <div
          ref={frameRef}
          className="relative w-full overflow-hidden rounded-2xl shadow-lg ring-1 ring-black/10 will-change-transform"
          style={{ aspectRatio: aspect }}
        >
          <div ref={photoRef} className="absolute inset-0 will-change-transform">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover select-none pointer-events-none"
              sizes="(min-width: 1024px) 560px, 58vw"
            />
          </div>
        </div>
      </div>

      <div ref={copyRef} className={clsx('will-change-transform', left ? 'order-2 md:col-span-5' : 'order-1 md:col-span-5')}>
        <h2 className="text-2xl md:text-3xl font-semibold">{title}</h2>
        <p className="mt-3 text-neutral-700 leading-relaxed">{text}</p>
      </div>
    </div>
  )
}
