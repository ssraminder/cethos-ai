import type { Metadata } from 'next'
import { createClient } from '@supabase/supabase-js'
import { defaultLocale } from '@/i18n'
import { BlogPageClient, type BlogListItem } from './BlogPageClient'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Strategy, research, and marketing intelligence from the Ascelo AI team.',
}

interface Props {
  params: { locale: string }
}

async function getPosts(locale: string): Promise<BlogListItem[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return []

  const { data, error } = await createClient(url, key)
    .from('agp_blog_posts')
    .select('slug, title, excerpt, tags, published_at')
    .eq('published', true)
    .eq('locale', locale)
    .order('published_at', { ascending: false })

  if (error) console.error('Blog list could not be loaded:', error)
  return data ?? []
}

export default async function BlogPage({ params: { locale } }: Props) {
  let posts = await getPosts(locale)
  if (posts.length === 0 && locale !== defaultLocale) posts = await getPosts(defaultLocale)

  return <BlogPageClient posts={posts} locale={locale} />
}
