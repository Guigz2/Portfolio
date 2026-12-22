'use client'

import { useEffect, useRef } from 'react'
import { clamp, fitCanvas, prefersReducedMotion, seeded } from '@/lib/pixels'

/**
 * Bord en pixels entre deux sections : la couleur du dessous monte à mesure qu'on défile.
 * À placer dans un parent en position relative, tout en bas.
 */
export default function PixelEdge({ color, className = '' }: { color: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const reduced = prefersReducedMotion()
    let raf = 0
    let ctx: CanvasRenderingContext2D | null = null
    let w = 0
    let h = 0
    let last = -1

    const draw = () => {
      raf = 0
      if (!ctx) return
      const r = canvas.getBoundingClientRect()
      const seen = clamp((window.innerHeight - r.top) / (window.innerHeight * 0.75))
      const p = reduced ? 0.6 : Math.round(seen * 60) / 60
      if (p === last) return
      last = p
      const rnd = seeded(23)
      const rows = 5
      const c = h / rows
      const cols = Math.ceil(w / c)
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = color
      for (let j = 0; j < rows; j++) {
        const density = clamp(p * 1.5 - (rows - 1 - j) * 0.24)
        for (let i = 0; i < cols; i++) if (rnd() < density) ctx.fillRect(Math.floor(i * c), Math.floor(j * c), Math.ceil(c), Math.ceil(c))
      }
    }
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(() => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      ctx = fitCanvas(canvas, w, h)
      last = -1
      ask()
    })
    ro.observe(canvas)
    window.addEventListener('scroll', ask, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('scroll', ask)
    }
  }, [color])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-x-0 -bottom-px h-[70px] w-full md:h-[100px] ${className}`} />
}
