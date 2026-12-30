import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { LANGS, PAGES, getContent, href, type Lang, type PageId } from '@/lib/content'
import { SitePage } from './site-page'

type Props = { params: Promise<{ slug?: string[] }> }

const SITE = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')

export const siteViewport: Viewport = { themeColor: '#05245C' }

/** The same five pages for one language, each built as its own HTML file. */
export function routesFor(lang: Lang) {
  const read = async ({ params }: Props): Promise<PageId> => {
    const { slug } = await params
    const page = (slug?.[0] ?? 'home') as PageId
    if (!PAGES.includes(page) || (slug?.length ?? 0) > 1) notFound()
    return page
  }
  return {
    generateStaticParams: () => PAGES.map((p) => ({ slug: p === 'home' ? [] : [p] })),
    generateMetadata: async (props: Props): Promise<Metadata> => {
      const page = await read(props)
      const { t } = getContent(lang)
      const [title, description] = {
        home: [t.tagline, t.heroText],
        about: [t.aboutH, t.aboutSub],
        services: [t.svcH, t.svcPageSub],
        appointment: [t.bookH, t.bookSub],
        contact: [t.contactH, t.contactSub],
      }[page]
      return {
        metadataBase: new URL(SITE),
        title: `${title} | ${t.brand}`,
        description,
        alternates: { canonical: href(lang, page), languages: Object.fromEntries(LANGS.map((l) => [l.id, href(l.id, page)])) },
        openGraph: { title: `${title} | ${t.brand}`, description, images: ['/michu/poster.webp'] },
        icons: { icon: '/michu/icon.png', apple: '/apple-icon.png' },
      }
    },
    Page: async (props: Props) => <SitePage lang={lang} page={await read(props)} />,
  }
}
