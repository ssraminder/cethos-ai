import createMiddleware from 'next-intl/middleware'
import type { NextRequest } from 'next/server'
import { locales, defaultLocale } from './i18n'

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'as-needed', // / for English, /ar /fr /hi /pa for others
  localeDetection: true,     // Auto-detect from Accept-Language header
  // Map browser language codes to our supported locales
  // next-intl matches the best locale automatically —
  // e.g. browser "ar-AE" → 'ar', "fr-CA" → 'fr', "pa-IN" → 'pa',
  // "hi-IN" → 'hi', anything else → 'en' (defaultLocale)
})

export default function middleware(request: NextRequest) {
  const response = intlMiddleware(request)

  // Links on the page are prefetched in the background. Without this, a prefetch
  // that finishes after the visitor picks another language resets their choice.
  const destination = request.headers.get('sec-fetch-dest')
  if (destination && destination !== 'document') {
    response.headers.delete('set-cookie')
    response.headers.delete('x-middleware-set-cookie')
  }

  return response
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
}
