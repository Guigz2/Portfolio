import type { Metadata } from "next"
import AnalogClock from "@/components/AnalogClock"
import PixelBackground from "@/components/PixelBackground"
import AlternatingShowcase from "@/components/AlternatingShowCase"

export const metadata: Metadata = {
  title: "Portrait",
  description: "Guillaume Egu, consultant Data & IA : parcours, musique, randonnée et projets personnels.",
}

export const dynamic = "force-static"

export default function AProposPage() {
  return (
    <>
      <PixelBackground cellSize={56} radius={50} intensity={0.9} />

      <section className="mx-auto max-w-5xl px-4 py-4 md:py-16">
        <h1 className="text-black text-4xl md:text-6xl pb-4 font-bold uppercase">Portrait</h1>
        <AlternatingShowcase />
      </section>
      <div className="py-8 md:py-16 text-center">
        <a
          href="/CV%20Guillaume%20EGU.pdf"
          download
          className="mt-6 inline-block bg-black text-white px-6 py-3 rounded-md transition-[background-color,transform] duration-200 hover:bg-neutral-800 hover:-translate-y-0.5 motion-reduce:transform-none"
        >
          Télécharger le CV
        </a>
        <AnalogClock />
      </div>
    </>
  )
}
