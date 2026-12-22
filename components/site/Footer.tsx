'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { site } from '@/content/site'
import PixelEdge from '@/components/pixels/PixelEdge'

function Links() {
  return (
    <div className="flex flex-wrap gap-x-7 font-semibold">
      {[
        ['LinkedIn', site.linkedin],
        ['GitHub', site.github],
      ].map(([label, href]) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="flex h-11 items-center">
          <span className="px-link is-on">{label}</span>
        </a>
      ))}
      <a href={site.cv} download className="flex h-11 items-center">
        <span className="px-link is-on">Télécharger le CV</span>
      </a>
    </div>
  )
}

export default function Footer() {
  const pathname = usePathname()
  // La page Contact porte déjà le grand titre et les liens.
  if (pathname === '/contact')
    return (
      <footer className="wrap pb-28 pt-6 text-[15px] text-soft md:pb-8">© {new Date().getFullYear()} {site.name}</footer>
    )
  return (
    <>
      {/* Les pixels montent par-dessus le bas de la section précédente. */}
      <div className="relative">
        <PixelEdge color="#00d4ff" />
      </div>
      <footer id="contact" className="on-cyan bg-cyan pb-28 pt-14 text-ink md:pb-9 md:pt-20">
        <div className="wrap flex flex-col gap-14">
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
            <h2 className="font-pixel text-[clamp(84px,13vw,190px)] font-semibold leading-[0.76]">
              <Link href="/contact">Discutons</Link>
            </h2>
            <div className="flex min-w-0 flex-col gap-3 pb-2">
              <a href={`mailto:${site.email}`} className="self-start break-all text-[clamp(20px,2.4vw,32px)] font-bold leading-tight">
                <span className="px-link is-on">{site.email}</span>
              </a>
              <Links />
            </div>
          </div>
          <p className="text-[15px]">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </footer>
    </>
  )
}
