'use client'

import { useState } from 'react'

type Props = { src: string; title: string; sizeMb?: number }

/** Le notebook ne se charge qu'à la demande : certains pèsent plusieurs dizaines de Mo. */
export default function NotebookEmbed({ src, title, sizeMb }: Props) {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="btn btn-ink">
          {open ? 'Refermer le notebook' : 'Lire le notebook ici'}
          {!open && sizeMb ? ` (${sizeMb} Mo)` : ''}
        </button>
        <a href={src} target="_blank" rel="noreferrer" className="flex h-11 items-center font-bold">
          <span className="px-link is-on">L’ouvrir en plein écran</span>
        </a>
      </div>
      {open && (
        <iframe
          src={src}
          title={title}
          referrerPolicy="no-referrer"
          // Exécute les scripts du notebook exporté (Plotly, etc.) en limitant ses permissions
          sandbox="allow-scripts allow-same-origin"
          className="h-[80vh] w-full border border-line"
        />
      )}
    </div>
  )
}
