import type { Metadata } from 'next'
import ProjectGrid from '@/components/projet/ProjectGrid'

export const metadata: Metadata = {
  title: 'Projets',
  description: 'Projets data et IA de Guillaume EGU : prévision, détection d’objets, NLP, classification et analyse exploratoire.',
}

export default function ProjetsPage() {
  return (
    <div className="wrap flex flex-col gap-12 pb-28 pt-32 md:pb-44 md:pt-44">
      <header className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
        <h1 className="text-[clamp(48px,6.6vw,96px)] font-extrabold leading-[0.96] tracking-[-0.04em]">Projets</h1>
        <p className="max-w-[27em] text-[19px] text-soft">Cinq projets terminés, avec leurs résultats, leur code et leur notebook complet. Les images sont tracées à partir de leurs données.</p>
      </header>
      <ProjectGrid />
    </div>
  )
}
