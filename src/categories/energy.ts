import type {Category} from '../types'

export const energy = {
  id: 'energy',
  name: {el: 'Ενεργειακά ποτά', en: 'Energy drinks'},
  products: [
    {
      id: 'red-bull',
      name: {el: 'Red Bull 250ml', en: 'Red Bull 250ml'},
      price: 5,
      variants: {
        el: [
          'Original',
          'Sugarfree',
          'Pink Grapefruit & Blossom',
          'Coconut Berry',
          'White Peach'
        ],
        en: [
          'Original',
          'Sugarfree',
          'Pink Grapefruit & Blossom',
          'Coconut Berry',
          'White Peach'
        ]
      }
    },
    {
      id: 'hell',
      name: {el: 'Hell 250ml', en: 'Hell 250ml'},
      price: 3.5,
      variants: {
        el: [
          'Classic',
          'Zero Classic',
          'Strong Watermelon',
          'Strong Apple',
          'Strong Red Grape',
          'Black Cherry'
        ],
        en: [
          'Classic',
          'Zero Classic',
          'Strong Watermelon',
          'Strong Apple',
          'Strong Red Grape',
          'Black Cherry'
        ]
      }
    }
  ]
} satisfies Category
