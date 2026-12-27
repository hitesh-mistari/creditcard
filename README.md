# CardBahi

Static site. Build with `node build.mjs`; the finished site is in `dist/`. No packages to install.

- `data/affiliate-links.json`: paste each tracking link next to its card. Empty means the button goes to the bank's own page.
- `data/site.json`: domain, contact email, operator name and the date facts were last checked. The contact page appears once an email is set.
- `data/research/*.json`: fees, rates, caps, sources and an `unverified` list for each card. A card marked `closed` stops the build if it still has a review.
- `data/reviews.mjs`: reviews and calculator rules.
- `data/categories.mjs`: category pages and their order.

When a bank changes terms, update the facts, the review and its calculator rules, then the `checked` date.
