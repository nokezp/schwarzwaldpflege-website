# Architecture

## Decisions

Single repository; Astro static output, strict TypeScript, Yarn with node-modules linker, custom CSS. Node is build tooling, not a production server. Content collections will hold structured local content when needed. No runtime database, authentication, separate API, CMS or React in the initial scope.

A contact endpoint may later be added as a small serverless function after hosting and privacy decisions. No medical information should be requested.

## Boundaries

| Directory | Responsibility |
| --- | --- |
| src/pages | File-based routing and composition |
| src/layouts | Shared page layouts |
| src/components/ui | Reusable primitives |
| src/components/layout | Header, footer, navigation |
| src/components/sections | Page-specific sections, grouped by page |
| src/components/forms | Reusable forms |
| src/components/seo | Metadata helpers |
| src/content | Structured content |
| src/config | Company and navigation configuration |
| src/styles | Tokens, reset, typography, global rules |
| src/assets | Build-processed images and brand assets |
| public | Static assets and self-hosted fonts |
| tests | Cross-page browser and accessibility tests |
| design | Approved design references |

Shared components must not depend on pages. Keep data separate from presentation. Prefer direct imports. Add directories and dependencies only when needed.
