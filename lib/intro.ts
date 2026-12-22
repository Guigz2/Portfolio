/** Relie l'écran de chargement au titre de l'accueil : le titre part quand le rideau s'ouvre. */

const KEY = 'intro-vue'
let opened = false
const waiting = new Set<() => void>()

/** Vrai si le rideau s'est déjà ouvert (dans cette page, ou plus tôt dans l'onglet). */
export function introSeen() {
  if (opened) return true
  try { return sessionStorage.getItem(KEY) === '1' } catch { return false }
}

/** Vrai si le rideau s'est ouvert depuis le dernier chargement complet (retour à l'accueil par un lien). */
export const introOpened = () => opened

export function openIntro() {
  opened = true
  try { sessionStorage.setItem(KEY, '1') } catch {}
  waiting.forEach((cb) => cb())
  waiting.clear()
}

export function whenIntroOpens(cb: () => void) {
  if (opened) { cb(); return () => {} }
  waiting.add(cb)
  return () => { waiting.delete(cb) }
}

/** Exécuté avant le premier affichage : évite de revoir l'écran noir à chaque rechargement. */
export const introScript = `try{if(sessionStorage.getItem('${KEY}')==='1')document.documentElement.classList.add('intro-vue')}catch(e){}`
