/**
 * One-off seed: imports the menu from Yuppii's `messages/{el,en}.json`
 * into `src/categories/`. Reads Yuppii only, never writes to it.
 *
 * Run once, review the output, commit, then delete this script.
 * Never re-run it after the data has been committed: from then on
 * `menu-data` is the source of truth.
 *
 * Usage: node scripts/import-yuppii.ts [path-to-yuppii]
 */
import {execFileSync} from 'node:child_process'
import {mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {homedir} from 'node:os'
import {join} from 'node:path'
import type {Category, Product} from '../src/types.ts'

type SourceProduct = {
  name: string
  variants: string[] | null
  price: string
  disabled: boolean
}
type SourceCategory = {
  name: string
  notes: string[] | null
  products: Record<string, SourceProduct>
}
type SourceMenu = Record<string, SourceCategory>

/** Keys that can't be converted automatically. */
const idOverrides: Record<string, string> = {
  // The "Ε" is a Greek capital Epsilon (U+0395), not a Latin "E".
  FantaΕxotic: 'fanta-exotic'
}

const yuppiiDir =
  process.argv[2] ?? join(homedir(), 'Developer/personal/yuppii')
const outDir = join(import.meta.dirname, '../src/categories')

const errors: string[] = []
function fail(message: string) {
  errors.push(message)
}

function readMenu(locale: 'el' | 'en'): SourceMenu {
  const file = join(yuppiiDir, 'messages', `${locale}.json`)
  const menu = JSON.parse(readFileSync(file, 'utf8')).Menu
  if (!menu) throw new Error(`No "Menu" key in ${file}`)
  return menu
}

function toId(key: string): string {
  const id =
    idOverrides[key] ??
    key
      .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
      .replace(/([a-zA-Z])([0-9])/g, '$1-$2')
      .toLowerCase()
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
    fail(`Key "${key}" gives invalid ID "${id}"`)
  }
  return id
}

function sameKeys(where: string, el: object, en: object) {
  const elKeys = Object.keys(el)
  const enKeys = Object.keys(en)
  const missingInEn = elKeys.filter((key) => !enKeys.includes(key))
  const missingInEl = enKeys.filter((key) => !elKeys.includes(key))
  for (const key of missingInEn) fail(`${where}: "${key}" missing in en`)
  for (const key of missingInEl) fail(`${where}: "${key}" missing in el`)
  if (
    missingInEn.length === 0 &&
    missingInEl.length === 0 &&
    elKeys.join() !== enKeys.join()
  ) {
    fail(`${where}: keys are in a different order in el and en`)
  }
  return elKeys.filter((key) => enKeys.includes(key))
}

function text(where: string, value: unknown): string {
  if (typeof value !== 'string' || value.trim() === '') {
    fail(`${where}: empty or missing text`)
    return ''
  }
  if (value !== value.trim()) fail(`${where}: leading/trailing whitespace`)
  return value
}

function list(
  where: string,
  el: string[] | null,
  en: string[] | null
): {el: string[]; en: string[]} | undefined {
  if (el === null && en === null) return undefined
  if (!Array.isArray(el) || !Array.isArray(en)) {
    fail(`${where}: present in only one language`)
    return undefined
  }
  if (el.length === 0) fail(`${where}: empty list`)
  if (el.length !== en.length) {
    fail(`${where}: ${el.length} items in el, ${en.length} in en`)
  }
  return {
    el: el.map((item, i) => text(`${where}[${i}] (el)`, item)),
    en: en.map((item, i) => text(`${where}[${i}] (en)`, item))
  }
}

function price(where: string, el: string, en: string): number {
  if (el !== en) fail(`${where}: price "${el}" in el, "${en}" in en`)
  if (!/^\d+(\.\d+)?$/.test(el)) fail(`${where}: price "${el}" isn't a number`)
  const value = Number(el)
  if (!(value > 0)) fail(`${where}: price must be > 0`)
  return value
}

function convert(el: SourceMenu, en: SourceMenu): Category[] {
  const productIds = new Set<string>()

  return sameKeys('Menu', el, en).map((categoryKey) => {
    const elCat = el[categoryKey] as SourceCategory
    const enCat = en[categoryKey] as SourceCategory
    const where = categoryKey

    // Category IDs are used in Yuppii's URLs: keep the keys exactly.
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(categoryKey)) {
      fail(`Category key "${categoryKey}" isn't kebab-case`)
    }

    const products = sameKeys(
      `${where}.products`,
      elCat.products,
      enCat.products
    ).map((productKey): Product => {
      const elProd = elCat.products[productKey] as SourceProduct
      const enProd = enCat.products[productKey] as SourceProduct
      const at = `${where}.${productKey}`

      const id = toId(productKey)
      if (productIds.has(id)) fail(`${at}: duplicate product ID "${id}"`)
      productIds.add(id)

      if (elProd.disabled !== enProd.disabled) {
        fail(`${at}: "disabled" differs between el and en`)
      }

      const product: Product = {
        id,
        name: {
          el: text(`${at}.name (el)`, elProd.name),
          en: text(`${at}.name (en)`, enProd.name)
        },
        price: price(at, elProd.price, enProd.price)
      }
      const variants = list(`${at}.variants`, elProd.variants, enProd.variants)
      if (variants) product.variants = variants
      if (elProd.disabled) product.available = false
      return product
    })

    if (products.length === 0) fail(`${where}: no products`)

    const category: Category = {
      id: categoryKey,
      name: {
        el: text(`${where}.name (el)`, elCat.name),
        en: text(`${where}.name (en)`, enCat.name)
      },
      products
    }
    const notes = list(`${where}.notes`, elCat.notes, enCat.notes)
    if (notes) {
      // Keep `notes` before `products` in the output.
      return {id: category.id, name: category.name, notes, products}
    }
    return category
  })
}

function exportName(id: string) {
  return id.replace(/-([a-z0-9])/g, (_, char: string) => char.toUpperCase())
}

function write(categories: Category[]) {
  rmSync(outDir, {recursive: true, force: true})
  mkdirSync(outDir, {recursive: true})

  for (const category of categories) {
    const source = [
      `import type {Category} from '../types'`,
      '',
      `export const ${exportName(category.id)} = ${JSON.stringify(category)} satisfies Category`,
      ''
    ].join('\n')
    writeFileSync(join(outDir, `${category.id}.ts`), source)
  }

  const index = [
    `import type {Category} from '../types'`,
    ...categories.map((c) => `import {${exportName(c.id)}} from './${c.id}'`),
    '',
    '/** All categories, in menu order. */',
    `export const categories: Category[] = [${categories.map((c) => exportName(c.id)).join(', ')}]`,
    ''
  ].join('\n')
  writeFileSync(join(outDir, 'index.ts'), index)

  execFileSync('pnpm', ['exec', 'biome', 'check', '--write', outDir], {
    stdio: 'inherit'
  })
}

const categories = convert(readMenu('el'), readMenu('en'))

if (errors.length > 0) {
  console.error(`Import failed with ${errors.length} error(s):`)
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}

write(categories)

const productCount = categories.reduce((n, c) => n + c.products.length, 0)
console.log(
  `Imported ${categories.length} categories, ${productCount} products:`
)
for (const c of categories) console.log(`  ${c.id}: ${c.products.length}`)
