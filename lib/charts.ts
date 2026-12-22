// Vignettes des projets : chaque dessin reprend des données ou des résultats lus dans le notebook du projet.
import { CYAN, DIM, PAPER, ROSE, clamp, mix, seeded } from './pixels'

/** Un pixel du dessin, dans le repère w x h ; d = moment d'apparition, de 0 à 1. */
export type Px = { x: number; y: number; s: number; c: string; d: number }
export type Chart = { w: number; h: number; label: string; still: Px[]; px: Px[] }
export type ChartName = 'load' | 'sncf' | 'churn' | 'spam' | 'test' | 'testTall'

/** Consommation électrique française du 1er au 7 janvier 2020, en GW, une valeur toutes les 2 h (RTE éCO2mix). */
const LOAD = [63.1, 58.0, 56.7, 56.8, 59.1, 62.7, 59.6, 60.1, 65.0, 62.5, 63.0, 58.8, 55.3, 58.2, 65.6, 69.5, 71.5, 68.7, 66.3, 70.5, 68.4, 64.4, 63.6, 59.3, 55.6, 58.3, 64.7, 67.8, 68.8, 67.6, 64.0, 66.2, 68.1, 62.7, 63.4, 59.6, 55.6, 54.3, 57.9, 62.1, 64.2, 64.3, 60.2, 59.9, 66.0, 63.5, 62.9, 61.9, 57.9, 54.3, 55.5, 58.3, 61.7, 64.0, 60.3, 57.2, 63.7, 66.6, 63.6, 64.7, 61.8, 59.2, 63.8, 75.2, 77.7, 76.1, 73.3, 69.0, 71.4, 76.7, 69.7, 68.4, 64.5, 60.6, 59.8, 69.1, 74.3, 74.0, 73.4, 70.0, 68.6, 73.8, 69.9, 65.4]

/** Trafic Transilien cumulé dans le jeu de données, en milliers : lundi à dimanche, puis 5 tranches horaires. */
const TRAFFIC = [
  [0, 33, 8, 186, 28],
  [33, 684, 511, 717, 174],
  [0, 40, 28, 43, 0],
  [0, 0, 8, 5, 0],
  [8, 171, 123, 204, 30],
  [18, 329, 752, 596, 264],
  [8, 282, 581, 407, 153],
]
const PEAK = 752

/** Exactitude de 9 modèles : données d'origine, puis après rééquilibrage (SMOTEENN). */
const MODELS = [
  [0.7932, 0.965],
  [0.796, 0.9616],
  [0.7932, 0.9506],
  [0.791, 0.9471],
  [0.7896, 0.9378],
  [0.7783, 0.9344],
  [0.8024, 0.919],
  [0.7584, 0.8858],
  [0.6823, 0.8858],
]

function load(): Chart {
  const w = 840
  const h = 560
  const c = 9
  const rows = 42
  const left = (w - LOAD.length * c) / 2
  const top = (h - rows * c) / 2
  const level = (v: number) => (v - 52) / (79 - 52)
  const px: Px[] = []
  let prev: number | null = null
  LOAD.forEach((v, i) => {
    const r = Math.round(level(v) * (rows - 1))
    const from = prev === null ? r : Math.min(r, prev + Math.sign(r - prev))
    const to = prev === null ? r : Math.max(r, prev + Math.sign(r - prev))
    for (let k = from; k <= to; k++) px.push({ x: left + i * c, y: top + (rows - 1 - k) * c, s: c, c: level(v) > 0.8 ? CYAN : PAPER, d: i / LOAD.length })
    prev = r
  })
  const still: Px[] = []
  for (let day = 0; day <= 7; day++) for (let k = 0; k < rows; k += 3) still.push({ x: left + day * 12 * c - 2, y: top + k * c, s: 4, c: '#343b66', d: 0 })
  return { w, h, label: 'Consommation électrique en France du 1er au 7 janvier 2020 : creux la nuit, deux pics par jour, reprise nette le lundi 6', still, px }
}

