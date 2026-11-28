import type {Category} from '../types'

export const refreshments = {
  id: 'refreshments',
  name: {el: 'Αναψυκτικά', en: 'Refreshments'},
  products: [
    {
      id: 'coca-cola',
      name: {el: 'Coca-Cola 330ml', en: 'Coca-Cola 330ml'},
      price: 3,
      variants: {
        el: [
          'Original',
          'Light',
          'Χωρίς ζάχαρη',
          'Χωρίς ζάχαρη & χωρίς καφεΐνη'
        ],
        en: ['Original', 'Light', 'Zero sugar', 'Zero sugar & caffeine free']
      }
    },
    {
      id: 'fanta',
      name: {el: 'Fanta 330ml', en: 'Fanta 330ml'},
      price: 3,
      variants: {
        el: [
          'Πορτοκάλι',
          'Πορτοκάλι χωρίς ζάχαρη',
          'Πορτοκάλι χωρίς ανθρακικό',
          'Λεμόνι'
        ],
        en: ['Orange', 'Orange zero sugar', 'Orange uncarbonated', 'Lemon']
      }
    },
    {
      id: 'fanta-exotic',
      name: {
        el: 'Fanta Exotic χωρίς ζάχαρη 330ml',
        en: 'Fanta Exotic sugar free 330ml'
      },
      price: 3.5
    },
    {
      id: 'schweppes',
      name: {el: 'Schweppes 330ml', en: 'Schweppes 330ml'},
      price: 3,
      variants: {el: ['Σόδα', 'Τόνικ'], en: ['Soda', 'Tonic']}
    },
    {
      id: 'schweppes-flavor',
      name: {el: 'Schweppes με γεύση 330ml', en: 'Schweppes flavored 330ml'},
      price: 3.5,
      variants: {
        el: ['Λεμονάδα', 'Πορτοκαλάδα', 'Pink Grapefruit'],
        en: ['Lemon', 'Orangeade', 'Pink Grapefruit']
      }
    },
    {
      id: 'sprite',
      name: {el: 'Sprite 330ml', en: 'Sprite 330ml'},
      price: 3,
      variants: {el: ['Χωρίς ζάχαρη'], en: ['Zero sugar']}
    },
    {
      id: 'amita-fun',
      name: {el: 'Amita FUN 250ml', en: 'Amita FUN 250ml'},
      price: 2.5,
      variants: {
        el: ['Φράουλα', 'Ανάμικτος 4 φρούτα'],
        en: ['Strawberry', '4 fruits mixed']
      }
    },
    {
      id: 'amita',
      name: {el: 'Χυμός amita 330ml', en: 'Amita juice 330ml'},
      price: 3,
      variants: {
        el: ['Motion', '100% Πορτοκάλι', 'Βύσσινο', 'Ροδάκινο'],
        en: ['Motion', '100% Orange', 'Sour cherry', 'Peach']
      }
    },
    {
      id: 'lipton-iced-tea',
      name: {el: 'Lipton τσάι 330ml', en: 'Lipton iced tea 330ml'},
      price: 3.5,
      variants: {
        el: ['Λεμόνι', 'Ροδάκινο', 'Πράσινο'],
        en: ['Lemon', 'Peach', 'Green']
      }
    },
    {
      id: 'fuze-iced-tea',
      name: {el: 'Fuze τσάι 330ml', en: 'Fuze iced tea 330ml'},
      price: 3.5,
      variants: {el: ['Ροδάκινο', 'Λεμόνι'], en: ['Peach', 'Lemon']}
    },
    {
      id: 'bubble-tea',
      name: {el: 'Bubble Tea 275ml', en: 'Bubble Tea 275ml'},
      price: 4.5,
      variants: {
        el: [
          'Φρούτα του πάθους - Πράσινο μήλο',
          'Λεμόνι - Φράουλα',
          'Λεμόνι - Μάνγκο',
          'Ροδάκινο - Φράουλα',
          'Ροδάκινο - Μάνγκο',
          'Βατόμουρο - Μύρτιλο'
        ],
        en: [
          'Passion fruit - Green apple',
          'Lemon - Strawberry',
          'Lemon - Mango',
          'Peach - Strawberry',
          'Peach - Mango',
          'Raspberry - Blueberry'
        ]
      }
    },
    {
      id: 'lemonodasos',
      name: {el: 'Χυμός λεμονόδασος', en: 'Lemonodasos juice'},
      price: 5,
      variants: {
        el: [
          '100% Λεμόνι',
          'Χυμός αγγούρι & αγαύη',
          'Βυσσινάδα με χυμό λεμόνι',
          'Τζίντζερ & στέβια',
          'Ρόδι με χυμό λεμόνι',
          'Μαστίχα Χίου',
          'Φραουλάδα με χυμό λεμόνι',
          'Πορτοκαλάδα',
          'Γκρέϊπφρουτ',
          'Λεμονάδα με φύλλα αποξηραμένου ιβίσκου'
        ],
        en: [
          '100% Lemon',
          'Cucumber juice & agave',
          'Sour cherry with lemon juice',
          'Ginger & stevia',
          'Pomegranate with lemon juice',
          'Chios mastic',
          'Strawberry with lemon juice',
          'Orangeade',
          'Grapefruit',
          'Lemon juice with dried hibiscus extract'
        ]
      }
    },
    {
      id: 'mastiqua',
      name: {el: 'Μαστιχόνερο 330ml', en: 'Mastiqua 330ml'},
      price: 4,
      variants: {
        el: ['Ανθρακούχο', 'Greek Λεμονάδα', 'Pink', 'Sour Cherry'],
        en: ['Sparkling', 'Greek Lemonade', 'Pink', 'Sour Cherry']
      }
    },
    {id: 'perrier', name: {el: 'Perrier 330ml', en: 'Perrier 330ml'}, price: 4},
    {
      id: 'pink-grapefruit',
      name: {el: 'Pink grapefruit 200ml', en: 'Pink grapefruit 200ml'},
      price: 4
    },
    {
      id: 'slush',
      name: {el: 'Γρανίτα 330ml', en: 'Slush 330ml'},
      price: 3.5,
      variants: {el: ['Φράουλα', 'Λεμόνι'], en: ['Strawberry', 'Lemon']}
    },
    {
      id: 'table-water',
      name: {el: 'Εμφιαλωμένο νερό 500ml', en: 'Table water 500ml'},
      price: 0.5
    }
  ]
} satisfies Category
