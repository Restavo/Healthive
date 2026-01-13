"use client"

import type { RecommendedFood } from "@/lib/types/meal"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

interface MealRecommendationCardProps {
  food: RecommendedFood
  onAdd: (food: RecommendedFood) => void
  isLoading?: boolean
}

export function MealRecommendationCard({ food, onAdd, isLoading }: MealRecommendationCardProps) {
  return (
    <Card className="p-4 border-l-4 border-l-teal-500 hover:shadow-lg transition-shadow">
      <div className="space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-semibold text-foreground">{food.name}</h4>
            <p className="text-sm text-muted-foreground">{food.category}</p>
          </div>
          <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm font-medium">
            {food.calories} kcal
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 bg-background p-2 rounded">
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Protein</p>
            <p className="font-semibold text-sm">{food.protein.toFixed(1)}g</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Karbo</p>
            <p className="font-semibold text-sm">{food.carbs.toFixed(1)}g</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Lemak</p>
            <p className="font-semibold text-sm">{food.fat.toFixed(1)}g</p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground">Porsi standar: {food.portion_grams}g</p>

        <Button
          onClick={() => onAdd(food)}
          disabled={isLoading}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white"
          size="sm"
        >
          <Plus className="w-4 h-4 mr-2" />
          Tambah ke Tracker
        </Button>
      </div>
    </Card>
  )
}
