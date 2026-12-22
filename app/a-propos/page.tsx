import type { Metadata } from 'next'
import Link from 'next/link'
import PixelClock from '@/components/pixels/PixelClock'
import PixelImage from '@/components/pixels/PixelImage'
import { site } from '@/content/site'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'Portrait',
  description: 'Consultant Data & IA le jour, musique, randonnée et bricolage numérique le reste du temps.',
}

function Photo({ src, alt, position, className, title, text }: { src: string; alt: string; position?: string; className: string; title: string; text: string }) {
  return (
    <figure>
      <PixelImage src={src} alt={alt} position={position} sizes="(min-width: 768px) 50vw, 100vw" className={className} />
      <figcaption className="pt-3.5">
        <strong>{title}.</strong> {text}
      </figcaption>
    </figure>
  )
}

export default function AProposPage() {
  return (
    <>
      <div className="wrap grid gap-x-8 gap-y-14 pb-20 pt-32 md:grid-cols-12 md:pb-28 md:pt-40">
        <header className="flex flex-col justify-end gap-6 md:col-span-7 md:pb-14">
          <h1 className="text-[clamp(38px,5.3vw,76px)] font-extrabold leading-none tracking-[-0.04em]">
            La data le jour,
            <br />
            les platines le soir
          </h1>
          <p className="max-w-[30em] text-xl text-soft">
            Ingénieur de formation, consultant Data & IA chez CGI Business Consulting. J’aime l’alliance entre l’émotion et la rigueur, en musique comme dans les
            données.
          </p>
        </header>
        <div className="md:col-span-5">
          <Photo src="/images/portrait-2.jpeg" alt="Guillaume aux platines, casque sur les oreilles" className="aspect-[4/5]" title="Musique" text="Je compose et j’expérimente avec le son." />
        </div>
        <div className="md:col-span-6">
          <Photo
            src="/images/portrait-3.jpeg"
            alt="Vallée de landes traversée par un torrent"
            position="50% 80%"
            className="aspect-square"
            title="Randonnée"
            text="Avancer pas à pas, profiter du terrain et atteindre des lieux difficiles d’accès."
          />
        </div>
        <div className="md:col-span-5 md:col-start-8 md:mt-24">
          <Photo
            src="/images/portrait-4.jpeg"
            alt="Guillaume souriant sur la plage"
            position="50% 100%"
            className="aspect-[4/5]"
            title="Bricole en tout genre"
            text="Sites web, applications, projets électroniques : j’aime donner vie aux idées."
          />
        </div>
      </div>
      <section aria-label="Me joindre" className="bg-ink pb-28 pt-16 text-white md:pb-44 md:pt-24">
        <div className="wrap flex flex-wrap items-end justify-between gap-x-16 gap-y-10">
          <PixelClock />
          <div className="flex w-full flex-wrap gap-3.5">
            <Link href="/contact" className="btn btn-cyan">
              M’écrire
            </Link>
            <a href={site.cv} download className="btn btn-line">
              Télécharger le CV
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
