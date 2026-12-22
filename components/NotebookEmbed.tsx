'use client'

import { useState } from 'react'

type Props = {
  src: string
  title?: string
  className?: string
  initialVh?: number
  /** Taille en Mo : si elle est donnée, le notebook n'est chargé que sur demande */
  heavyMb?: number
}

export default function NotebookEmbed({ src, title = 'Notebook', className = '', initialVh = 75, heavyMb }: Props) {
  const [open, setOpen] = useState(!heavyMb)

  return (
    <div className={className}>
      <div className="w-full overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
        {open ? (
          <iframe
            src={src}
            title={title}
            loading="lazy"
            referrerPolicy="no-referrer"
            // sandbox : permet d'exécuter les scripts du HTML exporté (Plotly, etc.)
            // tout en limitant les permissions
            sandbox="allow-scripts allow-same-origin"
            className="block w-full"
            style={{ height: `${initialVh}vh` }}
          />
        ) : (
          <div className="grid place-items-center gap-4 px-6 py-16 text-center">
            <p className="text-sm text-neutral-600">Ce notebook contient beaucoup d’images ({heavyMb} Mo).</p>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="bg-black text-white px-6 py-3 rounded-md hover:bg-neutral-800 transition-colors"
            >
              Afficher le notebook
            </button>
          </div>
        )}
      </div>
      <a href={src} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-neutral-600 underline underline-offset-4 hover:text-black">
        Ouvrir en plein écran
      </a>
    </div>
  )
}
