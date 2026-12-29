# Animation Guidelines

Motion answers something the visitor did. Nothing moves because it scrolled into
view, and nothing loops.

## Library

None. All motion is CSS in `app/globals.css`; the `motion` package was removed
in Phase 44 along with `Reveal` and `TextReveal`.

## In use

| Where                 | What                                      |
| --------------------- | ----------------------------------------- |
| Links, buttons, cells | Colour change, `--dur-fast` (0.18s)       |
| Menus                 | Panel fades and settles on open           |
| Brief outline         | Content fades in when the type changes    |
| FAQ                   | Answer fades in, chevron turns            |
| Contact form          | Short shake on an invalid submit          |
| Process stages        | The current stage is marked while reading |

## Rules

- Animate `transform`, `opacity` and colour only.
- Feedback under 0.2s, arrivals under 0.5s.
- Content is visible without JavaScript and before any animation runs.
- `prefers-reduced-motion: reduce` turns off smooth scrolling and entrances. In
  React, read it with `lib/use-motion-preference.ts`.
