# Screen mapping

Source: three Stitch ZIP exports provided 2026-12-17. All mapped HTML files and original DESIGN.md are preserved byte-for-byte. Routes are provisional until legacy URLs are verified. No screenshot PNGs were included.

| Screen           | Astro route                     | Desktop                                           | Mobile                                           |
| ---------------- | ------------------------------- | ------------------------------------------------- | ------------------------------------------------ |
| homepage         | `/`                             | [HTML](stitch/desktop/homepage/code.html)         | [HTML](stitch/mobile/homepage/code.html)         |
| leistungen       | `/leistungen/`                  | [HTML](stitch/desktop/leistungen/code.html)       | [HTML](stitch/mobile/leistungen/code.html)       |
| ambulante-pflege | `/leistungen/ambulante-pflege/` | [HTML](stitch/desktop/ambulante-pflege/code.html) | [HTML](stitch/mobile/ambulante-pflege/code.html) |
| tagespflege      | `/tagespflege/`                 | [HTML](stitch/desktop/tagespflege/code.html)      | [HTML](stitch/mobile/tagespflege/code.html)      |
| ueber-uns        | `/ueber-uns/`                   | [HTML](stitch/desktop/ueber-uns/code.html)        | [HTML](stitch/mobile/ueber-uns/code.html)        |
| karriere         | `/karriere/`                    | [HTML](stitch/desktop/karriere/code.html)         | [HTML](stitch/mobile/karriere/code.html)         |
| job-details      | `/karriere/[slug]/`             | [HTML](stitch/desktop/job-details/code.html)      | [HTML](stitch/mobile/job-details/code.html)      |
| kontakt          | `/kontakt/`                     | [HTML](stitch/desktop/kontakt/code.html)          | [HTML](stitch/mobile/kontakt/code.html)          |
| pflegeberatung   | `/leistungen/pflegeberatung/`   | [HTML](stitch/desktop/pflegeberatung/code.html)   | [HTML](stitch/mobile/pflegeberatung/code.html)   |
| impressum        | `/impressum/`                   | [HTML](stitch/desktop/impressum/code.html)        | [HTML](stitch/mobile/impressum/code.html)        |
| datenschutz      | `/datenschutz/`                 | [HTML](stitch/desktop/datenschutz/code.html)      | [HTML](stitch/mobile/datenschutz/code.html)      |
| 404              | `/404`                          | [HTML](stitch/desktop/404/code.html)              | [HTML](stitch/mobile/404/code.html)              |

## Additional references

- [Cookie notice](stitch/mobile/cookie-hinweis/code.html): shared component, not a route. Implement only if required by actual tracking/consent needs.
- [Original design system](stitch/design-system/DESIGN.md).
- [board-01-brand-foundations](stitch/design-system/board-01-brand-foundations/code.html)
- [board-02-components-interaction-states](stitch/design-system/board-02-components-interaction-states/code.html)
- [board-03-editorial-botanical-patterns](stitch/design-system/board-03-editorial-botanical-patterns/code.html)
- [board-04-website-handoff](stitch/design-system/board-04-website-handoff/code.html)

## Open items

- Original screenshots: missing from ZIPs; export separately from Stitch if possible. HTML renders are secondary references and depend on external assets.
- Photos: external URLs; acquire approved local assets, confirm rights and authenticity before publication.
- The original DESIGN.md refers to standalone components and an images directory not included in the export; use Board 02 as the reference.
- Verify all company facts, job listings and legal copy before implementing.
- Preserve the original dual-font system (Crimson Pro for headings, Atkinson Hyperlegible for body). No Tailwind dependency in production.
- Foundation checks and homepage approval remain separate gates.
