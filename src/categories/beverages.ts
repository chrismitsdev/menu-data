import type {Category} from '../types'

export const beverages = {
  id: 'beverages',
  name: {el: 'Ροφήματα', en: 'Beverages'},
  notes: {
    el: [
      'Προσθήκη σιροπιού καραμέλας, φουντουκιού, φράουλας ή καρύδας: + 0,50 €'
    ],
    en: ['Addition of caramel, hazelnut, strawberry, or coconut syrup: + €0.50']
  },
  products: [
    {
      id: 'tea',
      name: {el: 'Ζεστό τσάι', en: 'Hot tea'},
      price: 3,
      variants: {
        el: ['Μαύρο', 'Πράσινο', 'Χαμομήλι', 'Τζίντζερ'],
        en: ['Black', 'Green', 'Chamomile', 'Ginger']
      }
    },
    {
      id: 'chocolate',
      name: {el: 'Σοκολάτα', en: 'Chocolate'},
      price: 3.5,
      variants: {el: ['Ζεστή ή κρύα'], en: ['Hot or cold']}
    },
    {
      id: 'chocolate-white',
      name: {el: 'Σοκολάτα λευκή', en: 'White chocolate'},
      price: 4,
      variants: {el: ['Ζεστή ή κρύα'], en: ['Hot or cold']}
    },
    {
      id: 'mochaccino',
      name: {el: 'Μοκατσίνο', en: 'Mochaccino'},
      price: 4,
      variants: {el: ['Ζεστό ή κρύο'], en: ['Hot or cold']}
    }
  ]
} satisfies Category
