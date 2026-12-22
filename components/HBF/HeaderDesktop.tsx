'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { clamp, easeOut, lerp, onScrollFrame, prefersReducedMotion } from '@/lib/motion'

const SMALL = 18  // taille du texte une fois l'en-tête réduit (px)
const EDGE = 16   // distance aux bords une fois réduit (px)

/**
 * Le nom et « Portfolio » sont grands en haut de page, puis filent dans les coins au défilement.
 * On n'anime que `transform` : la page ne se recalcule pas et ne bouge pas pendant l'animation.
 * `mix-blend-difference` : noir sur blanc, blanc sur noir, au pixel près, sans calcul de position.
 */
export function HeaderDesktop({ isHome }: { isHome: boolean }) {
  const headerRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLAnchorElement>(null)
  const rightRef = useRef<HTMLAnchorElement>(null)
  const veilRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const header = headerRef.current
    const left = leftRef.current
    const right = rightRef.current
    if (!header || !left || !right) return

    const reduce = prefersReducedMotion()
    const distance = isHome ? 420 : 160
    let geo = { lx: 0, ly: 0, ls: 1, rx: 0, ry: 0, rs: 1 }
    let current = -1
    let raf = 0
    let last = 0

    const measure = () => {
      const fsL = parseFloat(getComputedStyle(left).fontSize)
      const fsR = parseFloat(getComputedStyle(right).fontSize)
      geo = {
        lx: EDGE - left.offsetLeft,
        ly: EDGE - left.offsetTop,
        ls: SMALL / fsL,
        rx: header.clientWidth - EDGE - (right.offsetLeft + right.offsetWidth),
        ry: EDGE - right.offsetTop,
        rs: SMALL / fsR,
      }
    }

    const paint = (p: number) => {
      const k = easeOut(p)
      left.style.transform = `translate3d(${geo.lx * k}px,${geo.ly * k}px,0) scale(${lerp(1, geo.ls, k)})`
      right.style.transform = `translate3d(${geo.rx * k}px,${geo.ry * k}px,0) scale(${lerp(1, geo.rs, k)})`
      if (veilRef.current) veilRef.current.style.opacity = String(clamp((p - 0.5) * 2))
    }

    // Léger retard sur le défilement, pour un mouvement souple, puis arrêt complet.
    const follow = (now: number) => {
      const target = clamp(window.scrollY / distance)
      const dt = Math.min(64, now - (last || now - 16))
      last = now
      current = reduce ? (target > 0 ? 1 : 0) : lerp(current, target, 1 - Math.exp(-dt / 90))
      if (Math.abs(target - current) < 0.0015) current = target
      paint(current)
      raf = current === target ? 0 : requestAnimationFrame(follow)
      if (!raf) last = 0
    }

    const refresh = () => {
      measure()
      current = clamp(window.scrollY / distance)
      paint(reduce ? (current > 0 ? 1 : 0) : current)
    }

    refresh()
    const stop = onScrollFrame(() => { if (!raf) raf = requestAnimationFrame(follow) })
    window.addEventListener('resize', refresh)
    document.fonts?.ready.then(refresh)
    return () => {
      stop()
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', refresh)
    }
  }, [isHome])

  const link = 'pointer-events-auto block whitespace-nowrap font-bold uppercase leading-none text-white will-change-transform'

  return (
    <>
    {/* Une fois réduit : le contenu qui passe dessous se floute, le nom reste lisible */}
    <div
      ref={veilRef}
      aria-hidden="true"
      className={`hidden md:block fixed inset-x-0 top-0 z-40 h-16 pointer-events-none opacity-0 backdrop-blur-md ${isHome ? '' : 'bg-white/85'} [mask-image:linear-gradient(#000_60%,transparent)] [-webkit-mask-image:linear-gradient(#000_60%,transparent)]`}
    />
    <header ref={headerRef} className="hidden md:block sticky top-0 z-50 pointer-events-none mix-blend-difference">
      <div
        className={
          isHome
            ? 'flex h-[var(--header-home)] items-center justify-center gap-8'
            : 'mx-auto flex h-20 max-w-6xl items-center justify-between px-4'
        }
      >
        <Link
          ref={leftRef}
          href="/"
          className={`${link} origin-top-left ${isHome ? 'text-[length:var(--title-home)] tracking-[0.027em]' : 'text-5xl lg:text-6xl tracking-wide'}`}
        >
          Guillaume EGU
        </Link>
        <Link
          ref={rightRef}
          href="/"
          tabIndex={-1}
          aria-hidden="true"
          className={`${link} origin-top-right ${isHome ? 'text-[length:var(--title-home)] tracking-[0.027em]' : 'text-3xl tracking-wide'}`}
        >
          Portfolio
        </Link>
      </div>
    </header>
    </>
  )
}
