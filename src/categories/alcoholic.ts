import type {Category} from '../types'

export const alcoholic = {
  id: 'alcoholic',
  name: {el: 'Αλκοολούχα ποτά', en: 'Alcoholic drinks'},
  products: [
    {
      id: 'gordons-gin',
      name: {el: "Gordon's Gin", en: "Gordon's Gin"},
      price: 7
    },
    {
      id: 'absolut-vodka',
      name: {el: 'Absolut Vodka', en: 'Absolut Vodka'},
      price: 7
    },
    {
      id: 'famous-grouse',
      name: {el: 'Famous Grouse', en: 'Famous Grouse'},
      price: 7
    },
    {
      id: 'tullamore-dew',
      name: {el: 'Tullamore Dew', en: 'Tullamore Dew'},
      price: 7
    },
    {
      id: 'chivas-regal',
      name: {el: 'Chivas Regal 12', en: 'Chivas Regal 12'},
      price: 8
    },
    {
      id: 'cuervo-blanco',
      name: {el: 'Jose Cuervo Blanco', en: 'Jose Cuervo Blanco'},
      price: 7
    },
    {
      id: 'cuervo-gold',
      name: {el: 'Jose Cuervo Gold', en: 'Jose Cuervo Gold'},
      price: 7
    },
    {id: 'campari', name: {el: 'Campari', en: 'Campari'}, price: 7},
    {
      id: 'bacardi',
      name: {el: 'Bacardi Carta Blanca', en: 'Bacardi Carta Blanca'},
      price: 7
    },
    {id: 'aperol', name: {el: 'Aperol', en: 'Aperol'}, price: 7},
    {id: 'skinos', name: {el: 'Skinos', en: 'Skinos'}, price: 7},
    {
      id: 'apple-cider',
      name: {el: 'Μηλοκλέφτης 330ml', en: 'Milokleftis Apple Cider 330ml'},
      price: 4.5
    },
    {
      id: 'gordons-space',
      name: {el: "Gordon's Space 330ml", en: "Gordon's Space 330ml"},
      price: 5
    },
    {
      id: 'mini-wine-187ml',
      name: {el: 'Ατομικό κρασί 187ml', en: 'Mini wine 187ml'},
      price: 4.5,
      variants: {
        el: ['Ημίγλυκο λευκό ή κόκκινο', 'Ξηρό λευκό ή κόκκινο'],
        en: ['Semi-sweet white or red', 'Dry white or red']
      }
    },
    {
      id: 'gluhwein',
      name: {el: 'Glühwein', en: 'Glühwein'},
      price: 5,
      variants: {
        el: [
          'Κόκκινο κρασί',
          'Μέλι',
          'Κανέλα',
          'Γαρίφαλο',
          'Αστεροειδής γλυκάνισος',
          'Πορτοκάλι'
        ],
        en: ['Red wine', 'Honey', 'Cinnamon', 'Cloves', 'Star anise', 'Orange']
      },
      sites: ['christmas']
    }
  ]
} satisfies Category
