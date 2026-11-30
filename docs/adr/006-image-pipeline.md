# 006. Image pipeline and swappable photo slots

Status: Accepted

## Context
Image rights are unconfirmed and the old photos are small (mostly 600x400). The client will supply new photos, so layouts must survive a swap.

## Decision
Keep images in `src/assets/` and let Astro generate responsive AVIF/WebP with `srcset` at build time. Every photo is referenced from a content file with alt text, a focal point and an aspect ratio, never hardcoded in a page. Photos from `source/` are placeholders only. Hero images target 2400px wide originals.

## Consequences
- A photo swap means replacing a file and its content entry.
- Alt text is required by schema, which supports accessibility.
- Large originals stay out of the shipped payload.
