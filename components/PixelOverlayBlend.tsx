'use client'

import { useCallback, useRef } from 'react'
import { usePixelTrail } from '@/lib/usePixelTrail'

type Props = {
  cellSize?: number
  radius?: number
  intensity?: number
  /** 'multiply' (assombrit) | 'screen' (éclaircit) | 'overlay' (contraste) */
  blendMode?: 'multiply' | 'screen' | 'overlay'
  /** 0..1 quantité de teinte appliquée dans les zones actives */
  strength?: number
  className?: string
}

/** Pixels sous le curseur, par-dessus le fond d'une section. */
export default function PixelOverlayBlend({
  cellSize = 28,
  radius = 220,
  intensity = 0.9,
  blendMode = 'multiply',
  strength = 0.35,
  className = '',
}: Props) {
  const areaRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rgb = blendMode === 'screen' ? '255,255,255' : '0,0,0'
  const color = useCallback((h: number) => `rgba(${rgb},${Math.min(1, 0.08 * Math.min(1, h * 8) + strength * h)})`, [rgb, strength])
  usePixelTrail(areaRef, canvasRef, { cellSize, radius, intensity, shrink: 0.35, color })

  return (
    <div ref={areaRef} aria-hidden="true" className={`pointer-events-none ${className}`} style={{ mixBlendMode: blendMode }}>
      <canvas ref={canvasRef} className="sticky top-0 block h-screen max-h-full w-full" />
    </div>
  )
}
