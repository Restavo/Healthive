export function calculateRemainingCalories(dailyTarget: number, consumedToday: number): number {
  return Math.max(0, dailyTarget - consumedToday)
}

export function calculateNutritionForPortion(
  food: any,
  grams: number,
): { calories: number; protein: number; carbs: number; fat: number } {
  return {
    calories: Number.parseFloat((food.calories_per_gram * grams).toFixed(2)),
    protein: Number.parseFloat((food.protein_per_gram * grams).toFixed(2)),
    carbs: Number.parseFloat((food.carbs_per_gram * grams).toFixed(2)),
    fat: Number.parseFloat((food.fat_per_gram * grams).toFixed(2)),
  }
}

export function filterFoodsByConstraint(foods: any[], remainingCalories: number, portionSize = 100): any[] {
  return foods
    .filter((food) => {
      const caloriesPerPortion = food.calories_per_gram * portionSize
      return caloriesPerPortion <= remainingCalories
    })
    .map((food) => ({
      ...food,
      suggested_portion: portionSize,
      suggested_calories: food.calories_per_gram * portionSize,
    }))
    .sort((a, b) => a.suggested_calories - b.suggested_calories)
    .slice(0, 5) // Top 5 recommendations
}

export function groupByCategory(foods: any[]): Record<string, any[]> {
  return foods.reduce((acc, food) => {
    const category = food.category || "Lainnya"
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push(food)
    return acc
  }, {})
}
