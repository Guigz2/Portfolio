import Link from 'next/link'
import Hero from '@/components/Hero'
import projects from '@/content/projects'
import FormationsSection from '@/components/Formation/FormationsSection'
import ExperiencesSection from '@/components/Experience/ExperiencesSection'
import ProjectsSection from '@/components/Projet/ProjectsSection'
import PixelOverlayBlend from '@/components/PixelOverlayBlend'
import SplashScreen from '@/components/SplashScreen'
import Reveal from '@/components/Reveal'

const button =
  'inline-block bg-black text-white px-6 py-3 rounded-md transition-[background-color,transform] duration-200 hover:bg-neutral-800 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transform-none'

export default function Home() {
  return (
    <>
      <SplashScreen minDuration={700} />

      <div data-hero>
        <Hero />
      </div>

      <div className="relative w-full pt-8 md:pt-16 pb-0 bg-pastel">
        {/* Pixels sous le curseur */}
        <PixelOverlayBlend
          className="hidden sm:block absolute inset-0 z-0"
          cellSize={25}
          radius={30}
          intensity={0.9}
          blendMode="multiply"
          strength={1}
        />

        {/* contenu au-dessus */}
        <div className="relative z-10">
          <ExperiencesSection />

          {/* Projets */}
          <section id="projects" className="py-12">
            <Reveal from="left" className="px-6 md:px-12 lg:px-16 xl:px-20">
              <h2 className="px-2 lg:px-0 xl:px-4 text-black text-4xl md:text-5xl font-bold uppercase">Projets</h2>
            </Reveal>
            <Reveal className="mt-6 sm:mt-8">
              <ProjectsSection projects={projects} speed={75} />
            </Reveal>
            <div className="mt-8 px-6 text-center">
              <Link href="/projets" className={button}>Voir le détail des projets</Link>
            </div>
          </section>

          <FormationsSection />

          {/* CV */}
          <section className="px-6 py-12 pb-20 text-center">
            <Reveal>
              <h2 className="text-black text-3xl sm:text-4xl md:text-5xl font-bold uppercase">Pour avoir le détail</h2>
              <a href="/CV%20Guillaume%20EGU.pdf" download className={`mt-6 ${button}`}>Télécharger le CV</a>
            </Reveal>
          </section>
        </div>
      </div>
    </>
  )
}
