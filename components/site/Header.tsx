'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { nav, site } from '@/content/site'

/** En-tête fixe : transparent en haut de page, puis plein dès qu'on défile. */
export default function Header() {
  const pathname = usePathname() ?? '/'
  const [scrolled, setScrolled] = useState(false)
  // Ces pages s'ouvrent sur un fond marine.
  const dark = pathname === '/' || pathname.startsWith('/projets/')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${dark ? 'text-white' : 'text-ink'} ${scrolled ? (dark ? 'bg-ink' : 'bg-white') : ''}`}>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-cyan focus:px-4 focus:py-2 focus:text-ink">
        Aller au contenu
      </a>
      <div className={`wrap flex items-center justify-between gap-8 transition-[padding] duration-200 ${scrolled ? 'py-2 md:py-3' : 'py-4 md:py-7'}`}>
        <Link href="/" className="text-[19px] font-bold leading-[44px]">
          {site.name}
        </Link>
        <nav aria-label="Principal" className="hidden gap-9 text-base font-medium md:flex">
          {nav.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname.startsWith(l.href) ? 'page' : undefined} className="flex h-11 items-center">
              <span className={`px-link ${pathname.startsWith(l.href) ? 'is-on' : ''}`}>{l.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
