import Link from 'next/link'
import Image from 'next/image'
import type { Project } from '@/content/projects'

type Props = {
  project: Project
  /** Copie servant à boucler le défilé : ignorée au clavier */
  clone?: boolean
}

export default function ProjectCard({ project, clone = false }: Props) {
  return (
    <Link
      href={`/projets/${project.slug}`}
      tabIndex={clone ? -1 : undefined}
      draggable={false}
      className="group flex h-full flex-col border border-black bg-black focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-white">
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 340px, 280px"
          draggable={false}
          className="object-contain transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none"
        />
      </div>
      <div className="flex-1 p-4 text-white">
        <h3 className="text-xl font-bold">{project.title}</h3>
        <p className="mt-1 text-sm text-gray-400">{project.role}</p>
      </div>
    </Link>
  )
}
