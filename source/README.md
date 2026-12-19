# Alarashi Journey (formerly Alarashi Journey)

Track your food. Build your habits. Level up.

A Progressive Web App that runs entirely on your phone: no server, no account, no tracking.
Foods, diary, photos and rewards are stored in the browser's on-device database (IndexedDB).

## Put it online (one time, ~10 minutes)

The phone must load the app once from an `https://` address to install it. GitHub Pages does this for free.

1. Create a free account at github.com, then **New repository** → name `nutriquest` → Public → Create.
2. Click **uploading an existing file**, unzip `alarashi-journey-site.zip`, drag **all files and folders inside it**
   (index.html, assets/, sw.js, …) into the page → **Commit changes**.
3. Repository **Settings → Pages** → Source: *Deploy from a branch* → Branch `main`, folder `/ (root)` → Save.
4. After about a minute the app is at `https://<your-user>.github.io/nutriquest/`.

## Install on a phone

1. Open that address in **Chrome**.
2. Menu ⋮ → **Add to home screen** → Install.
3. Open Alarashi Journey. A new phone starts empty: choose language and theme, and — only if you want — your own targets.
4. Make a backup now and then (⚙ → Back up & share → e.g. Google Drive). The app reminds you after 7 days.

**Family members** open the same address on *their own* phone and install it the same way. Every phone keeps its
own data: nobody shares foods, diary or targets, and nothing is synchronised. (Two people using the same browser
profile on one device would share the same data — use separate devices or browser profiles.)

Your data never leaves the phone unless you export a backup. Barcode lookups ask Open Food Facts over the internet.
Uninstalling the app or clearing Chrome's site data deletes your data — the backup file is your safety net.

## Updating the app

Upload the new files from a newer `alarashi-journey-site.zip` the same way (replace existing files).
The installed app picks up the update the next time it is opened; your data stays.

## For developers

```bash
npm install
npm test          # calculations, translations, Academy, first launch and migration tests
npm run dev       # local dev server
npm run build     # static site in dist/
```

Stack: Preact + Vite, `idb` (IndexedDB), `vite-plugin-pwa` (offline service worker). Barcode scanning uses the browser's
BarcodeDetector (Chrome on Android); product lookup uses the Open Food Facts API (ODbL).

`.github/workflows/pages.yml` can build and publish automatically if you push the source instead.

## What's new in v0.7.1 — Personal Edition

**New name: Alarashi Journey** (Arabic: «آل رشي»). The web address, your data and old backups are unchanged.
Settings has a new **Legal & Privacy** section: about this project, privacy notice (German, English, Arabic),
licences & credits and the educational disclaimer. Product data and photos from Open Food Facts now show their
source and licence. No features changed.

## What's new in v0.7

**The complete Academy.** Ten illustrated chapters in English and Arabic: energy, carbohydrates, protein, fats,
fibre, salt, sugars, vitamins & minerals, water and food labels. Each new chapter has its own artwork and a teaching
diagram. All chapters were checked against their sources before publishing, and each shows when its sources were
last checked; it is general nutrition education, not medical advice, and has not been reviewed by a dietitian.
Chapters end with links to related chapters and a way back. The labels chapter now links to *My foods → Compare*.

**Know which version you have.** Settings shows the installed version and has a *Check for updates* button; after an
update the app tells you once that it was updated. The rewards switch is now called *Adventure mode* — turn it off for
a classic tracker. Your data is unchanged.

## What's new in v0.6

**Easier to read, in both languages.** Amounts stay in the right order in Arabic ("1½ × 2 EL" now reads as
"3 tablespoons" / «3 ملاعق كبيرة»), numbers follow a new *Number format* setting (like my phone / 1,234.5 / 1.234,5),
and light-theme colours, tab labels and hints now meet contrast guidelines. Text uses Inter (Latin) and El Messiri (Arabic).

**Safer controls.** Switching a day's plan, repeating yesterday, "Same as yesterday" and removing a Balance item can all
be undone from the message that appears. "Repeat yesterday" shows a preview first and only ever adds entries.
Remove buttons are larger and set apart. The + button moves out of the way while you scroll.

**Calmer everyday screens.** An empty day shows one clear "Log your first meal" step instead of empty charts.
The backup reminder can be postponed for a week. Foods show a letter badge in their category colour, tabs use
simple line icons, and Balance options are named after the foods they suggest and avoid unusual amounts.
Error messages now say what to do next.

