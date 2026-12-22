import Link from 'next/link'
import type { Formation } from '@/content/formations'

export default function FormationCard({ formation }: { formation: Formation }) {
  const { school, degree, period, location, details, description, link, tech } = formation

  return (
    <article className="border rounded-lg border-black shadow-sm bg-black overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none">
      <div className="p-4 md:p-5 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3 md:gap-4 items-start">
        {/* Colonne gauche : infos principales */}
        <div className="min-w-0">
          <h3 className="text-base md:text-lg font-semibold text-white">
            {degree} <span className="text-gray-400">· {school}</span>
          </h3>
          <p className="text-sm text-gray-200 mt-1">
            {period}{location ? ` · ${location}` : ''}
          </p>

          {description && (
            <p className="mt-2 md:mt-3 text-sm text-gray-200">
              {description}
            </p>
          )}

          {details?.length ? (
            <ul className="mt-2 md:mt-3 space-y-1 text-sm text-gray-200 list-disc list-outside pl-4">
              {details.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          ) : null}

          {link ? (
            <Link
              href={link}
              className="mt-3 md:mt-4 text-white inline-block text-sm underline underline-offset-4"
            >
              Voir le programme
            </Link>
          ) : null}
        </div>

        {/* Colonne droite : techs */}
        {tech?.length ? (
          <aside className="mt-3 md:mt-0 md:pl-6 md:border-l md:border-white/10 md:w-fit">
            <ul className="flex flex-wrap md:flex-col gap-2">
              {tech.map((t) => (
                <li key={t}>
                  <span className="block w-fit text-xs text-white px-2 py-0.5 rounded-full border border-white">
                    {t}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
      </div>
    </article>
  )
}
