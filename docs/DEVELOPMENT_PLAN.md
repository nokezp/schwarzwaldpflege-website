# Development plan

## Delivery policy

Use one focused pull request per milestone. Never implement all pages in a single change. The original approved Stitch HTML, screenshots and DESIGN.md are immutable design references, not production source. Use Astro and custom CSS; do not copy Tailwind runtime dependencies. Follow AGENTS.md and CODING_STANDARDS.md. No milestone is complete until its applicable checks pass and visual deviations are reviewed.

| Step | Scope               | Acceptance gate                                                                                                                                                                                       |
| ---- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 00   | Foundation          | Verify pinned Node and Yarn, resolve dependencies, commit yarn.lock, lint, formatting, typecheck, security review, static build and simple CI.                                                        |
| 01   | Stitch import       | Archive approved desktop/mobile HTML and screenshots, original DESIGN.md and permitted assets. Inventory screens, map routes, identify missing references and asset rights. No production UI changes. |
| 02   | Design foundations  | Extract verified tokens, typography, spacing, responsive rules, self-hosted fonts, and reusable UI primitives. Compare with references.                                                               |
| 03   | Shared layout       | Implement base layout, header, navigation, footer and mobile menu using central configuration. Verify keyboard interaction, layout and mobile navigation.                                             |
| 04   | Homepage            | Implement each section as its own component. Compare full-page screenshots at 1440 and 390 CSS pixels with approved designs. Obtain visual approval before other pages.                               |
| 05   | Services            | Implement overview, reusable content-driven service detail template, six service entries, and dedicated Tagespflege page.                                                                             |
| 06   | Company and careers | Implement Über uns, Karriere and reusable job detail template. Use verified content only.                                                                                                             |
| 07   | Contact and legal   | Implement Kontakt, Pflegeberatung, Impressum, Datenschutz and 404; add contact delivery only after privacy and hosting decisions.                                                                     |
| 08   | Quality review      | Check responsive layouts, keyboard navigation, axe, contrast, SEO, links, Lighthouse and visual regression. Add focused tests; no fake facts or unlicensed assets.                                    |
| 09   | Preview and release | Produce protected or noindex demo, verify content, legacy URL redirects, hosting, consent where needed, and production readiness. Release only with approval.                                         |

## Current state

Foundation and 29 original HTML references were merged in PR #1. Design tokens, self-hosted fonts, reusable primitives and dependency-audited CI were merged in PR #2. Step 03 introduces the shared layout and static smoke tests; visual and keyboard review remains pending. Original PNG screenshots and permitted local photography are still missing. The preview remains noindex and links to planned routes that will be implemented in later milestones.

## Definition of done

- Follow the approved design, with documented necessary accessibility corrections.
- Reuse shared components, typed business configuration and design tokens.
- No hardcoded duplicate company contact data, invented facts or inline control-flow bodies.
- Run lint, format:check, typecheck and build; add browser and accessibility checks as applicable.
- Record checks actually executed, screenshot comparison results, deviations, blockers and next steps in each pull request.
