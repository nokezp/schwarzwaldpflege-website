# Quality review

Step 08 adds a browser-based quality gate on the built static site. The original Stitch references remain immutable.

## Automated coverage

- All generated content routes and the 404 document at 390px and 1440px.
- Additional reflow checks at 320px, 768px, 1024px and 1280px on key pages.
- Browser errors, failed resources, local font loading, image decoding, horizontal overflow, page language, main landmark and heading structure.
- axe-core checks tagged WCAG 2.0 and 2.1 A/AA on every primary viewport.
- Native mobile disclosure, keyboard skip link, navigation and FAQ interaction.
- Full-page screenshots and a JSON report in the browser-quality CI artifact.

Browser tooling is installed into an isolated temporary directory using pinned direct versions. It does not modify the site dependencies or Yarn lockfile. The transitive QA tool dependencies are not locked in the website repository.

## Local execution

Build the site and start Astro preview in one terminal:

```bash
corepack yarn install --immutable
corepack yarn check
corepack yarn preview --host 127.0.0.1 --port 4321
```

In another terminal, install the isolated QA tools and run the browser checks:

```bash
export QA_TOOLS="$(mktemp -d)"
npm install --prefix "$QA_TOOLS" --no-fund --save-exact playwright@1.66.0 axe-core@4.14.1
node "$QA_TOOLS/node_modules/playwright/cli.js" install chromium
node tests/browser/quality.mjs
```

The generated screenshots and report are under `test-results/browser/`.

## Release blockers

Automated accessibility results are not a WCAG certification. Human keyboard, screen reader and visual review remain necessary. The first screenshot artifact is a review candidate, not an approved pixel regression baseline. Compare it to the original Stitch HTML at 1440px and 390px after approved photographs are supplied.

The photo placeholders, legal drafts, verified recruitment availability, actual hosting/privacy configuration and company approval remain outstanding. Run a Lighthouse review against the final preview hosting and real photos; local resource transfer sizes are diagnostic, not a Lighthouse score. Do not remove noindex or publish to the existing company domain before approval.
