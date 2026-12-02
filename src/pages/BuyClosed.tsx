import { useState } from 'react'
import { Link } from 'react-router-dom'
import { readLang, saveLang, type Lang } from './buy/data'

// Shown at /buy and /register while there is no edition on sale (the 13 December 2026 edition was cancelled on
// 2 December 2026). The checkout in Buy.tsx is kept for the next edition: point the route back to it.
const COPY: Record<Lang, { eyebrow: string; title: string; body: string; refund: string; cta: string; home: string; other: string }> = {
  fr: {
    eyebrow: 'Billetterie fermée',
    title: 'Édition du 13 décembre annulée',
    body: "L'édition Courtfest Dakar du dimanche 13 décembre 2026 n'aura pas lieu, et il n'y a pas de nouvelle date pour l'instant.",
    refund: "Les billets achetés sont remboursés intégralement. Une question sur ton billet ? Écris-nous sur WhatsApp depuis ce site.",
    cta: 'Open run · chaque mardi',
    home: "Retour à l'accueil",
    other: 'English',
  },
  en: {
    eyebrow: 'Ticketing closed',
    title: 'December 13 edition cancelled',
    body: 'The Courtfest Dakar edition on Sunday 13 December 2026 will not take place, and there is no new date for now.',
    refund: 'Tickets bought are refunded in full. A question about your ticket? Message us on WhatsApp from this site.',
    cta: 'Open run · every Tuesday',
    home: 'Back to home',
    other: 'Français',
  },
}

const BTN = { display: 'inline-block', padding: '14px 24px', borderRadius: 999, fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' } as const

export default function BuyClosed({ registration = false }: { registration?: boolean }) {
  const [lang, setLang] = useState<Lang>(readLang)
  const t = COPY[lang]
  const toggle = () => {
    const next: Lang = lang === 'fr' ? 'en' : 'fr'
    saveLang(next)
    setLang(next)
  }

  return (
    <main
      style={{ minHeight: '100vh', background: '#0B0B0C', color: '#F4EFE7', fontFamily: '"Archivo", sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 20px' }}
    >
      <div style={{ maxWidth: 620, width: '100%', textAlign: 'center' }}>
        <button
          type="button"
          onClick={toggle}
          style={{ background: 'none', border: '1px solid rgba(255,255,255,0.16)', borderRadius: 8, color: '#C9C3BA', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '6px 12px', marginBottom: 28 }}
        >
          {t.other}
        </button>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: '#F6B43C' }}>{registration ? (lang === 'fr' ? 'Inscriptions fermées' : 'Registrations closed') : t.eyebrow}</div>
        <h1 style={{ fontFamily: '"Anton", sans-serif', fontWeight: 400, fontSize: 'clamp(36px, 7vw, 64px)', lineHeight: 0.95, margin: '14px 0 0', textTransform: 'uppercase' }}>{t.title}</h1>
        <p style={{ margin: '22px 0 0', fontSize: 16, lineHeight: 1.6, color: '#D7D1C8' }}>{t.body}</p>
        <p style={{ margin: '12px 0 0', fontSize: 16, lineHeight: 1.6, color: '#D7D1C8' }}>{t.refund}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center', marginTop: 32 }}>
          <Link to="/open-runs" style={{ ...BTN, background: '#FF6A1A', color: '#0B0B0C' }}>{t.cta}</Link>
          <Link to="/" style={{ ...BTN, border: '1px solid rgba(244,239,231,0.35)', color: '#F4EFE7' }}>{t.home}</Link>
        </div>
      </div>
    </main>
  )
}
