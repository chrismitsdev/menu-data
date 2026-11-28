import type {Category} from '../types'

export const beers = {
  id: 'beers',
  name: {el: 'Μπύρες', en: 'Beers'},
  products: [
    {
      id: 'vergina',
      name: {el: 'Βεργίνα 330ml', en: 'Vergina 330ml'},
      price: 3.5
    },
    {id: 'alfa', name: {el: 'Άλφα 330ml', en: 'Alfa 330ml'}, price: 4},
    {
      id: 'heineken',
      name: {el: 'Heineken 330ml', en: 'Heineken 330ml'},
      price: 4
    },
    {id: 'fix', name: {el: 'Φιξ 330ml', en: 'Fix 330ml'}, price: 4},
    {
      id: 'fix-free',
      name: {el: 'Φιξ χωρίς αλκοόλ 330ml', en: 'Fix free 330ml'},
      price: 4
    },
    {id: 'amstel', name: {el: 'Amstel 330ml', en: 'Amstel 330ml'}, price: 4},
    {
      id: 'amstel-free',
      name: {el: 'Amstel χωρίς αλκοόλ 330ml', en: 'Amstel free 330ml'},
      price: 4
    },
    {
      id: 'amstel-radler',
      name: {el: 'Amstel radler 330ml', en: 'Amstel radler 330ml'},
      price: 4
    },
    {id: 'sol', name: {el: 'Sol 330ml', en: 'Sol 330ml'}, price: 5},
    {
      id: 'blonde-draft-beer',
      name: {el: 'Βαρελίσια ξανθιά 400ml', en: 'Draft beer blonde 400ml'},
      price: 4
    }
  ]
} satisfies Category
