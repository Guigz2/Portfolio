'use client'

import { useEffect, useRef } from 'react'
import { NAVY, easeOut, fitCanvas, prefersReducedMotion } from '@/lib/pixels'

const W = 1562
const H = 820
/** Boîtes de détection (x0, y0, x1, y1) dans l'image, de la plus grande à la plus petite. */
const BOXES = [
  [1102, 234, 1562, 592],
  [180, 8, 476, 496],
  [560, 246, 928, 594],
  [336, 152, 612, 698],
  [0, 100, 186, 616],
  [936, 244, 1172, 552],
  [356, 248, 600, 788],
  [1448, 196, 1562, 548],
  [844, 260, 956, 450],
  [500, 0, 748, 130],
]
const STEP_MS = 150
const POP_MS = 260

/** La rue vue par le modèle : tout est pixelisé, chaque détection rend sa zone nette. */
export default function VisionScene({ className = '', focus = 0.34 }: { className?: string; focus?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const reduced = prefersReducedMotion()
    const scene = new Image()
    const rough = new Image()
    let ctx: CanvasRenderingContext2D | null = null
    let raf = 0
    let start = 0
    let done = reduced
    let seen = false
    let ready = false
    const end = BOXES.length * STEP_MS + POP_MS

    const render = (t: number) => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (!ctx || !ready || !w || !h) return
      const k = Math.max(w / W, h / H)
      const ox = (w - W * k) * focus
      const oy = (h - H * k) / 2
      ctx.imageSmoothingEnabled = false
      ctx.drawImage(rough, ox, oy, W * k, H * k)
      ctx.imageSmoothingEnabled = true
      BOXES.forEach(([x0, y0, x1, y1], i) => {
        const g = easeOut((t - i * STEP_MS) / POP_MS)
        if (g <= 0) return
        // La zone s'ouvre depuis son centre.
        const cw = (x1 - x0) * g
        const ch = (y1 - y0) * g
        const sx = x0 + (x1 - x0 - cw) / 2
        const sy = y0 + (y1 - y0 - ch) / 2
        ctx!.drawImage(scene, sx, sy, cw, ch, ox + sx * k, oy + sy * k, cw * k, ch * k)
      })
    }
    const loop = (now: number) => {
      raf = 0
      if (!start) start = now
      const t = now - start
      render(t)
      done = t > end
      if (!done) raf = requestAnimationFrame(loop)
    }
    const play = () => {
      if (reduced || !ready) return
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
      if (!raf) render(done ? Infinity : -1)
    })
    ro.observe(canvas)
    io.observe(canvas)

    let left = 2
    const loaded = () => {
      if (--left) return
      ready = true
      render(done ? Infinity : -1)
      if (seen) play()
    }
    scene.onload = rough.onload = loaded
    scene.src = '/images/vision-scene.jpg'
    rough.src = '/images/vision-pixels.png'

    const card = canvas.closest('a')
    const replay = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && seen && done) play()
    }
    card?.addEventListener('pointerenter', replay)
    return () => {
      scene.onload = rough.onload = null
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      card?.removeEventListener('pointerenter', replay)
    }
  }, [focus])

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="Scène de rue pixelisée où seuls les véhicules et les cyclistes détectés deviennent nets"
      className={`block w-full ${className}`}
      style={{ backgroundColor: NAVY }}
    />
  )
}
