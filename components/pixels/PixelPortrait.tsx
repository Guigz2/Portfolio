'use client'

import { useEffect, useRef } from 'react'
import { CYAN, MINT, NAVY, ROSE, clamp, easeOut, fitCanvas, prefersReducedMotion, seeded } from '@/lib/pixels'

const SRC = '/images/hero-photo.jpg'
const RATIO = 1800 / 1199
const INTRO_MS = 700

type Cell = {
  x: number
  y: number
  color: string
  /** Pixel de la photo nette (sinon : pixel libre, à gauche ou en bas). */
  solid: boolean
  alpha: number
  fromX: number
  fromY: number
  delay: number
  phase: number
  /** Pixel libre qui revient sans cesse se ranger près du portrait. */
  travel: number
  heat: number
  landed: boolean
}

/** Place la photo et la zone où elle se défait : vers la gauche sur grand écran, vers le bas sur téléphone. */
function layout(W: number, H: number) {
  if (W >= 1024) {
    const dh = Math.max(H * 0.975, W * 0.41)
    const dw = dh * RATIO
    const dx = W * 0.72 - dw * 0.545
    return { dx, dy: H * 0.1, dw, dh, axis: 'x' as const, raw: dx + dw * 0.055, sharp: dx + dw * 0.455 }
  }
  const S = Math.min(W * 0.87, 540)
  const dw = S * 1.692
  const dy = 20
  return { dx: W * (W > 620 ? 0.68 : 0.64) - dw * 0.545, dy, dw, dh: dw / RATIO, axis: 'y' as const, raw: dy + S * 1.085, sharp: dy + S * 0.684 }
}

/**
 * Le portrait se range à partir d'un nuage de pixels, comme des données qu'on met en ordre.
 * La souris (ou un appui) disperse les pixels, qui reviennent à leur place.
 */
