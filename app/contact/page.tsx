'use client'

import { useState } from 'react'
import Link from 'next/link'

type State = 'idle' | 'sending' | 'sent' | 'error'

const field =
  'w-full border border-neutral-400 bg-white p-2 text-base text-black transition-[border-color,box-shadow] duration-200 focus:outline-none focus:border-black focus:shadow-[0_0_0_1px_#000]'

export default function ContactPage() {
  const [state, setState] = useState<State>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state === 'sending') return
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries())
    setState('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const json = await res.json()
      if (!res.ok || !json.ok) throw new Error(json.error || 'Erreur')
      setState('sent')
    } catch {
      setState('error')
    }
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-black text-4xl md:text-6xl font-bold uppercase">Contact</h1>
      <p className="mt-3 text-neutral-600">Discutons de collaboration.</p>

      {state === 'sent' ? (
        <div role="status">
          <p className="mt-6 border border-green-600/40 bg-green-50 p-3 text-sm text-green-900">
            Merci ! Votre message a été envoyé. Je vous réponds rapidement.
          </p>
          <Link href="/" className="mt-6 inline-block bg-black text-white px-6 py-3 rounded-md hover:bg-neutral-800 transition-colors">
            Revenir à l&apos;accueil
          </Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 grid gap-4">
          {/* Honeypot anti-bot */}
          <input type="text" name="botfield" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <label className="grid gap-2">
            <span className="text-black text-sm">Votre nom</span>
            <input required name="name" autoComplete="name" className={field} />
          </label>
          <label className="grid gap-2">
            <span className="text-black text-sm">Votre email</span>
            <input required type="email" name="email" autoComplete="email" className={field} />
          </label>
          <label className="grid gap-2">
            <span className="text-black text-sm">Votre message</span>
            <textarea required name="message" rows={6} className={field} />
          </label>

          {/* Le formulaire reste affiché en cas d'erreur : le message n'est pas perdu */}
          {state === 'error' && (
            <p role="alert" className="border border-red-600/40 bg-red-50 p-3 text-sm text-red-900">
              Oups, l’envoi a échoué. Votre message est toujours là : réessayez, ou écrivez-moi directement par email.
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={state === 'sending'}
              className="border border-black px-4 py-2 text-sm text-black transition-colors hover:bg-black hover:text-white disabled:opacity-50"
            >
              {state === 'sending' ? 'Envoi…' : 'Envoyer'}
            </button>
            <a href="mailto:guillaume.egu@gmail.com" className="text-black underline text-sm">ou écrire à guillaume.egu@gmail.com</a>
          </div>
        </form>
      )}
    </section>
  )
}
