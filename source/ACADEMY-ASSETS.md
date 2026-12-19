# Academy illustration manifest

All Academy artwork is **original vector illustration written as code** for Alarashi Journey (formerly NutriQuest) (`src/academy/art.jsx`).
No stock images, no generated raster images, no scraped supermarket or third-party artwork, no trademarks,
no photos of people. Each picture is inline SVG: it ships inside the app bundle, makes no network requests,
works offline after the first visit and adapts to light/dark theme where a panel colour is used.

Labels inside diagrams are real text layers (or numbered markers whose text is an HTML legend under the figure, so it stays readable on small phones) filled from `src/academy/en.js` / `ar.js`, so English and Arabic share
the same artwork. Diagrams are not mirrored for Arabic; the German nutrition table stays left-to-right on purpose.

| Asset ID | Used in | viewBox | Text layer | Purpose / guardrail | Status |
|---|---|---|---|---|---|
| `academy-cover` | Academy landing | 1200×560 | none (decorative, empty alt) | Table seen from above (bread, lentils, olive oil, tomato, cucumber, water) flowing into cell motifs. No single "ideal meal" implied. | Published (v0.7) |
| `energy-hero` | Energy card + chapter | 1200×675 | none (decorative) | Morning table, sunrise, heartbeat line, walking figure. Does not show food turning instantly into energy. | Published (v0.7) |
| `energy-body` | Energy → Inside your body | 910×350 | 3 panel titles | Rest / digestion / movement. No percentages or invented shares. | Published (v0.7) |
| `energy-factors` | Energy → What is it? | 640×450 | 5 names + numbers | Bars to scale for EU Annex XIV factors 4 / 4 / 9 / 2 / 2.4; exact kJ and kcal values in the HTML table beside it. | Published (v0.7) |
| `protein-hero` | Protein card + chapter | 1200×675 | none (decorative) | Lentils, eggs, yoghurt and an abstract building-block pattern. Not a bodybuilding image. | Published (v0.7) |
| `protein-amino` | Protein → Inside your body | 600×640 | 6 labels | Protein → amino acids → tissue / enzyme / antibody. Caption says it is simplified and not all protein becomes muscle. | Published (v0.7) |
| `protein-functions` | Protein → Why it matters | 910×320 | 3 panel titles | Tissue renewal, enzyme activity, immune defence. No repair or immunity claims beyond the text. | Published (v0.7) |
| `labels-hero` | Labels card + chapter | 1200×675 | none (decorative) | Two fictional unbranded packs and a magnifying glass. No readable fake numbers. | Published (v0.7) |
| `labels-compare` | Labels → Compare on the same basis | 640×420 | names + calculated values | Made-up example: 200 g cup 152 kcal (76/100 g) vs 125 g cup 98 kcal (78.4/100 g). | Published (v0.7) |
| `labels-anatomy` | Labels → Reading a label | 580×560 | German label text + 7 numbered markers; localized legend in HTML | Fictional biscuit label, internally consistent: 18 g fat, 52 g carbs, 6 g protein → 394 kcal / 1652 kJ with EU factors. Correct German EU terms. | Published (v0.7) |
| `carbohydrates-hero` | Carbohydrates card + chapter | 1200×675 | none (decorative) | Bread, oats, lentils, apple, dates, wheat; ochre. | Published (v0.7) |
| `carbohydrates-journey` | Carbohydrates → From table to cell | 920×520 | 6 numbered markers; HTML legend | Starch/sugars → glucose → blood → cells / liver-muscle storage; fibre drawn as its own path (not everything becomes glucose). | Published (v0.7) |
| `fats-hero` | Fats card + chapter | 1200×675 | none (decorative) | Olive oil, drop, walnuts, seeds, small dairy dish; blue/olive. | Published (v0.7) |
| `fats-roles` | Fats → Inside the body | 930×400 | 6 numbered markers; HTML legend | Cell membrane, vitamins A/D/E/K, three separate fat families. No molecular claims. | Published (v0.7) |
| `fibre-hero` | Fibre card + chapter | 1200×675 | none (decorative) | Lentil soup, rye bread, oats, apple, leaves. | Published (v0.7) |
| `fibre-gut` | Fibre → An unusual nutrient | 920×470 | 5 numbered markers; HTML legend | Simplified gut; water holding, bulk and bacterial use as separate properties. Conceptual. | Published (v0.7) |
| `salt-hero` | Salt card + chapter | 1200×675 | none (decorative) | Salt bowl, bread, cheese, unbranded label; slate/sea blue. | Published (v0.7) |
| `salt-balance` | Salt → Salt and sodium | 920×400 | 2 panel labels + calculation (LTR) | Sodium in fluid balance and nerve signals; 400 mg × 2.5 = 1 g. Does not imply blood sodium follows salt eaten. | Published (v0.7) |
| `sugar-hero` | Sugar card + chapter | 1200×675 | none (decorative) | Whole apple, glass of juice, plain yoghurt, honey jar; rose/peach. | Published (v0.7) |
| `sugar-types` | Sugar → Three terms | 920×520 | 6 numbered markers; HTML legend | Nested categories: added ⊂ free ⊂ total; fruit and milk outside free sugars. Definitions, not amounts. | Published (v0.7) |
| `micronutrients-hero` | Micronutrients card + chapter | 1200×675 | none (decorative) | Family table: lentils, yoghurt, fish, vegetables; violet. | Published (v0.7) |
| `micronutrients-roles` | Micronutrients → Six examples | 930×440 | 6 nutrient names | Icons for oxygen transport, bone, calcium absorption, nerves, heart/muscle, enzymes. No dosage chart. | Published (v0.7) |
| `hydration-hero` | Hydration card + chapter | 1200×675 | none (decorative) | Water glass, soup, fruit, sunlit walk; cyan/sand. | Published (v0.7) |
| `hydration-balance` | Hydration → Inside the body | 920×470 | 6 numbered markers; HTML legend | Drinks/food in, kidneys regulate, losses via breathing, sweat, urine. No amounts. | Published (v0.7) |

