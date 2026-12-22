import experiences from '@/content/experiencepro'
import formations from '@/content/formations'
import Reveal from '@/components/site/Reveal'

function Missions({ items }: { items: string[] }) {
  return (
    <details className="mt-3 text-[15px]">
      <summary className="inline-flex min-h-11 items-center font-semibold">Le détail</summary>
      <ul className="flex list-disc flex-col gap-1.5 pb-2 pl-5 text-soft">
        {items.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </details>
  )
}

export default function Parcours() {
  return (
    <section id="parcours" className="wrap -scroll-mt-10 flex flex-col gap-10 pt-28 md:pt-32">
      <h2 className="text-[clamp(40px,5vw,64px)] font-extrabold leading-none tracking-[-0.03em]">Parcours</h2>
      <div>
        {experiences.map((e) => (
          <Reveal key={e.slug}>
            <article className={`grid gap-x-8 gap-y-3 px-5 py-7 md:grid-cols-[170px_minmax(0,1fr)] md:px-8 md:py-8 lg:grid-cols-[190px_minmax(0,1fr)_minmax(0,1.6fr)] ${e.current ? 'bg-ink text-white' : 'row border-b border-line'}`}>
              <p className={`font-pixel text-[40px] font-medium leading-[0.9] ${e.current ? 'text-cyan' : ''}`}>{e.period}</p>
              <div>
                <h3 className="text-[21px] font-bold leading-tight">{e.role}</h3>
                <p className={`mt-1 ${e.current ? 'text-mist' : 'text-soft'}`}>{e.company}</p>
                {e.description ? <p className="text-soft">{e.description}</p> : null}
              </div>
              <div className="md:col-start-2 lg:col-start-3">
                <p>{e.summary}</p>
                {e.tech?.length ? <p className="mt-2 text-[15px] text-soft">{e.tech.join(', ')}</p> : null}
                {e.achievements?.length ? <Missions items={e.achievements} /> : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <h3 className="sr-only">Formations</h3>
      <div className="grid gap-x-8 gap-y-10 px-5 md:grid-cols-3 md:px-8">
        {[...formations].reverse().map((f, i) => (
          <Reveal key={f.slug} delay={i * 90}>
            <p className="font-pixel text-[32px] font-medium leading-none">{f.period.replace('-', ' à ')}</p>
            <h4 className="mt-2.5 text-[19px] font-bold leading-snug">{f.short}</h4>
            <p className="mt-1 text-soft">{f.summary}</p>
            {f.details?.length ? <Missions items={f.details} /> : null}
            {f.link ? (
              <a href={f.link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-[15px] font-semibold">
                <span className="px-link is-on">Voir l’école</span>
              </a>
            ) : null}
          </Reveal>
        ))}
      </div>
    </section>
  )
}
