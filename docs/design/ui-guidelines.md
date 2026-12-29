# UI Guidelines

How to apply the [design system](./design-system.md) when building a screen.
Never let the site read as a generic agency template.

## Building a page

1. `PageHero` with a specific `h1`. If the page has an index or key facts, put
   them in `aside`; otherwise leave it out.
2. Sections, each opened by `SectionHead`. Say one thing per section.
3. `FaqSection` if there are real questions.
4. `CtaBanner`, always last. It joins the footer.

Do not set section backgrounds: banding is computed in CSS.

## Choosing a form for the content

| Content                               | Form                        |
| ------------------------------------- | --------------------------- |
| Options a visitor must choose between | Compared columns, same rows |
| Long list of destinations             | `Directory`                 |
| Items that need a sentence each       | Grid of `IconCard`          |
| Steps in order                        | Numbered stages             |
| Us versus alternatives                | `Comparison` table          |

Number things only when the order matters. Vary the form between neighbouring
sections; three grids in a row is a sign one of them should be a list.

## Writing

- Headings make a statement or name the thing. No label above them.
- Short words, active voice, sentence case.
- Link text names its destination. No trailing "→" typed into labels.
- Never add a statistic, client, quote or promise the owner has not supplied.
  Illustrative case studies carry their disclosure text.

## Do / Don't

**Do:** large type, solid colour, whitespace, hairlines, one clear action.
**Don't:** gradients, glows, pills, floating cards, icon tiles, scroll reveals,
all-caps labels, two primary buttons side by side.

## Before calling it done

Check 320, 375, 768, 1024, 1280, 1440 and 1920 px, the page with a keyboard, and
the same page with `.dark` on `<html>`. See
[`accessibility.md`](./accessibility.md) and the checklist in `CLAUDE.md`.
