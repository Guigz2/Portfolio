'use client'

import { useEffect, useMemo, useRef } from 'react'
import { NAVY, easeOut, fitCanvas, prefersReducedMotion } from '@/lib/pixels'
import { chart, type ChartName, type Px } from '@/lib/charts'

const DRAW_MS = 1500
const POP_MS = 220

/** Dessine une vignette pixel par pixel à son arrivée à l'écran, puis la rejoue au survol de sa carte. */
export default function PixelChart({ name, className = '', background = NAVY }: { name: ChartName; className?: string; background?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const data = useMemo(() => chart(name), [name])

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const reduced = prefersReducedMotion()
    let raf = 0
    let start = 0
    let done = reduced
    let seen = false
    let ctx: CanvasRenderingContext2D | null = null

    const render = (t: number) => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (!ctx || !w || !h) return
      const k = Math.min(w / data.w, h / data.h)
      const ox = (w - data.w * k) / 2
      const oy = (h - data.h * k) / 2
      ctx.fillStyle = background
      ctx.fillRect(0, 0, w, h)
      const block = (p: Px, grow: number) => {
        const gap = Math.max(0.5, p.s * k * 0.07)
        const full = p.s * k - gap * 2
        const size = full * grow
        ctx!.fillStyle = p.c
        ctx!.fillRect(ox + p.x * k + gap + (full - size) / 2, oy + p.y * k + gap + (full - size) / 2, size, size)
      }
      for (const p of data.still) block(p, 1)
      for (const p of data.px) {
        const g = easeOut((t - p.d * DRAW_MS) / POP_MS)
        if (g > 0) block(p, g)
      }
    }
    const loop = (now: number) => {
      raf = 0
      if (!start) start = now
      const t = now - start
      render(t)
      done = t > DRAW_MS + POP_MS
      if (!done) raf = requestAnimationFrame(loop)
    }
    const play = () => {
      if (reduced) return
      done = false
      start = 0
      if (!raf) raf = requestAnimationFrame(loop)
    }

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || seen) return
        seen = true
        play()
        io.disconnect()
      },
      { threshold: 0.35 }
    )
    const ro = new ResizeObserver(() => {
      ctx = fitCanvas(canvas, canvas.clientWidth, canvas.clientHeight)
      // Avant l'animation, on affiche déjà le fond et les pixels éteints.
      if (!raf) render(done ? Infinity : -1)
    })
    ro.observe(canvas)
    io.observe(canvas)

    const card = canvas.closest('a')
    const replay = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && seen && done) play()
    }
    card?.addEventListener('pointerenter', replay)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      card?.removeEventListener('pointerenter', replay)
    }
  }, [data, background])

  return <canvas ref={ref} role="img" aria-label={data.label} className={`block w-full ${className}`} style={{ backgroundColor: background }} />
}
