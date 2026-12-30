# Michu Medium Clinic website

Website for Michu Medium Clinic (Dr. Segni Feyisa, OB/GYN specialist), Nagelle Arsi, in English, Amharic (`/am`) and Afaan Oromoo (`/om`).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

- **Text and translations:** `lib/content.ts`. Every entry is `[English, Amharic, Afaan Oromoo]`.
- **Pages:** `components/site/site-page.tsx`
- **Styles:** `app/site.css`
- **Pictures:** `public/michu/`
- **Appointment form:** opens a ready-written SMS to 0916182828 on the visitor's phone. Nothing is stored.

Set `NEXT_PUBLIC_SITE_URL` to the final address if the site is not hosted on Vercel.

Developed by Fenet Damena, 0966217113.
