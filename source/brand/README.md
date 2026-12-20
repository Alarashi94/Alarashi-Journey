# Alarashi Journey — logo and usage

**The mark: "Seed to leaf".** Four dots grow along a rising path and open into a leaf: small daily steps
(constancy, habit) that grow into progress and a healthy lifestyle.

Designed for this project as original SVG geometry (circles and one leaf curve). The wordmarks are outlines of
Inter (English) and El Messiri (Arabic), both under the SIL Open Font License 1.1, which permits use in logos.
© 2026 Mohammad Eyad Alarashi. All rights reserved (see `/LICENSE.md`). Not trademark-cleared or registered.

## Files

| File | Use |
|---|---|
| `symbol.svg` | Main mark, colour, transparent background |
| `symbol-on-dark.svg` | Mark on the dark date-brown tile (lighter tints) |
| `symbol-black.svg` / `symbol-white.svg` | One-colour versions (print, stamps, embossing, photos) |
| `symbol-small.svg` | Small-size cut (two dots + leaf) for 32 px and below |
| `app-icon.svg` / `app-icon-maskable.svg` | Home-screen icons (cream tile; maskable keeps the mark in the safe zone) |
| `favicon.svg` | Browser tab icon (small cut on a rounded cream tile) |
| `lockup-en.svg` / `lockup-en-on-dark.svg` | Mark + "Alarashi Journey" |
| `lockup-ar.svg` | «آل رشي» + mark (right-to-left: mark on the right) |
| `lockup-stacked.svg` | Mark above both names |
| `symbol-1024.png`, `lockup-*.png` | Raster exports for quick sharing |

The app uses `favicon.svg` and PNGs rendered from `app-icon*.svg` (in `source/public/`), and draws the mark inline
in the header and welcome screen (`source/src/brand.jsx`), where it follows the light/dark theme.

## Colours

| Name | HEX | RGB | Use |
|---|---|---|---|
| Terracotta | `#C4572E` | 196 87 46 | Dots (light backgrounds) |
| Olive | `#5F7F24` | 95 127 36 | Leaf (light backgrounds), Arabic name in the stacked lockup |
| Date brown | `#3B2A20` | 59 42 32 | Wordmark, dark tile |
| Cream | `#F8EEDD` | 248 238 221 | App-icon tile, light backgrounds |
| Apricot | `#E8875A` | 232 135 90 | Dots on dark backgrounds |
| Spring leaf | `#A3C25A` | 163 194 90 | Leaf on dark backgrounds |

## App interface palette (v0.7.3)

The app's interface colours are derived from the logo. They live as CSS tokens in `source/src/styles.css`
(dark in `:root`, light in `:root[data-theme="light"]`); `tests/palette.test.js` checks their contrast.

| Role | Light | Dark |
|---|---|---|
| Background | warm ivory `#FAF6EE` | warm brown-black `#17120F` |
| Cards | `#FFFDF8` | `#271F1A` |
| Text | espresso `#2A1D15` | `#F7F1E8` |
| Secondary text | `#4F4036` | `#CDBFAF` |
| Buttons and active items | olive `#4F6B1D` | leaf green `#A3C25A` |
| Levels and XP | terracotta `#B0461F` | apricot `#E8875A` |
| Achievements | gold `#86590A` | gold `#E9C46A` |

Protein, carbs and fat, the status colours (on target / close / over) and the Academy topic colours are
separate tokens and keep their own meaning; terracotta and gold are accents, never status signals.

## Rules

- **Clear space:** keep at least the diameter of the largest dot free around the mark or lockup.
- **Minimum size:** full mark 32 px / 8 mm; below that use `symbol-small.svg` (down to 16 px).
- **Backgrounds:** cream, white or date brown. On photos use the one-colour white or black version.
- **Don't:** rotate or mirror the mark (the path must rise to the upper right — in Arabic layouts too),
  change the order or sizes of the dots, recolour it outside the palette, add shadows, outlines or gradients,
  or set the name in another typeface.
