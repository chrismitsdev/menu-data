# CLAUDE.md

Read `README.md` first for what this package is, the data shape and the
release flow.

## Rules

- **IDs are stable.** Category IDs are in Yuppii's URLs
  (`/[locale]/menu/[category]`, printed on QR codes). They must match
  Yuppii's original category keys (`coffees`, `beverages`, …). Never rename
  an ID, never reuse a removed one.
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

- Pushed to https://github.com/chrismitsdev/menu-data (public), no tags
  yet. Local sites: `~/Developer/personal/yuppii` and
  `~/Developer/personal/christmas-lighthouse` (Next.js 16, React 19,
  next-intl `el`/`en`, Tailwind 4, Biome, pnpm 11.22.0, Vercel, Renovate
  `github>chrismitsdev/renovate-config`). This repo uses pnpm 12.23.0, which
  is fine for a git dependency.
- `src/categories/` was imported once from Yuppii's `messages/{el,en}.json`
  `Menu` (12 categories, 117 products) and reviewed by the user. The import
  script was then deleted; it's in the first commit if ever needed for
  reference. **Never re-import.** This repo is now the source of truth:
  menu changes go here, not into Yuppii's JSON.
- Yuppii key `FantaΕxotic` has a Greek capital Epsilon; its ID here is
  `fanta-exotic`.
- The user will provide an export of Christmas Lighthouse's production Neon
  menu (there's no local `.env` to connect). Compare it before tagging
  `v1.0.0`, so Christmas-only items can go into the first release.

## Next steps

1. **Before `v1.0.0`:** compare with the Christmas Lighthouse export (see
   above). The user adds the secret `SITES_TOKEN` (see README "Releasing").
   Tag `v1.0.0` only when the user says so.
2. **Switch Yuppii:** add the dependency and `transpilePackages`; render the
   menu pages (`src/app/[locale]/(menu)/…`, `src/components/menu-*.tsx`)
   from `getMenu('yuppii')` / `getCategory('yuppii', id)` instead of
   `messages.Menu`; remove `Menu` from `messages/{el,en}.json`. Keep URLs
   unchanged.
3. **Switch Christmas Lighthouse:** first export its current DB menu once
   and check for Christmas-only items worth keeping (add them with
   `sites: ['christmas']`). Its products have `description` (string arrays)
   and no variants; decide whether those map to `variants` or
   `description`. Its category slugs come from the English name
   (`lower(replace(en_name, ' ', '-'))`), URL `/[locale]/menu/[slug]`; check
   they match the IDs here or add redirects. Then render from
   `getMenu('christmas')` and delete the DB/admin stack: `src/db/`,
   `drizzle.config.ts`, `db:*` scripts, `src/app/(admin)/`,
   `src/components/shared/link-to-admin.tsx`, session/CSRF logic in
   `src/proxy.ts`, related deps (Neon, Drizzle, argon2, oslojs) and the Neon
   env vars in Vercel. Afterwards the user can delete the Neon project.
4. **Renovate in the sites:** add `"ignoreDeps": ["@chrismitsdev/menu-data"]`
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
