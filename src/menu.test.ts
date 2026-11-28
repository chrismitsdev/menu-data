import {describe, expect, test} from 'vitest'
import {menu} from './index'
import {type Localized, locales, type Site, sites} from './types'

const kebabCase = /^[a-z0-9]+(-[a-z0-9]+)*$/
const products = menu.flatMap((category) =>
  category.products.map((product) => ({category, product}))
)

function duplicates(values: string[]) {
  return values.filter((value, i) => values.indexOf(value) !== i)
}

function checkText(where: string, value: string) {
  expect(value.trim(), `${where} is empty`).not.toBe('')
  expect(value, `${where} has extra whitespace`).toBe(value.trim())
}

function checkLocalized(where: string, value: Localized | undefined) {
  if (!value) return
  expect(Object.keys(value).sort(), `${where} locales`).toEqual(
    [...locales].sort()
  )
  for (const locale of locales) checkText(`${where}.${locale}`, value[locale])
}

function checkLocalizedList(
  where: string,
  value: Localized<string[]> | undefined
) {
  if (!value) return
  expect(Object.keys(value).sort(), `${where} locales`).toEqual(
    [...locales].sort()
  )
  expect(value.el.length, `${where} is empty`).toBeGreaterThan(0)
  expect(value.en.length, `${where} has a different length in el/en`).toBe(
    value.el.length
  )
  for (const locale of locales) {
    value[locale].forEach((item, i) => {
      checkText(`${where}.${locale}[${i}]`, item)
    })
  }
}

function checkSites(where: string, value: Site[] | undefined) {
  if (!value) return
  expect(value.length, `${where} is empty (omit it instead)`).toBeGreaterThan(0)
  expect(duplicates(value), `${where} has duplicates`).toEqual([])
  for (const site of value) expect(sites, where).toContain(site)
}

describe('IDs', () => {
  test('category IDs are unique and kebab-case', () => {
    const ids = menu.map((category) => category.id)
    expect(duplicates(ids)).toEqual([])
    for (const id of ids) expect(id).toMatch(kebabCase)
  })

  test('product IDs are unique across the menu and kebab-case', () => {
    const ids = products.map(({product}) => product.id)
    expect(duplicates(ids)).toEqual([])
    for (const id of ids) expect(id).toMatch(kebabCase)
  })

  // These IDs are in Yuppii's URLs and printed QR codes.
  test("Yuppii's original category IDs still exist", () => {
    const ids = menu.map((category) => category.id)
    for (const id of [
      'coffees',
      'beverages',
      'refreshments',
      'energy',
      'alcoholic',
      'cocktails',
      'beers',
      'food',
      'pizzas',
      'burgers',
      'salads',
      'snacks'
    ]) {
      expect(ids).toContain(id)
    }
  })
})

describe('categories', () => {
  test.each(menu.map((category) => [category.id, category] as const))(
    '%s',
    (id, category) => {
      checkLocalized(`${id}.name`, category.name)
      checkLocalizedList(`${id}.notes`, category.notes)
      checkSites(`${id}.sites`, category.sites)
      expect(category.products.length, `${id} has no products`).toBeGreaterThan(
        0
      )
    }
  )

  test('every category has products on each site it is shown on', () => {
    for (const category of menu) {
      for (const site of category.sites ?? sites) {
        const onSite = category.products.filter(
          (product) => !product.sites || product.sites.includes(site)
        )
        expect(
          onSite.length,
          `${category.id} has no products for ${site}`
        ).toBeGreaterThan(0)
      }
    }
  })
})

describe('products', () => {
  test.each(
    products.map(({category, product}) => [
      `${category.id}/${product.id}`,
      category,
      product
    ])
  )('%s', (where, category, product) => {
    checkLocalized(`${where}.name`, product.name)
    checkLocalizedList(`${where}.variants`, product.variants)
    checkLocalizedList(`${where}.description`, product.description)
    checkSites(`${where}.sites`, product.sites)

    expect(Number.isFinite(product.price), `${where}.price`).toBe(true)
    expect(product.price, `${where}.price`).toBeGreaterThan(0)
    expect(
      Math.round(product.price * 100) / 100,
      `${where}.price has more than 2 decimals`
    ).toBe(product.price)

    expect(
      product.available,
      `${where}.available: omit it instead of setting true`
    ).not.toBe(true)

    // A product can't be on a site its category isn't on.
    if (category.sites && product.sites) {
      for (const site of product.sites) {
        expect(
          category.sites,
          `${where} is on ${site} but its category isn't`
        ).toContain(site)
      }
    }
  })
})
