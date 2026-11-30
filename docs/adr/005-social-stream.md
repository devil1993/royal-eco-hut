# 005. Social stream: curated first, API fetch later

Status: Accepted

## Context
The client requires the site to link to their social media content stream. Third-party widgets (Elfsight, SnapWidget) clash with the design and load heavy scripts. The Instagram API needs a token and a server-side call.

## Decision
Launch with a hand-curated `social.json` (image, caption, permalink) rendered in our own styling, plus plain icon links to Facebook and Instagram. Later, optionally, fetch posts at build time through the Instagram API, using a token held in an environment variable and a scheduled rebuild.

## Consequences
- No runtime scripts and no widget styling.
- The curated feed needs a manual refresh until the API step is done.
- The token expires periodically and must be renewed.
