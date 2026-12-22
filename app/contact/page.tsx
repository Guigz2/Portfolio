import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Écrire à Guillaume EGU, consultant Data & IA.',
}

export default function ContactPage() {
  return (
    <div className="wrap grid lg:min-h-[100svh] lg:grid-cols-2">
      <section className="on-cyan bleed-left -mx-[clamp(20px,5vw,72px)] flex flex-col justify-end gap-8 bg-cyan px-[clamp(20px,5vw,72px)] pb-14 pt-32 lg:mx-0 lg:pb-20 lg:pl-0 lg:pr-12">
        <h1 className="font-pixel text-[clamp(84px,10.4vw,150px)] font-semibold leading-[0.8]">
          <span className="type-in">Discutons</span>
        </h1>
        <div className="flex flex-col gap-2">
          <a href={`mailto:${site.email}`} className="self-start break-all text-[clamp(20px,2vw,28px)] font-bold leading-tight">
            <span className="px-link is-on">{site.email}</span>
          </a>
          <div className="flex flex-wrap gap-x-7 font-semibold">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="flex h-11 items-center">
              <span className="px-link is-on">LinkedIn</span>
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="flex h-11 items-center">
              <span className="px-link is-on">GitHub</span>
            </a>
          </div>
        </div>
      </section>
      <section className="flex flex-col justify-end pb-14 pt-14 lg:pb-20 lg:pl-20 lg:pt-32">
        <ContactForm />
      </section>
    </div>
  )
}
