import type {Category} from '../types'
import {alcoholic} from './alcoholic'
import {beers} from './beers'
import {beverages} from './beverages'
import {burgers} from './burgers'
import {cocktails} from './cocktails'
import {coffees} from './coffees'
import {energy} from './energy'
import {food} from './food'
import {pizzas} from './pizzas'
import {refreshments} from './refreshments'
import {salads} from './salads'
import {snacks} from './snacks'

/** All categories, in menu order. */
export const categories: Category[] = [
  coffees,
  beverages,
  refreshments,
  energy,
  alcoholic,
  cocktails,
  beers,
  food,
  pizzas,
  burgers,
  salads,
  snacks
]
