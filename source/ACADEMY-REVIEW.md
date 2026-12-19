# Academy — source-check and publication log

## How publication works (since v0.7)

Each chapter in `src/academy/curriculum.js` has a `status` (`writing` → `factual_check` → `editorial_check` →
`published`), a `sourcesChecked` date and a `clinicalReview` field. Only `published` chapters appear in the app.
The footer of a chapter shows "General nutrition education · Sources last checked: {date}". That date is the day
the checks below were actually done, not a build date.

**What has and has not happened, plainly:**

- **Done (19 December 2026):** every claim in all ten chapters, in English and Arabic, was compared with the
  reference mapped to its section (table below). Claims a source did not support were reworded or removed.
  English and Arabic were compared for equal facts, caveats and numbers (also enforced by `tests/academy.test.js`).
  Checked by: Claude (AI assistant), working for the owner. This is a documented factual and editorial check.
  It is **not** a professional or clinical review.
- **Not done:** no dietitian, physician or nutrition scientist has reviewed the content. `clinicalReview` stays
  `null` for every chapter, and nothing in the app implies professional endorsement or endorsement by WHO, EFSA,
  NIH or the EU.
- **Open for the owner:** a native-speaker read of the Arabic text. The Arabic was written directly, not
  translated line by line, but a person who speaks Arabic natively should read each chapter once for natural
  phrasing. Note any changes here.

| Date | Chapter(s) | Check | Done by | Result |
|---|---|---|---|---|
| 2026-12-19 | all 10 | Claims ↔ sources, EN/AR parity, numbers, safety wording | Claude (AI assistant) | Published as general education; changes listed below |
| — | all 10 | Native Arabic reading | owner (Eyad), pending | — |
| — | all 10 | Clinical / professional review | not done | `clinicalReview: null` |

## Corrections made to the three existing chapters (v0.7)

| Chapter | Before | After | Reason |
|---|---|---|---|
| Energy | "A small, planned difference between intake and use is how body fat is reduced …" | Removed. Long-term low intake explained without deficit advice; a single day or scale change "says little on its own". | Spec §1 and §5.1: no deficit advice, energy not framed around weight loss |
| Energy | Note on calculated vs printed energy | Added: the printed value is itself calculated with fixed factors — an estimate, not what the body absorbs | Spec §5.1; Annex XIV defines fixed conversion factors |
| Energy | Closing: "let the numbers light your way" | Spec closing: a calorie is a measurement, not a verdict | Spec §5.1 |
| Protein | ISSN row in the reference table without a caveat | Note added: the sports-science range describes people who train regularly; not a general target | Spec §5.2 (athlete values need context) |
| Protein | Closing: "spread it across your meals" | Spec closing; no prescriptive meal-timing advice | Spec §5.2 |
| Labels | — | New section "From the shelf to a comparison": reference amount first, protein per 100 kcal is one aspect only, blank fibre ≠ 0, worked example 8 g/100 g × 150 g = 12 g, and a button to My foods → Compare | Spec §5.3 |
| All | "Draft" badge and draft banner | Replaced by the sources footer after the checks above | Spec §7 |

## Claims and where they come from

Numbers in brackets refer to the reference list at the end of each chapter (`CHAPTER_REFS` in curriculum.js).
"Spec R-number" refers to the registry in the Academy Completion specification.

### Energy — The Energy of Life / وقود الحياة
| Claim | Source | Disposition |
|---|---|---|
| EU energy factors per gram (4/4/9/7/2/2.4 kcal) | Reg. 1169/2011 Annex XIV [1] | Kept |
| Calculated energy can differ from the printed value; label value is itself an estimate | Annex XIV [1] | Kept / extended |
| Daily needs ≈ resting energy × PAL 1.4–2.0 | EFSA 2013 [2][3] | Kept |
| Energy intake in balance with expenditure | WHO healthy diet [5] | Kept |
| Prediction equations work for groups | NHMRC [4] | Kept |

### Carbohydrates — Energy in Every Bite / طاقة في كل لقمة
| Claim | Source | Disposition |
|---|---|---|
| Digestion breaks carbohydrates into simple sugars | NIDDK digestive system [1] (R2) | Supported |
| Glucose is used by cells or stored in liver and muscles (glycogen) | MedlinePlus Carbohydrates [2] (R3) | Supported |
| Fibre is not digested in the small intestine | EFSA carbs/fibre opinion (fibre chapter) | Supported |
| Unrefined carbohydrates, whole grains, pulses, fruit, vegetables | WHO carbohydrate guideline [3] (R1), WHO healthy diet [4] | Supported |
| Free sugars vs whole fruit and pulses | WHO sugars guideline [5] (R9) | Supported |

### Protein — The Building Blocks / لبنات البناء
| Claim | Source | Disposition |
|---|---|---|
| EFSA PRI 0.83 g/kg/day; intake in Europe generally adequate | EFSA [1][2], EC K4P [3] | Kept |
| No UL; up to 2× PRI regarded as safe; no limit ≠ any amount safe | EFSA [1] | Kept |
| DGE 0.8 g/kg (19–<65), 1.0 g/kg from 65 | DGE 2017 [4] | Kept |
| 1.4–2.0 g/kg/day for most exercising individuals — now with "not a general target" | ISSN 2017 [5] | Kept with context |

