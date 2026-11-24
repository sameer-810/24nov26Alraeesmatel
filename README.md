# AL RAEES Metal Utensils Manufacturing LLC - Website

Marketing website for AL RAEES Metal, Ras Al Khor, Dubai. Built with Next.js 14 (App Router),
Tailwind CSS, Framer Motion, GSAP, Lenis and React Three Fiber.

## Run locally

```bash
npm install
cp .env.example .env.local     # then fill in the SMTP values (see below)
npm run dev                    # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run extract` | Re-extract all images from the brochure PDF (`scripts/extract-images-from-pdf.js`) |
| `npm run extract:py` | Same, using PyMuPDF (`pip install pymupdf pillow`) |

## Where things live

| Path | Contents |
| --- | --- |
| `data/site.js` | Company name, phones, emails, address, map, WhatsApp number, nav links |
| `data/products.js` | The 21 product ranges and their brochure photos |
| `data/content.js` | Hero badges, stats, process steps, Why Us, gallery, testimonials, FAQ |
| `app/page.js` | Home page section order |
| `app/products/[slug]/page.js` | One page per product (static, indexed by search engines) |
| `app/api/contact/route.js` | Contact form endpoint (sends email over SMTP) |
| `public/images/extracted/` | Images cut from the brochure PDF |

## Before going live

1. **Testimonials** in `data/content.js` are samples. They are shown in development only and hidden
   in production while `testimonialsAreSamples` is `true`. Replace them with real, approved client quotes
   and set it to `false`.
2. **Stats** (`stats` in `data/content.js`): confirm projects delivered and years of experience with the owner.
3. **WhatsApp number** (`company.whatsapp` in `data/site.js`) is set to +971 50 585 3835. Change it if needed.

## Contact form email

The form posts to `/api/contact`, which sends the enquiry by SMTP to `CONTACT_TO`
(default `info@alraeesmetal.com`), with the customer's email as Reply-To.

| Variable | Example |
| --- | --- |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | `alraees2021@gmail.com` |
| `SMTP_PASS` | Gmail App Password (Google Account > Security > 2-Step Verification > App passwords) |
| `CONTACT_TO` | `info@alraeesmetal.com` |
| `CONTACT_FROM` | optional, e.g. `AL RAEES Website <alraees2021@gmail.com>` |

If SMTP is not configured the form shows "please call or WhatsApp us" instead of failing silently.
Spam protection: hidden honeypot field, minimum fill time, and a per-IP limit of 5 enquiries per 10 minutes.

## Deploy to Vercel

### Option A: Vercel CLI (no Git needed)

```bash
npm i -g vercel
vercel login
vercel                 # first run links the project and makes a preview deployment
vercel env add SMTP_HOST production    # repeat for SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO
vercel --prod          # production deployment
```

### Option B: GitHub + Vercel dashboard

1. Push this folder to a GitHub repository (`.env*` files are git-ignored; only `.env.example` is committed).
2. In Vercel: **Add New > Project**, import the repository. Framework preset: Next.js (defaults are correct).
3. **Settings > Environment Variables**: add the SMTP variables above for Production (and Preview if you want
   the form to work on previews).
4. Deploy. Every push to the main branch redeploys production.

Preview deployments are automatically marked `noindex` by `app/robots.js`.

### Connect www.alraeesmetal.com

1. Vercel project > **Settings > Domains** > add `alraeesmetal.com` and `www.alraeesmetal.com`
   (set `www` as primary; the site's canonical URL is `https://www.alraeesmetal.com`).
2. At the domain registrar, create the DNS records Vercel shows, usually:
   - `A` record for `@` pointing to `76.76.21.21`
   - `CNAME` record for `www` pointing to `cname.vercel-dns.com`
3. Wait for Vercel to show the domains as valid; HTTPS is issued automatically.

If the site will run on a different domain, set `NEXT_PUBLIC_SITE_URL` (e.g. `https://alraeesmetal.ae`) so canonical
links, the sitemap and social previews use it.

## After launch (SEO)

1. Google Search Console: add the domain, verify it (or set `GOOGLE_SITE_VERIFICATION` to the HTML-tag token),
   then submit `https://www.alraeesmetal.com/sitemap.xml`.
2. Google Business Profile: make sure the name, address, phone and website match `data/site.js` exactly.
3. Test a product page and the home page with Google's Rich Results Test and the
   [Open Graph preview](https://www.opengraph.xyz/).

Included SEO: per-page titles and descriptions, canonical URLs, `sitemap.xml` (home + 21 product pages),
`robots.txt`, Open Graph / Twitter images, and JSON-LD (LocalBusiness with geo coordinates, FAQPage, Product,
BreadcrumbList).
