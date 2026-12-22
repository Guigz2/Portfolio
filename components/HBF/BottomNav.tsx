'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const LINKS = [
  { href: '/', label: 'Accueil' },
  { href: '/projets', label: 'Projets' },
  { href: '/a-propos', label: 'Portrait' },
  { href: '/contact', label: 'Contact' },
]

export default function BottomNav() {
  const pathname = usePathname() ?? '/'
  const active = LINKS.findIndex(({ href }) => pathname === href || (href !== '/' && pathname.startsWith(href)))
  const listRef = useRef<HTMLDivElement>(null)
  const [mark, setMark] = useState<{ left: number; width: number } | null>(null)

  // Les deux traits blancs glissent d'un onglet à l'autre.
  useEffect(() => {
    const measure = () => {
      const el = listRef.current?.querySelectorAll('a')[active]
      setMark(el ? { left: el.offsetLeft, width: el.offsetWidth } : null)
    }
    measure()
    document.fonts?.ready.then(measure)
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [active])

  return (
    <nav
      aria-label="Navigation principale"
      className="fixed left-0 right-0 z-50 flex justify-center pointer-events-none bottom-[max(1.25rem,env(safe-area-inset-bottom))]"
    >
      <div
        ref={listRef}
        className="pointer-events-auto relative flex items-center gap-0.5 sm:gap-1 rounded-full bg-black text-white px-3 sm:px-6 py-1 shadow-lg ring-1 ring-white/20"
      >
        {LINKS.map(({ href, label }, i) => (
          <Link
            key={href}
            href={href}
            aria-current={i === active ? 'page' : undefined}
            className={`px-[min(2.2vw,0.5rem)] sm:px-3 py-2.5 text-[clamp(11px,3.4vw,13px)] sm:text-sm md:text-base uppercase border-y-2 transition-colors focus-visible:outline-none focus-visible:border-white ${
              i === active && !mark ? 'border-current' : 'border-transparent hover:border-neutral-500'
            }`}
          >
            {label}
          </Link>
        ))}
        {mark && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 inset-y-1 border-y-2 border-white transition-[transform,width] duration-500 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none"
            style={{ width: mark.width, transform: `translateX(${mark.left}px)` }}
          />
        )}
      </div>
    </nav>
  )
}
