# Stitch implementation rules

- Store approved originals under design/stitch/; never rewrite them into production code in place.
- Use HTML as a measurement and structure reference, screenshots as the visual reference, and DESIGN.md for design intent. Resolve discrepancies explicitly.
- Translate Tailwind utilities into semantic custom CSS and shared tokens. No Tailwind dependency or generated CDN script in production.
- Use one Astro component per file; colocate companion files when needed. Use central typed business configuration and local content collections.
- Keep image references and asset provenance. Download only assets with appropriate rights; do not publish mock imagery as real company photography.
- Compare desktop and mobile full-page screenshots at reference widths. Test intermediate widths, zoom, keyboard access and readability. Record visual deviations and accessibility corrections.
- Do not silently redesign, add features, change approved palettes or duplicate shared components.
- Finish the foundation and import inventory before implementing UI. Approve the homepage before implementing subsequent pages.
