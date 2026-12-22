'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { onScrollFrame } from '@/lib/motion'

export function HeaderMobile() {
  const headerRef = useRef<HTMLElement>(null)
  const [onHero, setOnHero] = useState(false)

  // Sombre seulement quand la vidéo d'accueil passe réellement dessous.
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>('[data-hero]')
    const header = headerRef.current
    if (!hero || !header) return
    return onScrollFrame(() => {
      const h = header.offsetHeight
      const { top, bottom } = hero.getBoundingClientRect()
      setOnHero(top < h * 0.5 && bottom > h * 0.5)
    })
  }, [])

  const color = `transition-colors duration-300 ${onHero ? 'text-white' : 'text-black'}`

  return (
    <header
      ref={headerRef}
      className={`md:hidden sticky top-0 z-50 border-b backdrop-blur transition-colors duration-300 ${
        onHero ? 'bg-black/50 border-transparent' : 'bg-white/85 border-black/10'
      }`}
    >
      <div className="mx-auto max-w-screen-xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className={`text-base leading-none font-bold uppercase tracking-wide ${color}`}>
          Guillaume EGU
        </Link>
        <Link href="/" tabIndex={-1} aria-hidden="true" className={`text-sm leading-none font-semibold uppercase tracking-wide ${color}`}>
          Portfolio
        </Link>
      </div>
    </header>
  )
}
