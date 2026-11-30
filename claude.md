# Royal Eco Hut: Website Redesign

## Project summary
Redesign the website of **Royal Eco Hut**, a nature retreat in Nagrakata, West Bengal, India. The old site is a PHP template with generic, SEO-heavy copy that undersells the property. The new site is a static front end only: no server-side code and no backend at launch.

## Design direction
- Aesthetic: luxury eco-hospitality in the style of Aman Resorts (confirmed by the client). Also Six Senses and Sevora.
- Feel: calm, minimal, editorial. Generous whitespace, large photography, restrained palette, refined typography, slow and subtle motion.
- Showcase the **riverside location**, the **tea garden surroundings** and the **eco huts**.
- Copy tone: understated and sensory. No keyword stuffing and no generic "best resort in..." phrasing.
- Avoid: default widget styling, stock-template look, cluttered banners, heavy popups, loud colors.
- Must be fast on mobile and accessible (contrast, alt text, keyboard navigation).

## Decisions
Short ADRs (100-150 words each) live in `docs/adr/`. Summary:
- Astro, static output, no server. Plain CSS with custom properties. Content as Markdown/JSON files, no CMS at launch.
- Booking and enquiries: a `wa.me` WhatsApp link only. No form, no booking engine.
- Social stream required: curated JSON of posts (image plus permalink) first, optional build-time API fetch later. No third-party widgets.
- Hosting: Cloudflare Pages or similar free tier. Analytics: free tier only (Google Analytics is fine if free).
- Ask before adding dependencies and keep the list small.

## Content and asset rules
- **Image rights are unconfirmed.** Images in `source/` (saved from the old site) and the FusionStays gallery (`fusionstays.com/room/royal-eco-hut/`) are for audit and mockups only. The client will supply their own photos.
- Design layouts so photography can be swapped without rework.
- Never invent facts (amenities, prices, distances, awards, reviews). Use clear placeholders marked `TODO(client)`. This includes the phone number, which is a placeholder until the client confirms it.
- Social: Facebook `facebook.com/royalecohut`, Instagram `@royal.eco.hut` (the old site's JSON-LD says `royal_eco_hut`, so verify).

## Known constraints
- `royalecohut.com` and `royalecohut.in` block crawlers and the Wayback Machine has no usable copies. Don't scrape them. The old pages are saved in `source/` (git-ignored).
- The client call has happened: Aman look approved, own photos available, WhatsApp is the booking channel.

## Working agreements
- Plan before building. For any multi-file change, propose a short plan and wait for approval (the plan in `docs/plan.md` is approved).
- Work in small steps and keep each commit focused.
- Keep all client-facing copy in `src/content/`, not hardcoded in components.
- Secrets and API keys go in environment variables. Never commit them. Keep `.env.example` current.
- Keep this file short. Put longer notes in `docs/`.

## Reference docs
- `docs/plan.md`: phases and status
- `docs/adr/`: decisions
- `docs/client-questions.md`: open questions for the client

## Model and usage tips
- Default to Sonnet for building. Use Opus (`/model opusplan`) for architecture and hard bugs. Use Haiku for renames, copy tweaks and batch scripts.
- Run `/clear` when switching tasks and `/compact` on long ones. Reference file paths instead of pasting whole files.
