import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Écrire à Guillaume Egu, consultant Data & IA.',
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
