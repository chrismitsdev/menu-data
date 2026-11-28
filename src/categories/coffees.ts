import type {Category} from '../types'

export const coffees = {
  id: 'coffees',
  name: {el: 'Καφέδες', en: 'Coffees'},
  notes: {
    el: [
      'Προσθήκη σιροπιού καραμέλας, φουντουκιού, φράουλας ή καρύδας: + 0,50 €',
      'Προαιρετική προσθήκη σαντιγί, γάλακτος βρώμης ή γάλακτος αμυγδάλου'
    ],
    en: [
      'Addition of caramel, hazelnut, strawberry, or coconut syrup: + €0.50',
      'Optional addition of whipped cream, oat milk, or almond milk'
    ]
  },
  products: [
    {id: 'instant-coffee-cold', name: {el: 'Φραπέ', en: 'Frappé'}, price: 3},
    {
      id: 'instant-coffee-hot',
      name: {el: 'Ζεστός στιγμιαίος καφές', en: 'Hot instant coffee'},
      price: 3
    },
    {
      id: 'greek-coffee',
      name: {el: 'Ελληνικός', en: 'Greek coffee'},
      price: 2.5
    },
    {
      id: 'double-greek-coffee',
      name: {el: 'Διπλός ελληνικός', en: 'Double Greek coffee'},
      price: 3
    },
    {id: 'espresso', name: {el: 'Εσπρέσο', en: 'Espresso'}, price: 3},
    {
      id: 'double-espresso',
      name: {el: 'Διπλός εσπρέσο', en: 'Double espresso'},
      price: 3.5
    },
    {
      id: 'espresso-lungo',
      name: {el: 'Εσπρέσο λούγκο', en: 'Espresso lungo'},
      price: 3
    },
    {
      id: 'double-espresso-lungo',
      name: {el: 'Διπλός εσπρέσο λούγκο', en: 'Double espresso lungo'},
      price: 3.5
    },
    {
      id: 'espresso-americano',
      name: {el: 'Εσπρέσο αμερικάνο', en: 'Espresso americano'},
      price: 3
    },
    {
      id: 'double-espresso-americano',
      name: {el: 'Διπλός εσπρέσο αμερικάνο', en: 'Double espresso americano'},
      price: 3.5
    },
    {
      id: 'espresso-macchiato',
      name: {el: 'Εσπρέσο μακιάτο', en: 'Espresso macchiato'},
      price: 3
    },
    {
      id: 'double-espresso-macchiato',
      name: {el: 'Διπλός εσπρέσο μακιάτο', en: 'Double espresso macchiato'},
      price: 3.5
    },
    {id: 'cappuccino', name: {el: 'Καπουτσίνο', en: 'Cappuccino'}, price: 3.5},
    {
      id: 'double-cappuccino',
      name: {el: 'Διπλός καπουτσίνο', en: 'Double cappuccino'},
      price: 4
    },
    {
      id: 'latte',
      name: {el: 'Λάτε', en: 'Latte'},
      price: 4,
      variants: {el: ['Ζεστό ή κρύο'], en: ['Hot or cold']}
    },
    {
      id: 'freddo-espresso',
      name: {el: 'Φρέντο εσπρέσο', en: 'Freddo espresso'},
      price: 3.5
    },
    {
      id: 'freddo-cappuccino',
      name: {el: 'Φρέντο καπουτσίνο', en: 'Freddo cappuccino'},
      price: 3.5
    }
  ]
} satisfies Category
