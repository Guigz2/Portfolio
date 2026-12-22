'use client'

import { usePathname } from 'next/navigation'
import { HeaderDesktop } from './HeaderDesktop'
import { HeaderMobile } from './HeaderMobile'

/** Les deux en-têtes sont rendus, et c'est le CSS qui choisit : pas de bascule visible au chargement. */
export default function Header() {
  const pathname = usePathname() ?? '/'
  return (
    <>
      <HeaderMobile key={`m-${pathname}`} />
      <HeaderDesktop key={pathname} isHome={pathname === '/'} />
    </>
  )
}
