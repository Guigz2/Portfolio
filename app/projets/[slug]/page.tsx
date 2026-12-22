import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import projects, { Project } from '@/content/projects'
import NotebookEmbed from '@/components/NotebookEmbed'
import UploadAndDetect from '@/components/Vision/UploadAndDetect'

export const dynamic = 'force-static'

function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = getProject((await params).slug)
  if (!project) return {}
  const wip = project.tags?.includes('WIP')
  return { title: project.title, description: wip ? `${project.title} : projet en cours.` : project.summary?.slice(0, 155) }
}

export default async function ProjectDetail({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const resolvedParams = await params
  const project = getProject(resolvedParams.slug)
  if (!project) return notFound()

  return (
    <article className="mx-auto max-w-5xl px-4 py-16">
      <header className="mb-8">
        <h1 className="text-3xl md:text-5xl font-bold uppercase">{project.title}</h1>
        <p className="mt-2 text-neutral-600">{project.role}{project.client ? ` · ${project.client}` : ''}</p>
      </header>

      <div className="relative aspect-[16/9] w-full border border-neutral-200 bg-white">
        <Image
          src={project.image}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 992px, 100vw"
          className={project.cover ? 'object-cover' : 'object-contain p-6 md:p-12'}
        />
      </div>

      {project.summary && (
        <section className="mt-8 max-w-3xl">
          <h2 className="text-2xl font-semibold">Contexte &amp; Objectifs</h2>
          <p className="mt-3 leading-relaxed text-neutral-800">{project.summary}</p>
        </section>
      )}

      {project.tags && project.tags.length > 0 && (
        <section className="mt-6">
          <h2 className="text-sm uppercase tracking-wide text-neutral-500">Stack / Tags</h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <li key={t} className="border px-2 py-1 text-sm border-neutral-300">{t}</li>
            ))}
          </ul>
        </section>
      )}

      {project.notebookHtml && (
        <section className="mt-10">
          <h2 className="text-sm uppercase tracking-wide text-neutral-500 mb-3">
            Notebook / Analyse
          </h2>
          <NotebookEmbed
            src={project.notebookHtml}
            title={`${project.title} – Notebook`}
            initialVh={80}
            heavyMb={project.notebookMb}
          />
        </section>
      )}

      {project.slug === 'projet-vision' && (
        <UploadAndDetect />
      )}

      {project.gallery && project.gallery.length > 0 && (
        <section className="mt-10 grid gap-6 md:grid-cols-2">
          {project.gallery.map((src, i) => (
            <div key={i} className="relative aspect-[4/3] border border-neutral-200 overflow-hidden">
              <Image src={src} alt={`${project.title} visuel ${i + 1}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          ))}
        </section>
      )}

      <footer className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
        <Link href="/projets" className="underline underline-offset-4">Tous les projets</Link>
        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer" className="underline underline-offset-4">Voir le site</a>
        )}
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noreferrer" className="underline underline-offset-4">Code source</a>
        )}
      </footer>
    </article>
  )
}
