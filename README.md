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

## Photographs

The pictures in `public/img/` (the story photos in `public/img/work/`, plus `set.jpg` and `family.jpg`) are The Tushar Studio's own work and show its clients. They are web-size copies used for this demo only and belong to the studio. Please don't reuse them elsewhere.

The logo (`public/img/logo-horizontal.png`) is a concept and is not yet approved by the studio.
