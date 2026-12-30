'use client'

import { useEffect, useState } from 'react'
import { Mark } from './mark'

let played = false

/** Opening animation, once per visit. It is pure CSS and never blocks clicks, so the page works even if scripts fail. */
export function Intro() {
  const [show] = useState(!played)
  useEffect(() => {
    played = true
    try { sessionStorage.setItem('michu-intro', '1') } catch {}
  }, [])
  if (!show) return null
  return (
    <div className="intro" aria-hidden="true">
      <i /><i />
      <span><Mark /><svg viewBox="0 0 400 90" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path pathLength={1} d="M0 50h120l14-10 14 10h20l10 12 16-58 18 80 14-34h20l16-14 18 14h120" /></svg></span>
    </div>
  )
}
