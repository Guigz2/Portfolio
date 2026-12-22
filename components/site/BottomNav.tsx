'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const items = [
  { href: '/', label: 'Accueil' },
  { href: '/projets', label: 'Projets' },
  { href: '/a-propos', label: 'Portrait' },
  { href: '/contact', label: 'Contact' },
]

/** Navigation au pouce, sur téléphone uniquement. */
export default function BottomNav() {
  const pathname = usePathname() ?? '/'
  return (
    <nav aria-label="Principal" className="fixed inset-x-4 z-50 flex border-2 border-ink bg-white text-[15px] font-semibold text-ink md:hidden" style={{ bottom: 'max(16px, env(safe-area-inset-bottom))' }}>
      {items.map((l) => {
        const active = l.href === '/' ? pathname === '/' : pathname.startsWith(l.href)
        return (
          <Link key={l.href} href={l.href} aria-current={active ? 'page' : undefined} className={`flex-1 text-center leading-[50px] ${active ? 'bg-cyan' : ''}`}>
            {l.label}
          </Link>
        )
      })}
    </nav>
  )
}