export default function PixelPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas?.parentElement
    if (!canvas || !host) return

    const reduced = prefersReducedMotion()
    const photo = new Image()
    const sharp = document.createElement('canvas')
    const settled = document.createElement('canvas')
    let ctx: CanvasRenderingContext2D | null = null
    let sctx: CanvasRenderingContext2D | null = null
    let cells: Cell[] = []
    let W = 0
    let H = 0
    let c = 18
    let raf = 0
    let start = 0
    let introDone = reduced
    let visible = true
    let alive = true
    const pointer = { x: -9999, y: -9999 }
    let wave: { x: number; y: number; t: number } | null = null

    const land = (cell: Cell) => {
      cell.landed = true
      if (!sctx) return
      const dpr = sharp.width / W
      sctx.drawImage(sharp, cell.x * dpr, cell.y * dpr, c * dpr, c * dpr, cell.x, cell.y, c, c)
    }

    const build = () => {
      W = host.clientWidth
      H = host.clientHeight
      if (!W || !H || !photo.naturalWidth) return
      c = Math.round(clamp(W / 80, 13, 20))
      const L = layout(W, H)
      ctx = fitCanvas(canvas, W, H)
      const pctx = fitCanvas(sharp, W, H)
      sctx = fitCanvas(settled, W, H)
      if (!ctx || !pctx || !sctx) return
      pctx.fillStyle = NAVY
      pctx.fillRect(0, 0, W, H)
      pctx.imageSmoothingQuality = 'high'
      pctx.drawImage(photo, L.dx, L.dy, L.dw, L.dh)
      sctx.fillStyle = NAVY
      sctx.fillRect(0, 0, W, H)

      const nx = Math.ceil(W / c)
      const ny = Math.ceil(H / c)
      const small = document.createElement('canvas')
      small.width = nx
      small.height = ny
      const mctx = small.getContext('2d', { willReadFrequently: true })
      if (!mctx) return
      mctx.imageSmoothingQuality = 'high'
      mctx.drawImage(sharp, 0, 0, sharp.width, sharp.height, 0, 0, W / c, H / c)
      const px = mctx.getImageData(0, 0, nx, ny).data

      // Zone de texte : on y laisse le fond libre pour que le titre reste lisible.
      const box = host.querySelector('[data-hero-text]')?.getBoundingClientRect()
      const at = host.getBoundingClientRect()
      const text = box ? { top: box.top - at.top - 20, bottom: box.bottom - at.top + 20, right: box.right - at.left } : null

      const rnd = seeded(4)
      cells = []
      for (let j = 0; j < ny; j++) {
        for (let i = 0; i < nx; i++) {
          const x = i * c
          const y = j * c
          const k = (j * nx + i) * 4
          const lum = (px[k] - 18) / 237
          const u = L.axis === 'x' ? x + c / 2 : y + c / 2
          const t = (u - L.raw) / (L.sharp - L.raw)
          const r = rnd()
          if (text && y > text.top && y < text.bottom) {
            const free = L.axis === 'y' ? (t >= 1 ? 1 : 0) : clamp((x - (text.right - 20)) / 180)
            if (rnd() > free) continue
          }
          const solid = t >= 1 || (t > 0 && r <= Math.pow(t, 1.1))
          const base = { fromX: rnd() * W * 0.95, fromY: rnd() * H, phase: rnd() * Math.PI * 2, heat: 0, landed: false, alpha: 1, travel: 0 }
          if (solid) {
            const cell: Cell = { ...base, x, y, solid, color: `rgb(${px[k]},${px[k + 1]},${px[k + 2]})`, delay: 60 + rnd() * 520 + clamp(1 - t) * 260 }
            cells.push(cell)
            // Le fond sombre de la photo n'a pas besoin de voyager.
            if (reduced || introDone || lum < 0.05) land(cell)
            continue
          }
          const near = clamp(t)
          const isPhoto = lum > 0.05 && rnd() < (0.12 + 1.05 * near) * 0.95
          if (!isPhoto && rnd() > 0.024 + 0.03 * near) continue
          const q = rnd()
          const color = isPhoto && q < 0.09 ? CYAN : isPhoto && q < 0.125 ? ROSE : isPhoto && q < 0.15 ? MINT : isPhoto ? `rgb(${px[k]},${px[k + 1]},${px[k + 2]})` : '#ffffff'
          const shift = L.axis === 'x' && rnd() > near ? Math.floor(Math.pow(1 - near, 2) * -Math.log(1 - rnd()) * 5) : 0
          cells.push({
            ...base,
            x: x - shift * c,
            y,
            solid,
            color,
            alpha: isPhoto ? 1 : [0.1, 0.16, 0.24][Math.floor(rnd() * 3)],
            delay: rnd() * 620,
            travel: rnd() < 0.14 ? 4000 + rnd() * 6000 : 0,
          })
        }
      }
    }

    const draw = (now: number) => {
      if (!ctx) return
      if (!start) start = now
      const t = now - start
      ctx.globalAlpha = 1
      ctx.drawImage(settled, 0, 0, W, H)

      // Souris et onde d'un appui : les pixels touchés chauffent, puis reviennent.
      const R = Math.max(80, W * 0.065)
      const ring = wave ? (now - wave.t) * 0.75 : 0
      if (wave && ring > Math.max(W, H)) wave = null
      const hot: Cell[] = []
      let moving = false

      for (const cell of cells) {
        if (cell.solid) {
          if (!cell.landed) {
            const p = (t - cell.delay) / INTRO_MS
            if (p >= 1) {
              land(cell)
              // Le fond de cette image est déjà peint : on y pose aussi le morceau de photo, bien opaque.
              const dpr = sharp.width / W
              ctx.globalAlpha = 1
              ctx.drawImage(sharp, cell.x * dpr, cell.y * dpr, c * dpr, c * dpr, cell.x, cell.y, c, c)
              continue
            }
            moving = true
            const e = easeOut(p)
            ctx.globalAlpha = 0.25 + 0.75 * e
            ctx.fillStyle = cell.color
            ctx.fillRect(cell.fromX + (cell.x - cell.fromX) * e + 1, cell.fromY + (cell.y - cell.fromY) * e + 1, c - 2, c - 2)
            continue
          }
          let target = 0
          const d = Math.hypot(cell.x + c / 2 - pointer.x, cell.y + c / 2 - pointer.y)
          if (d < R) target = 1 - d / R
          if (wave) {
            const w = Math.abs(Math.hypot(cell.x - wave.x, cell.y - wave.y) - ring)
            if (w < 46) target = Math.max(target, (1 - w / 46) * clamp(1.2 - ring / 700))
          }
          cell.heat = Math.max(target, cell.heat * 0.9)
          if (cell.heat > 0.03) hot.push(cell)
          else cell.heat = 0
          continue
        }

        // Pixels libres : ils scintillent, et quelques-uns viennent sans cesse se ranger.
        let { x, y } = cell
        let a = cell.alpha
        if (!reduced) {
          const p = introDone ? 1 : easeOut((t - cell.delay) / INTRO_MS)
          x = cell.fromX + (x - cell.fromX) * p
          y = cell.fromY + (y - cell.fromY) * p
          a *= 0.25 + 0.75 * p
          if (p >= 1) {
            if (cell.travel) {
              const k = ((now + cell.phase * 1000) % cell.travel) / cell.travel
              const go = easeOut(k / 0.35)
              x -= (1 - go) * (80 + cell.phase * 45)
              a *= k < 0.35 ? go : k > 0.88 ? (1 - k) / 0.12 : 1
            } else {
              a *= 0.78 + 0.22 * Math.sign(Math.sin(now / 900 + cell.phase * 7))
            }
          } else moving = true
        }
        ctx.globalAlpha = a
        ctx.fillStyle = cell.color
        ctx.fillRect(Math.round(x) + 1, Math.round(y) + 1, c - 2, c - 2)
      }

      ctx.globalAlpha = 1
      ctx.fillStyle = NAVY
      for (const cell of hot) ctx.fillRect(cell.x, cell.y, c, c)
      for (const cell of hot) {
        const ox = wave && pointer.x < 0 ? wave.x : pointer.x
        const oy = wave && pointer.x < 0 ? wave.y : pointer.y
        const angle = Math.atan2(cell.y - oy, cell.x - ox)
        const push = cell.heat * 30
        const size = (c - 2) * (1 - cell.heat * 0.35)
        ctx.fillStyle = cell.heat > 0.55 && cell.phase < 0.55 ? CYAN : cell.color
        ctx.fillRect(cell.x + Math.cos(angle) * push + (c - size) / 2, cell.y + Math.sin(angle) * push + (c - size) / 2, size, size)
      }

      if (!moving && t > INTRO_MS) introDone = true
    }

    const loop = (now: number) => {
      raf = 0
      if (!alive || !visible || document.hidden) return
      draw(now)
      if (!reduced) raf = requestAnimationFrame(loop)
    }
    const wake = () => {
      if (!raf && alive) raf = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = canvas.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
    }
    const onLeave = () => {
      pointer.x = pointer.y = -9999
    }
    const onDown = (e: PointerEvent) => {
      if (reduced || (e.target as Element).closest('a,button')) return
      const r = canvas.getBoundingClientRect()
      wave = { x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() }
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) wake()
    })
    let timer = 0
    const ro = new ResizeObserver(() => {
      // La barre d'adresse des téléphones change la hauteur en continu : on ne redessine que si la largeur bouge.
      if (host.clientWidth === W && Math.abs(host.clientHeight - H) < 120) return
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        if (W) introDone = true
        build()
        wake()
      }, W ? 120 : 0)
    })

    photo.onload = async () => {
      // Le titre se mesure avec sa vraie police.
      await document.fonts?.ready
      if (!alive) return
      ro.observe(host)
      io.observe(host)
      if (!reduced) {
        host.addEventListener('pointermove', onMove)
        host.addEventListener('pointerleave', onLeave)
        host.addEventListener('pointerdown', onDown)
      }
      document.addEventListener('visibilitychange', wake)
    }
    photo.src = SRC

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      window.clearTimeout(timer)
      ro.disconnect()
      io.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      host.removeEventListener('pointerdown', onDown)
      document.removeEventListener('visibilitychange', wake)
    }
  }, [])

  return <canvas ref={canvasRef} role="img" aria-label="Portrait de Guillaume, qui se forme à partir de pixels épars" className="absolute inset-0 h-full w-full" />
}
