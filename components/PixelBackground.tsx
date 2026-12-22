'use client'

import { useRef } from 'react'
import { usePixelTrail } from '@/lib/usePixelTrail'

type Props = {
  cellSize?: number // taille d’une cellule (px)
  radius?: number   // rayon d’influence de la souris (px)
  intensity?: number // 0..1, force de l’effet
  className?: string
}

// Gris très clair, un peu plus sombre avec la chaleur
const grey = (h: number) => {
  const c = Math.round(255 - Math.min(1, h * 6) * 5 - h * 25)
  return `rgb(${c},${c},${c})`
}

/** Pixels gris sous le curseur, derrière toute la page. */
export default function PixelBackground({ cellSize = 28, radius = 220, intensity = 0.9, className = '' }: Props) {
  const areaRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  usePixelTrail(areaRef, canvasRef, { cellSize, radius, intensity, shrink: 0.3, color: grey })

  return (
    <div ref={areaRef} aria-hidden="true" className={`fixed inset-0 -z-10 pointer-events-none ${className}`}>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}
