# Lazack Organisation

Bilingual static corporate website built with Astro and plain CSS. English pages use `/`; Kiswahili pages use `/sw/`.

## Run locally

```sh
npm.cmd install
npm.cmd run dev
```

Create and preview a production build:

```sh
npm.cmd run build
npm.cmd run preview
```

Deploy the generated `dist/` directory to a static host that serves the generated folder/index routes. The owner should set the custom domain to `lazackorganisation.my.id` and configure HTTPS. Astro emits a custom `404.html`.

## Content and owner setup

- Product details and organization/contact placeholders: `src/config/site.ts`
- Page copy, bilingual navigation and interface labels: `src/content/pages.ts`, `src/content/home.ts` and `src/content/ui.ts`
- Shared layouts, page components and styles: `src/layouts/`, `src/components/`, and `src/styles/`
- SEO sitemap and crawler rules: `public/sitemap.xml` and `public/robots.txt`

Replace the `TODO_` values in `src/config/site.ts` with owner-approved logo/photo paths, contact details, social links, form delivery provider and hosting choice. Until configured, email/social/WhatsApp links are hidden. The contact form validates in the browser and explicitly reports that delivery is not configured; it does not claim success or send/store the message. A server-side endpoint, delivery integration, server validation and rate limiting remain necessary before enabling real submissions.

The projects page intentionally omits screenshots and implementation-technology claims that could not be verified from reachable public product pages. See the completion report for the live-site check and translation terms needing owner review.
