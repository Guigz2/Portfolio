'use client'

import { useEffect, useRef, useState } from 'react'
import { onScrollFrame, onVisibility, prefersReducedMotion } from '@/lib/motion'
import { whenIntroOpens } from '@/lib/intro'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  // Le titre part quand le rideau s'ouvre, plus après un délai fixe.
  useEffect(() => whenIntroOpens(() => setShown(true)), [])

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    const text = textRef.current
    if (!section || !video || !text) return

    if (prefersReducedMotion()) { video.pause(); return }

    // La vidéo se met en pause quand elle n'est plus à l'écran.
    const stopWatching = onVisibility(section, (visible) => {
      if (visible) video.play().catch(() => {})
      else video.pause()
    })

    // Parallaxe : le fond défile moins vite que la page, le texte s'efface en partant.
    const stopScroll = onScrollFrame(() => {
      const { top, height } = section.getBoundingClientRect()
      const gone = Math.max(0, -top)
      if (gone > height) return
      video.style.transform = `translate3d(0,${gone * 0.3}px,0)`
      text.style.transform = `translate3d(0,${gone * 0.15}px,0)`
      text.style.opacity = String(Math.max(0, 1 - Math.max(0, gone / height - 0.25) * 2.2))
    })
    return () => { stopWatching(); stopScroll() }
  }, [])

  const enter = 'transition-[opacity,transform] duration-1000 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none'

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[70svh] flex-col items-center justify-center overflow-hidden bg-black py-10 text-center md:min-h-[max(34rem,calc(100svh-var(--header-home)))] md:pb-28"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 -z-10 h-full w-full object-cover will-change-transform"
        poster="/videos/accueil.jpg"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      >
        <source src="/videos/accueil-540.mp4" type="video/mp4" media="(max-width: 767px)" />
        <source src="/videos/accueil-1080.mp4" type="video/mp4" />
      </video>

      <div ref={textRef} className="flex flex-col items-center">
        <h1
          className={`px-6 text-3xl font-bold uppercase leading-tight text-white drop-shadow-lg sm:text-5xl md:text-[clamp(3.5rem,6.7vw,6rem)] ${enter} ${
            shown ? '' : 'intro-hidden -translate-x-20 opacity-0'
          }`}
        >
          Consultant Data&nbsp;&amp;&nbsp;IA
        </h1>

        <p
          className={`mt-4 max-w-lg p-4 text-base text-white drop-shadow sm:text-lg ${enter} delay-200 ${
            shown ? '' : 'intro-hidden translate-x-20 opacity-0'
          }`}
        >
          Au sein de la practice Data & IA de CGI Business Consulting, j'accompagne les clients sur l'offre Data Gouvernance.
          Je combine une expertise fonctionnelle et stratégique en digitalisation des processus avec des compétences techniques
          pour concevoir et déployer des solutions data-driven.
          Du cadrage à l'industrialisation, j'interviens sur l'ensemble de la chaîne de valeur des projets de transformation.
        </p>
      </div>
    </section>
  )
}
