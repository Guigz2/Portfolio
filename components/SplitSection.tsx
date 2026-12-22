import type { ReactNode } from 'react'
import Reveal from '@/components/Reveal'

type Props = {
  id: string
  title: string
  /** Colonne du titre sur grand écran */
  side: 'left' | 'right'
  children: ReactNode
}

/**
 * Titre d'un côté, cartes de l'autre. Sur grand écran, le titre accompagne le défilement
 * jusqu'à la dernière carte (`position: sticky`, donc fluide et sans calcul).
 */
export default function SplitSection({ id, title, side, children }: Props) {
  const left = side === 'left'
  return (
    <section
      id={id}
      className="scroll-mt-16 px-6 md:px-12 lg:px-16 xl:px-20 py-12 grid gap-8 mt-8 grid-cols-1 lg:grid-cols-3"
    >
      <div className={left ? '' : 'lg:order-2'}>
        <div className="lg:sticky lg:top-28 px-2 lg:px-0 xl:px-4">
          <Reveal from={side}>
            <h2
              className={`text-black text-4xl md:text-5xl lg:text-[clamp(2rem,3.35vw,3rem)] font-bold uppercase leading-none ${
                left ? '' : 'lg:text-right'
              }`}
            >
              {title}
            </h2>
          </Reveal>
        </div>
      </div>
      <div className={`lg:col-span-2 grid gap-8 lg:mt-8 grid-cols-1 ${left ? '' : 'lg:order-1'}`}>{children}</div>
    </section>
  )
}