### Fats — The Other Side of Fats / الدهون... الوجه الآخر
| Claim | Source | Disposition |
|---|---|---|
| Fat supplies energy and helps absorb vitamins A, D, E, K | MedlinePlus Dietary fats explained [1] (R24) | Supported |
| Some fatty acids (e.g. ALA) cannot be made by the body | EFSA fats opinion 2010 [2] | Supported |
| Fats broken into fatty acids and glycerol | NIDDK digestive system [3] | Supported |
| Unsaturated in olive oil, nuts, seeds; saturated in butter, some dairy; trans fats harmful | MedlinePlus [1] | Supported |
| Replace saturated with unsaturated; limit trans; lower CVD risk | WHO SFA/TFA guideline 2023 [4] (R4) | Supported |
| Very low fat intake → risk of inadequate essential fatty acids / vitamin E | EFSA fats opinion [2] (quoted on EC K4P) | Supported |

### Fibre — The Quiet Companion / الرفيق الصامت
| Claim | Source | Disposition |
|---|---|---|
| Fibre is non-digestible carbohydrate passing to the large intestine | EFSA carbs/fibre opinion [1] | Supported |
| Bacteria in the large intestine break down food | NIDDK digestive system [2] | Supported |
| Fibre sources; add fibre gradually; drink fluids | NIDDK constipation [3] (R6) | Supported |
| Fibre optional on EU nutrition declarations | European Commission [4] (R12) | Supported |
| Higher fibre intakes associated with health benefits in adults | EFSA news 2010 [5] | Supported (spec wording "poorer outcomes over time" softened to match the source) |

### Salt — A Delicate Balance / ميزان دقيق
| Claim | Source | Disposition |
|---|---|---|
| Main sources: bread, cheese, meat products, ready meals | EC K4P salt [1] (R25) | Supported |
| Sodium essential: plasma volume, nerve impulses, cell function; excess raises blood pressure | WHO sodium [2] (R7) | Supported |
| Salt = sodium × 2.5 (400 mg Na → 1 g salt) | Annex I def. 11 [3]; EC K4P [1] (R13/R25) | Supported |
| Low blood sodium has medical causes (illness, diuretics, fluid imbalance) | MedlinePlus [4] (R8) | Supported |
| Iodised salt | EC K4P [1] | Supported |
| Potassium salt substitutes not for everyone (kidney disease, certain medicines) | WHO LSSS guideline 2025 [5]; NIH ODS potassium [6] | Supported (source added) |
| Sea salt is still mostly sodium chloride; salts vary in trace minerals | EC K4P [1] | Supported |

### Sugar — Sweetness in Balance / حلاوة لها حدود
| Claim | Source | Disposition |
|---|---|---|
| EU "sugars" = all mono- and disaccharides | Annex I def. 8 [1] | Supported |
| WHO free sugars definition; excludes whole fruit and milk sugars | WHO sugars guideline [2] (R9/R10), WHO healthy diet [3] (R11) | Supported |
| Free sugars linked to dental caries | WHO sugars guideline [2] | Supported |
| EU labels show total sugars, not added/free | European Commission [4]; Annex I [1] | Supported |

### Micronutrients — Small Nutrients, Mighty Roles / عناصر صغيرة بأدوار عظيمة
| Claim | Source | Disposition |
|---|---|---|
| Iron: haemoglobin carries oxygen; lentils, beans, meat; deficiency → anaemia; iron overdose dangerous for children | NIH ODS iron [1] (R14) | Supported |
| Calcium: bones, muscles, nerves; dairy and fortified alternatives | NIH ODS calcium [2] (R15) | Supported |
| Vitamin D helps absorb calcium; oily fish, fortified foods; too much from supplements harmful | NIH ODS vitamin D [3] (R16) | Supported |
| B12 keeps blood and nerve cells healthy; deficiency can damage nerves; animal foods, fortified foods | NIH ODS B12 [4] (R18) | Supported |
| Potassium: kidneys, heart, muscles, nerves; potatoes, lentils, bananas | NIH ODS potassium [5] (R17) | Supported |
| Magnesium: enzymes, muscle and nerve function; nuts, legumes, whole grains | NIH ODS magnesium [6] (R19) | Supported |

### Hydration — The Secret of Life / سرّ الحياة
| Claim | Source | Disposition |
|---|---|---|
| Water lost through breathing, urine, sweat; kidneys regulate; medical causes of imbalance | MedlinePlus Fluid imbalance [1] (R22 — the page actually checked) | Supported |
| Water from drinks and food moisture; thermoregulation; needs depend on climate and activity | EFSA water opinion 2010 [2] (R20) | Supported |
| Dehydration = losing more fluid than you take in | NHS [3] (R21) | Supported |
| Drinking far more water than the kidneys can excrete can cause low sodium and be dangerous | MSD Manual overhydration [4] | Supported (source added) |

### Labels — Beyond the Label / ما وراء الملصق
Unchanged claims as in v0.5 (EU mandatory declaration, per 100 g/ml, salt = sodium × 2.5, sugars include natural
sugars, RI for an average adult, ingredient order). New: worked example 8 × 150 ÷ 100 = 12 g (arithmetic, synthetic label).

## Sources consulted on 19 December 2026

All links in `REFS` (curriculum.js). Notes: the primary EUR-Lex page was not retrieved; the Annex I salt and sugars
definitions were checked on legislation.gov.uk's copy of the EU text and on the European Commission's Knowledge for
Policy page. For R22 the MedlinePlus "Fluid imbalance" article was checked instead of the topic page.
