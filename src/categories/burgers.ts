import type {Category} from '../types'

export const burgers = {
  id: 'burgers',
  name: {el: 'Μπέργκερ', en: 'Burgers'},
  products: [
    {
      id: 'yuppii-burger',
      name: {el: 'Yuppii burger', en: 'Yuppii burger'},
      price: 5,
      variants: {
        el: [
          'Συνοδεύεται από τηγανητές πατάτες',
          'Ψωμί brioche',
          'Μπιφτέκι',
          'Μπέικον',
          'Ντομάτα',
          'Μαρούλι',
          'Σως Μπάρμπεκιου',
          'Κεφαλοτύρι'
        ],
        en: [
          'Comes with fried fries',
          'Brioche Bun',
          'Beef Patty',
          'Bacon',
          'Tomato',
          'Lettuce',
          'Barbecue Sauce',
          'Kefalotyri cheese'
        ]
      }
    },
    {
      id: 'yuppii-cheese-burger',
      name: {el: 'Yuppii cheese burger', en: 'Yuppii cheese burger'},
      price: 4.5,
      variants: {
        el: [
          'Συνοδεύεται από τηγανητές πατάτες',
          'Ψωμί brioche',
          'Μπιφτέκι',
          'Αγγουρομαγιονέζα',
          'Τσένταρ',
          'Κέτσαπ'
        ],
        en: [
          'Comes with fried fries',
          'Brioche Bun',
          'Beef Patty',
          'Cucumber mayonnaise',
          'Cheddar',
          'Ketchup'
        ]
      }
    },
    {
      id: 'yuppii-chicken-burger',
      name: {el: 'Yuppii chicken burger', en: 'Yuppii chicken burger'},
      price: 5.5,
      variants: {
        el: [
          'Συνοδεύεται από τηγανητές πατάτες',
          'Ψωμί brioche',
          'Κοτόπουλο πανέ',
          'Σως μουστάρδας',
          'Μαρούλι',
          'Τσένταρ',
          'Κέτσαπ'
        ],
        en: [
          'Comes with fried fries',
          'Brioche Bun',
          'Breaded Chicken',
          'Mustard Sauce',
          'Lettuce',
          'Cheddar',
          'Ketchup'
        ]
      }
    }
  ]
} satisfies Category
