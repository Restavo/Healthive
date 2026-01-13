export interface Food {
  id: number
  name: string
  category: "Protein" | "Karbo" | "Sayuran" | "Buah" | "Lemak"
  calories_per_gram: number
  protein_per_gram: number
  carbs_per_gram: number
  fat_per_gram: number
  description: string
}

export interface FoodLog {
  id: number
  date: string
  food_name: string
  portion_grams: number
  calories: number
  protein: number
  carbs: number
  fat: number
}

export interface RecommendedFood {
  id: number
  name: string
  category: string
  portion_grams: number
  calories: number
  protein: number
  carbs: number
  fat: number
  score?: number
}

export interface RecommendationResult {
  success: boolean
  remainingCalories: number
  recommendations: RecommendedFood[]
  message?: string
}
