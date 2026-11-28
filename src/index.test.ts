import {describe, expect, test, vi} from 'vitest'
import {getCategory, getMenu} from './index'
import type {Category} from './types'

vi.mock('./categories', () => {
  const categories: Category[] = [
    {
      id: 'shared',
      name: {el: 'Κοινή', en: 'Shared'},
      products: [
        {id: 'everywhere', name: {el: 'Α', en: 'A'}, price: 1},
        {
          id: 'christmas-only',
          name: {el: 'Β', en: 'B'},
          price: 2,
          sites: ['christmas']
        },
        {
          id: 'unavailable',
          name: {el: 'Γ', en: 'C'},
          price: 3,
          available: false
        }
      ]
    },
    {
      id: 'christmas-category',
      name: {el: 'Χριστούγεννα', en: 'Christmas'},
      sites: ['christmas'],
      products: [{id: 'mulled-wine', name: {el: 'Δ', en: 'D'}, price: 4}]
    },
    {
      id: 'all-unavailable',
      name: {el: 'Ε', en: 'E'},
      products: [
        {id: 'gone', name: {el: 'Ε', en: 'E'}, price: 5, available: false}
      ]
    }
  ]
  return {categories}
})

function ids(categories: Category[]) {
  return categories.map((category) => [
    category.id,
    category.products.map((product) => product.id)
  ])
}

describe('getMenu', () => {
  test('yuppii: shared items only, without unavailable or empty', () => {
    expect(ids(getMenu('yuppii'))).toEqual([['shared', ['everywhere']]])
  })

  test('christmas: shared and Christmas-only items', () => {
    expect(ids(getMenu('christmas'))).toEqual([
      ['shared', ['everywhere', 'christmas-only']],
      ['christmas-category', ['mulled-wine']]
    ])
  })
})

describe('getCategory', () => {
  test('returns the category as shown on the site', () => {
    expect(
      getCategory('christmas', 'christmas-category')?.products
    ).toHaveLength(1)
  })

  test('returns undefined for categories not shown on the site', () => {
    expect(getCategory('yuppii', 'christmas-category')).toBeUndefined()
    expect(getCategory('yuppii', 'all-unavailable')).toBeUndefined()
    expect(getCategory('yuppii', 'missing')).toBeUndefined()
  })
})
