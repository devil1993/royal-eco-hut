# 002. Plain CSS with custom properties

Status: Accepted

## Context
The design needs a restrained, bespoke look (Aman style), and the dependency list must stay small. Utility frameworks and UI kits push toward a template look.

## Decision
Write plain CSS using custom properties for colour, type scale and spacing, plus Astro's scoped styles. No Tailwind, no component library, no CSS-in-JS. Self-host a small number of fonts, using `font-display: swap`.

## Consequences
- No extra build dependency and a tiny CSS payload.
- Design tokens live in one file, so a rebrand is a quick change.
- More hand-written CSS, so discipline is needed to keep it organised.
