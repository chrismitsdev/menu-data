import type {Category} from '../types'

export const food = {
  id: 'food',
  name: {el: 'Φαγητό', en: 'Food'},
  products: [
    {
      id: 'toast-cheese',
      name: {el: 'Τοστ με κασέρι', en: 'Toast with yellow cheese'},
      price: 2
    },
    {
      id: 'chicken-breadsticks',
      name: {el: 'Κριτσίνια κοτόπουλο', en: 'Chicken breadsticks'},
      price: 5
    },
    {id: 'hot-dog', name: {el: 'Hot dog', en: 'Hot dog'}, price: 2.5},
    {
      id: 'french-fries',
      name: {el: 'Tηγανητές πατάτες', en: 'French fries'},
      price: 2.5
    },
    {
      id: 'chicken-tortilla',
      name: {el: 'Τορτίγια κοτόπουλο', en: 'Chicken tortilla'},
      price: 4.5,
      variants: {
        el: [
          'Φιλέτο κοτόπουλο',
          'Κοτοσαλάτα',
          'Ντομάτα',
          'Μαρούλι',
          'Καλαμπόκι'
        ],
        en: ['Chicken fillet', 'Chicken salad', 'Tomato', 'Lettuce', 'Corn']
      }
    },
    {
      id: 'viennese-baguette',
      name: {el: 'Βιενέζικη μπαγκέτα', en: 'Viennese baguette'},
      price: 4.5,
      variants: {
        el: ['Φέτα', 'Ελιές', 'Ντομάτα', 'Σως τυριού', 'Ρίγανη'],
        en: ['Greek feta', 'Olives', 'Tomato', 'Cheese sauce', 'Oregano']
      }
    },
    {
      id: 'chicken-viennese-baguette',
      name: {
        el: 'Βιενέζικη μπαγκέτα κοτόπουλο',
        en: 'Chicken viennese baguette'
      },
      price: 5,
      variants: {
        el: [
          'Φιλέτο κοτόπουλο',
          'Μαγιονέζα',
          'Ντομάτα',
          'Μαρούλι',
          'Κεφαλοτύρι'
        ],
        en: ['Chicken Fillet', 'Mayonnaise', 'Tomato', 'Lettuce', 'Cheese']
      }
    },
    {
      id: 'club-sandwich',
      name: {el: 'Club sandwich', en: 'Club sandwich'},
      price: 5.5
    },
    {
      id: 'chicken-club-sandwich',
      name: {el: 'Club sandwich κοτόπουλο', en: 'Chicken club sandwich'},
      price: 6.5
    },
    {
      id: 'yuppii-chicken-nuggets',
      name: {el: 'Yuppii κοτομπουκιές', en: 'Yuppii chicken nuggets'},
      price: 6
    },
    {
      id: 'yuppii-chickys',
      name: {el: "Yuppii chicky's", en: "Yuppii chicky's"},
      price: 5.5
    },
    {
      id: 'beer-platter',
      name: {el: 'Ποικιλία μπύρας', en: 'Beer platter'},
      price: 9
    }
  ]
} satisfies Category
