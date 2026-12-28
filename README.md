# The Tushar Studio website

A fast, responsive, SEO-ready website for The Tushar Studio, a photo studio in Ghatkopar West, Mumbai (since 1984). Built with Next.js, React and TypeScript.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Settings (environment variables)

| Variable | Default | What it does |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://thetusharstudio.com` | Canonical URL, sitemap and structured data |
| `NEXT_PUBLIC_ALLOW_INDEXING` | off | Set to `true` at launch. Until then the site sends `noindex` and `robots.txt` blocks crawlers |

## Where things live

- `app/data.ts`: phone, email, address, services, FAQ and SEO constants. Change content here.
- `app/layout.tsx`: page title, description, Open Graph, and the LocalBusiness and FAQ structured data.
- `app/page.tsx`: the page sections. `app/Hero.tsx`, `app/Work.tsx`, `app/Enquiry.tsx` hold the interactive parts.
- `app/globals.css`: design tokens and all styles, written mobile-first.
- `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx`: SEO files served by Next.js.

## Photographs are not in this repository

The studio's photographs show its clients, including children, and the demo is private until the studio approves it. They are kept out of git on purpose (see `.gitignore`).

To run the site with pictures, put the studio's images here:

- `public/img/work/` with the files listed in `app/work-manifest.json`
- `public/img/set.jpg` and `public/img/family.jpg`

The logo (`public/img/logo-horizontal.png`) is a concept and is not yet approved by the studio.
