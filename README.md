# 🪩 Posted Consulting

Astro + Tailwind CSS v4 + Keystatic CMS, deployed to Cloudflare. Based on the
[web-pioneers-keystatic-and-the-cloud](https://github.com/ewuweblab/web-pioneers-keystatic-and-the-cloud) template.

```sh
npm install
npm run dev      # site at localhost:4321, CMS at localhost:4321/keystatic
npm run build
```

## Customizing the design

All colors, fonts and the card radius are tokens in `src/styles/global.css` (`@theme`).
Change `--color-brand` and every button, link and accent follows. Shared classes
(`.btn`, `.btn-primary`, `.btn-secondary`, `.eyebrow`, `.field`, `.rich-text`,
`.container-page`) are defined in the same file.

## Content (Keystatic)

| Keystatic           | File(s)                                | Used on                       |
| ------------------- | -------------------------------------- | ----------------------------- |
| Site settings       | `src/content/singletons/settings.yaml` | header, footer, booking links |
| Home / About / Contact page | `src/content/singletons/*`     | `/`, `/about`, `/contact`     |
| Services            | `src/content/services/*.mdoc`          | `/services`, `/services/[slug]` |
| Case studies        | `src/content/case-studies/*.mdoc`      | their service's page          |
| Testimonials        | `src/content/testimonials/*.yaml`      | chosen service pages, home (featured) |
| FAQs                | `src/content/faqs/*.mdoc`              | `/faqs`                       |
| Team                | `src/content/team/*.mdoc`              | `/about`                      |
| Other pages         | `src/content/pages/*.mdoc`             | `/[slug]`                     |

When you add a field in `keystatic.config.ts`, add it to `src/content.config.ts` too.

Any button without its own link uses **Site settings → Booking link**.

## Before launch

- Set `cloud.project` in `keystatic.config.ts` to your Keystatic Cloud project.
- Set the contact form endpoint (Contact page → Form action URL) and the
  newsletter endpoint (Site settings → Newsletter). Until set, the contact page
  shows an email button and the newsletter form is hidden.
- Add photos (hero, services, team) through Keystatic.
- `public/_redirects` maps the old WordPress URLs to the new pages.
