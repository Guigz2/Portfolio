/** Petits outils partagés par toutes les animations du site. */

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Appelle `draw` au plus une fois par image pendant le défilement, et jamais au repos. */
export function onScrollFrame(draw: () => void) {
  let id = 0
  const run = () => { id = 0; draw() }
  const ask = () => { if (!id) id = requestAnimationFrame(run) }
  window.addEventListener('scroll', ask, { passive: true })
  window.addEventListener('resize', ask)
  ask()
  return () => {
    window.removeEventListener('scroll', ask)
    window.removeEventListener('resize', ask)
    cancelAnimationFrame(id)
  }
}

/** Prévient quand un élément entre dans l'écran ou en sort. */
export function onVisibility(el: Element, cb: (visible: boolean) => void, rootMargin = '0px') {
  const io = new IntersectionObserver((entries) => cb(entries[entries.length - 1].isIntersecting), { rootMargin })
  io.observe(el)
  return () => io.disconnect()
}