- **Creator / source:** written as SVG code for this project by an AI assistant (Claude) at the owner's direction, reviewed by the owner. No external images, stock art, traced artwork or third-party logos were used. AI assistance does not by itself guarantee copyright protection; the project licence applies to the extent rights exist.
- **Licence:** CC BY-NC 4.0 as part of the project's own illustrations (see LICENSE.md); no third-party attribution required.
- **Size:** all ten illustrations together are about 20 KB of the app bundle (before compression) — far below the 1 MB image budget. Nothing is downloaded when the tab opens.
- **Accessibility:** decorative art is `aria-hidden`; informative diagrams are `role="img"` with a localized `aria-label` (the figure's `alt`) and a visible localized caption next to an explanation in the text.
- **Version:** 1 (v0.5).
- **Not done yet:** painterly, hand-drawn hero artwork as described in the brief. The heroes are clean vector scenes; a painted set can replace them later by swapping the component behind the same asset ID.

## Inventory (v0.7.1)

- **Academy:** 24 illustrations — 1 cover, 10 chapter heroes, 13 teaching figures (`src/academy/art.jsx`).
- **App icons:** `favicon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` — an abstract ring and four-point star drawn in code for this project (v0.1). No letters or brand marks.
- **Shortcut icons:** `sc-add.png`, `sc-quick.png`, `sc-scan.png` — simple glyphs drawn in code for this project.
- **Navigation icons:** `src/icons.jsx` — line icons drawn in code for this project (v0.6).
- **Achievement symbols, food letter badges:** text glyphs and CSS shapes; no image files.
- **Screenshots:** none are published in the repository or releases.
- **Not distributed:** product photos taken by users (stored only on their devices) and Open Food Facts product images (loaded from Open Food Facts at display time, under CC BY-SA, with attribution).

Audited 19 December 2026 for v0.7.1.