function sncf(): Chart {
  const [w, h, c, bw, bh, gx, gy] = [840, 560, 15, 9, 3, 12, 14]
  const left = (w - (5 * bw * c + 4 * gx)) / 2
  const top = (h - (7 * bh * c + 6 * gy)) / 2
  const still: Px[] = []
  const px: Px[] = []
  TRAFFIC.forEach((slots, r) =>
    slots.forEach((v, s) => {
      const on = Math.round((v / PEAK) * bw * bh)
      for (let q = 0; q < bw * bh; q++) {
        const p = { x: left + s * (bw * c + gx) + Math.floor(q / bh) * c, y: top + r * (bh * c + gy) + (q % bh) * c, s: c }
        still.push({ ...p, c: DIM, d: 0 })
        if (q < on) px.push({ ...p, c: v / PEAK < 0.75 ? mix('#5b6bd6', CYAN, (v / PEAK) * 1.1) : '#f3f5ff', d: clamp((r * 0.6 + s) / 9 + q / 90) })
      }
    })
  )
  return { w, h, label: 'Trafic du Transilien par jour et par tranche horaire : le mardi et le week-end dominent dans ce jeu de données', still, px }
}

function churn(): Chart {
  const [w, h, c, row, n] = [840, 560, 18, 48, 40]
  const left = (w - n * c) / 2
  const top = (h - MODELS.length * row + 12) / 2
  const still: Px[] = []
  const px: Px[] = []
  MODELS.forEach(([before, after], r) => {
    const a = Math.round(before * n)
    const b = Math.round(after * n)
    for (let i = 0; i < n; i++)
      for (let q = 0; q < 2; q++) {
        const p = { x: left + i * c, y: top + r * row + q * c, s: c }
        still.push({ ...p, c: DIM, d: 0 })
        if (i < b) px.push({ ...p, c: i < a ? PAPER : CYAN, d: clamp((i / n) * 0.8 + r * 0.022) })
      }
  })
  return { w, h, label: "Exactitude de 9 modèles : de 68 à 80 % sur les données d'origine, de 89 à 97 % après rééquilibrage", still, px }
}

function spam(): Chart {
  const [w, h, c, cols] = [840, 560, 42, 17]
  const left = (w - cols * c) / 2
  const top = (h - 8 * c) / 2
  const still: Px[] = []
  const px: Px[] = []
  for (let i = 0; i < 136; i++) {
    const p = { x: left + (i % cols) * c, y: top + Math.floor(i / cols) * c, s: c }
    still.push({ ...p, c: DIM, d: 0 })
    px.push({ ...p, c: i < 112 ? CYAN : ROSE, d: i < 112 ? (i / 112) * 0.75 : 0.88 + ((i - 112) / 24) * 0.12 })
  }
  return { w, h, label: '136 spams du jeu de test : 112 repérés en cyan, 24 manqués en rose', still, px }
}

/** Le jeu de test complet du projet spam : 1 110 messages, un pixel chacun (positions tirées au hasard). */
function test(cols: number, rows: number): Chart {
  const c = 24
  const rnd = seeded(11)
  const kinds: ('ok' | 'hit' | 'miss')[] = Array.from({ length: cols * rows }, (_, i) => (i < 974 ? 'ok' : i < 1086 ? 'hit' : 'miss'))
  for (let i = kinds.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    const swap = kinds[i]
    kinds[i] = kinds[j]
    kinds[j] = swap
  }
  const still: Px[] = []
  const px: Px[] = []
  kinds.forEach((k, i) => {
    const p = { x: (i % cols) * c, y: Math.floor(i / cols) * c, s: c }
    still.push({ ...p, c: '#39407a', d: 0 })
    // Une lecture de gauche à droite allume les spams repérés, puis révèle ceux qui sont passés.
    if (k === 'hit') px.push({ ...p, c: CYAN, d: ((i % cols) / cols) * 0.75 })
    if (k === 'miss') px.push({ ...p, c: ROSE, d: 0.86 + rnd() * 0.14 })
  })
  return { w: cols * c, h: rows * c, label: '1 110 messages du jeu de test : 974 légitimes, 112 spams repérés, 24 spams manqués', still, px }
}

const BUILD: Record<ChartName, () => Chart> = { load, sncf, churn, spam, test: () => test(74, 15), testTall: () => test(30, 37) }
export const chart = (name: ChartName) => BUILD[name]()
