'use client'

import { useEffect, type RefObject } from 'react'
import { prefersReducedMotion } from '@/lib/motion'

type Options = {
  /** Taille d'une cellule (px) */
  cellSize: number
  /** Rayon d'influence du curseur (px) */
  radius: number
  /** 0..1, force de l'effet */
  intensity: number
  /** Rétrécissement d'une cellule active, 0..0.5 */
  shrink: number
  /** Couleur d'une cellule selon sa « chaleur » (0..1) */
  color: (heat: number) => string
}

type Cell = { heat: number; sx: number; sy: number }

/**
 * Traînée de pixels sous le curseur. Le canvas a la taille de l'écran (jamais celle de la page),
 * seules les cellules allumées sont calculées, et la boucle s'arrête dès que tout est éteint.
 * La grille est accrochée à `area` : elle défile avec la page.
 */
export function usePixelTrail(
  areaRef: RefObject<HTMLElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
  { cellSize, radius, intensity, shrink, color }: Options,
) {
  useEffect(() => {
    const area = areaRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!area || !canvas || !ctx || prefersReducedMotion()) return

    const cells = new Map<string, Cell>()
    let raf = 0
    let last = 0
    let dpr = 1
    let px: number | null = null
    let py = 0
    let pt = 0

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
    }

    const heatAround = (x: number, y: number, amount: number) => {
      const r2 = radius * radius
      const c0 = Math.floor((x - radius) / cellSize), c1 = Math.floor((x + radius) / cellSize)
      const r0 = Math.floor((y - radius) / cellSize), r1 = Math.floor((y + radius) / cellSize)
      for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
        const dx = (c + 0.5) * cellSize - x, dy = (r + 0.5) * cellSize - y
        const d2 = dx * dx + dy * dy
        if (d2 >= r2) continue
        const key = `${c},${r}`
        const cell = cells.get(key) ?? { heat: 0, sx: Math.random() * 6.283, sy: Math.random() * 6.283 }
        cell.heat = Math.min(1, cell.heat + Math.exp(-d2 / (0.7 * r2)) * amount)
        cells.set(key, cell)
      }
    }

    const frame = (now: number) => {
      const dt = Math.min(64, now - (last || now - 16))
      last = now
      const a = area.getBoundingClientRect()
      const v = canvas.getBoundingClientRect()
      const ox = a.left - v.left, oy = a.top - v.top
      const t = now / 1000
      const cool = Math.pow(0.92, dt / 16.67) // même durée sur un écran 60 ou 120 Hz

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight)
      cells.forEach((cell, key) => {
        cell.heat *= cool
        if (cell.heat < 0.005) { cells.delete(key); return }
        const [c, r] = key.split(',')
        const h = cell.heat
        const s = cellSize * (1 - 2 * shrink * h)
        const x = (Number(c) + 0.5) * cellSize + ox - s / 2 + Math.sin(t * 2 + cell.sx) * h * 1.3
        const y = (Number(r) + 0.5) * cellSize + oy - s / 2 + Math.cos(t * 2 + cell.sy) * h * 1.3
        ctx.fillStyle = color(h)
        ctx.fillRect(x, y, s, s)
      })
      raf = cells.size ? requestAnimationFrame(frame) : 0
      if (!raf) last = 0
    }

    const onMove = (e: PointerEvent) => {
      const a = area.getBoundingClientRect()
      const x = e.clientX - a.left, y = e.clientY - a.top
      if (x < 0 || y < 0 || x > a.width || y > a.height) { px = null; return }
      const now = performance.now()
      const fresh = px === null || now - pt > 120
      const dist = fresh ? 0 : Math.hypot(x - px!, y - py)
      const speed = fresh ? 0 : (dist / Math.max(1, now - pt)) * 1000
      const amount = (0.4 + 0.6 * Math.min(1, speed / 1500)) * intensity
      // Un geste rapide saute des cellules : on remplit le trajet pour une traînée continue
      const steps = Math.min(40, Math.max(1, Math.ceil(dist / (cellSize * 0.6))))
      for (let i = 1; i <= steps; i++) {
        heatAround(fresh ? x : px! + ((x - px!) * i) / steps, fresh ? y : py + ((y - py) * i) / steps, amount)
      }
      px = x; py = y; pt = now
      if (!raf) raf = requestAnimationFrame(frame)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
    // `color` est une constante de module dans les composants qui utilisent ce hook
  }, [areaRef, canvasRef, cellSize, radius, intensity, shrink, color])
}
