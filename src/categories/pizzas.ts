import type {Category} from '../types'

export const pizzas = {
  id: 'pizzas',
  name: {el: 'Πίτσες & Pinsa Romana', en: 'Pizzas & Pinsa Romana'},
  products: [
    {
      id: 'pinsa-margherita',
      name: {el: 'Pinsa Romana Μαργαρίτα', en: 'Pinsa Romana Margherita'},
      price: 8.5,
      variants: {
        el: ['Σάλτσα ντομάτας', 'Μοτσαρέλα', 'Βασιλικός'],
        en: ['Tomato sauce', 'Mozzarella', 'Basil']
      }
    },
    {
      id: 'pinsa-special',
      name: {el: 'Pinsa Romana Σπέσιαλ', en: 'Pinsa Romana Special'},
      price: 9,
      variants: {
        el: [
          'Σάλτσα ντομάτας',
          'Μοτσαρέλα',
          'Μπέικον',
          'Πράσινη πιπεριά',
          'Μανιτάρια'
        ],
        en: ['Tomato sauce', 'Mozzarella', 'Bacon', 'Green pepper', 'Mushrooms']
      }
    },
    {
      id: 'pinsa-four-cheese',
      name: {el: 'Pinsa Romana Τέσσερα Τυριά', en: 'Pinsa Romana Four Cheese'},
      price: 9,
      variants: {
        el: [
          'Σάλτσα ντομάτας',
          'Μοτσαρέλα',
          'Τσένταρ',
          'Γκούντα',
          'Καπνιστό Γκούντα'
        ],
        en: ['Tomato sauce', 'Mozzarella', 'Cheddar', 'Gouda', 'Smoked Gouda']
      }
    },
    {
      id: 'pinsa-greek',
      name: {el: 'Pinsa Romana Ελληνική', en: 'Pinsa Romana Greek Style'},
      price: 9,
      variants: {
        el: [
          'Σάλτσα ντομάτας',
          'Μοτσαρέλα',
          'Φέτα',
          'Ελιές',
          'Ντομάτα',
          'Ρίγανη',
          'Κρεμμύδι'
        ],
        en: [
          'Tomato sauce',
          'Mozzarella',
          'Greek feta',
          'Olives',
          'Tomato',
          'Oregano',
          'Onion'
        ]
      }
    },
    {
      id: 'pinsa-prosciutto',
      name: {el: 'Pinsa Romana Προσούτο', en: 'Pinsa Romana Prosciutto'},
      price: 9,
      variants: {
        el: ['Σάλτσα ντομάτας', 'Μοτσαρέλα', 'Τσένταρ', 'Προσούτο', 'Ρόκα'],
        en: ['Tomato sauce', 'Mozzarella', 'Cheddar', 'Prosciutto', 'Arugula']
      }
    },
    {
      id: 'pinsa-vegetarian',
      name: {el: 'Pinsa Romana Χορτοφαγική', en: 'Pinsa Romana Vegetarian'},
      price: 9,
      variants: {
        el: [
          'Σάλτσα ντομάτας',
          'Νηστίσιμο κασέρι',
          'Καλαμπόκι',
          'Πράσινη πιπεριά',
          'Μανιτάρια',
          'Ελιές'
        ],
        en: [
          'Tomato sauce',
          'Plant-based cheese',
          'Corn',
          'Green pepper',
          'Mushrooms',
          'Olives'
        ]
      }
    },
    {
      id: 'pinsa-chicken',
      name: {el: 'Pinsa Romana Κοτόπουλο', en: 'Pinsa Romana Chicken'},
      price: 9,
      variants: {
        el: [
          'Μοτσαρέλα',
          'Κοτόπουλο',
          'Τυρί κρέμα',
          'Βασιλικός',
          'Καλαμπόκι',
          'Σως μουστάρδας'
        ],
        en: [
          'Mozzarella',
          'Chicken',
          'Cream cheese',
          'Basil',
          'Corn',
          'Mustard sauce'
        ]
      }
    },
    {
      id: 'pizza-margherita-croccantina',
      name: {el: 'Πίτσα Μαργαρίτα', en: 'Pizza Margherita Croccantina'},
      price: 8.5,
      variants: {
        el: ['Σάλτσα ντομάτας', 'Μοτσαρέλα', 'Βασιλικός'],
        en: ['Tomato sauce', 'Mozzarella', 'Basil']
      }
    },
    {
      id: 'pizza-spianata-picante',
      name: {el: 'Πίτσα Σπιανάτα Πικάντε', en: 'Pizza Spianata Piccante'},
      price: 9,
      variants: {
        el: ['Σάλτσα ντομάτας', 'Μοτσαρέλα', 'Σαλάμι σπιανάτα πικάντε'],
        en: ['Tomato sauce', 'Mozzarella', 'Spicy Spianata salami']
      }
    },
    {
      id: 'pizza-con-pancetta-affumicata',
      name: {
        el: 'Πίτσα με Καπνιστή Πανσέτα',
        en: 'Pizza con Pancetta Affumicata'
      },
      price: 9,
      variants: {
        el: ['Σάλτσα ντομάτας', 'Μοτσαρέλα', 'Καπνιστή πανσέτα'],
        en: ['Tomato sauce', 'Mozzarella', 'Smoked pancetta']
      }
    }
  ]
} satisfies Category
