import AltParallaxRow from '@/components/AltParallaxRow'
import Reveal from '@/components/Reveal'
import Image from 'next/image'

const rows = [
  {
    side: 'image-right' as const,
    image: { src: '/images/portrait-1.jpg', alt: 'Guillaume Egu, portrait en noir et blanc' },
    title: 'Jeune diplômé en data',
    text: "Actuellement en poste chez CGI Business Consulting dans la practice Data & IA, j'accompagne les entreprises dans leur transformation data-driven.",
  },
  {
    side: 'image-left' as const,
    image: { src: '/images/portrait-2.jpeg', alt: 'Guillaume Egu aux platines, casque sur les oreilles' },
    title: 'Passionné de musique',
    text: "Je compose et expérimente avec le son. J’aime l’alliance entre la création d’émotions et la rigueur de la composition musicale.",
  },
  {
    side: 'image-right' as const,
    image: { src: '/images/portrait-3.jpeg', alt: 'Vallon de montagne traversé par un ruisseau, en randonnée' },
    title: 'Randonnée',
    text: "Préparation, endurance et sens de l’orientation : j’aime avancer pas à pas, profiter du terrain et atteindre des lieux difficiles d’accès.",
  },
  {
    side: 'image-left' as const,
    image: { src: '/images/portrait-4.jpeg', alt: 'Guillaume Egu sur la plage' },
    title: 'Créatif et développeur',
    text: "J’aime donner vie aux idées : sites web, applications, projets électroniques… Je suis curieux de tout ce qui touche à la tech.",
  },
]

export default function AlternatingShowcase() {
  return (
    <section className="mx-auto max-w-6xl px-4 md:px-8">
      {/* --- Version MOBILE : cartes empilées --- */}
      <div className="md:hidden space-y-6">
        {rows.map((r, i) => (
          <Reveal key={`m-${i}`}>
          <article
            className="rounded-2xl overflow-hidden bg-white/80 shadow-sm ring-1 ring-black/5 backdrop-blur-sm"
          >
            <div className="relative w-full aspect-[4/5]">
              <Image
                src={r.image.src}
                alt={r.image.alt}
                fill
                sizes="(max-width: 767px) 100vw, 1px"
                className="object-cover"
                priority={i === 0}
              />
            </div>

            <div className="p-4">
              <h2 className="text-lg font-semibold tracking-tight">{r.title}</h2>
              <p className="mt-2 text-base leading-relaxed text-black">
                {r.text}
              </p>
            </div>
          </article>
          </Reveal>
        ))}
      </div>

      {/* --- Version DESKTOP : rangées parallax --- */}
      <div className="hidden md:block">
        {rows.map((r, i) => (
          <AltParallaxRow
            key={`d-${i}`}
            side={r.side}
            image={r.image}
            title={r.title}
            text={r.text}
          />
        ))}
      </div>
    </section>
  )
}
