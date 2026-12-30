import type { ReactNode } from 'react'
import { siteViewport } from '@/components/site/routes'
import '@/app/globals.css'
import '@/app/site.css'

export const viewport = siteViewport

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="om" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('michu-intro'))document.documentElement.dataset.seen='1'}catch(e){}" }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
