import type { CSSProperties, ReactNode } from 'react'
import Link from 'next/link'
import { DEV_PHONE, LANGS, PAGES, PHONE, getContent, href, type Lang, type PageId } from '@/lib/content'
import { CLINIC_PIN, SITE, TOWN } from '@/lib/site'
import { BookingForm } from './booking-form'
import { Intro } from './intro'
import { Mark } from './mark'
import { Motion } from './motion'
import { Particles } from './particles'

// Set CLINIC_PIN in lib/site.ts to put a pin on the clinic itself. Until then the map shows the town, with no pin.
const MAP_LINK = CLINIC_PIN ? `https://www.google.com/maps/search/?api=1&query=${CLINIC_PIN}` : `https://www.google.com/maps/@${TOWN},15z`
const MAP_EMBED = CLINIC_PIN ? `https://maps.google.com/maps?q=${CLINIC_PIN}&z=17&output=embed` : `https://maps.google.com/maps?ll=${TOWN}&z=15&output=embed`
/** Clinic details in the form search engines read. Opening hours are left out until the clinic confirms them. */
const CLINIC = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  '@id': `${SITE}/#clinic`,
  name: 'Michu Medium Clinic',
  alternateName: ['Michu Clinic', 'ሚቹ መካከለኛ ክሊኒክ', 'ሚቹ ክሊኒክ', 'Kilinika Michuu', 'Kilinika Giddu-galeessa Michuu'],
  url: SITE,
  image: `${SITE}/michu/poster.webp`,
  logo: `${SITE}/apple-icon.png`,
  telephone: PHONE,
  medicalSpecialty: ['Gynecologic', 'Obstetric'],
  address: { '@type': 'PostalAddress', streetAddress: 'Kebele 03, Wuha Limat', addressLocality: 'Nagelle Arsi', addressRegion: 'Oromia', addressCountry: 'ET' },
  ...(CLINIC_PIN && { hasMap: MAP_LINK }),
  sameAs: ['https://t.me/drsegnimichu'],
  employee: { '@type': 'Person', name: 'Dr. Segni Feyisa', jobTitle: 'OB/GYN specialist' },
})

const TELEGRAM = 'https://t.me/drsegnimichu'

const BEAT = Array.from({ length: 6 }, (_, i) => `h90l12-10 12 10h22l8 10 14-62 16 78 12-26h20l14-14 16 14h${i === 5 ? 90 : 24}`).join('')

function Heartbeat() {
  return (
    <svg className="beat" aria-hidden="true" viewBox="0 0 1600 90" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
      <path d={`M0 60${BEAT}`} strokeWidth="2" opacity=".28" />
      <path className="run" d={`M0 60${BEAT}`} pathLength={1} strokeWidth="3.5" />
    </svg>
  )
}

function Rising({ text }: { text: string }) {
  return text.split(' ').map((w, i) => (
    <span key={i}><span className="word"><span style={{ animationDelay: `calc(var(--w, 0s) + ${120 + i * 90}ms)` }}>{w}</span></span>{' '}</span>
  ))
}

/** Large text whose words darken one by one as the visitor scrolls. */
function Lit({ text }: { text: string }) {
  const words = text.split(' ')
  return <p className="lit">{words.map((w, i) => <span key={i} style={{ '--i': i / words.length } as CSSProperties}>{w} </span>)}</p>
}

/** The arch behind the doctor, repeated as open outlines: the shape the whole site is built on. */
function Arches() {
  return <span className="arches" aria-hidden="true"><i /><i /><i /><i /></span>
}

function Art({ d }: { d: string }) {
  return (
    <span className="art" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path pathLength={1} d={d} /></svg>
    </span>
  )
}

