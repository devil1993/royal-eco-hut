# 005. Social stream: curated first, JSON feed later

Status: Accepted (revised after review)

## Context
The client requires the site to link to their social media content stream. Embedded widgets (Elfsight, SnapWidget) are not forbidden, but they load third-party scripts, can set cookies, carry branding on free tiers, and limit styling. Their real advantage is automatic updates with no token handling.

## Decision
Launch with a hand-curated `social.json` (image, caption, permalink) rendered in our own markup, plus plain links to Facebook, Reels and Instagram. Later, fetch posts at build time from a feed service that outputs JSON (such as Behold) or from the Instagram API, and render them in the same markup. A lazy-loaded embed is acceptable only for Facebook Reels.

## Consequences
- Design and speed stay under our control; no widget scripts by default.
- The curated feed needs a manual refresh until the feed step is done.
- A feed service adds a vendor dependency and possibly a fee, to be weighed then.
