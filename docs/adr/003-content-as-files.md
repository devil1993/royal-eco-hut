# 003. Content as files, no CMS at launch

Status: Accepted

## Context
Client copy must live in one place, not in components. The team is small and there is no server. A CMS adds cost and moving parts before the content is even settled.

## Decision
Keep all client-facing content in `src/content/` as Markdown, JSON and YAML, validated by Astro content collections. Unconfirmed facts are written as `TODO(client)` placeholders. A Git-based CMS (Pages CMS or Decap) may be added later without changing the content format.

## Consequences
- Simple, versioned, reviewable content.
- Non-technical staff can't edit directly until a Git-based CMS is added.
- Contact details and the phone number sit in one config file.
