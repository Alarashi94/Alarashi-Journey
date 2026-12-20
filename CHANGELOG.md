# Changelog — Alarashi Journey

Released versions, newest first. Dates are publication dates where recorded in the repository history.

## Version 0.7.3 — Visual Identity (2026-12-20)

- New colour palette taken from the logo: warm ivory with espresso text and olive buttons in light mode,
  warm brown-black with leaf-green buttons in dark mode; terracotta and gold for levels, XP and achievements
- XP bar now runs terracotta to gold (the old purple is gone); achievement rarity colours follow the theme
- Stronger secondary text and inactive tab icons in both themes
- Protein, carbs and fat keep their familiar colours; status colours (on target / close / over) unchanged
- Phone status bar, home-screen splash and browser colour match the chosen theme
- Repository renamed to Alarashi-Journey; the app now lives at alarashi94.github.io/Alarashi-Journey/ —
  phones with the old home-screen app should make a backup, then install from the new address
- Automated contrast tests read the real colour values and require at least 4.5:1 for all text colours

## Version 0.7.2 — Repository & Identity Refinement (2026-12-20)

- New logo, "Seed to leaf": daily steps that grow along a path into a leaf — in the header, welcome screen,
  home-screen icons and favicon; full logo kit with usage guide in `source/brand/`
- Alarashi Journey is the only project name shown anywhere current; former-name wording removed from the app's
  legal pages and the documentation (stored data identifiers unchanged, so records and backups stay compatible)
- Shorter README; version history moved to this changelog; developer handbook rewritten
- Repository audit: no personal data, secrets or unused build files found; inventory in the pull request
- Tests guard the visible identity and the unchanged storage identifiers

## Version 0.7.1 — Personal Edition (2026-12-20)

- New project name, Alarashi Journey (آل رشي); data, backups and web address unchanged
- Legal & Privacy section in Settings: about this project, privacy notice (German, English, Arabic), licences & credits, educational disclaimer
- Open Food Facts attribution (ODbL / DbCL / CC BY-SA) wherever product data or photos are shown
- Third-party licence notices generated from the actual build and shipped with the app
- Copyright notice: all rights reserved for the project's own material (LICENSE.md)

## Version 0.7 — The Complete Academy (2026-12-19)

- Seven new bilingual chapters: carbohydrates, fats, fibre, salt, sugars, vitamins & minerals, water
- Fourteen new original illustrations (a hero and a teaching diagram per chapter)
- Diagram labels as a readable legend on small phones
- Source check of all ten chapters, logged in ACADEMY-REVIEW.md; draft badges replaced by a "sources last checked" footer
- Energy, protein and labels chapters revised (no deficit advice, context for sports values, link to Compare)
- "Continue exploring" links and a "Back to the Academy" button in every chapter
- Real app version in Settings, an "updated" notice and a "Check for updates" button
- Adventure mode named clearly in Settings (turn off for a classic tracker)

## Version 0.6 — Readability, Calm & Product Comparison (2026-12-19)

- Correct Arabic order for amounts, fractions and units
- Natural portion names ("3 tablespoons" / «3 ملاعق كبيرة»)
- Number format setting (like my phone, 1,234.5 or 1.234,5)
- Light-theme colours, tab labels and hints meeting contrast guidelines
- Inter typeface for Latin text (El Messiri for Arabic)
- Undo for plan switches, repeated meals and Balance removals
- Preview before "Repeat yesterday" (adds entries, never replaces)
- Larger, separated remove buttons; + button steps aside while scrolling
- Calm empty day with one clear first step
- Backup reminder can be postponed for a week
- Letter badges for foods and line icons for navigation
- Balance options named after their foods, with practical amounts
- Error messages that explain what to do next
- Smart Product Comparison of two or three foods (per 100 g/ml, portion or package)
- Protein per 100 kcal, optional focus and plain factual notes — no scores, no winners
- Unknown values never treated as zero; grams and millilitres never mixed
- Comparison and unit regression tests

## Version 0.5 — Personal Journeys & Illustrated Knowledge (published 2026-12-12)

- Independent personal use across different devices
- Optional first-launch onboarding
- Removal of predefined personal nutrition targets
- Individually configurable nutrition plans
- Target-free food tracking
- Optional weight tracking
- Device-local date handling
- Preservation of historical nutrition targets
- Retirement of legacy Excel import
- Removal of unused Excel parsing dependencies
- Refined Arabic interface terminology
- Improved Arabic achievements and player ranks
- Improved Arabic pluralization
- Illustrated Academy cover and chapter cards
- Ten original vector illustrations
- Scientific diagrams and visual explanations
- Chapter-specific colour identities
- Revised bilingual educational articles
- Improved scientific reference documentation
- Offline Academy illustrations
- Improved default portion selection in the Smart Assistant
- First-launch and migration regression tests

## Version 0.4 — Language & Knowledge

- English and Arabic localization
- Right-to-left layout support
- El Messiri Arabic typography
- Local Arabic font integration
- Arabic motivational content
- Localized achievements
- Language selection in Settings
- Arabic numerical input support
- Localized date formatting
- Nutrition Academy — زاد المعرفة
- Three bilingual educational chapters
- Scientific reference integration
- Offline educational content
- Multilingual automated tests

## Version 0.3 — Smart Nutrition

- Smart Nutrition Assistant
- Balanced multi-food calculations
- Automatic food-library suggestions
- Manual selection of available foods
- Calculated portion suggestions
- Quick Entry for one-time meals
- Barcode lookup fallback options
- Frequently used portion suggestions
- Repeat previous day functionality
- PWA application shortcuts
- Improved duplicate detection

## Version 0.2 — Food Experience

- Improved mobile navigation
- Streamlined food-adding workflow
- Product deletion and archiving
- Product photo viewer and zoom
- Automatic image optimization
- Improved portion management
- Category suggestions
- Barcode lookup improvements
- Duplicate detection and merging

## Version 0.1 — Foundation

- Mobile-first application
- Daily nutrition tracking
- Personal food database
- Original Excel tracker migration
- Product photography
- Barcode scanning
- Weight history
- Basic gamification
- PWA support
- GitHub Pages deployment
- Backup and restore
