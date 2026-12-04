# CLAUDE.md

Read `README.md` first for what this package is, the data shape and the
release flow.

## Rules

- **IDs are stable.** Category IDs are in the sites' URLs
  (`/[locale]/menu/[category]`), which may be bookmarked or indexed. They
  must match Yuppii's original category keys (`coffees`, `beverages`, …).
  Never rename an ID, never reuse a removed one. (The only printed QR codes
  are on the tables and link to `/en/menu` on yuppii.gr and `/el/menu` on
  thechristmaslighthouse.gr, not to categories.)
- **`sites` semantics:** omitted = shown on all sites. `sites: ['christmas']`
  = Christmas Lighthouse only. Applies to categories and products.
  `available: false` hides an item for now; omit it when available.
- **One price per product**, a number in euros.
- **Data only.** No React, Tailwind, next-intl, icons or other UI. Each site
  owns its presentation (e.g. Christmas Lighthouse's category → icon map).
- **TypeScript source, no build step, no lifecycle scripts.** Never add
  `prepare`, `preinstall`, `install` or `postinstall` to `package.json`:
  pnpm refuses to install a git-hosted package that has any of them
  (`ERR_PNPM_GIT_DEP_PREPARE_NOT_ALLOWED`) unless every site allowlists it.
  That's why husky is enabled with `pnpm hooks`, not `prepare`.
- **Extensionless relative imports** in `src/`. `.ts` extensions would break
  the sites' typecheck (they'd need `allowImportingTsExtensions`). This means
  `src/` can't be run with plain `node`; use Vitest.
- **Releases deploy the sites.** Publishing a GitHub release runs
  `.github/workflows/update-sites.yml`, which bumps the dependency in both
  sites and pushes to their `main` (Vercel deploys). See README "Releasing".
  So never publish a release the user hasn't asked for.
- Run `pnpm check` before tagging a release. Tests: `src/menu.test.ts`
  checks the data, `src/index.test.ts` checks the helpers. The pre-push hook
  and CI (`.github/workflows/ci.yml`) run typecheck, lint and tests.
- Don't commit, push, create the GitHub repo or tag releases unless the user
  asks. Changes to the `yuppii` and `christmas-lighthouse` repos need the
  user's review before they're made.
- Formatting: Biome, same settings as Yuppii (2 spaces, no bracket spacing,
  line width 80, single quotes, no semicolons).
- Docs: English, plain and concise.

## Design decisions (and why)

- **No database or CMS.** Only the repo owner (a developer) edits the menu,
  rarely and in batches (usually before the spring/summer season). A ~2 min
  Vercel deploy per change is fine. Rejected: shared Neon DB with per-site
  flags (needs auth, admin, revalidation), Payload/Sanity (overkill),
  Google Sheets/Airtable (no validation), monorepo (the sites share only the
  menu).
- **Public GitHub repo as a git dependency**, pinned by tag. The menu is
  public anyway, and Vercel needs no token. No npm publishing.
- **TypeScript data, not JSON**, with `satisfies Category`, so wrong shapes
  and missing translations fail at compile time.

## The sites

Both sites use this package (switched 2026-11-28): Yuppii (PR #117) and
Christmas Lighthouse (PR #127). Local repos: `~/Developer/personal/yuppii`,
`~/Developer/personal/christmas-lighthouse` (Next.js 16, next-intl `el`/`en`,
Biome, pnpm 11, Vercel, Renovate `github>chrismitsdev/renovate-config`).

- Yuppii: menu pages read `getMenu('yuppii')`; `src/lib/utils.ts` maps
  category ID → icon.
- Christmas Lighthouse: `src/lib/menu.ts` maps `getMenu('christmas')` to its
  components' shape, with the icon map. No database or admin anymore.
- Both: Renovate ignores this package (`update-sites.yml` updates it), and
  the menu pages use the category IDs as URLs.
- Both sites' `main` requires the checks `Vercel`, `renovate/artifacts` and
  `renovate/stability-days`. The two Renovate checks only appear on Renovate
  PRs, so other PRs need an admin merge. Renovate runs on weekends only, so
  site PRs opened on a weekend keep getting lockfile conflicts.

## Menu decisions

- `src/categories/` was imported once from Yuppii's `messages/{el,en}.json`
  (12 categories, 117 products). **Never re-import**; this repo is the
  source of truth.
- Christmas Lighthouse mirrors Yuppii's menu and prices, plus Christmas-only
  items (`sites: ['christmas']`): `gluhwein` and 4 Christmas cocktails.
  Exception: Yuppii's cocktails are Yuppii-only (`sites: ['yuppii']`), so
  Christmas Lighthouse's Cocktails category shows only its own 4 cocktails,
  at the manager's request (2026-12-04). Its old database
  menu is outdated and not used.
- Yuppii key `FantaΕxotic` had a Greek capital Epsilon; its ID here is
  `fanta-exotic`.

## Open items

- `update-sites.yml` was tested end to end with `v1.0.1` (no menu changes,
  2026-11-28): it pushed "Update menu to v1.0.1" to both sites' `main`
  (GitHub reported "Bypassed rule violations": it relies on the token
  owner's admin bypass of the required checks) and both Vercel production
  deploys succeeded. If that bypass is ever removed, change the workflow to
  open a PR with auto-merge instead.
- `SITES_TOKEN` has no expiry. If it's ever replaced, give the new token
  the same access (Contents: Read and write on both site repos only).
