# Design rule

Use a color theme similar to the live site at https://tutornetsolution.com. Do not invent a new palette. The cream and brown tokens in `src/app/globals.css` are placeholders. New UI uses the colors below.

## Palette

| Role | Color | Use |
| --- | --- | --- |
| Brand blue | `#0074D9` | Links, icons, primary fills |
| Heading blue | `#0065BD` | Large headings on light backgrounds |
| Deep blue | `#045CB4` | Hover and pressed states |
| Sky | `#329CF8` | Gradient end, highlights |
| Mist | `#C1E2FF` | Soft section washes, gradient start |
| Ice | `#9DD1FF` | Light blue panels |
| Page | `#FFFFFF` | Default background |
| Surface | `#F0F5FA` | Cool gray panels |
| Ink | `#0B0A0A` | Body text |
| Muted | `#54595F` | Secondary text |
| Line | `#D1D5DB` | Borders and dividers |
| CTA start | `#FD962F` | Warm button gradient start |
| CTA end | `#F84A42` | Warm button gradient end |
| On color | `#FFFFFF` | Text and icons on blue or warm fills |

Header wash: white into `#C1E2FF`. Feature bands: `#C1E2FF` into `#329CF8`. The main call to action can use `#FD962F` into `#F84A42`. Everything else stays in the blue, white, and cool-gray range.

## How to apply it

- Set these as the CSS variables in `src/app/globals.css` before building new pages.
- Prefer the brand blue for actions. Use the orange-red gradient only for the main call to action.
- Keep text on blue or orange at `#FFFFFF`, and check contrast.
- The logo’s navy and blue sit in this same family. Do not recolor the logo files.
- Do not add purple, green, cream, or brown as theme colors.
