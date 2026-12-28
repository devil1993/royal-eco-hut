# Plan and status

Stack decided: see `adr/`. Each step is a small commit.

1. [x] Foundations: git, docs, ADRs, claude.md cleanup
2. [x] Scaffold Astro, tokens, base layout, deploy config
3. [x] Content: extract copy and image inventory into `src/content/`, rewrite in the house tone, mark `TODO(client)`
4. [x] Design system: palette, type, spacing, components, image slots
5. [x] Pages: Home, Stay, Experiences, Surroundings, Gallery, Contact (Dining waits on client menu details)
6. [x] Social stream (curated JSON) and WhatsApp links with prefilled messages
7. [x] Design fixes: hero contrast, compact sound button, cropped mockup photos, `TODO(client)` values hidden on pages (`src/lib/content.ts`)
8. [ ] QA: Lighthouse mobile, keyboard and contrast, structured data, sitemap, analytics, launch

Not in scope at launch: backend, CMS, booking engine, payments, blog (pending client).
