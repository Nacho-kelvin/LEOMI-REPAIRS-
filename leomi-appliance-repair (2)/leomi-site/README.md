# Leomi Appliances website

React + Vite + React Router + Framer Motion + Lucide. Plain CSS in `src/styles`, Quicksand via `@fontsource-variable/quicksand`.

```bash
npm install
npm run dev      # development
npm run build    # production build in dist/
```

## Contact form
Copy `.env.example` to `.env` and set `VITE_FORMSPREE_ENDPOINT` to your Formspree form URL. Until it is set, the form opens WhatsApp with the entered details. (Photo attachments through Formspree need a plan that supports file uploads.)

## Where to edit
- Business details, hours, areas, testimonials: `src/config/site.js`
- Services, process steps, service FAQs: `src/data/services.js`
- General FAQs: `src/data/faqs.js`
- Photos: `src/assets/images` (optimised WebP, mapped in `index.js`)

SPA rewrites are included for Vercel (`vercel.json`) and Netlify (`public/_redirects`). Before launch, set absolute Open Graph URLs for your domain if you want rich link previews to work from static HTML.

## Customer reviews and enquiries: no database needed

This site has no backend and does not use Supabase or any database. Everything is static.

**Enquiries (repair request form) and feedback (review form)** share one setting:

1. Create a free form at https://formspree.io (or any Formspree-compatible service) and copy its URL.
2. Put it in `.env` as `VITE_FORMSPREE_ENDPOINT=...` (and in your Vercel project's Environment Variables).
3. Rebuild/redeploy. Submissions now arrive in your email inbox.

Until that is set, both forms open WhatsApp with the message pre-filled, so nothing is lost.

**Publishing a review (you stay in control):**

1. A customer sends feedback. You receive an email with a line called `paste_into_site`.
2. If you are happy with it (and the customer ticked the consent box), paste that line into the `TESTIMONIALS` list in `src/config/site.js`.
3. Redeploy. The home page automatically switches from the feedback invitation to a reviews slider.

Optional: set `VITE_GOOGLE_REVIEW_URL` to your Google Business review link to show a "Review Us on Google" button.
