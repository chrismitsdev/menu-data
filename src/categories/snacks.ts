import type {Category} from '../types'

export const snacks = {
  id: 'snacks',
  name: {el: 'Σνακ', en: 'Snacks'},
  products: [
    {id: 'popcorn', name: {el: 'Πόπ κορν', en: 'Popcorn'}, price: 2.5},
    {
      id: 'boiled-corn',
      name: {el: 'Βραστό καλαμπόκι', en: 'Boiled corn'},
      price: 3
    },
    {id: 'nachos', name: {el: 'Νάτσος', en: 'Nachos'}, price: 3.5},
    {
      id: 'nachos-with-sauce',
      name: {el: 'Νάτσος με σως', en: 'Nachos with sauce'},
      price: 4,
      variants: {
        el: ['Τσένταρ', 'Κόκκινη σάλτσα'],
        en: ['Cheddar', 'Red sauce']
      }
    }
  ]
} satisfies Category
