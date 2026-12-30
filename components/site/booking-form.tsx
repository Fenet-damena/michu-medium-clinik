'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { PHONE, type Text } from '@/lib/content'

const REQUIRED = ['name', 'phone', 'date', 'time', 'service']

/** Opens a ready-written text message to the clinic. The patient presses Send; nothing is stored. */
export function BookingForm({ t, services }: { t: Text; services: { id: string; name: string; option: string }[] }) {
  const [missing, setMissing] = useState<string[]>([])
  const [done, setDone] = useState(false)
  const service = useRef<HTMLSelectElement>(null)

  // Coming from a service's own button: that service is already chosen
  useEffect(() => {
    const id = location.hash.slice(1)
    if (service.current && services.some((s) => s.id === id)) service.current.value = id
  }, [services])

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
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
    window.location.href = `sms:${PHONE}?&body=${encodeURIComponent(lines.join('\n'))}`
  }

  const props = (name: string) => ({ name, required: true, 'aria-invalid': missing.includes(name) || undefined })

  return (
    <form className="form" onSubmit={submit} noValidate>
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
      <button className="btn btn-navy" type="submit">{t.fSend}</button>
      <p className="soft" role="status" style={done ? { color: 'var(--navy)', fontWeight: 700 } : undefined}>{done ? t.fDone : t.sendNote}</p>
    </form>
  )
}
