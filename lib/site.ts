/** The one main address. Every copy of the site points search engines here. Change it if the clinic gets its own domain. */
export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://michu-medium-clinik-mxmg.vercel.app'

/** The clinic's exact spot as 'latitude,longitude'. Empty until the clinic sends it. */
export const CLINIC_PIN: string = ''
/** The middle of Nagelle Arsi town, shown while CLINIC_PIN is empty. */
export const TOWN = '7.3527,38.6723'