**Product comparison.** In *My foods*, tap **Compare**, choose two or three products and compare them per 100 g/ml,
per saved portion or per package — side by side, including protein per 100 kcal. Pick what matters to you
(protein, fibre, sugars, salt, energy or your own targets) and get a few plain facts. There is no score and no
"winner": unknown values stay unknown (never zero), g and ml are never mixed, and nothing is saved or changed.

## What's new in v0.5

**Ready for independent family use.** A new install no longer inherits anyone's numbers: it starts with no plans
and no targets and shows your totals only. An optional welcome lets each person pick language, theme and — if they
wish — their own targets. Plans are optional, every value in a plan is optional, plans can be added or deleted in
Settings, and "No targets" can be chosen on any day. Past days always keep the targets they had. "Today" follows the
phone's own time zone. Existing installs keep everything (plans, diary, photos, XP, language, theme) and skip the welcome.

**Excel import removed.** Alarashi Journey began as a personal Excel tracker; the one-off workbook import has been retired
(and its dependency removed). Foods imported earlier stay exactly as they are. Backup & restore is unchanged.

**Arabic refined** — new wording for plans (خطط التغذية), Balance (توازن), achievements and ranks (أولى الخطوات …
سيّد المسار), correct plural forms for servings and days, clearer messages for barcode, camera and offline situations.

**Academy redesigned** — an illustrated cover and chapter cards, each chapter opening with its own illustration, and
diagrams inside the story (energy use, energy per gram, amino acids, protein's jobs, comparing two packs, reading a
German label line by line). All artwork is original vector art inside the app — offline, no downloads
(see `ACADEMY-ASSETS.md`). Articles were revised for accuracy; every section shows its sources. Chapters remain
drafts until reviewed (`ACADEMY-REVIEW.md`).

The Balance assistant now starts from a food's default portion (it used to take the first one).

## What's new in v0.4

**English / العربية** — switch in Settings (first card). Arabic turns the whole app right-to-left with the El Messiri
font (bundled, works offline; licence in `public/fonts/ElMessiri-OFL.txt`), Western digits and Gregorian dates with
Levantine month names. Your foods, notes and diary stay exactly as typed; stored IDs (meals, categories, profiles) stay
English so backups from v0.3 restore unchanged. Texts live in `src/i18n/en.js` and `src/i18n/ar.js`.

**Academy / زاد المعرفة** — one new tab. Each chapter card opens its own full-screen window: energy, protein, labels.
No quizzes, points or tracking. Every number comes from the references listed at the end of the chapter.
Chapters are written in `src/academy/en.js` and `src/academy/ar.js`; `src/academy/curriculum.js` lists them and their
sources. The three pilot chapters are marked **draft** (`reviewed: false`) until checked — set `reviewed: true` and a
`lastReviewed` date (YYYY-MM-DD) to remove the draft note.

Tests use synthetic data only (`tests/fixtures/`).

## What's new in v0.3

“Complete your daily targets ✨” assistant (balanced suggestions from your library and/or the foods you have, adjustable,
added only after confirmation) · quick entry for restaurant meals · help when a barcode isn't found (search by name,
web search, create, quick entry) · portions suggested from the package and learned from your habits · repeat
yesterday's whole day · app-icon shortcuts (Scan, Quick entry, Add food) · stricter duplicate detection.

## What's new in v0.2

Android back gesture closes panels instead of the app · one-screen Add food that stays open for a whole meal ·
portion prompt after creating a product · drinks detected as ml and categories suggested from Open Food Facts ·
duplicate detection and merge · permanent delete · full-screen photo viewer with pinch zoom.

## What's in v0.1

Today dashboard (energy ring, macros, sugar bands, rest/workout profiles with target snapshots),
one-tap logging of usual portions, portion picker (½/1/2×, grams), meals, copy from yesterday,
saved meals, recipes, ready meals, product editor with front/label photos, plausibility checks,
barcode scan + Open Food Facts lookup, a one-time import of the original Excel tracker (retired in v0.5),
Journey charts and optional weight trend, achievements/XP (never for eating less or weight),
full backup/restore, offline use, dark/light theme.

Not included: label OCR, reminders, accounts or sync between devices.
