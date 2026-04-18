export type Ingredient = {
  name: string
  rating: 'safe' | 'moderate' | 'hazardous' | 'unknown'
  score?: number
}

export type CompareProduct = {
  id: string
  name: string
  brand: string
  category: string
  assessment: 'clean' | 'not-clean' | 'unknown'
  imageUrl?: string
  ingredients: Ingredient[]
}
