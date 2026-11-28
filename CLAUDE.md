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
- **TypeScript source, no build step.** Don't add a `prepare`/build script
  that consumers would need: pnpm blocks dependency lifecycle scripts.
  (`prepare: husky || true` is safe because it can't fail.)
- **Extensionless relative imports** in `src/`. `.ts` extensions would break
  the sites' typecheck (they'd need `allowImportingTsExtensions`). This means
  `src/` can't be run with plain `node`; use Vitest.
- Run `pnpm check` before tagging a release.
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

- Local only, no remote yet. Local sites: `~/Developer/personal/yuppii` and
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

1. Vitest tests (`src/*.test.ts`): unique category and product IDs,
   kebab-case IDs, prices > 0, no empty translations, `el`/`en` lists of
   equal length, every category has products on each site it's shown on.
   GitHub Actions workflow running typecheck, lint, test.
2. Publish (only when the user says so): create public repo
   `chrismitsdev/menu-data`, push, tag `v1.0.0` with release notes.
3. **Switch Yuppii:** add the dependency and `transpilePackages`; render the
   menu pages (`src/app/[locale]/(menu)/…`, `src/components/menu-*.tsx`)
   from `getMenu('yuppii')` / `getCategory('yuppii', id)` instead of
   `messages.Menu`; remove `Menu` from `messages/{el,en}.json`. Keep URLs
   unchanged.
4. **Switch Christmas Lighthouse:** first export its current DB menu once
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
5. **Renovate:** make sure new tags open PRs in both sites. Check whether
   pnpm's `minimumReleaseAge: 4320` (in both sites' `pnpm-workspace.yaml`)
   delays git dependencies; if so, exclude this package. Optionally label
   these PRs `menu`.

Remove "Current state" and "Next steps" from this file once they're done.

## Known security issue in Christmas Lighthouse

Its admin server actions (`src/app/(admin)/dashboard/**/action(s).ts`) don't
check the session, and `updateAccountAction` takes `userId` from the client.
Anyone with an action ID can change menu data or the admin account. Step 4
fixes this by deleting the admin. If step 4 is delayed, add a session check
to every mutating action in the meantime.
