import {categories} from './categories'
import type {Category, Site} from './types'

export type {Category, Locale, Localized, Product, Site} from './types'
export {locales, sites} from './types'

/** The full menu, for every site, including unavailable products. */
export const menu: readonly Category[] = categories

function isOnSite(item: {sites?: Site[]}, site: Site) {
  return item.sites === undefined || item.sites.includes(site)
}

/**
 * The menu as shown on `site`: only categories and products for that site,
 * without unavailable products and without categories left empty.
 */
export function getMenu(site: Site): Category[] {
  return menu
    .filter((category) => isOnSite(category, site))
    .map((category) => ({
      ...category,
      products: category.products.filter(
        (product) => isOnSite(product, site) && product.available !== false
      )
    }))
    .filter((category) => category.products.length > 0)
}

/** One category as shown on `site`, or `undefined` if it isn't shown there. */
export function getCategory(site: Site, id: string): Category | undefined {
  return getMenu(site).find((category) => category.id === id)
}
