'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { fitCanvas, prefersReducedMotion } from '@/lib/pixels'

/** Nombre de pixels sur la largeur, étape par étape, avant la photo nette. */
const STEPS = [7, 12, 20, 34, 58, 96]
const STEP_MS = 110

type Props = { src: string; alt: string; sizes: string; className?: string; position?: string; priority?: boolean }

/** Une photo qui se précise par paliers de pixels quand elle arrive à l'écran. */
export default function PixelImage({ src, alt, sizes, className = '', position = '50% 50%', priority = false }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = box.current
    const canvas = canvasRef.current
    const img = el?.querySelector('img')
    if (!el || !canvas || !img || prefersReducedMotion()) return
    let timer = 0
    let seen = false
    let step = -1

    const paint = (cols: number) => {
      const w = el.clientWidth
      const h = el.clientHeight
      const ctx = fitCanvas(canvas, w, h)
      if (!ctx || !img.naturalWidth) return
      // Même cadrage que object-fit: cover
      const k = Math.max(w / img.naturalWidth, h / img.naturalHeight)
      const [px, py] = position.split(' ').map((v) => parseFloat(v) / 100)
      const sw = w / k
      const sh = h / k
      const rows = Math.max(1, Math.round((cols * h) / w))
      const tiny = document.createElement('canvas')
      tiny.width = cols
      tiny.height = rows
      const tctx = tiny.getContext('2d')
      if (!tctx) return
      tctx.imageSmoothingQuality = 'high'
      tctx.drawImage(img, (img.naturalWidth - sw) * px, (img.naturalHeight - sh) * py, sw, sh, 0, 0, cols, rows)
      ctx.imageSmoothingEnabled = false
      ctx.drawImage(tiny, 0, 0, w, h)
      canvas.style.opacity = '1'
    }
    const next = () => {
      step += 1
      if (step >= STEPS.length) {
        canvas.style.opacity = '0'
        return
      }
      paint(STEPS[step])
      timer = window.setTimeout(next, step === 0 ? 260 : STEP_MS)
    }
    const ready = () => img.complete && img.naturalWidth > 0
    const go = () => {
      if (!ready()) return
      if (seen && step < 0) next()
      else if (!seen) paint(STEPS[0])
    }
    img.addEventListener('load', go)
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || seen) return
        seen = true
        io.disconnect()
        go()
      },
      { threshold: 0.25 }
    )
    io.observe(el)
    go()
    return () => {
      window.clearTimeout(timer)
      io.disconnect()
      img.removeEventListener('load', go)
    }
  }, [src, position])

  return (
    <div ref={box} className={`relative overflow-hidden bg-line ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition: position }} />
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" style={{ opacity: 0 }} />
    </div>
  )
}
