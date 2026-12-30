import type { MetadataRoute } from 'next'
import { LANGS, PAGES, href } from '@/lib/content'
import { SITE } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return LANGS.flatMap((lang) =>
    PAGES.map((page) => ({
      url: SITE + href(lang.id, page),
      alternates: { languages: Object.fromEntries(LANGS.map((l) => [l.id, SITE + href(l.id, page)])) },
    })),
  )
}
