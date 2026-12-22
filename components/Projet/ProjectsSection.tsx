'use client'

import { useEffect, useRef, useState } from 'react'
import ProjectCard from '@/components/Projet/ProjectCard'
import type { Project } from '@/content/projects'
import { onVisibility, prefersReducedMotion } from '@/lib/motion'

type Props = { projects: Project[]; speed?: number } // px/s

/**
 * Défilé sans fin que l'on peut attraper. Une seule boucle gère tout :
 * - la position est un nombre à virgule, donc le mouvement est régulier sur tous les écrans (60 ou 120 Hz) ;
 * - au survol il ralentit puis s'arrête, au lieu de se figer ;
 * - quand on le lâche, il continue sur sa lancée ;
 * - il s'arrête complètement quand il n'est plus à l'écran.
 */
export default function ProjectsMarqueeDrag({ projects, speed = 40 }: Props) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [repeat, setRepeat] = useState(2)

  // Assez de copies pour couvrir l'écran, même très large.
  useEffect(() => {
    const fit = () => {
      const el = scrollerRef.current
      const first = trackRef.current?.children[0] as HTMLElement | undefined
      if (!el || !first) return
      const unit = first.offsetWidth * projects.length
      if (unit) setRepeat(Math.ceil(el.clientWidth / unit) + 1)
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [projects.length])

  useEffect(() => {
    const el = scrollerRef.current
    const track = trackRef.current
    if (!el || !track) return

    const cruise = prefersReducedMotion() ? 0 : speed
    const unit = () => (track.children[0] as HTMLElement).offsetWidth * projects.length
    const m = { pos: 0, v: cruise, goal: null as number | null, hover: false, focus: false }
    const drag = { id: -1, x: 0, y: 0, last: 0, t: 0, v: 0, active: false, moved: false }
    let raf = 0
    let last = 0
    let visible = false

    const wrap = (x: number, u: number) => ((x % u) + u) % u

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000)
      last = now
      if (drag.active) {
        // la position suit le doigt, voir onMove
      } else if (m.goal !== null) {
        m.pos += (m.goal - m.pos) * (1 - Math.exp(-dt * 9))
        m.v = 0
        if (Math.abs(m.goal - m.pos) < 0.5) m.goal = null
      } else {
        const target = m.hover || m.focus ? 0 : cruise
        m.v += (target - m.v) * (1 - Math.exp(-dt * 3.2))
        m.pos += m.v * dt
      }
      const u = unit()
      if (u && m.goal === null) m.pos = wrap(m.pos, u)
      track.style.transform = `translate3d(${-m.pos}px,0,0)`
      const resting = !drag.active && m.goal === null && Math.abs(m.v) < 0.5 && (m.hover || m.focus || !cruise)
      raf = visible && !resting ? requestAnimationFrame(tick) : 0
      if (!raf) last = 0
    }
    const wake = () => { if (!raf && visible) raf = requestAnimationFrame(tick) }

    const stopWatching = onVisibility(el, (v) => { visible = v; wake() }, '100px')

    const onEnter = (e: PointerEvent) => { if (e.pointerType === 'mouse') m.hover = true }
    const onLeave = () => { m.hover = false; wake() }

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      Object.assign(drag, { id: e.pointerId, x: e.clientX, y: e.clientY, last: e.clientX, t: performance.now(), v: 0, active: false, moved: false })
      m.goal = null
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== drag.id) return
      if (!drag.active) {
        if (Math.abs(e.clientX - drag.x) < 6) return
        drag.active = drag.moved = true
        drag.last = drag.x
        el.setPointerCapture(e.pointerId)
        el.style.cursor = 'grabbing'
        wake()
      }
      const now = performance.now()
      const dx = e.clientX - drag.last
      const dt = Math.max(1, now - drag.t) / 1000
      m.pos -= dx
      drag.v = drag.v * 0.7 + (-dx / dt) * 0.3
      drag.last = e.clientX
      drag.t = now
    }
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== drag.id) return
      drag.id = -1
      if (!drag.active) return
      drag.active = false
      el.style.cursor = ''
      // Élan, sauf si le doigt s'est arrêté avant de lâcher
      m.v = performance.now() - drag.t > 90 ? 0 : Math.max(-2500, Math.min(2500, drag.v))
      wake()
    }
    // Un glissement ne doit pas ouvrir la carte sur laquelle on relâche
    const onClick = (e: MouseEvent) => {
      if (!drag.moved) return
      e.preventDefault()
      e.stopPropagation()
      drag.moved = false
    }
    // Pavé tactile : balayage horizontal
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      m.goal = null
      m.v = 0
      m.pos += e.deltaX
      wake()
    }
    // Clavier : amène la carte sélectionnée à l'écran
    const onFocusIn = (e: FocusEvent) => {
      el.scrollLeft = 0
      const link = e.target as HTMLElement
      if (!link.matches(':focus-visible')) return
      const card = link.closest<HTMLElement>('[data-card]')
      if (!card) return
      m.focus = true
      const u = unit()
      const goal = card.offsetLeft - Math.max(0, (el.clientWidth - card.offsetWidth) / 2)
      m.goal = goal < 0 ? goal + u : goal
      wake()
    }
    const onFocusOut = () => { m.focus = false; wake() }

    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    el.addEventListener('click', onClick, true)
    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('focusin', onFocusIn)
    el.addEventListener('focusout', onFocusOut)
    return () => {
      stopWatching()
      cancelAnimationFrame(raf)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
      el.removeEventListener('click', onClick, true)
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('focusin', onFocusIn)
      el.removeEventListener('focusout', onFocusOut)
    }
  }, [speed, projects.length])

  return (
    <div
      ref={scrollerRef}
      className="edge-fade relative overflow-hidden select-none cursor-grab touch-pan-y"
      onDragStart={(e: React.DragEvent) => e.preventDefault()}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {Array.from({ length: repeat }, (_, r) =>
          projects.map((p) => (
            <div
              key={`${p.slug}-${r}`}
              data-card
              aria-hidden={r > 0 || undefined}
              className="shrink-0 w-[280px] md:w-[340px] lg:w-[380px]"
            >
              <ProjectCard project={p} clone={r > 0} />
            </div>
          ))
        )}
      </div>
    </div>
  )
}
