# 001. Astro static site, no server

Status: Accepted

## Context
The site is brochure content: a handful of pages, photography, and a WhatsApp link. There are no server-side needs. Many guests browse on phones with weak connections, and a small team must maintain it.

## Decision
Use Astro with static output. Pages are components, content comes from files, and the build emits plain HTML with zero JavaScript by default. Add small vanilla scripts only where needed (menu, gallery lightbox).

## Consequences
- Very fast on mobile, excellent SEO, free hosting.
- Content changes need a rebuild (automatic on push).
- No runtime server, so no database, forms or admin panel at launch.
- Rejected: Next.js (server-oriented, heavy), Eleventy (no built-in image pipeline), hand-written HTML (duplicated content, no image tooling).
