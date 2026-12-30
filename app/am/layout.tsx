import type { ReactNode } from 'react'
import { siteViewport } from '@/components/site/routes'
import '@/app/globals.css'
import '@/app/site.css'

export const viewport = siteViewport

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="am">
      <body>{children}</body>
    </html>
  )
}
