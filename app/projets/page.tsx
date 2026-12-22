import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import projects from '@/content/projects'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Projets',
  description: 'Projets data et IA de Guillaume Egu : analyse exploratoire, prédiction, NLP et vision par ordinateur.',
}

export const dynamic = 'force-static'

export default function ProjetsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <header className="mb-10">
        <h1 className="text-black text-4xl md:text-6xl font-bold uppercase">Projets</h1>
        <p className="mt-3 text-neutral-600">Sélection de travaux récents.</p>
      </header>
      <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <li key={p.slug} className="group">
            <Reveal delay={(i % 3) * 80}>
              <Link href={`/projets/${p.slug}`} className="block">
                <div className="relative aspect-[4/3] overflow-hidden border border-neutral-200 bg-white transition-shadow duration-300 group-hover:shadow-xl">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className={`${p.cover ? 'object-cover' : 'object-contain p-6'} transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none`}
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <h2 className="text-black text-xl font-semibold">{p.title}</h2>
                  <span className="text-sm text-neutral-500">{p.year}</span>
                </div>
                <p className="text-sm text-neutral-600">{p.role}</p>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
