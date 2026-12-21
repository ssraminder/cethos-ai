'use client'

import Link from 'next/link'
import { useLocale } from 'next-intl'
import { localePrefix } from '@/lib/site'

export default function NotFound() {
  const prefix = localePrefix(useLocale())

  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-24">
      <p className="font-headline font-extrabold text-6xl text-primary">404</p>
      <h1 className="mt-4 font-headline font-bold text-3xl text-on-surface">Page not found</h1>
      <p className="mt-3 font-body text-on-surface-variant">The page you are looking for does not exist or has moved.</p>
      <Link
        href={prefix || '/'}
        className="mt-8 inline-flex bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-3 rounded-lg font-headline font-semibold text-sm hover:opacity-90 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        Back to home
      </Link>
    </section>
  )
}
