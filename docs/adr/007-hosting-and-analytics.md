# 007. Hosting and analytics

Status: Accepted

## Context
The budget is free or near-free, and the site is static. The old site loaded Google Analytics and Microsoft Clarity.

## Decision
Host on Cloudflare Pages (free tier, global CDN, builds from Git). Netlify or GitHub Pages are acceptable fallbacks. Use free analytics only: Google Analytics 4 is acceptable to the client, and Cloudflare Web Analytics is the lighter alternative. Drop Clarity (session recording is unnecessary). Load analytics asynchronously and after content.

## Consequences
- No hosting cost.
- GA4 means a cookie notice may be needed, which we will keep minimal.
- Analytics ID goes in an environment variable.
