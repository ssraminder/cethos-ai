import type { MetadataRoute } from 'next'
import { createClient } from '@supabase/supabase-js'
import { services as fallbackServices } from '@/lib/data/services'
import { SITE_URL, localePrefix } from '@/lib/site'

export const dynamic = 'force-dynamic'

const STATIC_PATHS = ['', '/services', '/case-studies', '/about', '/blog', '/contact', '/audit', '/privacy', '/terms']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let serviceSlugs = fallbackServices.map((service) => service.slug)
  let posts: { slug: string; locale: string | null; updated_at: string | null }[] = []

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (url && key) {
    const supabase = createClient(url, key)
    const [services, blogPosts] = await Promise.all([
      supabase.from('agp_services').select('slug').eq('active', true),
      supabase.from('agp_blog_posts').select('slug, locale, updated_at').eq('published', true),
    ])
    if (services.data?.length) serviceSlugs = services.data.map((service) => service.slug)
    posts = blogPosts.data ?? []
  }

  return [
    ...STATIC_PATHS.map((path) => ({ url: `${SITE_URL}${path || '/'}` })),
    ...serviceSlugs.map((slug) => ({ url: `${SITE_URL}/services/${slug}` })),
    ...posts.map((post) => ({
      url: `${SITE_URL}${localePrefix(post.locale)}/blog/${post.slug}`,
      ...(post.updated_at ? { lastModified: post.updated_at } : {}),
    })),
  ]
}
