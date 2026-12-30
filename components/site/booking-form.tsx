'use client'

import { useEffect, useRef, useState } from 'react'
import { BOOKING_TELEGRAM, PHONE, type Text } from '@/lib/content'

const REQUIRED = ['name', 'phone', 'date', 'time', 'service']

/** Phones and tablets, including iPads that report themselves as Macs. */
const isPhone = () => /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)

/** Opens a ready-written message to the clinic: Telegram or SMS on a phone, Telegram on a computer. The patient presses Send; nothing is stored. */
export function BookingForm({ t, services }: { t: Text; services: { id: string; name: string; option: string }[] }) {
  const [missing, setMissing] = useState<string[]>([])
  const [done, setDone] = useState(false)
  const [computer, setComputer] = useState(false)
  const service = useRef<HTMLSelectElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const choice = useRef<HTMLButtonElement>(null)

  useEffect(() => setComputer(!isPhone()), [])

  // Coming from a service's own button: that service is already chosen
  useEffect(() => {
    const id = location.hash.slice(1)
    if (service.current && services.some((s) => s.id === id)) service.current.value = id
  }, [services])

  function send(via: 'telegram' | 'sms') {
    const form = formRef.current
    if (!form) return
    const data = new FormData(form)
    const get = (k: string) => String(data.get(k) ?? '').trim()
    const empty = REQUIRED.filter((k) => !get(k))
    setMissing(empty)
    setDone(false)
    if (empty.length) {
      ;(form.elements.namedItem(empty[0]) as HTMLElement | null)?.focus()
      return
    }
    const lines = [
      `${t.formH} - ${t.brand}`,
      `${t.fName}: ${get('name')}`,
      `${t.fPhone}: ${get('phone')}`,
      `${t.fDate}: ${get('date')}`,
      `${t.fTime}: ${get('time')}`,
      `${t.fService}: ${services.find((s) => s.id === get('service'))?.name}`,
    ]
    if (get('message')) lines.push(get('message'))
    setDone(true)
    const text = encodeURIComponent(lines.join('\n'))
    if (via === 'sms') window.location.href = `sms:${PHONE}?&body=${text}`
    else if (computer) window.open(`https://t.me/${BOOKING_TELEGRAM}?text=${text}`, '_blank', 'noopener')
    else window.location.href = `https://t.me/${BOOKING_TELEGRAM}?text=${text}`
  }

  const props = (name: string) => ({ name, required: true, 'aria-invalid': missing.includes(name) || undefined })

  return (
    <form ref={formRef} className="form" noValidate onSubmit={(e) => { e.preventDefault(); if (computer) send('telegram'); else choice.current?.focus() }}>
      <div><h2 style={{ fontSize: 30 }}>{t.formH}</h2><p className="soft">{t.formSub}</p></div>
      <label className="field"><span>{t.fName} *</span><input {...props('name')} type="text" autoComplete="name" /></label>
      <label className="field"><span>{t.fPhone} *</span><input {...props('phone')} type="tel" autoComplete="tel" /></label>
      <div className="two">
        <label className="field"><span>{t.fDate} *</span><input {...props('date')} type="date" /></label>
        <label className="field"><span>{t.fTime} *</span><input {...props('time')} type="time" /></label>
      </div>
      <label className="field">
        <span>{t.fService} *</span>
        <select ref={service} {...props('service')} defaultValue="">
          <option value="">{t.fSelect}</option>
          {services.map((s) => <option key={s.id} value={s.id}>{s.option}</option>)}
        </select>
      </label>
      <label className="field"><span>{t.fMsg}</span><textarea name="message" rows={4} /></label>
      {missing.length > 0 && <p className="error" role="alert">{t.fErr}</p>}
      <button type="submit" hidden />
      <div className="sendby" role="group" aria-labelledby="sendby">
        <h3 id="sendby" hidden={computer}>{t.sendH}</h3>
        <button ref={choice} className="btn btn-navy" type="button" onClick={() => send('telegram')}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"><path d="M21 4L3 11l6 2.5L19 6l-7.5 9L17 20z M9 13.5V20l2.8-3.6" /></svg>
          {t.viaTg}
        </button>
        {!computer && (
          <button className="btn btn-line" type="button" onClick={() => send('sms')}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"><path d="M4 5h16v11H10l-5 4v-4H4zM8 10.5h.1M12 10.5h.1M16 10.5h.1" /></svg>
            {t.viaSms}
          </button>
        )}
      </div>
      <p className="soft" role="status" style={done ? { color: 'var(--navy)', fontWeight: 700 } : undefined}>{done ? t.fDone : t.sendNote}</p>
    </form>
  )
}
