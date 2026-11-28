import type {Category} from '../types'

export const salads = {
  id: 'salads',
  name: {el: 'Σαλάτες', en: 'Salads'},
  products: [
    {
      id: 'chef-salad',
      name: {el: 'Σαλάτα του Σέφ', en: 'Chef salad'},
      price: 5.5,
      variants: {
        el: [
          'Μαρούλι',
          'Ντομάτα',
          'Καλαμπόκι',
          'Ζαμπόν',
          'Γκούντα',
          'Σως του σεφ'
        ],
        en: ['Lettuce', 'Tomatoes', 'Corn', 'Ham', 'Gouda', "Chef's sauce"]
      }
    },
    {
      id: 'yuppii-salad',
      name: {el: 'Yuppii salad', en: 'Yuppii salad'},
      price: 5.5,
      variants: {
        el: [
          'Μαρούλι',
          'Λόλα',
          'Ντοματίνια',
          'Φιλέτο κοτόπουλο',
          'Παρμεζάνα',
          'Σως πορτοκαλιού'
        ],
        en: [
          'Lettuce',
          'Lola',
          'Cherry tomatoes',
          'Chicken fillet',
          'Parmesan',
          'Orange sauce'
        ]
      }
    },
    {
      id: 'cretan-dakos-salad',
      name: {el: 'Κρητικός ντάκος', en: 'Cretan dakos'},
      price: 5.5,
      variants: {
        el: ['Ντοματίνια', 'Ελιές', 'Φέτα', 'Κάπαρι', 'Μαϊντανό', 'Ρίγανη'],
        en: [
          'Cherry tomatoes',
          'Olives',
          'Greek feta',
          'Capers',
          'Parsley',
          'Oregano'
        ]
      }
    }
  ]
} satisfies Category
