import Link from 'next/link'
import PixelPortrait from '@/components/pixels/PixelPortrait'
import { site } from '@/content/site'

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-white lg:max-h-[1000px] lg:min-h-[min(100svh,1000px)]">
      <PixelPortrait />
      {/* Sur téléphone, le texte commence sous le portrait : la marge suit la largeur de l'écran. */}
      <div className="wrap pointer-events-none relative w-full pb-32 pt-[min(100vw,620px)] md:pb-20 lg:pt-40">
        <div data-hero-text className="pointer-events-auto flex w-fit max-w-full flex-col gap-6 lg:gap-7">
          <h1 className="font-pixel text-[clamp(84px,12vw,176px)] font-semibold leading-[0.8]">
            <span className="type-in" style={{ animationDelay: '0.15s' }}>
              Consultant
            </span>
            <span className="type-in" style={{ animationDelay: '0.55s' }}>
              Data & IA
            </span>
          </h1>
          <p className="rise max-w-[30em] text-[17px] text-[#e4e7f7] md:text-xl md:leading-normal" style={{ animationDelay: '0.5s' }}>
            Au sein de CGI Business Consulting, j’aide les clients à mettre leurs données en ordre : gouvernance, processus et solutions data, du cadrage à
            l’industrialisation.
          </p>
          <div className="rise flex flex-wrap gap-3.5" style={{ animationDelay: '0.65s' }}>
            <Link href="/#projets" className="btn btn-cyan">
              Voir les projets
            </Link>
            <a href={site.cv} download className="btn btn-line">
              Télécharger le CV
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
