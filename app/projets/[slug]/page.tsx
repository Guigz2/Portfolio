import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import projects, { finished, type Metric, type Project } from '@/content/projects'
import NotebookEmbed from '@/components/NotebookEmbed'
import CountUp from '@/components/pixels/CountUp'
import PixelChart from '@/components/pixels/PixelChart'
import Cover from '@/components/projet/Cover'
import Reveal from '@/components/site/Reveal'
import UploadAndDetect from '@/components/Vision/UploadAndDetect'

export const dynamic = 'force-static'

type Params = { params: Promise<{ slug: string }> }

const getProject = (slug: string): Project | undefined => projects.find((p) => p.slug === slug)

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug)
  if (!project) return {}
  return { title: project.study?.headline ?? project.title, description: project.study?.lead ?? project.title }
}

const TONE: Record<NonNullable<Metric['tone']>, string> = { cyan: 'text-cyan', rose: 'text-rose', plain: 'text-[#a9b1ee]' }
const H2 = 'text-[clamp(30px,3vw,40px)] font-extrabold leading-[1.05] tracking-[-0.03em]'

export default async function ProjectDetail({ params }: Params) {
  const project = getProject((await params).slug)
  if (!project) return notFound()
  const { study } = project

  if (!study)
    return (
      <article>
        <header className="bg-ink pb-16 pt-32 text-white md:pt-44">
          <div className="wrap flex flex-col gap-6">
            <h1 className="max-w-[14em] text-[clamp(42px,5.6vw,80px)] font-extrabold leading-[0.98] tracking-[-0.035em]">{project.title}</h1>
            <p className="text-xl text-[#e4e7f7]">{project.role}. Projet en cours, les résultats arrivent bientôt.</p>
          </div>
        </header>
        <div className="wrap py-16">
          <Image src={project.image} alt="" width={1000} height={750} className="h-auto w-full max-w-3xl" />
        </div>
      </article>
    )

  const next = finished[(finished.findIndex((p) => p.slug === project.slug) + 1) % finished.length]

  return (
    <article>
      <header className="bg-ink pb-16 pt-28 text-white md:pb-20 md:pt-40">
        <div className="wrap flex flex-col gap-11">
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.4fr_1fr]">
            <h1 className="text-[clamp(42px,5.6vw,80px)] font-extrabold leading-[0.98] tracking-[-0.035em]">{study.headline}</h1>
            <p className="text-xl text-[#e4e7f7]">{study.lead}</p>
          </div>
          <figure className="flex flex-col gap-4">
            {study.hero === 'test' ? (
              <>
                <PixelChart name="testTall" className="aspect-[30/37] sm:hidden" />
                <PixelChart name="test" className="hidden aspect-[74/15] sm:block" />
              </>
            ) : <Cover cover={study.cover} className="aspect-[3/2] md:aspect-[2.1/1]" />}
            <figcaption className="max-w-[46em] text-[15px] text-mist">{study.heroNote}</figcaption>
          </figure>
          <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-3">
            {study.figures.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end gap-2.5">
                <dt>{f.label}</dt>
                <dd className={`font-pixel text-[76px] font-semibold leading-[0.8] ${TONE[f.tone ?? 'plain']}`}>
                  <CountUp value={f.value} decimals={f.decimals} suffix={f.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {project.summary && (
        <section className="wrap grid gap-x-16 gap-y-6 pt-20 md:pt-24 lg:grid-cols-[1fr_2fr]">
          <h2 className={H2}>Le contexte</h2>
          <p className="max-w-[44em] text-[19px] leading-relaxed">{project.summary}</p>
        </section>
      )}

      <section className="wrap grid gap-x-16 gap-y-8 pt-20 md:pt-24 lg:grid-cols-[1fr_2fr]">
        <h2 className={H2}>La méthode</h2>
        <ol>
          {study.method.map((m) => (
            <li key={m.title} className="border-b border-line py-6 first:pt-0 last:border-0 last:pb-0">
              <Reveal>
                <h3 className="text-xl font-bold">{m.title}</h3>
                <p className="mt-1 text-soft">{m.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap flex flex-col gap-8 pt-20 md:pt-24">
        <h2 className={`${H2} max-w-[18em]`}>{study.result.title}</h2>
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[340px] border-separate border-spacing-0 text-[15px] md:text-lg">
            <thead>
              <tr>
                {study.result.columns.map((c, i) => (
                  <th key={c} scope="col" className={`border-b-2 border-ink px-2 pb-3 align-bottom sm:px-3 text-sm font-medium text-soft md:px-5 md:text-[15px] ${i ? 'text-right' : 'text-left'}`}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {study.result.rows.map((row, r) => {
                const best = r === study.result.best
                const cell = `px-2 py-4 sm:px-3 md:px-5 md:py-[18px] ${best ? 'bg-cyan font-bold' : 'border-b border-line'}`
                return (
                  <tr key={row[0]}>
                    <th scope="row" className={`${cell} text-left ${best ? '' : 'font-medium'}`}>
                      {row[0]}
                    </th>
                    {row.slice(1).map((v, i) => (
                      <td key={i} className={`${cell} whitespace-nowrap text-right`}>
                        {v}
                      </td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {study.result.note && <p className="max-w-[44em] text-soft">{study.result.note}</p>}
      </section>

      {project.slug === 'projet-vision' && <UploadAndDetect />}

      <section className="wrap flex flex-col gap-8 pt-20 md:pt-24">
        <h2 className={H2}>Aller plus loin</h2>
        {project.notebookHtml && <NotebookEmbed src={project.notebookHtml} title={`${project.title}, notebook`} sizeMb={project.notebookMb} />}
        <div className="flex flex-wrap items-center gap-x-7 gap-y-1">
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="flex h-11 items-center font-bold">
              <span className="px-link is-on">Code source sur GitHub</span>
            </a>
          )}
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer" className="flex h-11 items-center font-bold">
              <span className="px-link is-on">Voir le site</span>
            </a>
          )}
          {project.tags?.length ? <span className="text-soft">{project.tags.join(', ')}</span> : null}
        </div>
      </section>

      <Link href={`/projets/${next.slug}`} className="card mt-24 block bg-ink pb-24 pt-14 text-white md:mt-28 md:pb-36 md:pt-16">
        <span className="wrap grid items-center gap-x-12 gap-y-8 md:grid-cols-2">
          <span className="flex flex-col gap-3.5">
            <span className="text-mist">Projet suivant</span>
            <span className="text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.05] tracking-[-0.03em]">
              <span className="px-link">{next.study.headline}</span>
            </span>
          </span>
          <Cover cover={next.study.cover} className="aspect-[3/2] md:aspect-[2/1]" />
        </span>
      </Link>
    </article>
  )
}
