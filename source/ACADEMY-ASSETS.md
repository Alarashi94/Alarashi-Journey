# Academy illustration manifest

All Academy artwork is **original vector illustration written as code** for NutriQuest (`src/academy/art.jsx`).
No stock images, no generated raster images, no scraped supermarket or third-party artwork, no trademarks,
no photos of people. Each picture is inline SVG: it ships inside the app bundle, makes no network requests,
works offline after the first visit and adapts to light/dark theme where a panel colour is used.

Labels inside diagrams are real text layers filled from `src/academy/en.js` / `ar.js`, so English and Arabic share
the same artwork. Diagrams are not mirrored for Arabic; the German nutrition table stays left-to-right on purpose.

| Asset ID | Used in | viewBox | Text layer | Purpose / guardrail | Review |
|---|---|---|---|---|---|
| `academy-cover` | Academy landing | 1200×560 | none (decorative, empty alt) | Table seen from above (bread, lentils, olive oil, tomato, cucumber, water) flowing into cell motifs. No single "ideal meal" implied. | Draft |
| `energy-hero` | Energy card + chapter | 1200×675 | none (decorative) | Morning table, sunrise, heartbeat line, walking figure. Does not show food turning instantly into energy. | Draft |
| `energy-body` | Energy → Inside your body | 910×350 | 3 panel titles | Rest / digestion / movement. No percentages or invented shares. | Draft |
| `energy-factors` | Energy → What is it? | 640×450 | 5 names + numbers | Bars to scale for EU Annex XIV factors 4 / 4 / 9 / 2 / 2.4; exact kJ and kcal values in the HTML table beside it. | Draft |
| `protein-hero` | Protein card + chapter | 1200×675 | none (decorative) | Lentils, eggs, yoghurt and an abstract building-block pattern. Not a bodybuilding image. | Draft |
| `protein-amino` | Protein → Inside your body | 600×640 | 6 labels | Protein → amino acids → tissue / enzyme / antibody. Caption says it is simplified and not all protein becomes muscle. | Draft |
| `protein-functions` | Protein → Why it matters | 910×320 | 3 panel titles | Tissue renewal, enzyme activity, immune defence. No repair or immunity claims beyond the text. | Draft |
| `labels-hero` | Labels card + chapter | 1200×675 | none (decorative) | Two fictional unbranded packs and a magnifying glass. No readable fake numbers. | Draft |
| `labels-compare` | Labels → Compare on the same basis | 640×420 | names + calculated values | Made-up example: 200 g cup 152 kcal (76/100 g) vs 125 g cup 98 kcal (78.4/100 g). | Draft |
| `labels-anatomy` | Labels → Reading a label | 580×560 | German label text + 7 numbered markers; localized legend in HTML | Fictional biscuit label, internally consistent: 18 g fat, 52 g carbs, 6 g protein → 394 kcal / 1652 kJ with EU factors. Correct German EU terms. | Draft |

- **Creator / source:** authored for NutriQuest (by Claude, at the owner's request) — no external source.
- **Licence:** same as the NutriQuest project; no third-party attribution required.
- **Size:** all ten illustrations together are about 20 KB of the app bundle (before compression) — far below the 1 MB image budget. Nothing is downloaded when the tab opens.
- **Accessibility:** decorative art is `aria-hidden`; informative diagrams are `role="img"` with a localized `aria-label` (the figure's `alt`) and a visible localized caption next to an explanation in the text.
- **Version:** 1 (v0.5).
- **Not done yet:** painterly, hand-drawn hero artwork as described in the brief. The heroes are clean vector scenes; a painted set can replace them later by swapping the component behind the same asset ID.
