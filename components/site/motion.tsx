'use client'

import { useEffect } from 'react'

const TARGETS =
  'main h2, main .lead, main .value, main .service, main .reasons > div, main .mark, main .grid2 > div, main .steps li, main .form, main .poster, main .meet, main .btns, main .pin .btn, main .photo'

/** Brings content in as the visitor scrolls. Without JavaScript, or with reduced motion, everything is simply visible. */
export function Motion({ page }: { page: string }) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const waiting = [...document.querySelectorAll<HTMLElement>(TARGETS)].filter(
      (el) => el.getBoundingClientRect().top > innerHeight * 0.92 && !el.parentElement?.closest('.form, .tile, .service'),
    )
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return
        e.target.classList.remove('wait')
        seen.unobserve(e.target)
      }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    for (const el of waiting) {
      const siblings = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0
      el.style.setProperty('--d', `${Math.min(siblings, 5) * 90}ms`)
      el.classList.add('move', 'wait')
      seen.observe(el)
    }
    // Jumping far down the page can skip past items, so show anything already above the fold
    const skipped = () => waiting.forEach((el) => {
      if (el.classList.contains('wait') && el.getBoundingClientRect().bottom < 0) el.classList.remove('wait')
    })
    addEventListener('scroll', skipped, { passive: true })
    return () => {
      removeEventListener('scroll', skipped)
      seen.disconnect()
      waiting.forEach((el) => el.classList.remove('move', 'wait'))
    }
  }, [page])
  // Rest looping animations while their section is off screen
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const rest = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '120px' })
    const parts = [...document.querySelectorAll('.heroband, .inner, .strip, .sky, .blue')]
    parts.forEach((el) => rest.observe(el))
    return () => { rest.disconnect(); parts.forEach((el) => el.classList.remove('off')) }
  }, [page])
  // Tabbing through the sideways services: move the page so the focused card is on screen
  useEffect(() => {
    const rail = document.querySelector<HTMLElement>('.rail')
    const track = rail?.querySelector<HTMLElement>('.track')
    if (!rail || !track) return
    const follow = (e: FocusEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>('.tile')
      if (!card || !card.matches(':focus-visible') || rail.offsetHeight < innerHeight * 1.5) return
      const share = [...track.children].indexOf(card) / (track.children.length - 1)
      scrollTo({ top: rail.getBoundingClientRect().top + scrollY + share * (rail.offsetHeight - innerHeight), behavior: 'instant' })
    }
    track.addEventListener('focusin', follow)
    return () => track.removeEventListener('focusin', follow)
  }, [page])
  return null
}
