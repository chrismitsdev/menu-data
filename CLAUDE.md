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

## Current state (2026-11-28)

- Published: https://github.com/chrismitsdev/menu-data (public),
  `v1.0.0` released 2026-11-28. Local sites: `~/Developer/personal/yuppii` and
  `~/Developer/personal/christmas-lighthouse` (Next.js 16, React 19,
  next-intl `el`/`en`, Tailwind 4, Biome, pnpm 11.22.0, Vercel, Renovate
  `github>chrismitsdev/renovate-config`). This repo uses pnpm 12.23.0, which
  is fine for a git dependency.
- `src/categories/` was imported once from Yuppii's `messages/{el,en}.json`
  `Menu` (12 categories, 117 products) and reviewed by the user. The import
  script was then deleted; it's in the first commit if ever needed for
  reference. **Never re-import.** This repo is now the source of truth:
  menu changes go here, not into Yuppii's JSON.
- **Yuppii uses this package** since 2026-11-28 (yuppii PR #117): menu
  pages read `getMenu('yuppii')`; `Menu` was removed from its messages;
  Renovate ignores this package there. Its `main` requires the checks
  `Vercel`, `renovate/artifacts`, `renovate/stability-days`; the two
  Renovate ones only appear on Renovate PRs, so other PRs need an admin
  merge (Christmas Lighthouse has the same setup).
- Yuppii key `FantaΕxotic` has a Greek capital Epsilon; its ID here is
  `fanta-exotic`.
- Christmas Lighthouse menu (user's decision, 2026-11-28): a mirror of
  Yuppii's menu, same prices unless stated, plus Christmas-only additions
  (`sites: ['christmas']`). So far the only addition is `gluhwein`
  (alcoholic), taken from its old DB menu. The rest of the old DB menu is
  outdated and not used. No Yuppii items are hidden at Christmas for now.

## Next steps

1. **First site release:** `SITES_TOKEN` is set (no expiry) and works for
   checkout (v1.0.0 run skipped both sites, as neither depends on the
   package yet). The sites' `main` is protected (required checks, admins
   may bypass); the first release after a site switches confirms the
   workflow's direct push is allowed, else switch it to an auto-merge PR.
2. **Switch Christmas Lighthouse:** its old DB menu was exported and
   reviewed on 2026-11-28 (see "Current state"; `neon-db.json` in the repo
   root is excluded via `.git/info/exclude`, never commit it). Its category
   slugs are singular (`coffee`, `beverage`, `energy-drink`, `spirit`,
   `cocktail`, …), so add permanent redirects from the old slugs to the IDs
   here (no QR codes depend on them, but search engines may). Then render
   from `getMenu('christmas')` and delete the DB/admin stack: `src/db/`,
   `drizzle.config.ts`, `db:*` scripts, `src/app/(admin)/`,
   `src/components/shared/link-to-admin.tsx`, session/CSRF logic in
   `src/proxy.ts`, related deps (Neon, Drizzle, argon2, oslojs) and the Neon
   env vars in Vercel. Afterwards the user can delete the Neon project.
3. **Renovate in the sites:** add `"ignoreDeps": ["@chrismitsdev/menu-data"]`
   to each site's `renovate.json` when switching it, so Renovate doesn't
   compete with `update-sites.yml`. Checked: the sites' pnpm
   `minimumReleaseAge` doesn't apply to git dependencies.

Remove "Current state" and "Next steps" from this file once they're done.

## Known security issue in Christmas Lighthouse

Its admin server actions (`src/app/(admin)/dashboard/**/action(s).ts`) don't
check the session, and `updateAccountAction` takes `userId` from the client.
Anyone with an action ID can change menu data or the admin account. Step 3
fixes this by deleting the admin. If step 3 is delayed, add a session check
to every mutating action in the meantime.
