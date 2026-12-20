# Alarashi Journey — Development

Short handbook for building, testing and publishing the app. Product overview and installation: [root README](../README.md).
Version history: [CHANGELOG](../CHANGELOG.md).

## Requirements

- Node.js 22 (tested with 22.23) and npm 10. No other tooling; tests run in Node (Vitest + fake-indexeddb).
- Optional for visual checks: Chrome/Chromium with Playwright (not a project dependency).

## Layout

| Path | What it is |
|---|---|
| `src/` | Preact app: `main.jsx` (shell, tabs, back gesture), `screens/`, `db.js` (IndexedDB), `backup.js`, calculations (`calc.js`, `assistant.js`, `compare.js`, `units.js`), `i18n/` (English, Arabic), `academy/` (chapters, references, artwork), `legal.js` (legal texts, source of truth) |
| `public/` | Files copied into the build unchanged: icons, favicon, font licences, `THIRD_PARTY_NOTICES.txt` (generated) |
| `brand/` | Logo kit (SVG masters, exports) and usage guide |
| `tests/` | Vitest suites with synthetic fixtures only |
| `scripts/` | `notices.mjs` (third-party notices), `legal-docs.mjs` (PRIVACY.md, DISCLAIMER.md), `publish.sh` |
| `ACADEMY-REVIEW.md`, `ACADEMY-ASSETS.md` | Academy source-check log and artwork provenance |
| `THIRD_PARTY_NOTICES.md` | Licence inventory (generated) |

## Commands

```bash
cd source
npm ci                 # exact versions from package-lock.json
npm test               # unit tests
npm run dev            # local dev server
npm run build          # production build into source/dist/
npm run preview        # serve dist/ locally
npm run publish-site   # regenerate notices + legal docs, test, build, copy dist/ into the repository root
```

`publish-site` only changes files in this working copy: it deletes the previous build files in the repository root
(everything except `.git`, `source/` and the root documents listed in `KEEP` in `scripts/publish.sh`) and copies
`dist/` there. It does not commit or push. Review with `git status`, then commit on a branch and open a pull request.

## Deployment

GitHub Pages serves the repository root of `main`. Merging a pull request with a rebuilt root publishes it (about a
minute). The service worker updates installed apps on their next start; Settings shows the installed version and has
a *Check for updates* button. There is no CI workflow — run the tests locally before publishing.

## Compatibility identifiers (do not rename)

These values contain the project's former name for historical reasons. They are internal, never shown to users, and
changing them would lose data or break existing installations. Tests in `tests/identity.test.js` and
`tests/legal.test.js` protect them.

| Where | Value | Why it stays |
|---|---|---|
| `src/db.js` | IndexedDB name `nutriquest` | Renaming would open an empty database |
| `src/backup.js` | backup `format: 'nutriquest-backup'` | Old and new backups must restore |
| `src/version.js` | localStorage key `nq.version` | Drives the one-time "updated" notice |
| `vite.config.js` | `base: './'`, manifest `start_url`/`scope: './'`, no manifest `id` | PWA identity of installed apps |
| GitHub | repository `Alarashi94/Alarashi-Journey`, site `/Alarashi-Journey/` | Another rename moves the site address; installed apps then need reinstalling from the new address |

## Before publishing — smoke test

1. `npm test` passes; `npm run build` succeeds.
2. `npm run preview`: first launch (English and Arabic), add a food, log it, open Compare, open an Academy chapter,
   Settings → Legal & Privacy.
3. Restore an older backup on a test profile; export a new one (file name `alarashi-journey-backup-<date>.json`).
4. Offline: load once, switch the network off, reload — the app and all Academy chapters still open.

## Rollback

Revert the merge commit on `main` (or open a pull request restoring the previous build). Installed apps pick the
previous version up on their next start; stored data is not touched because storage identifiers never change. Never
ask users to clear site data to fix a deployment.
