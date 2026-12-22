import { Handjet, Schibsted_Grotesk } from 'next/font/google'

/** Texte courant et titres. */
export const text = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-text', display: 'swap' })
/** Police en pixels, réservée au grand titre et aux chiffres. */
export const pixel = Handjet({ subsets: ['latin'], variable: '--font-pixel', display: 'swap' })
