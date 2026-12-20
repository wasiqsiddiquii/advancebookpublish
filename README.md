# Advance Book Publish — Next.js website + Admin Dashboard

A modern, fully responsive website for **advancebookpublish.com**, built with Next.js 15 (App Router), React 19 and Tailwind CSS 4, plus an admin dashboard that manages the whole site.

## Quick start

```bash
npm install
cp .env.example .env.local      # then edit the values
npm run dev                     # http://localhost:3000
```

Admin dashboard: **http://localhost:3000/admin**

| Default login | |
|---|---|
| Email | `admin@advancebookpublish.com` (or `ADMIN_EMAIL`) |
| Password | `ChangeMe@2026` (or `ADMIN_PASSWORD`) |

➡️ Change it right away in **Admin → Login & Password**, and set a long random `ADMIN_SECRET` in production.

## What's inside

**Public site**
- Home: animated hero with 3D book, platform brand slider (Amazon, Kindle, Google Books, Barnes & Noble, IngramSpark, Forbes, Goodreads, Apple Books, Kobo, Audible…), services, animated stats, why-us, process, premium authors, portfolio, two-row testimonial marquee (pauses on hover), FAQ, CTA
- Service pages (same URLs as the old site): `/ghostwriting`, `/fiction-writing`, `/fantasy-writing`, `/action-adventure-writing`, `/horror-writing`, `/sci-fi-writing`, `/book-editing`, `/book-marketing`, `/book-publishing`, `/cover-design` — each with a quote form, features, process, testimonials, FAQ
- `/our-premium-author` — author website screenshots with names and clickable links
- `/portfolio` — filterable portfolio with website thumbnails and links
- `/about`, `/contact-us` (form + map), `/privacy-policy`, `/terms-conditions`
- AI chatbot robot (bottom-right): greets visitors on page load, eyes follow the mouse cursor, answers only brand-related questions, saves visitors who share an email as leads
- SEO: per-page meta, Open Graph, JSON-LD (Organization, Service, FAQ), `sitemap.xml`, `robots.txt`, GA4 / GTM / Search Console support

**Admin dashboard** (`/admin`)
Logo & favicon upload · announcement bar · header menu & dropdowns · footer & social links · contact details (multiple phones/emails) · SEO & analytics · home page content · services (add/edit/hide, with SEO) · premium authors · portfolio (upload thumbnail or "Auto screenshot") · testimonials · FAQs · brand slider · about page · privacy policy & terms (Markdown with preview) · chatbot settings · leads inbox with CSV export · change login.

## Storage

- **VPS / cPanel Node.js / Docker / local:** content is saved to `./data` (JSON) and uploads to `./data/uploads`. Back up the `data` folder.
- **Vercel / serverless:** the filesystem is read-only, so create a free **Upstash Redis** database and add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. Content and uploaded images are then stored in Redis automatically.

## AI chatbot

Works out of the box with a built-in, brand-only answer engine. For fully conversational AI, add `ANTHROPIC_API_KEY` (or `OPENAI_API_KEY`). The bot is instructed to refuse anything not related to Advance Book Publish and its services.

## Deploy

```bash
npm run build
npm start            # serves on port 3000
```

Behind HTTPS the admin cookie is `secure`. If you test `npm start` over plain http on a server, set `ALLOW_HTTP_ADMIN=1` temporarily.

## Notes

- Author & portfolio screenshots were captured from the live sites and live in `public/screens`. The Ann Iona Warner site's styles weren't loading at capture time, so a designed placeholder thumbnail is used — replace it in **Admin → Portfolio** (Upload or Auto screenshot) once that site is fixed.
- Logo and favicon were taken from the previous site (`public/brand`).
- Home-page stats use figures already on the old site (1,000+ reviews, 4.5 rating) and factual distribution facts — update them in **Admin → Home Page**.
- Privacy Policy and Terms are a solid starting template; have them reviewed for your business.
