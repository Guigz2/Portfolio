// Palette et petits outils partagés par toutes les animations en pixels.
export const NAVY = '#12152c'
export const CYAN = '#00d4ff'
export const ROSE = '#ff6f91'
export const MINT = '#3dd6a0'
export const PAPER = '#e9ecfb'
/** Pixel éteint, sur fond marine. */
export const DIM = '#232849'

/** Générateur pseudo-aléatoire à graine : le dessin est le même à chaque visite. */
export function seeded(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3)

export function mix(a: string, b: string, t: number) {
  const ch = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16)
  return '#' + [1, 3, 5].map((i) => Math.round(ch(a, i) + (ch(b, i) - ch(a, i)) * clamp(t)).toString(16).padStart(2, '0')).join('')
}

export const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Règle la taille réelle d'un canvas (écrans haute densité compris) et renvoie son contexte en px CSS. */
export function fitCanvas(canvas: HTMLCanvasElement, w: number, h: number) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(w * dpr)
  canvas.height = Math.round(h * dpr)
  const ctx = canvas.getContext('2d')
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
  return ctx
}
