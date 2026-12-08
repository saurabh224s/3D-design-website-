# 3D Design Website

A Next.js 14 website featuring an interactive Three.js hero, motion-led content sections, a project gallery, and a contact form.

## Requirements

- Node.js 18.17 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Contact form setup

The contact form uses the Resend email API. Add these environment variables to a local `.env.local` file and to your deployment environment:

```env
RESEND_API_KEY=re_your_api_key
CONTACT_EMAIL=you@example.com
RESEND_FROM_EMAIL=Website Contact <contact@your-verified-domain.com>
```

Verify the sender domain in Resend before sending. The form returns a clear configuration error until all three values are set. Keep the API key server-side; do not prefix it with `NEXT_PUBLIC_`.

## Production build

```bash
npm run build
npm start
```

## Main structure

- `app/page.jsx` — homepage composition
- `app/api/contact/route.js` — validated contact endpoint
- `components/Hero3D.jsx` — React Three Fiber hero scene
- `components/HeroOverlay.jsx` — hero copy and call to action
- `components/AboutSection.jsx` — capabilities section
- `components/PortfolioGallery.jsx` — project cards
- `components/ContactSection.jsx` — contact form UI

## Notes

The portfolio entries are still sample content. Replace them with real projects, screenshots, and destination URLs before presenting the site as a finished portfolio.
