# Stitch fidelity review

The four user-provided mockup/preview pairs and the original exported HTML reveal differences in editorial layout, not a need for a new design system. This change restores the footer's desktop link density, contact card hierarchy, phone formatting, warm-white secondary contact button, service flower identity, image placement and asymmetric editorial grids. It also restores the contact page's prominent pink phone panel with a divided details list instead of four generic cards.

The five reviewed routes are Ambulante Pflege, Tagespflege, Über uns, Karriere and Kontakt. Their existing sections are retained and adjusted against the original HTML. The homepage, colors, typography, and original exports are not redesigned. Desktop density is corrected locally; touch layouts remain generous.

Known intentional differences: approved photos are still missing; the contact form and external map embed are not enabled. The blue contact section has an honest email action instead of an unconfigured form. Unverified business claims are not restored. The existing job availability caveat remains.

Automated browser QA checks functionality, not visual equivalence. After the CI passes, compare all five routes and the shared sections at the same viewport and zoom against the original desktop/mobile references before accepting visual fidelity.
