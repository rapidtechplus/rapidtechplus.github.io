# ever.tech Review: what we adopt, and what we don't

**Reference site:** https://ever.tech/ (reviewed 2026-12-29, desktop)
**Purpose:** input for the Phase 44 redesign. We take structural patterns, not
copy, imagery, prices or brand. Everything we ship is written from our own
content collections.

## Page by page

| Page              | What works there                                                                                            | Decision for Rapid Tech Plus                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `/`               | Hero asks "what do you want to build?" with a text box and project-type chips                               | **Adopt**, with a live outline of services, people and first steps. The brief carries over to `/contact`                 |
| `/`               | Three ways to buy (people, agents, teams) shown side by side                                                | **Adopt** as our three engagement models, compared on the same rows                                                      |
| `/`               | Comparison table and "good fit / not a fit" lists                                                           | **Adopt** on `/why-us`; keeps the homepage short (owner feedback, Phase 42)                                              |
| `/`               | FAQ beside a small sticky action card                                                                       | **Adopt** as `FaqSection`, with our real contact details                                                                 |
| `/`               | Client logos, star counts, "3-12 months to 3-12 weeks"                                                      | **Skip**: we have no confirmed equivalents                                                                               |
| `/agents`         | "Agent does / operator does / you decide"                                                                   | **Adopt** as AI / engineer / you, which explains AI-native engineering concretely                                        |
| `/agents`,`/teams`| Named AI agents, hourly rates, paid trial                                                                   | **Skip**: we do not sell these                                                                                           |
| `/humans`         | Named engineers with photos and rates                                                                       | **Skip** until the owner supplies people and consent                                                                     |
| `/hire-us`        | Packages with prices                                                                                        | **Adopt the comparison, skip prices**: no confirmed rates                                                                |
| `/services`       | Joined card grid, then one long row per service with details                                                | **Adopt** the rows on `/services`; joined grids everywhere                                                               |
| `/approach`       | Split hero with the process listed in a side panel, linking into the page                                   | **Adopt** as the `aside` of `PageHero` on hubs and detail pages                                                          |
| `/expertise`      | Dense technology lists by layer                                                                             | Already covered by `/technologies`; restyled                                                                             |
| `/projects`       | Real screenshots, filters, budgets and durations                                                            | **Skip** until real, approved projects exist                                                                             |
| `/contacts`       | Office map, channel list                                                                                    | Channel list already exists; no map (one location)                                                                       |
| `/security`       | Plain statement of what is and is not certified                                                             | **Later**: valuable, but every line needs the owner's confirmation                                                       |
| `/co-founder-service`, `/cto-service` | Fractional leadership offers                                                            | **Skip**: not an offer we have                                                                                           |

## What we deliberately do differently

- **Light, not black.** Light-only is an owner decision (Phase 39/40).
- **Shorter homepage.** Theirs runs to 16 sections; ours stays at seven.
- **No decoration that carries no information.** No glows, gradient text,
  particles, or label above every heading.
