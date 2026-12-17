# Repository instructions

Read docs/ARCHITECTURE.md, docs/CODING_STANDARDS.md and design/DESIGN.md before changes. This is a static-first Astro website, not a web application.

- Use Astro, strict TypeScript, Yarn and custom CSS. No React, Tailwind, database, CMS or persistent backend unless explicitly approved.
- One component per file; colocate component-specific CSS, types, helpers and tests in a PascalCase component folder when needed. Never define independent components inside another component.
- Keep pages focused on composition. Prefer direct imports over broad barrels; avoid circular dependencies.
- Preserve the approved Stitch design; do not reinterpret it. Centralize design tokens and shared layout.
- Use English identifiers and comments; visible content is German.
- Separate functions, methods, and logically independent blocks with blank lines. Prefer small functions, explicit types, early returns and type-only imports.
- Never suppress lint or type errors without a documented reason. No any, unsafe casts, unused code or untracked TODOs.
- Never commit secrets, patient data or unlicensed imagery.
- Run lint, format:check, typecheck and build before completion. Do not claim checks passed unless executed.
- Implement one approved milestone at a time. During design foundations, retain the noindex smoke page; do not implement production pages before shared layout and homepage milestones.

## Control flow

Always use braces and multiline bodies for if/else, for, for-in, for-of, while and do-while statements, even for a single return, continue or break. No inline control-flow bodies. Separate functions and methods with blank lines. Pin Node.js to 26.15.0 and Yarn to 4.19.0; review security releases before upgrading.

## Centralized business configuration

- Keep public, mutable company data in typed, read-only modules under `src/config/`: company identity, legal details, addresses, contact channels, opening hours, social links, navigation and site-wide SEO defaults.
- Never hardcode or duplicate these values in pages, components, templates, CSS, structured data or Markdown content. Import the relevant configuration or pass it as typed props. Derive telephone, email, directions and canonical links from their source values; never maintain duplicate link strings.
- Keep service descriptions, vacancies and other editorial content in content collections when implemented; do not turn every sentence into a configuration constant.
- Use environment variables for deployment-specific overrides and server-only secrets. Never expose SMTP credentials, tokens or private keys in browser code or static HTML. Public business information is not a secret.
- Unknown or unverified values remain null or empty collections until confirmed. Omit unavailable contact actions and metadata rather than publishing placeholders or invented details. Rebuild static output after configuration changes.
