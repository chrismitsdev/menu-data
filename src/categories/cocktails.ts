import type {Category} from '../types'

export const cocktails = {
  id: 'cocktails',
  name: {el: 'Κόκτεϊλς', en: 'Cocktails'},
  products: [
    {
      id: 'luna-blue',
      name: {el: 'Luna Blue', en: 'Luna Blue'},
      price: 8,
      sites: ['yuppii'],
      variants: {
        el: ['Βότκα', 'Τζιν', 'Ρούμι', 'Τεκίλα', 'Μπλε κουρασάο', 'Λεμονάδα'],
        en: ['Vodka', 'Gin', 'Rum', 'Tequilla', 'Blue curaçao', 'Lemonade']
      }
    },
    {
      id: 'jungle-ride',
      name: {el: 'Jungle Ride', en: 'Jungle Ride'},
      price: 8,
      sites: ['yuppii'],
      variants: {
        el: ['Βότκα', 'Πεπόνι', 'Καρύδα', 'Ανανάς'],
        en: ['Vodka', 'Melon', 'Coconut', 'Pineapple']
      }
    },
    {
      id: 'sunset-carussel',
      name: {el: 'Sunset Carussel', en: 'Sunset Carussel'},
      price: 8,
      sites: ['yuppii'],
      variants: {
        el: ['Τζιν', 'Πουρές καρπουζιού', 'Aperol', 'Λάϊμ'],
        en: ['Gin', 'Puree watermelon', 'Aperol', 'Lime']
      }
    },
    {
      id: 'mango-rush',
      name: {el: 'Mango Rush', en: 'Mango Rush'},
      price: 8,
      sites: ['yuppii'],
      variants: {
        el: ['Τεκίλα', 'Λάϊμ', 'Πικάντικο μάνγκο'],
        en: ['Tequilla', 'Lime', 'Spicy mango']
      }
    },
    {
      id: 'ginger-rush',
      name: {el: 'Ginger Rush', en: 'Ginger Rush'},
      price: 8,
      sites: ['yuppii'],
      variants: {
        el: ['Τζιν', 'Λεμονάδα με τζίντζερ', 'Λάϊμ'],
        en: ['Gin', 'Lemonade ginger', 'Lime']
      }
    },
    {
      id: 'pink-cloud',
      name: {el: 'Pink Cloud (Χωρίς αλκοόλ)', en: 'Pink Cloud (Alcohol free)'},
      price: 5,
      sites: ['yuppii'],
      variants: {
        el: ['Φράουλα', 'Λεμονάδα με τζίντζερ', 'Σόδα', 'Λάϊμ'],
        en: ['Strawberry', 'Lemonade ginger', 'Soda', 'Lime']
      }
    },
    {
      id: 'luna-fresh',
      name: {el: 'Luna Fresh (Χωρίς αλκοόλ)', en: 'Luna Fresh (Alcohol free)'},
      price: 5,
      sites: ['yuppii'],
      variants: {
        el: [
          'Αγγούρι',
          'Σιρόπι από άνθη σαμπούκου',
          'Σόδα',
          'Λάϊμ',
          'Φύλλα δυόσμου'
        ],
        en: ['Cucumber', 'Elderflower syrup', 'Soda', 'Lime', 'Mint leaves']
      }
    },
    {
      id: 'zombie',
      name: {el: 'Zombie', en: 'Zombie'},
      price: 8,
      sites: ['yuppii'],
      variants: {
        el: [
          'Λευκό ρούμι',
          'Σκούρο ρούμι',
          'Κίτρινο ρούμι',
          'Χυμός ανανά',
          'Χυμός πορτοκάλι',
          'Χυμός λάϊμ',
          'Γρεναδίνη'
        ],
        en: [
          'White rum',
          'Dark rum',
          'Gold rum',
          'Pineapple juice',
          'Orange juice',
          'Lime juice',
          'Grenadine'
        ]
      }
    },
    {
      id: 'pornstar-martini',
      name: {el: 'Pornstar Martini', en: 'Pornstar Martini'},
      price: 8,
      sites: ['yuppii'],
      variants: {
        el: [
          'Βότκα βανίλια',
          'Λικέρ φρούτα του πάθους',
          'Πουρές φρούτα του πάθους',
          'Χυμός λάϊμ',
          'Σιρόπι βανίλιας',
          'Σφηνάκι αφρώδους οίνου'
        ],
        en: [
          'Vanilla vodka',
          'Passion fruit liqueur',
          'Passion fruit purée',
          'Lime juice',
          'Vanilla syrup',
          'Shot of sparkling wine'
        ]
      }
    },
    {
      id: 'limoncello-spritz',
      name: {el: 'Limoncello Spritz', en: 'Limoncello Spritz'},
      price: 7.5,
      sites: ['yuppii'],
      variants: {
        el: ['Λιμοντσέλο', 'Προσέκο', 'Σόδα', 'Λεμόνι'],
        en: ['Limoncello', 'Prosecco', 'Soda', 'Lemon']
      }
    },
    {
      id: 'hugo-spritz',
      name: {el: 'Hugo Spritz', en: 'Hugo Spritz'},
      price: 7.5,
      sites: ['yuppii'],
      variants: {
        el: [
          'Σιρόπι από άνθη σαμπούκου',
          'Προσέκο',
          'Σόδα',
          'Λάϊμ',
          'Φύλλα δυόσμου'
        ],
        en: ['Elderflower syrup', 'Prosecco', 'Soda', 'Lime', 'Mint leaves']
      }
    },
    {
      id: 'aperol-spritz',
      name: {el: 'Άπερολ σπρίντζ', en: 'Aperol Spritz'},
      price: 7.5,
      sites: ['yuppii'],
      variants: {
        el: ['Άπερολ', 'Προσέκο', 'Σόδα'],
        en: ['Aperol', 'Prosecco', 'Soda']
      }
    },
    {
      id: 'negroni',
      name: {el: 'Νεγκρόνι', en: 'Negroni'},
      price: 7.5,
      sites: ['yuppii'],
      variants: {
        el: ['Τζιν', 'Καμπάρι', 'Κόκκινο βερμούτ'],
        en: ['Gin', 'Campari', 'Red vermouth']
      }
    },
    {
      id: 'paloma',
      name: {el: 'Παλόμα', en: 'Paloma'},
      price: 7.5,
      sites: ['yuppii'],
      variants: {
        el: ['Τεκίλα', 'Σόδα γκρέϊπφρουτ', 'Χυμός λάϊμ', 'Αλάτι'],
        en: ['Tequilla', 'Grapefruit soda', 'Lime juice', 'Salt']
      }
    },
    {
      id: 'margarita',
      name: {el: 'Μαργαρίτα', en: 'Margarita'},
      price: 7.5,
      sites: ['yuppii'],
      variants: {
        el: ['Τεκίλα', 'Λικέρ πορτοκάλι', 'Χυμός λάϊμ', 'Αλάτι'],
        en: ['Tequilla', 'Orange liqueur', 'Lime juice', 'Salt']
      }
    },
    {
      id: 'apple-martini',
      name: {el: 'Άπλ Μαρτίνι', en: 'Apple Martini'},
      price: 7.5,
      sites: ['yuppii'],
      variants: {
        el: ['Βότκα', 'Σνάπς πράσινου μήλου', 'Χυμός λεμόνι'],
        en: ['Vodka', 'Green apple schnapps', 'Lemon juice']
      }
    },
    {
      id: 'daiquiri',
      name: {el: 'Ντάκιρι', en: 'Daiquiri'},
      price: 7.5,
      sites: ['yuppii'],
      variants: {
        el: ['Λευκό ρούμι', 'Χυμός λάϊμ', 'Σιρόπι ζάχαρης'],
        en: ['White rum', 'Lime juice', 'Simple syrup']
      }
    },
    {
      id: 'caipirinha',
      name: {el: 'Καϊπιρίνια', en: 'Caipirinha'},
      price: 7.5,
      sites: ['yuppii'],
      variants: {
        el: ['Κασάσα', 'Χυμός λάϊμ', 'Σιρόπι ζάχαρης'],
        en: ['Cachaça', 'Lime juice', 'Simple syrup']
      }
    },
    {
      id: 'caipiroska',
      name: {el: 'Καϊπιρόσκα', en: 'Caipiroska'},
      price: 7.5,
      sites: ['yuppii'],
      variants: {
        el: ['Βότκα', 'Χυμός λάϊμ', 'Σιρόπι ζάχαρης'],
        en: ['Vodka', 'Lime juice', 'Simple syrup']
      }
    },
    {
      id: 'flavored-mojito',
      name: {el: 'Μοχίτο με γεύση', en: 'Flavored Mojito'},
      price: 7.5,
      sites: ['yuppii'],
      variants: {
        el: [
          'Φράουλα ή φρούτα του πάθους',
          'Λευκό ρούμι',
          'Χυμός λάϊμ',
          'Σόδα',
          'Σιρόπι ζάχαρης',
          'Φύλλα δυόσμου'
        ],
        en: [
          'Strawberry or passion fruit',
          'White rum',
          'Lime juice',
          'Soda',
          'Simple syrup',
          'Mint leaves'
        ]
      }
    },
    {
      id: 'mojito',
      name: {el: 'Μοχίτο', en: 'Mojito'},
      price: 7,
      sites: ['yuppii'],
      variants: {
        el: [
          'Λευκό ρούμι',
          'Χυμός λάϊμ',
          'Σόδα',
          'Σιρόπι ζάχαρης',
          'Φύλλα δυόσμου'
        ],
        en: ['White rum', 'Lime juice', 'Soda', 'Simple syrup', 'Mint leaves']
      }
    },
    {
      id: 'cinnamon-toast-old-fashioned',
      name: {
        el: 'Cinnamon Toast Old Fashioned',
        en: 'Cinnamon Toast Old Fashioned'
      },
      price: 8,
      sites: ['christmas'],
      variants: {
        el: ['Μπέρμπον', 'Σιρόπι κανέλας', 'Μπίτερς'],
        en: ['Bourbon', 'Cinnamon syrup', 'Bitters']
      }
    },
    {
      id: 'orange-cinnamon-gin',
      name: {el: 'Orange Cinnamon Gin', en: 'Orange Cinnamon Gin'},
      price: 8,
      sites: ['christmas'],
      variants: {
        el: [
          'Τζιν',
          'Χυμός πορτοκάλι',
          'Χυμός λάϊμ',
          'Triple sec',
          'Σιρόπι κανέλας'
        ],
        en: [
          'Gin',
          'Orange juice',
          'Lime juice',
          'Triple sec',
          'Cinnamon syrup'
        ]
      }
    },
    {
      id: 'gingerbread-espresso-martini',
      name: {
        el: 'Gingerbread Espresso Martini',
        en: 'Gingerbread Espresso Martini'
      },
      price: 8,
      sites: ['christmas'],
      variants: {
        el: ['Βότκα βανίλια', 'Kahlúa', 'Εσπρέσο', 'Σιρόπι μελόψωμου'],
        en: ['Vanilla vodka', 'Kahlúa', 'Espresso', 'Gingerbread syrup']
      }
    },
    {
      id: 'spiced-apple-rum',
      name: {el: 'Spiced Apple & Rum', en: 'Spiced Apple & Rum'},
      price: 8,
      sites: ['christmas'],
      variants: {
        el: [
          'Captain Morgan',
          'Triple sec',
          'Χυμός μήλου',
          'Χυμός λάϊμ',
          'Σιρόπι τζίντζερ'
        ],
        en: [
          'Captain Morgan',
          'Triple sec',
          'Apple juice',
          'Lime juice',
          'Ginger syrup'
        ]
      }
    }
  ]
} satisfies Category
