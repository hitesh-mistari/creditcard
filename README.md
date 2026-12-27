# CreditAdvisor

Static site. Build with `node build.mjs`; the finished site is in `dist/`. No packages to install.

- `data/affiliate-links.json`: paste each tracking link next to its card. Empty means the button goes to the bank's own page.
- `data/site.json`: domain, contact email, operator name and the date facts were last checked. The contact page appears once an email is set.
- `data/research/*.json`: fees, rates, caps, sources and an `unverified` list for each card. A card marked `closed` stops the build if it still has a review.
- `data/reviews.mjs`: reviews and the rules behind the yearly estimates.
- `data/guides.mjs`: worked examples, head-to-heads and category guides. Recheck the rupee examples when a rate or fee changes.
- `data/card-images.json` and `src/cards/`: card pictures saved from bank sites, each with its source. To add one, save `<slug>.webp` in `src/cards/` and add its size and source. A card without one gets a drawing. Keep every picture horizontal; turn upright cards on their side. The build warns about upright ones.
- `author` in `data/site.json`: name, role, bio and photo path. Until a name is set, pages carry the CreditAdvisor Editorial Desk byline.
- `data/ratings.mjs`: the review and editorial scores for each card. `src/rate.mjs` works out the final rating. Fill in `experience` only with something the reviewer has really done with that card.
- `src/fonts/`: Google Sans Flex, under the SIL Open Font License (`OFL.txt`).
- `data/categories.mjs`: category pages and their order.
- `data/search-pages.mjs`: extra pages for bank, RuPay and zero forex searches. Linked from the footer and `/cards/`. Recheck the rupee figures when a bank changes terms.

When a bank changes terms, update the facts, the review and its earning rules, then the `checked` date.
