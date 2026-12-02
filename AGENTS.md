# Posted Consulting

Marketing site for Posted Consulting. Astro + Tailwind CSS v4 + Keystatic CMS,
deployed to Cloudflare (static pages; only `/keystatic` and `/api/keystatic` run
in a Worker).

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

- Site: http://localhost:4321 — CMS: http://localhost:4321/keystatic
- In dev, Keystatic saves straight to files in `src/content/`. In production it
  uses Keystatic Cloud and commits to GitHub.
- Run `npm run build` to check changes; it fails on content that doesn't match
  the schema.

## Content and CMS

- **Two schemas, keep them in step.** Fields are defined in `keystatic.config.ts`
  (the editor) and again in `src/content.config.ts` (Zod, what pages read). Add,
  rename or remove a field in both.
- Singletons (Site settings, Home, About, Contact) live in
  `src/content/singletons/` and are read through helpers in `src/lib/content.ts`
  (`getSettings`, `getHome`, `getAbout`, `getContact`).
- Collections: `services`, `caseStudies`, `testimonials`, `faqs`, `team`, `pages`.
  Sort ordered collections with `byOrder`.
- Relationships are stored as slugs: `caseStudies.service` and
  `testimonials.services` point at service entry ids.
- Rich text is Markdoc and only in content fields (the file body). Render it with
  `render(entry)` and wrap `<Content />` in `.rich-text`.
- Most fields are optional; pages must render cleanly when a field or image is
  empty (hide the element, don't show placeholders).
- FAQ categories are a select in `keystatic.config.ts`; their order and headings
  are listed in `src/pages/faqs.astro`. Update both together.

## Design

- Minimal by intent. Re-theme through the `@theme` tokens at the top of
  `src/styles/global.css` (`--color-brand`, `--color-ink`, `--color-muted`,
  `--color-line`, `--color-surface`, `--color-subtle`, fonts, `--radius-card`).
  Use these token utilities (`bg-brand`, `text-muted`, `border-line`…) rather
  than raw Tailwind colors.
- Shared classes in the same file: `.container-page`, `.btn` + `.btn-primary` /
  `.btn-secondary`, `.eyebrow`, `.field`, `.rich-text`.
- Build pages from `src/components/` (`Section`, `PageHeader`, `CtaBanner`,
  `ServiceCard`, `TestimonialCard`, `CaseStudy`, `NewsletterForm`) before adding
  new markup.
- Buttons with no link fall back to Site settings → Booking link
  (`resolveHref` in `src/lib/content.ts`), then `/contact`.

## URLs

- `build.format: 'file'` emits `about.html`; Cloudflare serves it at `/about`.
  Link without trailing slashes (`/services/social-media-services`).
- `public/_redirects` maps the old WordPress URLs. Add a line when a page moves.

## Documentation

Full documentation: https://docs.astro.build and https://keystatic.com/docs

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Keystatic fields](https://keystatic.com/docs/fields/text)
