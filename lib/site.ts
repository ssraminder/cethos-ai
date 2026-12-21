import { defaultLocale, locales } from '@/i18n'

/** Public origin of the site, without a trailing slash. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ascelo.ai').replace(/\/$/, '')

/** Default social sharing image, served from /public. */
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`

/** Path prefix for a locale: '' for the default locale, '/fr' for the others. */
export function localePrefix(locale: string | null | undefined): string {
  if (!locale || locale === defaultLocale) return ''
  return (locales as readonly string[]).includes(locale) ? `/${locale}` : ''
}

