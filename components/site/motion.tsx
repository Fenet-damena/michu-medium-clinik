'use client'

import { useEffect } from 'react'

const TARGETS =
  'main h2, main .lead, main .tile, main .value, main .service, main .reasons > div, main .mark, main .grid2 > div, main .steps li, main .form, main .poster, main .meet, main .btns, main .photo'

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
  return null
}
