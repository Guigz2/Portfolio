import Link from 'next/link'
import PixelImage from '@/components/pixels/PixelImage'

export default function Ailleurs() {
  return (
    <section className="wrap grid items-end gap-8 pb-28 pt-28 sm:grid-cols-2 md:pb-44 md:pt-36 lg:grid-cols-3">
      <div className="flex flex-col gap-5 self-center sm:col-span-2 lg:col-span-1">
        <h2 className="text-[clamp(40px,5vw,64px)] font-extrabold leading-none tracking-[-0.03em]">Et quand je ferme le notebook</h2>
        <p className="text-[19px] text-soft">Je compose, je mixe, je randonne et je bricole des sites, des applis et des projets électroniques.</p>
        <Link href="/a-propos" className="flex h-11 items-center self-start font-bold">
          <span className="px-link is-on">Voir mon portrait</span>
        </Link>
      </div>
      <PixelImage src="/images/portrait-2.jpeg" alt="Guillaume aux platines, casque sur les oreilles" sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="aspect-[3/4]" />
      <PixelImage src="/images/portrait-3.jpeg" alt="Vallée de landes traversée par un torrent" sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="aspect-[3/4] sm:mb-[72px]" />
    </section>
  )
}
