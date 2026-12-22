'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { site } from '@/content/site'

const FIELD = 'w-full border-2 border-ink bg-white px-4 py-3 text-[17px] outline-offset-0 placeholder:text-soft'

export default function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const payload = Object.fromEntries(new FormData(form).entries())
    setState('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const json = await res.json()
      if (!res.ok || !json.ok) throw new Error(json.error || 'Erreur')
      form.reset()
      setState('sent')
    } catch {
      setState('error')
    }
  }

  if (state === 'sent')
    return (
      <div role="status" className="flex flex-col items-start gap-6">
        <p className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-[-0.03em]">Merci, votre message est bien parti. Je vous réponds rapidement.</p>
        <Link href="/" className="btn btn-ink">
          Revenir à l’accueil
        </Link>
      </div>
    )

  return (
    <form onSubmit={onSubmit} className="flex max-w-xl flex-col gap-5">
      {/* Honeypot anti-bot */}
      <input type="text" name="botfield" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="flex flex-col gap-2 font-semibold">
        Votre nom
        <input required name="name" autoComplete="name" className={`${FIELD} font-normal`} />
      </label>
      <label className="flex flex-col gap-2 font-semibold">
        Votre e-mail
        <input required type="email" name="email" autoComplete="email" className={`${FIELD} font-normal`} />
      </label>
      <label className="flex flex-col gap-2 font-semibold">
        Votre message
        <textarea required name="message" rows={6} className={`${FIELD} font-normal`} />
      </label>
      {/* L'erreur garde le message saisi : il suffit de renvoyer. */}
      {state === 'error' && (
        <p role="alert" className="border-2 border-ink bg-rose px-4 py-3">
          L’envoi a échoué. Réessayez, ou écrivez directement à{' '}
          <a href={`mailto:${site.email}`} className="font-bold underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
      )}
      <button type="submit" disabled={state === 'sending'} className="btn btn-ink self-start">
        {state === 'sending' ? 'Envoi…' : 'Envoyer'}
      </button>
    </form>
  )
}
