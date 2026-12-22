import Hero from '@/components/home/Hero'
import Parcours from '@/components/home/Parcours'
import Ailleurs from '@/components/home/Ailleurs'
import ProjectGrid from '@/components/projet/ProjectGrid'

export default function Home() {
  return (
    <>
      <Hero />
      <section id="projets" className="wrap -scroll-mt-6 flex flex-col gap-12 pt-24 md:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
          <h2 className="text-[clamp(40px,5vw,64px)] font-extrabold leading-none tracking-[-0.03em]">Projets</h2>
          <p className="max-w-[27em] text-soft">Les images sont tracées à partir des données et des résultats de chaque projet.</p>
        </div>
        <ProjectGrid />
      </section>
      <Parcours />
      <Ailleurs />
    </>
  )
}
