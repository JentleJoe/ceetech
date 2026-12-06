# Ceetech Design Notes

## Brand constraints (fixed)

The color palette **is** the brand and must not change. Hue, saturation and
lightness values stay exactly as defined in `src/index.css`.

| Token          | Value (HSL)     | Hex      | Role                              |
| -------------- | --------------- | -------- | --------------------------------- |
| `ivory-gold`   | 54 100% 80%     | #FFF39A  | Primary brand color               |
| `jet-black`    | 0 0% 3%         | #070707  | Primary brand color               |
| `rich-gold`    | 42 85% 45%      |          | Darker gold, contrast-safe accent |
| `warm-gold`    | 50 85% 85%      |          | Light gold background             |
| `soft-gold`    | 52 40% 92%      |          | Subtle gold tint for sections     |
| `light-cream`  | 48 30% 96%      |          | Light neutral background          |
| `charcoal`     | 0 0% 15%        |          | Body text, softer black           |
| `medium-gray`  | 0 0% 45%        |          | Secondary text                    |

**What *can* change:** how and where these colors are used (proportion,
contrast, which surfaces carry gold vs. black), plus everything that is not
color: typography, borders, radius, shadows, spacing, layout, imagery
treatment, components and motion.

## Token mapping

The shadcn-style semantic tokens now resolve to brand colors only:
`primary` = jet-black on ivory-gold, `secondary` = soft-gold, `muted` =
light-cream / medium-gray, `accent` = warm-gold, `foreground` = charcoal,
`ring` = rich-gold, `border`/`input` = neutral gray (0 0% 90%).
The old brown theme, the unused dark theme, and the legacy alias names
(`warm-brown`, `light-tan`, `cream`, `sage`, `dark-brown`, `soft-beige`) are gone.

## Typography

- Headings: **Bodoni Moda** (`font-display`), default weight 500. A didone like
  the old Playfair, but with optical sizing and finer craft; it carries the
  gold-on-black luxury register.
- Body and interface: **Albert Sans** (`font-sans`, the default). Geometric, with
  round forms that echo the logo's lettering, and close to Inter's size so
  existing layouts did not shrink.
- Both are variable fonts, self-hosted from `public/fonts` (latin + latin-ext
  subsets) with metric-matched local fallbacks in `src/index.css`. No Google
  Fonts request.
- Headings use `text-wrap: balance`; body text `text-wrap: pretty`.

## Interaction defaults

- Keyboard focus: 2px jet-black outline, offset 3px; ivory-gold inside `.on-dark`
  regions (header, footer, floating social bar, dark pages).
- Text selection: ivory-gold background, jet-black text.
- `prefers-reduced-motion: reduce` collapses animations and transitions to their end state.
- Social profile links live in `src/components/SocialLinks.jsx` (one source).

## Current state (before cleanup)

- Fonts were Playfair Display + Inter via Google Fonts (replaced, see Typography).
- Radius: `--radius: 0.75rem`.
- Usage is dominated by `charcoal` (~280 uses) and `ivory-gold` (~180);
  `jet-black` is barely used (~8) despite being a primary brand color.
