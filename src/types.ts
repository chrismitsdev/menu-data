export const sites = ['yuppii', 'christmas'] as const
export type Site = (typeof sites)[number]

export const locales = ['el', 'en'] as const
export type Locale = (typeof locales)[number]

/** A value in every locale. */
export type Localized<T = string> = Record<Locale, T>

export type Product = {
  /** Stable kebab-case ID. Never change or reuse it. */
  id: string
  name: Localized
  /** Price in euros. */
  price: number
  /** Options or ingredients, shown under the name. */
  variants?: Localized<string[]>
  description?: Localized<string[]>
  /** Sites that show this product. Omitted = all sites. */
  sites?: Site[]
  /** `false` hides the product temporarily. Omitted = available. */
  available?: boolean
}

export type Category = {
  /** Stable kebab-case ID, used in site URLs. Never change or reuse it. */
  id: string
  name: Localized
  notes?: Localized<string[]>
  /** Sites that show this category. Omitted = all sites. */
  sites?: Site[]
  products: Product[]
}
