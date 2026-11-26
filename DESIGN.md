# Portfolio – design notes

The loom concept was dropped after review (Jan: too much). What remains is the type and colour system, with information order as the main idea.

## Principles
- Serif (Brygada 1918) for headings only; all reading text, labels and data are in Geist.
- Text has one left edge and one measure (680px) per column; only figures go wider.
- Every case study row on the home page reads in the same order: product, headline, type, my part, link.
- The case study rail holds the job details and the contents. The content column opens on the statement headline.

## System
| Role | Hex | Use |
|---|---|---|
| paper (len) | `#E9E7E1` | ground, a grey linen, not warm cream |
| paper-2 | `#F3F2EE` | raised surfaces, figure wells |
| ink | `#1A1930` | text, an indigo-black |
| muted | `#5E5C6E` | secondary text |
| line | `#CBC7BE` | hairlines |
| indigo | `#3D2FD6` | the single accent: links, active states, the line |
| night | `#17162C` | loom panel and contact block |

Pasiak stripes on the loom only: violet `#6D4AFF`, weld `#D9B43A`, madder `#C2452F`, green `#2F7A57`, linen `#E9E7E1`.

- **Type:** Brygada 1918 (a Polish serif revived from 1918 type) for display and lead text; Geist for UI, body and data. Display tracking is negative; body text is 17px at 1.55 leading.
- **Grid:** 12 columns, 24px gutter, 1360px maximum width, left-aligned throughout.
- **Shape:** 2px radius on panels and figures, pills for the skill list only.
- **Motion:** one ease, `cubic-bezier(0.22, 1, 0.36, 1)`. The loom runs on one rAF clock, paused off screen, and is static under reduced motion. Hover underlines pass like a shuttle (scaleX from the left).

## Layout
- **Home:** the top bar, then the hero (headline and intro on the left, the loom on the right), then the work list. Orion is a wide feature row; the other two case studies sit in staggered columns; Beyond UX is a plain index row. A dark contact block closes the page.
- **Case study:** a sticky left rail holds the woven swatch, the job details, my part, and the contents, which a thread joins with an active marker. The content column opens straight on the statement headline.

## Genericness check
- The cream-and-terracotta default was swapped for grey linen and indigo, so the only warm colours are pasiak threads.
- All-caps eyebrows became sentence-case labels in muted Geist.
- The hero is not a centred blob. The visual is a working loom tied to Jan's own sentence.
