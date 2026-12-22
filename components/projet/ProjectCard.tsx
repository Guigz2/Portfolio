import Link from 'next/link'
import CountUp from '@/components/pixels/CountUp'
import type { FinishedProject } from '@/content/projects'
import Cover from './Cover'

/** Carte d'un projet : son dessin, son chiffre clé, son titre. « wide » place le chiffre à gauche du texte. */
export default function ProjectCard({ project, wide = false }: { project: FinishedProject; wide?: boolean }) {
  const { headline, metric, cover } = project.study
  const number = (
    <strong className={`block font-pixel font-semibold leading-[0.8] ${wide ? 'text-[64px] md:text-[72px]' : 'text-[60px]'}`}>
      <CountUp value={metric.value} decimals={metric.decimals} suffix={metric.suffix} />
    </strong>
  )
  return (
    <Link href={`/projets/${project.slug}`} className="card block">
      <Cover cover={cover} />
      <div className={wide ? 'flex flex-col gap-x-6 gap-y-3.5 pt-5 sm:flex-row' : 'flex flex-col gap-3.5 pt-5'}>
        {number}
        <div className="min-w-0">
          <h3 className="text-[21px] font-bold leading-tight tracking-[-0.01em]">
            <span className="px-link">{headline}</span>
          </h3>
          <p className="mt-1 text-soft">{metric.label}</p>
        </div>
      </div>
    </Link>
  )
}