function Doctor({ alt, children }: { alt: string; children?: ReactNode }) {
  return (
    <div className="portrait">
      <svg className="arcs" aria-hidden="true" viewBox="0 0 600 700" fill="none" stroke="currentColor" strokeLinecap="round">
        <path pathLength={1} strokeWidth="5" d="M52 640V330C52 190 164 78 304 78" />
        <path pathLength={1} strokeWidth="2.5" d="M18 560V322C18 164 146 40 300 40C420 40 520 110 562 214" />
        <path pathLength={1} strokeWidth="1.5" d="M582 330V650" />
      </svg>
      <span className="pulse" aria-hidden="true"><i /><i /><i /></span>
      <div className="arch" />
      <div className="cut"><img src="/michu/doctor.webp" alt={alt} width={698} height={1042} fetchPriority="high" /></div>
      {children}
    </div>
  )
}

export function SitePage({ lang, page }: { lang: Lang; page: PageId }) {
  const { t, services, why, values, expertise, steps } = getContent(lang)
  const labels: Record<PageId, string> = { home: t.navHome, about: t.navAbout, services: t.navServices, appointment: t.navBook, contact: t.navContact }
  const to = (p: PageId) => href(lang, p)
  const doctorAlt = `${t.doctor}, ${t.role}`
  const navLinks = PAGES.map((p) => (
    <Link key={p} href={to(p)} aria-current={p === page ? 'page' : undefined}>{labels[p]}</Link>
  ))
  const intro = (title: string, text: string) => (
    <section className="navy inner">
      <span className="drift" aria-hidden="true" />
      <Particles />
      <div className="niche" aria-hidden="true"><Arches /><Mark /></div>
      <div className="wrap stack">
        <h1><Rising text={title} /></h1>
        <p className="lead soft rise" style={{ maxWidth: '36em' }}>{text}</p>
      </div>
      <Heartbeat />
    </section>
  )

  return (
    <div className="site">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: CLINIC }} />
      <a className="skip" href="#main">{t.skip}</a>
      {page === 'home' && <Intro />}
      <span className="progress" aria-hidden="true" />
      <header className="top">
        <div className="bar">
          <Link className="brand" href={to('home')}>
            <span className="disc"><Mark /></span>
            {t.brand}
          </Link>
          <nav className="nav">{navLinks}</nav>
          <div className="langs" role="group" aria-label={t.langLabel}>
            {LANGS.map((l) => (
              <a key={l.id} href={href(l.id, page)} lang={l.id} hrefLang={l.id} aria-current={l.id === lang ? 'true' : undefined}>{l.name}</a>
            ))}
          </div>
          <details className="menu" key={page}>
            <summary>{t.menu}</summary>
            <nav>{navLinks}</nav>
          </details>
        </div>
      </header>

      <main id="main">
        {page === 'home' && (
          <>
            <section className="navy heroband">
              <span className="drift" aria-hidden="true" />
              <Particles />
              <div className="wrap hero row">
                <div className="stack" style={{ flex: '1 1 340px', gap: 24 }}>
                  <h1><Rising text={t.tagline} /></h1>
                  <p className="lead soft rise" style={{ maxWidth: '32em' }}>{t.heroText}</p>
                  <p className="flip rise" aria-hidden="true">
                    <span>{[...services, services[0]].map((s, i) => <b key={i}>{s.name}</b>)}</span>
                  </p>
                  <p className="live rise"><i aria-hidden="true" />{t.emerg}</p>
                  <div className="btns rise">
                    <Link className="btn btn-white" href={to('appointment')}>{t.book}</Link>
                    <a className="btn btn-light" href={`tel:${PHONE}`}>{t.callNum}</a>
                  </div>
                </div>
                <div className="heroart">
                  <Arches />
                  <Doctor alt={doctorAlt}>
                    <p className="chip chip-a"><strong>{t.doctor}</strong>{t.role}</p>
                    <p className="chip chip-b">
                      <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4" /></svg>
                      {why[1].title}
                    </p>
                  </Doctor>
                </div>
              </div>
              <Heartbeat />
            </section>

            <div className="strip" aria-hidden="true">
              <div className="ribbon back"><div>{[...services, ...services, ...services, ...services].map((s, i) => <span key={i}>{s.name}</span>)}</div></div>
              <div className="ribbon"><div>{[...services, ...services, ...services, ...services].map((s, i) => <span key={i}>{s.name}</span>)}</div></div>
            </div>

            <section className="sky welcome">
              <div className="wrap row">
                <div className="mark"><i aria-hidden="true" /><i aria-hidden="true" /><Mark /></div>
                <div className="stack" style={{ flex: '1 1 340px' }}>
                  <h2>{t.welcomeH}</h2>
                  <Lit text={t.welcome} />
                  <p><Link className="btn btn-line" href={to('about')}>{t.aboutH}</Link></p>
                </div>
              </div>
            </section>

            <section className="rail">
              <div className="pin">
                <div className="wrap railhead">
                  <div className="stack" style={{ gap: 12 }}><h2>{t.svcH}</h2><p className="lead soft">{t.svcSub}</p></div>
                  <Link className="btn btn-navy" href={to('services')}>{t.viewAll}</Link>
                </div>
                <div className="track">
                  {services.map((s) => (
                    <a key={s.id} className="tile" href={`${to('services')}#${s.id}`}>
                      <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path pathLength={1} d={s.icon} /></svg>
                      <span><h3>{s.name}</h3><p>{s.desc}</p></span>
                    </a>
                  ))}
                </div>
              </div>
            </section>

            <section className="navy why">
              <div className="photo"><img src="/michu/team.webp" alt="" width={606} height={405} loading="lazy" /></div>
              <div className="wrap stack">
                <h2>{t.whyH}</h2>
                <p className="lead soft">{t.whySub}</p>
                <div className="reasons">
                  {why.map((w) => (
                    <div key={w.title}><h3>{w.title}</h3><p className="soft">{w.text}</p></div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'about' && (
          <>
            {intro(t.aboutH, t.aboutSub)}
            <section className="sky">
              <div className="wrap aboutus">
                <Lit text={t.aboutIntro} />
                <div className="doors">
                  <div className="door"><h2>{t.missionH}</h2><p>{t.mission}</p></div>
                  <div className="door"><h2>{t.visionH}</h2><p>{t.vision}</p></div>
                </div>
              </div>
            </section>
            <section>
              <div className="wrap valuesrow">
                <h2>{t.valuesH}</h2>
                <div className="flower">
                  {values.map((v) => (
                    <div key={v.title} className="petal"><h3>{v.title}</h3><p>{v.text}</p></div>
                  ))}
                </div>
              </div>
            </section>
            <section className="navy">
              <div className="wrap row">
                <div className="meet" style={{ flex: '0 1 440px', margin: '0 auto' }}><Doctor alt={doctorAlt} /></div>
                <div className="stack" style={{ flex: '1 1 380px' }}>
                  <h2>{t.meetH}</h2>
                  <p style={{ lineHeight: 1.4 }}><strong className="accent" style={{ fontSize: 25 }}>{t.doctor}</strong><br />{t.role}</p>
                  <p className="soft">{t.bio1}</p>
                  <h3 style={{ fontSize: 21 }}>{t.expH}</h3>
                  <ul className="dots" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(min(240px,100%),1fr))', columnGap: 48 }}>
                    {expertise.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                  <p className="soft">{t.bio2}</p>
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'services' && (
          <>
            {intro(t.svcH, t.svcPageSub)}
            <section>
              <div className="wrap deck">
                {services.map((s, n) => (
                  <article key={s.id} id={s.id} className="card" style={{ '--n': n } as CSSProperties}>
                    <Art d={s.icon} />
                    <div className="stack">
                      <h2>{s.full}</h2>
                      <p className="lead">{s.desc}</p>
                      <p><Link className="btn cardbtn" href={`${to('appointment')}#${s.id}`}>{t.book}</Link></p>
                    </div>
                    <ul className="ticks">{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {page === 'appointment' && (
          <>
            {intro(t.bookH, t.bookSub)}
            <section className="blue">
              <div className="wrap row" style={{ alignItems: 'flex-start' }}>
                <ol className="steps">
                  {steps.map((s, n) => <li key={s}><span>{n + 1}</span>{s}</li>)}
                </ol>
                <BookingForm t={t} services={services.map((s) => ({ id: s.id, name: s.name, option: s.option }))} />
              </div>
            </section>
          </>
        )}

        {page === 'contact' && (
          <>
            {intro(t.contactH, t.contactSub)}
            <section>
              <div className="wrap board">
                <div className="cell phone">
                  <h2>{t.phoneH}</h2>
                  <a className="big" href={`tel:${PHONE}`}>0916182828</a>
                  <p>{t.emergNum}<br />{t.emerg}</p>
                </div>
                <img className="poster" src="/michu/poster.webp" width={640} height={640} alt="Michu Clinic poster: Dr. Segni Feyisa, OB/GYN specialist, phone 0916182828, with a list of services" />
                <div className="cell hours"><h2>{t.hoursH}</h2><p>{t.h1}<br />{t.h2}<br />{t.h3}</p></div>
                <div className="cell tg"><h2>Telegram</h2><p>{t.joinTg}</p><a className="textlink" href={TELEGRAM}>@drsegnimichu</a></div>
                <div className="cell addr"><h2>{t.addrH}</h2><p>{t.addr}<br />{t.addr2}</p><p>{t.parking}</p><a className="textlink" href={MAP_LINK}>{t.map}</a></div>
              </div>
            </section>
            <iframe className="map wrapmap" src={MAP_EMBED} title={t.addrH} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <section className="sky">
              <div className="wrap stack">
                <h2>{t.connectH}</h2>
                <p className="lead">{t.connect}</p>
                <div className="btns">
                  <a className="btn btn-navy" href={TELEGRAM}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" style={{ marginRight: 10 }}><path d="M21 4L3 11l6 2.5L19 6l-7.5 9L17 20z M9 13.5V20l2.8-3.6" /></svg>
                    {t.joinTg}
                  </a>
                </div>
              </div>
            </section>
          </>
        )}

        {page !== 'appointment' && (
          <section className="blue cta">
            <Arches />
            <div className="wrap">
              <h2>{t.ctaH}</h2>
              <p className="lead">{t.cta}</p>
              <div className="btns">
                <Link className="btn btn-white" href={to('appointment')}>{t.book}</Link>
                {page !== 'contact' && <Link className="btn btn-light" href={to('contact')}>{t.findUs}</Link>}
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="navy foot">
        <div className="wrap cols">
          <div style={{ maxWidth: 280 }}>
            <Mark className="logo" />
            <p className="wordmark">{t.brand}</p>
            <p style={{ marginTop: 12 }}>{t.tagline}</p>
          </div>
          <div className="col links"><strong>{t.quick}</strong>{navLinks}</div>
          <div className="col"><strong>{t.infoH}</strong><a href={`tel:${PHONE}`}>0916182828</a><span style={{ padding: '7px 0' }}>{t.addr}</span></div>
          <div className="col"><strong>{t.follow}</strong><a href={TELEGRAM}>Telegram @drsegnimichu</a></div>
          <div className="end">
            <span>© {new Date().getFullYear()} {t.brand}. {t.rights}</span>
            <span>{t.devBy} <strong style={{ fontSize: 16 }}>{t.devName}</strong>, <a href={`tel:+251${DEV_PHONE.slice(1)}`} style={{ display: 'inline-block' }}>{DEV_PHONE}</a></span>
          </div>
        </div>
        <p className="giant" aria-hidden="true">{{ en: 'Michu', am: 'ሚቹ', om: 'Michuu' }[lang]}</p>
      </footer>
      <a className="ring-call" href={`tel:${PHONE}`} aria-label={t.callNum}>
        <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z" /></svg>
      </a>
      <Motion page={`${lang}-${page}`} />
      <div className="callbar">
        <a className="btn btn-line" href={`tel:${PHONE}`}>{t.call}</a>
        <Link className="btn btn-navy" href={to('appointment')}>{t.book}</Link>
      </div>
    </div>
  )
}
