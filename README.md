# menu-data

The café menu shared by two websites of the same business:

| Site                     | Repo                                | Domain                                |
| ------------------------ | ----------------------------------- | ------------------------------------- |
| Yuppii Luna Park         | `chrismitsdev/yuppii`               | https://www.yuppii.gr                 |
| The Christmas Lighthouse | `chrismitsdev/christmas-lighthouse` | https://www.thechristmaslighthouse.gr |

This package is the single source of truth for the menu. It holds data,
types and small helpers only. Each site renders the menu with its own UI.

## Install

Both sites install it as a git dependency, pinned to a tag:

```json
"@chrismitsdev/menu-data": "github:chrismitsdev/menu-data#v1.0.0"
```

The package ships TypeScript source with no build step, so the site's
`next.config.ts` needs:

```ts
transpilePackages: ['@chrismitsdev/menu-data']
```

## Usage

```ts
import {getCategory, getMenu} from '@chrismitsdev/menu-data'

const categories = getMenu('yuppii')
const cocktails = getCategory('christmas', 'cocktails')
```

- `getMenu(site)`: categories and products shown on `site`, without
  unavailable products and without empty categories.
- `getCategory(site, id)`: one category as shown on `site`, or `undefined`.
- `menu`: everything, for every site, including unavailable products.

## Data shape

See `src/types.ts`. In short:

```ts
type Site = 'yuppii' | 'christmas'
type Localized<T = string> = {el: T; en: T}

type Category = {
  id: string // used in site URLs, never change it
  name: Localized
  notes?: Localized<string[]>
  sites?: Site[] // omitted = all sites
  products: Product[]
}

type Product = {
  id: string // never change or reuse it
  name: Localized
  price: number // euros
  variants?: Localized<string[]>
  description?: Localized<string[]>
  sites?: Site[] // omitted = all sites
  available?: boolean // false = hidden for now
}
```

Each category lives in its own file in `src/categories/`. The order of
categories is set in `src/categories/index.ts`; the order of products is
their order in the file.

## Changing the menu

1. Edit the files in `src/categories/`:
   - **Price change:** edit `price`.
   - **New product:** add it with a new kebab-case `id`. Never reuse an
     old ID.
   - **Remove a product:** delete it. If it's coming back, set
     `available: false` instead.
   - **One site only:** add `sites: ['christmas']` (or `['yuppii']`).
2. Run `pnpm check` (typecheck, lint, tests).
3. Commit, push, and release (below).

## Releasing

Each release is a semver git tag with GitHub release notes. The release
notes are the log of menu and price changes.

- Menu data changes: minor or patch (`v1.1.0`, `v1.0.1`).
- Data shape changes that need code changes in the sites: major
  (`v2.0.0`).

To release:

1. Push the menu changes to `main` and wait for CI to pass.
2. Publish a GitHub release with a new tag, e.g. `v1.1.0`. Write the menu and
   price changes in the release notes.

Publishing the release runs `.github/workflows/update-sites.yml`. It checks
the data again, then updates `@chrismitsdev/menu-data` to the new tag in both
sites and pushes to their `main`. Vercel deploys them in a few minutes. If
a site's build fails, the previous version stays live.

The workflow needs the repo secret `SITES_TOKEN`: a fine-grained personal
access token with "Contents: Read and write" on `chrismitsdev/yuppii` and
`chrismitsdev/christmas-lighthouse` only. To retry a release, run the
workflow manually from the Actions tab with the tag.

## Development

```sh
pnpm install
pnpm hooks   # once per clone: enables the pre-push hook
pnpm typecheck
pnpm lint
pnpm test
pnpm check   # all three
```

A pre-push hook and GitHub Actions (`.github/workflows/ci.yml`) run
typecheck, lint and tests.
