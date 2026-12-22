import { finished, inProgress } from '@/content/projects'
import Reveal from '@/components/site/Reveal'
import ProjectCard from './ProjectCard'

export default function ProjectGrid() {
  return (
    <div className="flex flex-col gap-14">
      <div className="grid gap-x-8 gap-y-14 lg:grid-cols-2">
        {finished.slice(0, 2).map((p, i) => (
          <Reveal key={p.slug} delay={i * 90}>
            <ProjectCard project={p} wide />
          </Reveal>
        ))}
      </div>
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-3">
        {finished.slice(2).map((p, i) => (
          <Reveal key={p.slug} delay={i * 90}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
      {inProgress.length > 0 && (
        <p className="border-t-2 border-ink pt-5">
          <strong>En cours :</strong> {inProgress.map((p) => p.title.charAt(0).toLowerCase() + p.title.slice(1)).join(' et ')}.
        </p>
      )}
    </div>
  )
}
