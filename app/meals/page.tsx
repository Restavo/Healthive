"use client"

import { useEffect } from "react"
import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Apple,
  Plus,
  Search,
  ChefHat,
  Info,
  CheckCircle2,
  Sparkles,
  Activity,
  User,
  Utensils,
  Coffee,
  Moon,
  Cookie,
} from "lucide-react"

interface MealItem {
  name: string
  portion: number
  calories: number
  protein: number
  carbs: number
  fat: number
}

interface MealBundle {
  mealType: string
  mealName: string
  items: MealItem[]
  totalCalories: number
  totalProtein: number
  totalCarbs: number
  totalFat: number
}

export default function MealsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [successMessage, setSuccessMessage] = useState("")

  const [dailyTarget, setDailyTarget] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
  })

  const [currentIntake, setCurrentIntake] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
  })

  const [recommendations, setRecommendations] = useState<any[]>([])
  const [mealBundles, setMealBundles] = useState<MealBundle[]>([])
  const [bundleTotals, setBundleTotals] = useState({ calories: 0, protein: 0, carbs: 0, fat: 0 })
  const [isGenerating, setIsGenerating] = useState(false)
  const [remainingNutrition, setRemainingNutrition] = useState({ calories: 0, protein: 0, carbs: 0, fat: 0 })
  const [generationError, setGenerationError] = useState("")

  const loadDailyData = () => {
    const goals = JSON.parse(localStorage.getItem("weightGoals") || "{}")
    if (goals.dailyCalories) {
      setDailyTarget({
        calories: goals.dailyCalories || 2000,
        protein: goals.protein || 100,
        carbs: goals.carbs || 250,
        fat: goals.fat || 60,
      })
    }

    const today = new Date().toISOString().split("T")[0]
    const foodLog = JSON.parse(localStorage.getItem(`foodLog_${today}`) || "[]")
    const totals = foodLog.reduce(
      (acc: any, item: any) => ({
        calories: acc.calories + item.calories,
        protein: acc.protein + item.protein,
        carbs: acc.carbs + item.carbs,
        fat: acc.fat + item.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 },
    )

    setCurrentIntake(totals)
  }

  useEffect(() => {
    loadDailyData()
  }, [])

  const addBundleToTracker = (bundle: MealBundle) => {
    const today = new Date().toISOString().split("T")[0]
    const foodLog = JSON.parse(localStorage.getItem(`foodLog_${today}`) || "[]")

    bundle.items.forEach((item) => {
      foodLog.push({
        id: Date.now().toString() + Math.random(),
        name: item.name,
        portion: item.portion,
        calories: item.calories,
        protein: item.protein,
        carbs: item.carbs,
        fat: item.fat,
        mealTime: bundle.mealType,
      })
    })

    localStorage.setItem(`foodLog_${today}`, JSON.stringify(foodLog))
    setSuccessMessage(`Menu "${bundle.mealName}" berhasil ditambahkan ke tracker!`)
    loadDailyData()
    setTimeout(() => setSuccessMessage(""), 3000)
  }

  const addMealToTracker = (meal: any) => {
    const today = new Date().toISOString().split("T")[0]
    const foodLog = JSON.parse(localStorage.getItem(`foodLog_${today}`) || "[]")

    meal.items.forEach((item: any) => {
      const foodData = foodLibrary.find((f) => f.name === item.name)
      if (foodData) {
        const multiplier = item.amount / 100
        foodLog.push({
          id: Date.now().toString() + Math.random(),
          name: foodData.name,
          portion: item.amount,
          calories: foodData.calories * multiplier,
          protein: foodData.protein * multiplier,
          carbs: foodData.carbs * multiplier,
          fat: foodData.fat * multiplier,
          mealTime: meal.type,
        })
      }
    })

    localStorage.setItem(`foodLog_${today}`, JSON.stringify(foodLog))
    setSuccessMessage(`Menu "${meal.name}" berhasil ditambahkan ke tracker!`)
    setTimeout(() => setSuccessMessage(""), 3000)
  }

  const addToTracker = (food: any) => {
    const today = new Date().toISOString().split("T")[0]
    const foodLog = JSON.parse(localStorage.getItem(`foodLog_${today}`) || "[]")
    const multiplier = food.amount / food.servingSize
    foodLog.push({
      id: Date.now().toString() + Math.random(),
      name: food.name,
      portion: food.amount,
      calories: food.calories * multiplier,
      protein: food.protein * multiplier,
      carbs: food.carbs * multiplier,
      fat: food.fat * multiplier,
    })

    localStorage.setItem(`foodLog_${today}`, JSON.stringify(foodLog))
    setSuccessMessage(`"${food.name}" berhasil ditambahkan ke tracker!`)
    loadDailyData()
    setTimeout(() => setSuccessMessage(""), 3000)
  }

  const getMealIcon = (mealType: string) => {
    switch (mealType) {
      case "Sarapan":
        return <Coffee className="h-5 w-5" />
      case "Makan Siang":
        return <Utensils className="h-5 w-5" />
      case "Makan Malam":
        return <Moon className="h-5 w-5" />
      case "Snack":
        return <Cookie className="h-5 w-5" />
      default:
        return <Utensils className="h-5 w-5" />
    }
  }

  const getMealColor = (mealType: string) => {
    switch (mealType) {
      case "Sarapan":
        return "from-amber-500 to-orange-500"
      case "Makan Siang":
        return "from-green-500 to-emerald-500"
      case "Makan Malam":
        return "from-indigo-500 to-purple-500"
      case "Snack":
        return "from-pink-500 to-rose-500"
      default:
        return "from-teal-500 to-cyan-500"
    }
  }

  const generateRecommendations = async () => {
    setIsGenerating(true)
    setGenerationError("")
    setMealBundles([])
    setRecommendations([])

    try {
      const goals = JSON.parse(localStorage.getItem("weightGoals") || "{}")
      const today = new Date().toISOString().split("T")[0]
      const foodLog = JSON.parse(localStorage.getItem(`foodLog_${today}`) || "[]")

      const totalCalories = foodLog.reduce((sum: number, item: any) => sum + item.calories, 0)
      const totalProtein = foodLog.reduce((sum: number, item: any) => sum + item.protein, 0)
      const totalCarbs = foodLog.reduce((sum: number, item: any) => sum + item.carbs, 0)
      const totalFat = foodLog.reduce((sum: number, item: any) => sum + item.fat, 0)

      if (!goals.dailyCalories) {
        setGenerationError("Silakan atur target kalori dan nutrisi di halaman Profil > Goals terlebih dahulu.")
        setIsGenerating(false)
        return
      }

      const response = await fetch("/api/meals/generate-recommendation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dailyCaloriesTarget: goals.dailyCalories || 2000,
          protein: goals.protein || 100,
          carbs: goals.carbs || 250,
          fat: goals.fat || 60,
          currentCalories: totalCalories,
          currentProtein: totalProtein,
          currentCarbs: totalCarbs,
          currentFat: totalFat,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setMealBundles(data.bundles || [])
        setBundleTotals(data.bundleTotals || { calories: 0, protein: 0, carbs: 0, fat: 0 })
        setRecommendations(data.recommendations || [])
        setRemainingNutrition({
          calories: data.remainingCalories,
          protein: data.remainingProtein,
          carbs: data.remainingCarbs,
          fat: data.remainingFat,
        })
      } else {
        setGenerationError(data.message)
      }
    } catch (error) {
      setGenerationError("Gagal membuat rekomendasi. Silakan coba lagi.")
      console.error("Error:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  // Data nutrisi sudah dikalikan 100 untuk per 100g serving
  const foodLibrary = [
    // Karbohidrat (40 items)
    {
      id: 1,
      name: "Nasi Putih",
      category: "karbohidrat",
      calories: 175,
      protein: 3.5,
      carbs: 40.6,
      fat: 0.3,
      description: "Karbohidrat utama Indonesia",
      servingSize: 100,
    },
    {
      id: 2,
      name: "Nasi Merah",
      category: "karbohidrat",
      calories: 111,
      protein: 2.6,
      carbs: 23.0,
      fat: 0.9,
      description: "Lebih tinggi serat",
      servingSize: 100,
    },
    {
      id: 3,
      name: "Kentang Rebus",
      category: "karbohidrat",
      calories: 87,
      protein: 1.9,
      carbs: 20.0,
      fat: 0.1,
      description: "Karbohidrat kompleks",
      servingSize: 100,
    },
    {
      id: 4,
      name: "Ubi Jalar",
      category: "karbohidrat",
      calories: 90,
      protein: 1.6,
      carbs: 21.0,
      fat: 0.1,
      description: "Kaya vitamin A",
      servingSize: 100,
    },
    {
      id: 5,
      name: "Singkong",
      category: "karbohidrat",
      calories: 160,
      protein: 1.4,
      carbs: 38.0,
      fat: 0.3,
      description: "Sumber energi tradisional",
      servingSize: 100,
    },
    {
      id: 6,
      name: "Jagung Manis",
      category: "karbohidrat",
      calories: 96,
      protein: 3.4,
      carbs: 21.0,
      fat: 1.5,
      description: "Karbohidrat dengan serat",
      servingSize: 100,
    },
    {
      id: 7,
      name: "Roti Tawar",
      category: "karbohidrat",
      calories: 265,
      protein: 9.0,
      carbs: 49.0,
      fat: 4.0,
      description: "Roti putih standar",
      servingSize: 100,
    },
    {
      id: 8,
      name: "Roti Gandum",
      category: "karbohidrat",
      calories: 247,
      protein: 13.0,
      carbs: 42.0,
      fat: 4.2,
      description: "Tinggi serat",
      servingSize: 100,
    },
    {
      id: 9,
      name: "Mie Rebus",
      category: "karbohidrat",
      calories: 138,
      protein: 5.0,
      carbs: 25.0,
      fat: 2.0,
      description: "Mie yang sudah dimasak",
      servingSize: 100,
    },
    {
      id: 10,
      name: "Spaghetti",
      category: "karbohidrat",
      calories: 158,
      protein: 5.5,
      carbs: 31.0,
      fat: 0.9,
      description: "Pasta Italia",
      servingSize: 100,
    },
    {
      id: 11,
      name: "Bihun",
      category: "karbohidrat",
      calories: 108,
      protein: 1.8,
      carbs: 25.0,
      fat: 0.2,
      description: "Mie beras tipis",
      servingSize: 100,
    },
    {
      id: 12,
      name: "Sagu",
      category: "karbohidrat",
      calories: 332,
      protein: 0.1,
      carbs: 83.0,
      fat: 0.3,
      description: "Pati dari pohon sagu",
      servingSize: 100,
    },
    {
      id: 13,
      name: "Beras Ketan",
      category: "karbohidrat",
      calories: 344,
      protein: 7.0,
      carbs: 80.0,
      fat: 0.6,
      description: "Beras lengket",
      servingSize: 100,
    },
    {
      id: 14,
      name: "Oat",
      category: "karbohidrat",
      calories: 389,
      protein: 17.0,
      carbs: 66.0,
      fat: 7.0,
      description: "Sereal kaya serat",
      servingSize: 100,
    },
    {
      id: 15,
      name: "Jagung Pipil",
      category: "karbohidrat",
      calories: 365,
      protein: 9.0,
      carbs: 74.0,
      fat: 4.5,
      description: "Jagung kering",
      servingSize: 100,
    },
    {
      id: 16,
      name: "Talas",
      category: "karbohidrat",
      calories: 142,
      protein: 1.5,
      carbs: 34.0,
      fat: 0.2,
      description: "Umbi-umbian",
      servingSize: 100,
    },
    {
      id: 17,
      name: "Gandum Utuh",
      category: "karbohidrat",
      calories: 340,
      protein: 13.0,
      carbs: 72.0,
      fat: 2.5,
      description: "Biji gandum utuh",
      servingSize: 100,
    },
    {
      id: 18,
      name: "Quinoa",
      category: "karbohidrat",
      calories: 368,
      protein: 14.0,
      carbs: 64.0,
      fat: 6.0,
      description: "Superfood tinggi protein",
      servingSize: 100,
    },
    {
      id: 19,
      name: "Barley",
      category: "karbohidrat",
      calories: 354,
      protein: 12.0,
      carbs: 73.0,
      fat: 2.3,
      description: "Biji jelai",
      servingSize: 100,
    },
    {
      id: 20,
      name: "Cornflake",
      category: "karbohidrat",
      calories: 357,
      protein: 7.0,
      carbs: 84.0,
      fat: 1.0,
      description: "Sereal sarapan",
      servingSize: 100,
    },
    {
      id: 21,
      name: "Bubur Beras",
      category: "karbohidrat",
      calories: 58,
      protein: 1.0,
      carbs: 13.0,
      fat: 0.1,
      description: "Nasi lembek",
      servingSize: 100,
    },
    {
      id: 22,
      name: "Bubur Jagung",
      category: "karbohidrat",
      calories: 61,
      protein: 2.0,
      carbs: 14.0,
      fat: 0.3,
      description: "Bubur dari jagung",
      servingSize: 100,
    },
    {
      id: 23,
      name: "Ketela",
      category: "karbohidrat",
      calories: 155,
      protein: 1.3,
      carbs: 37.0,
      fat: 0.2,
      description: "Umbi ketela",
      servingSize: 100,
    },
    {
      id: 24,
      name: "Makaroni",
      category: "karbohidrat",
      calories: 157,
      protein: 6.0,
      carbs: 30.0,
      fat: 1.0,
      description: "Pasta pendek",
      servingSize: 100,
    },
    {
      id: 25,
      name: "Vermicelli",
      category: "karbohidrat",
      calories: 110,
      protein: 2.0,
      carbs: 26.0,
      fat: 0.2,
      description: "Mie tipis",
      servingSize: 100,
    },
    {
      id: 26,
      name: "Bagel",
      category: "karbohidrat",
      calories: 250,
      protein: 10.0,
      carbs: 48.0,
      fat: 1.5,
      description: "Roti berbentuk cincin",
      servingSize: 100,
    },
    {
      id: 27,
      name: "Pancake",
      category: "karbohidrat",
      calories: 227,
      protein: 6.0,
      carbs: 28.0,
      fat: 9.0,
      description: "Kue dadar",
      servingSize: 100,
    },
    {
      id: 28,
      name: "Waffle",
      category: "karbohidrat",
      calories: 291,
      protein: 8.0,
      carbs: 32.0,
      fat: 14.0,
      description: "Kue wafel",
      servingSize: 100,
    },
    {
      id: 29,
      name: "Donat",
      category: "karbohidrat",
      calories: 452,
      protein: 5.0,
      carbs: 51.0,
      fat: 25.0,
      description: "Kue goreng manis",
      servingSize: 100,
    },
    {
      id: 30,
      name: "Croissant",
      category: "karbohidrat",
      calories: 406,
      protein: 8.0,
      carbs: 45.0,
      fat: 21.0,
      description: "Roti Perancis",
      servingSize: 100,
    },
    {
      id: 31,
      name: "Bulgur",
      category: "karbohidrat",
      calories: 342,
      protein: 12.0,
      carbs: 76.0,
      fat: 1.3,
      description: "Gandum pecah",
      servingSize: 100,
    },
    {
      id: 32,
      name: "Couscous",
      category: "karbohidrat",
      calories: 376,
      protein: 13.0,
      carbs: 77.0,
      fat: 0.6,
      description: "Semolina",
      servingSize: 100,
    },
    {
      id: 33,
      name: "Crackers",
      category: "karbohidrat",
      calories: 420,
      protein: 9.0,
      carbs: 69.0,
      fat: 20.0,
      description: "Biskuit asin",
      servingSize: 100,
    },
    {
      id: 34,
      name: "Granola",
      category: "karbohidrat",
      calories: 471,
      protein: 10.0,
      carbs: 64.0,
      fat: 20.0,
      description: "Sereal panggang",
      servingSize: 100,
    },
    {
      id: 35,
      name: "Sereal Jagung",
      category: "karbohidrat",
      calories: 380,
      protein: 8.0,
      carbs: 86.0,
      fat: 2.0,
      description: "Corn cereal",
      servingSize: 100,
    },
    {
      id: 36,
      name: "Mi Instan",
      category: "karbohidrat",
      calories: 450,
      protein: 9.0,
      carbs: 56.0,
      fat: 20.0,
      description: "Mie cepat saji",
      servingSize: 100,
    },
    {
      id: 37,
      name: "Tortilla",
      category: "karbohidrat",
      calories: 237,
      protein: 6.0,
      carbs: 47.0,
      fat: 3.0,
      description: "Roti pipih Meksiko",
      servingSize: 100,
    },
    {
      id: 38,
      name: "Arepa",
      category: "karbohidrat",
      calories: 218,
      protein: 5.0,
      carbs: 46.0,
      fat: 2.0,
      description: "Roti jagung",
      servingSize: 100,
    },
    {
      id: 39,
      name: "Cassava Flour",
      category: "karbohidrat",
      calories: 330,
      protein: 2.0,
      carbs: 80.0,
      fat: 0.3,
      description: "Tepung singkong",
      servingSize: 100,
    },
    {
      id: 40,
      name: "Rice Flour",
      category: "karbohidrat",
      calories: 366,
      protein: 6.0,
      carbs: 80.0,
      fat: 1.0,
      description: "Tepung beras",
      servingSize: 100,
    },

    // Protein (40 items)
    {
      id: 41,
      name: "Dada Ayam",
      category: "protein",
      calories: 165,
      protein: 31.0,
      carbs: 0,
      fat: 3.6,
      description: "Tinggi protein, rendah lemak",
      servingSize: 100,
    },
    {
      id: 42,
      name: "Paha Ayam",
      category: "protein",
      calories: 209,
      protein: 26.0,
      carbs: 0,
      fat: 11.0,
      description: "Daging ayam dengan lemak",
      servingSize: 100,
    },
    {
      id: 43,
      name: "Ayam Kampung",
      category: "protein",
      calories: 154,
      protein: 28.0,
      carbs: 0,
      fat: 3.4,
      description: "Ayam tradisional",
      servingSize: 100,
    },
    {
      id: 44,
      name: "Ayam Rebus",
      category: "protein",
      calories: 165,
      protein: 31.0,
      carbs: 0,
      fat: 3.6,
      description: "Ayam yang direbus",
      servingSize: 100,
    },
    {
      id: 45,
      name: "Ayam Bakar",
      category: "protein",
      calories: 239,
      protein: 27.0,
      carbs: 0,
      fat: 14.0,
      description: "Ayam panggang",
      servingSize: 100,
    },
    {
      id: 46,
      name: "Daging Sapi",
      category: "protein",
      calories: 250,
      protein: 26.0,
      carbs: 0,
      fat: 17.0,
      description: "Daging merah",
      servingSize: 100,
    },
    {
      id: 47,
      name: "Daging Kambing",
      category: "protein",
      calories: 294,
      protein: 25.0,
      carbs: 0,
      fat: 21.0,
      description: "Daging kambing",
      servingSize: 100,
    },
    {
      id: 48,
      name: "Daging Kerbau",
      category: "protein",
      calories: 249,
      protein: 26.0,
      carbs: 0,
      fat: 16.0,
      description: "Daging kerbau",
      servingSize: 100,
    },
    {
      id: 49,
      name: "Daging Kalkun",
      category: "protein",
      calories: 135,
      protein: 29.0,
      carbs: 0,
      fat: 1.5,
      description: "Daging unggas rendah lemak",
      servingSize: 100,
    },
    {
      id: 50,
      name: "Daging Kelinci",
      category: "protein",
      calories: 173,
      protein: 33.0,
      carbs: 0,
      fat: 4.0,
      description: "Protein tinggi",
      servingSize: 100,
    },
    {
      id: 51,
      name: "Ikan Tuna",
      category: "protein",
      calories: 132,
      protein: 30.0,
      carbs: 0,
      fat: 1.0,
      description: "Ikan tinggi protein",
      servingSize: 100,
    },
    {
      id: 52,
      name: "Ikan Salmon",
      category: "protein",
      calories: 208,
      protein: 20.0,
      carbs: 0,
      fat: 13.0,
      description: "Kaya omega-3",
      servingSize: 100,
    },
    {
      id: 53,
      name: "Ikan Lele",
      category: "protein",
      calories: 105,
      protein: 18.0,
      carbs: 0,
      fat: 2.5,
      description: "Ikan air tawar",
      servingSize: 100,
    },
    {
      id: 54,
      name: "Ikan Nila",
      category: "protein",
      calories: 96,
      protein: 20.0,
      carbs: 0,
      fat: 1.7,
      description: "Ikan budidaya",
      servingSize: 100,
    },
    {
      id: 55,
      name: "Ikan Gurame",
      category: "protein",
      calories: 125,
      protein: 19.0,
      carbs: 0,
      fat: 3.5,
      description: "Ikan air tawar",
      servingSize: 100,
    },
    {
      id: 56,
      name: "Ikan Bandeng",
      category: "protein",
      calories: 148,
      protein: 20.0,
      carbs: 0,
      fat: 7.0,
      description: "Ikan laut",
      servingSize: 100,
    },
    {
      id: 57,
      name: "Ikan Kembung",
      category: "protein",
      calories: 167,
      protein: 21.0,
      carbs: 0,
      fat: 9.0,
      description: "Ikan laut kecil",
      servingSize: 100,
    },
    {
      id: 58,
      name: "Ikan Tongkol",
      category: "protein",
      calories: 109,
      protein: 25.0,
      carbs: 0,
      fat: 1.0,
      description: "Ikan laut",
      servingSize: 100,
    },
    {
      id: 59,
      name: "Udang",
      category: "protein",
      calories: 99,
      protein: 24.0,
      carbs: 0.2,
      fat: 0.3,
      description: "Seafood rendah lemak",
      servingSize: 100,
    },
    {
      id: 60,
      name: "Cumi-cumi",
      category: "protein",
      calories: 92,
      protein: 15.5,
      carbs: 3.0,
      fat: 1.4,
      description: "Seafood",
      servingSize: 100,
    },
    {
      id: 61,
      name: "Kerang",
      category: "protein",
      calories: 148,
      protein: 25.0,
      carbs: 5.0,
      fat: 2.0,
      description: "Kerang laut",
      servingSize: 100,
    },
    {
      id: 62,
      name: "Kepiting",
      category: "protein",
      calories: 97,
      protein: 19.0,
      carbs: 0,
      fat: 1.5,
      description: "Seafood",
      servingSize: 100,
    },
    {
      id: 63,
      name: "Lobster",
      category: "protein",
      calories: 89,
      protein: 19.0,
      carbs: 0,
      fat: 1.0,
      description: "Seafood mewah",
      servingSize: 100,
    },
    {
      id: 64,
      name: "Rajungan",
      category: "protein",
      calories: 95,
      protein: 20.0,
      carbs: 0,
      fat: 1.2,
      description: "Kepiting kecil",
      servingSize: 100,
    },
    {
      id: 65,
      name: "Telur Ayam",
      category: "protein",
      calories: 155,
      protein: 13.0,
      carbs: 1.1,
      fat: 11.0,
      description: "Protein lengkap",
      servingSize: 100,
    },
    {
      id: 66,
      name: "Telur Bebek",
      category: "protein",
      calories: 185,
      protein: 13.0,
      carbs: 1.4,
      fat: 14.0,
      description: "Telur lebih besar",
      servingSize: 100,
    },
    {
      id: 67,
      name: "Telur Puyuh",
      category: "protein",
      calories: 158,
      protein: 13.0,
      carbs: 1.0,
      fat: 11.0,
      description: "Telur kecil",
      servingSize: 100,
    },
    {
      id: 68,
      name: "Tahu Putih",
      category: "protein",
      calories: 76,
      protein: 8.0,
      carbs: 2.0,
      fat: 4.8,
      description: "Protein nabati",
      servingSize: 100,
    },
    {
      id: 69,
      name: "Tempe",
      category: "protein",
      calories: 193,
      protein: 19.0,
      carbs: 9.0,
      fat: 11.0,
      description: "Sumber protein nabati",
      servingSize: 100,
    },
    {
      id: 70,
      name: "Tempe Goreng",
      category: "protein",
      calories: 265,
      protein: 20.0,
      carbs: 12.0,
      fat: 18.0,
      description: "Tempe yang digoreng",
      servingSize: 100,
    },
    {
      id: 71,
      name: "Tahu Goreng",
      category: "protein",
      calories: 271,
      protein: 17.0,
      carbs: 11.0,
      fat: 20.0,
      description: "Tahu yang digoreng",
      servingSize: 100,
    },
    {
      id: 72,
      name: "Sosis Ayam",
      category: "protein",
      calories: 280,
      protein: 13.0,
      carbs: 4.0,
      fat: 24.0,
      description: "Olahan daging",
      servingSize: 100,
    },
    {
      id: 73,
      name: "Bakso Sapi",
      category: "protein",
      calories: 198,
      protein: 12.0,
      carbs: 15.0,
      fat: 9.0,
      description: "Bola daging sapi",
      servingSize: 100,
    },
    {
      id: 74,
      name: "Bakso Ayam",
      category: "protein",
      calories: 178,
      protein: 14.0,
      carbs: 15.0,
      fat: 6.0,
      description: "Bola daging ayam",
      servingSize: 100,
    },
    {
      id: 75,
      name: "Nugget Ayam",
      category: "protein",
      calories: 296,
      protein: 15.0,
      carbs: 15.0,
      fat: 20.0,
      description: "Olahan ayam",
      servingSize: 100,
    },
    {
      id: 76,
      name: "Ikan Teri",
      category: "protein",
      calories: 210,
      protein: 42.0,
      carbs: 0,
      fat: 4.5,
      description: "Ikan kecil kering",
      servingSize: 100,
    },
    {
      id: 77,
      name: "Ikan Asin",
      category: "protein",
      calories: 193,
      protein: 33.0,
      carbs: 0,
      fat: 6.0,
      description: "Ikan yang diasinkan",
      servingSize: 100,
    },
    {
      id: 78,
      name: "Hati Ayam",
      category: "protein",
      calories: 167,
      protein: 26.0,
      carbs: 1.0,
      fat: 5.0,
      description: "Jeroan ayam",
      servingSize: 100,
    },
    {
      id: 79,
      name: "Hati Sapi",
      category: "protein",
      calories: 135,
      protein: 20.0,
      carbs: 4.0,
      fat: 3.5,
      description: "Jeroan sapi",
      servingSize: 100,
    },
    {
      id: 80,
      name: "Paru Sapi",
      category: "protein",
      calories: 201,
      protein: 26.0,
      carbs: 0,
      fat: 15.0,
      description: "Jeroan sapi",
      servingSize: 100,
    },

    // Sayur (40 items)
    {
      id: 81,
      name: "Bayam",
      category: "sayur",
      calories: 23,
      protein: 2.9,
      carbs: 3.6,
      fat: 0.4,
      description: "Tinggi zat besi",
      servingSize: 100,
    },
    {
      id: 82,
      name: "Kangkung",
      category: "sayur",
      calories: 19,
      protein: 2.6,
      carbs: 3.1,
      fat: 0.2,
      description: "Sayuran air",
      servingSize: 100,
    },
    {
      id: 83,
      name: "Wortel",
      category: "sayur",
      calories: 41,
      protein: 0.9,
      carbs: 9.6,
      fat: 0.2,
      description: "Kaya beta-karoten",
      servingSize: 100,
    },
    {
      id: 84,
      name: "Brokoli",
      category: "sayur",
      calories: 34,
      protein: 2.8,
      carbs: 6.6,
      fat: 0.4,
      description: "Kaya vitamin C",
      servingSize: 100,
    },
    {
      id: 85,
      name: "Kubis",
      category: "sayur",
      calories: 25,
      protein: 1.3,
      carbs: 5.8,
      fat: 0.1,
      description: "Kol",
      servingSize: 100,
    },
    {
      id: 86,
      name: "Tomat",
      category: "sayur",
      calories: 18,
      protein: 0.9,
      carbs: 3.9,
      fat: 0.2,
      description: "Kaya likopen",
      servingSize: 100,
    },
    {
      id: 87,
      name: "Mentimun",
      category: "sayur",
      calories: 16,
      protein: 0.7,
      carbs: 3.6,
      fat: 0.1,
      description: "Rendah kalori",
      servingSize: 100,
    },
    {
      id: 88,
      name: "Buncis",
      category: "sayur",
      calories: 31,
      protein: 1.8,
      carbs: 7.0,
      fat: 0.1,
      description: "Kacang hijau panjang",
      servingSize: 100,
    },
    {
      id: 89,
      name: "Terong",
      category: "sayur",
      calories: 25,
      protein: 1.0,
      carbs: 5.9,
      fat: 0.2,
      description: "Sayuran ungu",
      servingSize: 100,
    },
    {
      id: 90,
      name: "Labu Siam",
      category: "sayur",
      calories: 19,
      protein: 0.8,
      carbs: 4.5,
      fat: 0.1,
      description: "Labu hijau",
      servingSize: 100,
    },
    {
      id: 91,
      name: "Selada",
      category: "sayur",
      calories: 15,
      protein: 1.4,
      carbs: 2.9,
      fat: 0.2,
      description: "Daun salad",
      servingSize: 100,
    },
    {
      id: 92,
      name: "Sawi Hijau",
      category: "sayur",
      calories: 27,
      protein: 2.7,
      carbs: 4.7,
      fat: 0.4,
      description: "Sayuran hijau",
      servingSize: 100,
    },
    {
      id: 93,
      name: "Daun Singkong",
      category: "sayur",
      calories: 37,
      protein: 3.7,
      carbs: 7.1,
      fat: 0.6,
      description: "Daun ubi kayu",
      servingSize: 100,
    },
    {
      id: 94,
      name: "Pare",
      category: "sayur",
      calories: 17,
      protein: 1.0,
      carbs: 3.8,
      fat: 0.2,
      description: "Sayuran pahit",
      servingSize: 100,
    },
    {
      id: 95,
      name: "Kembang Kol",
      category: "sayur",
      calories: 25,
      protein: 1.9,
      carbs: 5.0,
      fat: 0.3,
      description: "Bunga kol",
      servingSize: 100,
    },
    {
      id: 96,
      name: "Okra",
      category: "sayur",
      calories: 33,
      protein: 1.9,
      carbs: 7.3,
      fat: 0.2,
      description: "Sayuran berlendir",
      servingSize: 100,
    },
    {
      id: 97,
      name: "Lobak",
      category: "sayur",
      calories: 16,
      protein: 0.7,
      carbs: 3.4,
      fat: 0.1,
      description: "Akar sayuran",
      servingSize: 100,
    },
    {
      id: 98,
      name: "Paprika",
      category: "sayur",
      calories: 31,
      protein: 1.0,
      carbs: 6.0,
      fat: 0.3,
      description: "Kaya vitamin C",
      servingSize: 100,
    },
    {
      id: 99,
      name: "Jagung Manis Sayur",
      category: "sayur",
      calories: 96,
      protein: 3.4,
      carbs: 21.0,
      fat: 1.5,
      description: "Jagung sebagai sayur",
      servingSize: 100,
    },
    {
      id: 100,
      name: "Asparagus",
      category: "sayur",
      calories: 20,
      protein: 2.2,
      carbs: 3.9,
      fat: 0.1,
      description: "Sayuran premium",
      servingSize: 100,
    },
    {
      id: 101,
      name: "Daun Pepaya",
      category: "sayur",
      calories: 39,
      protein: 4.0,
      carbs: 7.4,
      fat: 0.6,
      description: "Daun pahit",
      servingSize: 100,
    },
    {
      id: 102,
      name: "Rebung",
      category: "sayur",
      calories: 27,
      protein: 2.6,
      carbs: 5.6,
      fat: 0.3,
      description: "Tunas bambu",
      servingSize: 100,
    },
    {
      id: 103,
      name: "Daun Katuk",
      category: "sayur",
      calories: 59,
      protein: 6.4,
      carbs: 9.3,
      fat: 1.0,
      description: "Sayuran lokal",
      servingSize: 100,
    },
    {
      id: 104,
      name: "Daun Kelor",
      category: "sayur",
      calories: 64,
      protein: 9.2,
      carbs: 8.3,
      fat: 1.6,
      description: "Superfood lokal",
      servingSize: 100,
    },
    {
      id: 105,
      name: "Genjer",
      category: "sayur",
      calories: 35,
      protein: 3.0,
      carbs: 6.0,
      fat: 0.4,
      description: "Sayuran air",
      servingSize: 100,
    },
    {
      id: 106,
      name: "Daun Kenikir",
      category: "sayur",
      calories: 45,
      protein: 3.6,
      carbs: 7.3,
      fat: 0.5,
      description: "Daun aromatik",
      servingSize: 100,
    },
    {
      id: 107,
      name: "Jantung Pisang",
      category: "sayur",
      calories: 51,
      protein: 1.7,
      carbs: 11.0,
      fat: 0.3,
      description: "Bunga pisang",
      servingSize: 100,
    },
    {
      id: 108,
      name: "Daun Bawang",
      category: "sayur",
      calories: 32,
      protein: 1.8,
      carbs: 7.4,
      fat: 0.2,
      description: "Bawang daun",
      servingSize: 100,
    },
    {
      id: 109,
      name: "Daun Seledri",
      category: "sayur",
      calories: 16,
      protein: 0.7,
      carbs: 3.0,
      fat: 0.2,
      description: "Seledri",
      servingSize: 100,
    },
    {
      id: 110,
      name: "Kacang Panjang",
      category: "sayur",
      calories: 47,
      protein: 2.8,
      carbs: 8.7,
      fat: 0.4,
      description: "Sayuran kacang",
      servingSize: 100,
    },
    {
      id: 111,
      name: "Kecipir",
      category: "sayur",
      calories: 49,
      protein: 3.1,
      carbs: 8.5,
      fat: 0.6,
      description: "Sayuran bersayap",
      servingSize: 100,
    },
    {
      id: 112,
      name: "Daun Melinjo",
      category: "sayur",
      calories: 76,
      protein: 5.6,
      carbs: 11.0,
      fat: 1.3,
      description: "Daun untuk sayur",
      servingSize: 100,
    },
    {
      id: 113,
      name: "Jamur Tiram",
      category: "sayur",
      calories: 33,
      protein: 3.0,
      carbs: 6.1,
      fat: 0.4,
      description: "Jamur putih",
      servingSize: 100,
    },
    {
      id: 114,
      name: "Jamur Kuping",
      category: "sayur",
      calories: 25,
      protein: 1.5,
      carbs: 6.2,
      fat: 0.1,
      description: "Jamur hitam",
      servingSize: 100,
    },
    {
      id: 115,
      name: "Jamur Merang",
      category: "sayur",
      calories: 31,
      protein: 3.4,
      carbs: 6.0,
      fat: 0.3,
      description: "Jamur jerami",
      servingSize: 100,
    },
    {
      id: 116,
      name: "Bunga Pepaya",
      category: "sayur",
      calories: 44,
      protein: 3.4,
      carbs: 8.0,
      fat: 0.5,
      description: "Bunga untuk sayur",
      servingSize: 100,
    },
    {
      id: 117,
      name: "Daun Ubi",
      category: "sayur",
      calories: 42,
      protein: 3.6,
      carbs: 8.2,
      fat: 0.6,
      description: "Daun ubi jalar",
      servingSize: 100,
    },
    {
      id: 118,
      name: "Labu Kuning",
      category: "sayur",
      calories: 26,
      protein: 1.0,
      carbs: 6.5,
      fat: 0.1,
      description: "Labu orange",
      servingSize: 100,
    },
    {
      id: 119,
      name: "Daun Talas",
      category: "sayur",
      calories: 46,
      protein: 3.2,
      carbs: 8.5,
      fat: 0.7,
      description: "Daun keladi",
      servingSize: 100,
    },
    {
      id: 120,
      name: "Tauge",
      category: "sayur",
      calories: 30,
      protein: 3.1,
      carbs: 5.8,
      fat: 0.2,
      description: "Kecambah",
      servingSize: 100,
    },

    // Buah (40 items)
    {
      id: 121,
      name: "Apel",
      category: "buah",
      calories: 52,
      protein: 0.3,
      carbs: 14.0,
      fat: 0.2,
      description: "Tinggi serat",
      servingSize: 100,
    },
    {
      id: 122,
      name: "Pisang",
      category: "buah",
      calories: 89,
      protein: 1.1,
      carbs: 22.8,
      fat: 0.3,
      description: "Energi cepat",
      servingSize: 100,
    },
    {
      id: 123,
      name: "Jeruk",
      category: "buah",
      calories: 47,
      protein: 0.9,
      carbs: 11.8,
      fat: 0.1,
      description: "Kaya vitamin C",
      servingSize: 100,
    },
    {
      id: 124,
      name: "Mangga",
      category: "buah",
      calories: 60,
      protein: 0.8,
      carbs: 15.0,
      fat: 0.4,
      description: "Buah tropis manis",
      servingSize: 100,
    },
    {
      id: 125,
      name: "Pepaya",
      category: "buah",
      calories: 43,
      protein: 0.5,
      carbs: 10.8,
      fat: 0.3,
      description: "Kaya enzim pencernaan",
      servingSize: 100,
    },
    {
      id: 126,
      name: "Semangka",
      category: "buah",
      calories: 30,
      protein: 0.6,
      carbs: 7.6,
      fat: 0.2,
      description: "Buah berair",
      servingSize: 100,
    },
    {
      id: 127,
      name: "Pir",
      category: "buah",
      calories: 57,
      protein: 0.4,
      carbs: 15.0,
      fat: 0.1,
      description: "Buah manis",
      servingSize: 100,
    },
    {
      id: 128,
      name: "Anggur",
      category: "buah",
      calories: 69,
      protein: 0.7,
      carbs: 18.1,
      fat: 0.2,
      description: "Buah kecil manis",
      servingSize: 100,
    },
    {
      id: 129,
      name: "Nanas",
      category: "buah",
      calories: 50,
      protein: 0.5,
      carbs: 13.1,
      fat: 0.1,
      description: "Buah tropis",
      servingSize: 100,
    },
    {
      id: 130,
      name: "Strawberry",
      category: "buah",
      calories: 32,
      protein: 0.7,
      carbs: 7.7,
      fat: 0.3,
      description: "Buah beri merah",
      servingSize: 100,
    },
    {
      id: 131,
      name: "Melon",
      category: "buah",
      calories: 34,
      protein: 0.8,
      carbs: 8.2,
      fat: 0.2,
      description: "Buah berair",
      servingSize: 100,
    },
    {
      id: 132,
      name: "Kiwi",
      category: "buah",
      calories: 61,
      protein: 1.1,
      carbs: 15.0,
      fat: 0.5,
      description: "Kaya vitamin C",
      servingSize: 100,
    },
    {
      id: 133,
      name: "Alpukat",
      category: "buah",
      calories: 160,
      protein: 2.0,
      carbs: 8.5,
      fat: 14.7,
      description: "Lemak sehat",
      servingSize: 100,
    },
    {
      id: 134,
      name: "Jambu Biji",
      category: "buah",
      calories: 68,
      protein: 2.6,
      carbs: 14.4,
      fat: 0.9,
      description: "Kaya vitamin C",
      servingSize: 100,
    },
    {
      id: 135,
      name: "Belimbing",
      category: "buah",
      calories: 31,
      protein: 1.0,
      carbs: 6.7,
      fat: 0.2,
      description: "Buah bintang",
      servingSize: 100,
    },
    {
      id: 136,
      name: "Belimbing Wuluh",
      category: "buah",
      calories: 28,
      protein: 0.9,
      carbs: 6.0,
      fat: 0.1,
      description: "Buah asam",
      servingSize: 100,
    },
    {
      id: 137,
      name: "Kedondong",
      category: "buah",
      calories: 41,
      protein: 0.6,
      carbs: 9.8,
      fat: 0.3,
      description: "Buah lokal",
      servingSize: 100,
    },
    {
      id: 138,
      name: "Duku",
      category: "buah",
      calories: 63,
      protein: 1.0,
      carbs: 16.0,
      fat: 0.2,
      description: "Buah tropis",
      servingSize: 100,
    },
    {
      id: 139,
      name: "Langsat",
      category: "buah",
      calories: 67,
      protein: 1.2,
      carbs: 17.0,
      fat: 0.3,
      description: "Mirip duku",
      servingSize: 100,
    },
    {
      id: 140,
      name: "Manggis",
      category: "buah",
      calories: 73,
      protein: 0.6,
      carbs: 18.0,
      fat: 0.6,
      description: "Ratu buah",
      servingSize: 100,
    },
    {
      id: 141,
      name: "Sawo",
      category: "buah",
      calories: 83,
      protein: 0.4,
      carbs: 20.0,
      fat: 1.0,
      description: "Buah coklat manis",
      servingSize: 100,
    },
    {
      id: 142,
      name: "Srikaya",
      category: "buah",
      calories: 94,
      protein: 2.1,
      carbs: 23.5,
      fat: 0.6,
      description: "Buah nona",
      servingSize: 100,
    },
    {
      id: 143,
      name: "Ceri",
      category: "buah",
      calories: 50,
      protein: 1.0,
      carbs: 12.0,
      fat: 0.3,
      description: "Buah merah kecil",
      servingSize: 100,
    },
    {
      id: 144,
      name: "Blueberry",
      category: "buah",
      calories: 57,
      protein: 0.7,
      carbs: 14.5,
      fat: 0.3,
      description: "Superfood",
      servingSize: 100,
    },
    {
      id: 145,
      name: "Blackberry",
      category: "buah",
      calories: 43,
      protein: 1.4,
      carbs: 9.6,
      fat: 0.5,
      description: "Buah beri hitam",
      servingSize: 100,
    },
    {
      id: 146,
      name: "Plum",
      category: "buah",
      calories: 46,
      protein: 0.7,
      carbs: 11.5,
      fat: 0.3,
      description: "Buah prem",
      servingSize: 100,
    },
    {
      id: 147,
      name: "Aprikot",
      category: "buah",
      calories: 48,
      protein: 1.4,
      carbs: 11.0,
      fat: 0.4,
      description: "Buah kuning",
      servingSize: 100,
    },
    {
      id: 148,
      name: "Kurma",
      category: "buah",
      calories: 282,
      protein: 2.5,
      carbs: 75.0,
      fat: 0.4,
      description: "Buah kering manis",
      servingSize: 100,
    },
    {
      id: 149,
      name: "Zaitun",
      category: "buah",
      calories: 145,
      protein: 1.0,
      carbs: 3.8,
      fat: 15.0,
      description: "Buah berminyak",
      servingSize: 100,
    },
    {
      id: 150,
      name: "Buah Naga",
      category: "buah",
      calories: 60,
      protein: 1.1,
      carbs: 13.0,
      fat: 0.2,
      description: "Buah eksotis",
      servingSize: 100,
    },
    {
      id: 151,
      name: "Leci",
      category: "buah",
      calories: 66,
      protein: 0.8,
      carbs: 16.5,
      fat: 0.4,
      description: "Buah tropis",
      servingSize: 100,
    },
    {
      id: 152,
      name: "Longan",
      category: "buah",
      calories: 60,
      protein: 1.2,
      carbs: 15.0,
      fat: 0.1,
      description: "Kelengkeng",
      servingSize: 100,
    },
    {
      id: 153,
      name: "Cranberry",
      category: "buah",
      calories: 46,
      protein: 0.4,
      carbs: 12.0,
      fat: 0.1,
      description: "Buah asam",
      servingSize: 100,
    },
    {
      id: 154,
      name: "Delima",
      category: "buah",
      calories: 83,
      protein: 1.7,
      carbs: 18.7,
      fat: 1.2,
      description: "Buah berbiji",
      servingSize: 100,
    },
    {
      id: 155,
      name: "Rambutan",
      category: "buah",
      calories: 68,
      protein: 0.9,
      carbs: 16.5,
      fat: 0.2,
      description: "Buah berambut",
      servingSize: 100,
    },
    {
      id: 156,
      name: "Salak",
      category: "buah",
      calories: 82,
      protein: 0.4,
      carbs: 21.5,
      fat: 0.4,
      description: "Buah kulit ular",
      servingSize: 100,
    },
    {
      id: 157,
      name: "Sirsak",
      category: "buah",
      calories: 66,
      protein: 1.0,
      carbs: 16.5,
      fat: 0.3,
      description: "Buah berduri",
      servingSize: 100,
    },
    {
      id: 158,
      name: "Markisa",
      category: "buah",
      calories: 97,
      protein: 2.2,
      carbs: 23.5,
      fat: 0.7,
      description: "Passion fruit",
      servingSize: 100,
    },
    {
      id: 159,
      name: "Goji Berry",
      category: "buah",
      calories: 349,
      protein: 14.3,
      carbs: 77.0,
      fat: 0.4,
      description: "Superfood",
      servingSize: 100,
    },
    {
      id: 160,
      name: "Mulberry",
      category: "buah",
      calories: 43,
      protein: 1.4,
      carbs: 9.6,
      fat: 0.4,
      description: "Buah murbei",
      servingSize: 100,
    },

    // Lemak (40 items)
    {
      id: 161,
      name: "Minyak Goreng",
      category: "lemak",
      calories: 884,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Minyak sawit",
      servingSize: 100,
    },
    {
      id: 162,
      name: "Minyak Kelapa",
      category: "lemak",
      calories: 862,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Minyak nabati",
      servingSize: 100,
    },
    {
      id: 163,
      name: "Minyak Zaitun",
      category: "lemak",
      calories: 884,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Lemak sehat",
      servingSize: 100,
    },
    {
      id: 164,
      name: "Minyak Jagung",
      category: "lemak",
      calories: 884,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Minyak nabati",
      servingSize: 100,
    },
    {
      id: 165,
      name: "Minyak Kedelai",
      category: "lemak",
      calories: 884,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Minyak nabati",
      servingSize: 100,
    },
    {
      id: 166,
      name: "Minyak Wijen",
      category: "lemak",
      calories: 884,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Minyak aromatik",
      servingSize: 100,
    },
    {
      id: 167,
      name: "Mentega",
      category: "lemak",
      calories: 717,
      protein: 0.9,
      carbs: 0.1,
      fat: 81.0,
      description: "Lemak susu",
      servingSize: 100,
    },
    {
      id: 168,
      name: "Margarin",
      category: "lemak",
      calories: 717,
      protein: 0,
      carbs: 1.0,
      fat: 80.0,
      description: "Lemak nabati",
      servingSize: 100,
    },
    {
      id: 169,
      name: "Lemak Sapi",
      category: "lemak",
      calories: 900,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Lemak hewani",
      servingSize: 100,
    },
    {
      id: 170,
      name: "Lemak Ayam",
      category: "lemak",
      calories: 900,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Lemak hewani",
      servingSize: 100,
    },
    {
      id: 171,
      name: "Santan Kental",
      category: "lemak",
      calories: 230,
      protein: 2.3,
      carbs: 6.0,
      fat: 24.0,
      description: "Santan kelapa",
      servingSize: 100,
    },
    {
      id: 172,
      name: "Santan Encer",
      category: "lemak",
      calories: 90,
      protein: 1.0,
      carbs: 3.0,
      fat: 9.0,
      description: "Santan cair",
      servingSize: 100,
    },
    {
      id: 173,
      name: "Krim Masak",
      category: "lemak",
      calories: 340,
      protein: 2.0,
      carbs: 3.0,
      fat: 36.0,
      description: "Cooking cream",
      servingSize: 100,
    },
    {
      id: 174,
      name: "Krim Kental",
      category: "lemak",
      calories: 350,
      protein: 2.0,
      carbs: 3.0,
      fat: 37.0,
      description: "Heavy cream",
      servingSize: 100,
    },
    {
      id: 175,
      name: "Mayones",
      category: "lemak",
      calories: 680,
      protein: 1.0,
      carbs: 4.0,
      fat: 75.0,
      description: "Saus lemak",
      servingSize: 100,
    },
    {
      id: 176,
      name: "Shortening",
      category: "lemak",
      calories: 890,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Lemak padat",
      servingSize: 100,
    },
    {
      id: 177,
      name: "Ghee",
      category: "lemak",
      calories: 890,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Mentega murni",
      servingSize: 100,
    },
    {
      id: 178,
      name: "Minyak Ikan",
      category: "lemak",
      calories: 900,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Kaya omega-3",
      servingSize: 100,
    },
    {
      id: 179,
      name: "Minyak Canola",
      category: "lemak",
      calories: 884,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Minyak sehat",
      servingSize: 100,
    },
    {
      id: 180,
      name: "Minyak Biji Anggur",
      category: "lemak",
      calories: 884,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Minyak premium",
      servingSize: 100,
    },
    {
      id: 181,
      name: "Minyak Bunga Matahari",
      category: "lemak",
      calories: 884,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Minyak nabati",
      servingSize: 100,
    },
    {
      id: 182,
      name: "Minyak Kacang",
      category: "lemak",
      calories: 884,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Peanut oil",
      servingSize: 100,
    },
    {
      id: 183,
      name: "Minyak Almond",
      category: "lemak",
      calories: 884,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Minyak kacang",
      servingSize: 100,
    },
    {
      id: 184,
      name: "Minyak Avokad",
      category: "lemak",
      calories: 884,
      protein: 0,
      carbs: 0,
      fat: 100,
      description: "Minyak alpukat",
      servingSize: 100,
    },
    {
      id: 185,
      name: "Selai Kacang",
      category: "lemak",
      calories: 590,
      protein: 25.0,
      carbs: 20.0,
      fat: 50.0,
      description: "Peanut butter",
      servingSize: 100,
    },
    {
      id: 186,
      name: "Pasta Wijen (Tahini)",
      category: "lemak",
      calories: 590,
      protein: 17.0,
      carbs: 21.0,
      fat: 53.0,
      description: "Pasta wijen",
      servingSize: 100,
    },
    {
      id: 187,
      name: "Kacang Tanah Sangrai",
      category: "lemak",
      calories: 567,
      protein: 26.0,
      carbs: 16.0,
      fat: 49.0,
      description: "Kacang panggang",
      servingSize: 100,
    },
    {
      id: 188,
      name: "Kacang Mete",
      category: "lemak",
      calories: 553,
      protein: 18.0,
      carbs: 30.0,
      fat: 44.0,
      description: "Cashew",
      servingSize: 100,
    },
    {
      id: 189,
      name: "Kacang Almond",
      category: "lemak",
      calories: 576,
      protein: 21.0,
      carbs: 22.0,
      fat: 50.0,
      description: "Almond",
      servingSize: 100,
    },
    {
      id: 190,
      name: "Kacang Kenari",
      category: "lemak",
      calories: 654,
      protein: 15.0,
      carbs: 14.0,
      fat: 65.0,
      description: "Walnut",
      servingSize: 100,
    },
    {
      id: 191,
      name: "Biji Bunga Matahari",
      category: "lemak",
      calories: 584,
      protein: 21.0,
      carbs: 20.0,
      fat: 51.0,
      description: "Sunflower seed",
      servingSize: 100,
    },
    {
      id: 192,
      name: "Biji Labu",
      category: "lemak",
      calories: 559,
      protein: 30.0,
      carbs: 11.0,
      fat: 49.0,
      description: "Pumpkin seed",
      servingSize: 100,
    },
    {
      id: 193,
      name: "Biji Chia",
      category: "lemak",
      calories: 486,
      protein: 17.0,
      carbs: 41.0,
      fat: 31.0,
      description: "Superfood",
      servingSize: 100,
    },
    {
      id: 194,
      name: "Biji Rami",
      category: "lemak",
      calories: 534,
      protein: 18.0,
      carbs: 29.0,
      fat: 42.0,
      description: "Flaxseed",
      servingSize: 100,
    },
    {
      id: 195,
      name: "Kelapa Parut",
      category: "lemak",
      calories: 354,
      protein: 3.3,
      carbs: 15.0,
      fat: 33.0,
      description: "Kelapa segar",
      servingSize: 100,
    },
    {
      id: 196,
      name: "Kelapa Kering",
      category: "lemak",
      calories: 660,
      protein: 6.8,
      carbs: 24.0,
      fat: 65.0,
      description: "Desiccated coconut",
      servingSize: 100,
    },
    {
      id: 197,
      name: "Keju Krim",
      category: "lemak",
      calories: 342,
      protein: 6.0,
      carbs: 5.0,
      fat: 34.0,
      description: "Cream cheese",
      servingSize: 100,
    },
    {
      id: 198,
      name: "Keju Brie",
      category: "lemak",
      calories: 334,
      protein: 21.0,
      carbs: 0.5,
      fat: 28.0,
      description: "Keju Perancis",
      servingSize: 100,
    },
    {
      id: 199,
      name: "Keju Mozzarella",
      category: "lemak",
      calories: 280,
      protein: 22.0,
      carbs: 3.0,
      fat: 17.0,
      description: "Keju Italia",
      servingSize: 100,
    },
    {
      id: 200,
      name: "Keju Parmesan",
      category: "lemak",
      calories: 431,
      protein: 36.0,
      carbs: 4.0,
      fat: 29.0,
      description: "Keju keras",
      servingSize: 100,
    },

    // Produk Susu (20 items)
    {
      id: 201,
      name: "Susu Sapi Full Cream",
      category: "produk susu",
      calories: 60,
      protein: 3.2,
      carbs: 5.0,
      fat: 3.2,
      description: "Susu penuh",
      servingSize: 100,
    },
    {
      id: 202,
      name: "Susu Sapi Skim",
      category: "produk susu",
      calories: 34,
      protein: 3.4,
      carbs: 5.0,
      fat: 0.1,
      description: "Susu tanpa lemak",
      servingSize: 100,
    },
    {
      id: 203,
      name: "Susu Rendah Lemak",
      category: "produk susu",
      calories: 42,
      protein: 3.5,
      carbs: 5.0,
      fat: 1.2,
      description: "Low fat milk",
      servingSize: 100,
    },
    {
      id: 204,
      name: "Susu UHT Full Cream",
      category: "produk susu",
      calories: 61,
      protein: 3.2,
      carbs: 5.0,
      fat: 3.3,
      description: "Susu UHT",
      servingSize: 100,
    },
    {
      id: 205,
      name: "Susu Kental Manis",
      category: "produk susu",
      calories: 321,
      protein: 8.0,
      carbs: 55.0,
      fat: 8.0,
      description: "Condensed milk",
      servingSize: 100,
    },
    {
      id: 206,
      name: "Susu Bubuk Full Cream",
      category: "produk susu",
      calories: 496,
      protein: 26.0,
      carbs: 38.0,
      fat: 26.0,
      description: "Susu bubuk",
      servingSize: 100,
    },
    {
      id: 207,
      name: "Susu Bubuk Skim",
      category: "produk susu",
      calories: 360,
      protein: 36.0,
      carbs: 52.0,
      fat: 1.0,
      description: "Skim milk powder",
      servingSize: 100,
    },
    {
      id: 208,
      name: "Yogurt Plain",
      category: "produk susu",
      calories: 59,
      protein: 10.0,
      carbs: 3.5,
      fat: 3.0,
      description: "Yogurt tawar",
      servingSize: 100,
    },
    {
      id: 209,
      name: "Yogurt Rendah Lemak",
      category: "produk susu",
      calories: 43,
      protein: 5.0,
      carbs: 7.0,
      fat: 1.0,
      description: "Low fat yogurt",
      servingSize: 100,
    },
    {
      id: 210,
      name: "Yogurt Greek",
      category: "produk susu",
      calories: 97,
      protein: 10.0,
      carbs: 4.0,
      fat: 5.0,
      description: "Tinggi protein",
      servingSize: 100,
    },
    {
      id: 211,
      name: "Keju Cheddar",
      category: "produk susu",
      calories: 402,
      protein: 25.0,
      carbs: 1.3,
      fat: 33.0,
      description: "Keju kuning",
      servingSize: 100,
    },
    {
      id: 212,
      name: "Keju Mozzarella Susu",
      category: "produk susu",
      calories: 280,
      protein: 22.0,
      carbs: 3.0,
      fat: 17.0,
      description: "Keju lembut",
      servingSize: 100,
    },
    {
      id: 213,
      name: "Keju Parmesan Susu",
      category: "produk susu",
      calories: 431,
      protein: 36.0,
      carbs: 4.0,
      fat: 29.0,
      description: "Keju keras Italia",
      servingSize: 100,
    },
    {
      id: 214,
      name: "Keju Edam",
      category: "produk susu",
      calories: 357,
      protein: 25.0,
      carbs: 2.0,
      fat: 28.0,
      description: "Keju Belanda",
      servingSize: 100,
    },
    {
      id: 215,
      name: "Keju Gouda",
      category: "produk susu",
      calories: 356,
      protein: 25.0,
      carbs: 2.2,
      fat: 27.0,
      description: "Keju Belanda",
      servingSize: 100,
    },
    {
      id: 216,
      name: "Keju Brie Susu",
      category: "produk susu",
      calories: 334,
      protein: 21.0,
      carbs: 0.5,
      fat: 28.0,
      description: "Keju lembut",
      servingSize: 100,
    },
    {
      id: 217,
      name: "Krim Kental Susu",
      category: "produk susu",
      calories: 350,
      protein: 2.0,
      carbs: 3.0,
      fat: 37.0,
      description: "Heavy cream",
      servingSize: 100,
    },
    {
      id: 218,
      name: "Krim Masak Susu",
      category: "produk susu",
      calories: 340,
      protein: 2.0,
      carbs: 3.0,
      fat: 36.0,
      description: "Cooking cream",
      servingSize: 100,
    },
    {
      id: 219,
      name: "Susu Kambing",
      category: "produk susu",
      calories: 69,
      protein: 3.6,
      carbs: 4.5,
      fat: 4.1,
      description: "Goat milk",
      servingSize: 100,
    },
    {
      id: 220,
      name: "Whey Protein",
      category: "produk susu",
      calories: 412,
      protein: 80.0,
      carbs: 8.0,
      fat: 6.0,
      description: "Suplemen protein",
      servingSize: 100,
    },
  ]

  const categories = [
    { id: "all", name: "Semua", icon: Apple },
    { id: "karbohidrat", name: "Karbohidrat", icon: Apple },
    { id: "protein", name: "Protein", icon: Apple },
    { id: "sayur", name: "Sayuran", icon: Apple },
    { id: "buah", name: "Buah", icon: Apple },
    { id: "lemak", name: "Lemak", icon: Apple },
    { id: "produk susu", name: "Produk Susu", icon: Apple },
  ]

  const filteredLibrary = foodLibrary.filter(
    (food) =>
      (selectedCategory === "all" || food.category === selectedCategory) &&
      food.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-teal-50">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-green-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-green-500 to-teal-600 p-2 rounded-xl">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                HEALTHIVE
              </h1>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/profile"
                className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-green-600 transition-colors"
              >
                <User className="h-4 w-4" />
                Profil
              </Link>
              <Link href="/" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">
                Beranda
              </Link>
              <Link
                href="/tracker"
                className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors"
              >
                Pelacak Makanan
              </Link>
              <Link href="/meals" className="text-sm font-medium text-green-700 hover:text-green-600 transition-colors">
                Rencana Makan
              </Link>
              <Link href="/report" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">
                Laporan
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {successMessage && (
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">{successMessage}</AlertDescription>
            </Alert>
          )}

          <Card className="border-teal-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-teal-50 to-emerald-50">
              <CardTitle className="flex items-center gap-2 text-teal-900">
                <Sparkles className="h-6 w-6 text-teal-600" />
                Rekomendasi Menu Harian
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-teal-50 rounded-lg border border-teal-100">
                  <Info className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-teal-900">
                    <p className="font-medium mb-1">Fitur Rekomendasi Menu Personalisasi</p>
                    <p>
                      Dapatkan bundling menu makanan lengkap (Sarapan, Makan Siang, Makan Malam, dan Snack) yang
                      disesuaikan dengan profil dan target kesehatan Anda. Sistem akan menganalisis sisa kebutuhan
                      kalori, protein, karbohidrat, dan lemak harian Anda.
                    </p>
                  </div>
                </div>

                {/* Current Progress Display */}
                {dailyTarget.calories > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 bg-white rounded-lg border border-gray-200">
                    <div className="text-center">
                      <p className="text-xs text-gray-500">Target Kalori</p>
                      <p className="font-bold text-lg text-gray-900">{Math.round(dailyTarget.calories)}</p>
                      <p className="text-xs text-green-600">Sudah: {Math.round(currentIntake.calories)}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-500">Target Protein</p>
                      <p className="font-bold text-lg text-gray-900">{dailyTarget.protein}g</p>
                      <p className="text-xs text-green-600">Sudah: {Math.round(currentIntake.protein)}g</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-500">Target Karbo</p>
                      <p className="font-bold text-lg text-gray-900">{dailyTarget.carbs}g</p>
                      <p className="text-xs text-green-600">Sudah: {Math.round(currentIntake.carbs)}g</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-500">Target Lemak</p>
                      <p className="font-bold text-lg text-gray-900">{dailyTarget.fat}g</p>
                      <p className="text-xs text-green-600">Sudah: {Math.round(currentIntake.fat)}g</p>
                    </div>
                  </div>
                )}

                <Button
                  onClick={generateRecommendations}
                  disabled={isGenerating}
                  className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-semibold py-6 text-lg shadow-md disabled:opacity-50"
                >
                  <Sparkles className="h-5 w-5 mr-2" />
                  {isGenerating ? "Menganalisis & Membuat Rekomendasi..." : "Generate Rekomendasi Menu Harian"}
                </Button>

                {generationError && (
                  <Alert className="bg-red-50 border-red-200 mt-4">
                    <AlertDescription className="text-red-800">{generationError}</AlertDescription>
                  </Alert>
                )}

                {mealBundles.length > 0 && (
                  <div className="mt-6 space-y-6">
                    {/* Remaining Nutrition Summary */}
                    <div className="p-4 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-lg border border-teal-200">
                      <h4 className="font-semibold text-teal-900 mb-3">Sisa Kebutuhan Nutrisi Hari Ini:</h4>
                      <div className="grid grid-cols-4 gap-3">
                        <div className="bg-white p-3 rounded-lg text-center">
                          <p className="text-xs text-gray-600">Kalori</p>
                          <p className="text-xl font-bold text-teal-600">{remainingNutrition.calories}</p>
                          <p className="text-xs text-gray-500">kkal</p>
                        </div>
                        <div className="bg-white p-3 rounded-lg text-center">
                          <p className="text-xs text-gray-600">Protein</p>
                          <p className="text-xl font-bold text-green-600">{remainingNutrition.protein}</p>
                          <p className="text-xs text-gray-500">gram</p>
                        </div>
                        <div className="bg-white p-3 rounded-lg text-center">
                          <p className="text-xs text-gray-600">Karbo</p>
                          <p className="text-xl font-bold text-emerald-600">{remainingNutrition.carbs}</p>
                          <p className="text-xs text-gray-500">gram</p>
                        </div>
                        <div className="bg-white p-3 rounded-lg text-center">
                          <p className="text-xs text-gray-600">Lemak</p>
                          <p className="text-xl font-bold text-amber-600">{remainingNutrition.fat}</p>
                          <p className="text-xs text-gray-500">gram</p>
                        </div>
                      </div>
                    </div>

                    {/* Bundle Totals */}
                    <div className="p-4 bg-gradient-to-r from-green-100 to-teal-100 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-green-900 mb-2">Total dari Semua Menu Rekomendasi:</h4>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <span className="bg-white px-3 py-1 rounded-full">
                          <strong>{bundleTotals.calories}</strong> kkal
                        </span>
                        <span className="bg-white px-3 py-1 rounded-full">
                          <strong>{bundleTotals.protein}g</strong> protein
                        </span>
                        <span className="bg-white px-3 py-1 rounded-full">
                          <strong>{bundleTotals.carbs}g</strong> karbo
                        </span>
                        <span className="bg-white px-3 py-1 rounded-full">
                          <strong>{bundleTotals.fat}g</strong> lemak
                        </span>
                      </div>
                    </div>

                    {/* Meal Bundle Cards */}
                    <div className="grid md:grid-cols-2 gap-4">
                      {mealBundles.map((bundle, idx) => (
                        <Card key={idx} className="border-gray-200 hover:shadow-lg transition-shadow overflow-hidden">
                          <div className={`bg-gradient-to-r ${getMealColor(bundle.mealType)} p-3 text-white`}>
                            <div className="flex items-center gap-2">
                              {getMealIcon(bundle.mealType)}
                              <div>
                                <h5 className="font-semibold">{bundle.mealType}</h5>
                                <p className="text-xs opacity-90">{bundle.mealName}</p>
                              </div>
                            </div>
                          </div>
                          <CardContent className="p-4">
                            {/* Menu Items */}
                            <div className="space-y-2 mb-4">
                              {bundle.items.map((item, itemIdx) => (
                                <div key={itemIdx} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                  <div>
                                    <p className="font-medium text-sm text-gray-900">{item.name}</p>
                                    <p className="text-xs text-gray-500">{item.portion}g</p>
                                  </div>
                                  <p className="text-sm font-semibold text-teal-600">{item.calories} kkal</p>
                                </div>
                              ))}
                            </div>

                            {/* Bundle Totals */}
                            <div className="grid grid-cols-4 gap-2 p-3 bg-teal-50 rounded-lg mb-4">
                              <div className="text-center">
                                <p className="text-xs text-gray-600">Kalori</p>
                                <p className="font-bold text-sm text-teal-700">{bundle.totalCalories}</p>
                              </div>
                              <div className="text-center">
                                <p className="text-xs text-gray-600">Protein</p>
                                <p className="font-bold text-sm text-green-700">{bundle.totalProtein}g</p>
                              </div>
                              <div className="text-center">
                                <p className="text-xs text-gray-600">Karbo</p>
                                <p className="font-bold text-sm text-emerald-700">{bundle.totalCarbs}g</p>
                              </div>
                              <div className="text-center">
                                <p className="text-xs text-gray-600">Lemak</p>
                                <p className="font-bold text-sm text-amber-700">{bundle.totalFat}g</p>
                              </div>
                            </div>

                            <Button
                              onClick={() => addBundleToTracker(bundle)}
                              className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                              size="sm"
                            >
                              <Plus className="h-4 w-4 mr-1" />
                              Tambahkan Menu ke Tracker
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    {/* Individual Recommendations */}
                    {recommendations.length > 0 && (
                      <div className="mt-6">
                        <h4 className="font-semibold text-gray-900 mb-4">Rekomendasi Makanan Tambahan:</h4>
                        <div className="grid md:grid-cols-3 gap-3">
                          {recommendations.map((rec, idx) => (
                            <Card key={idx} className="border-gray-200 hover:shadow-md transition-shadow">
                              <CardContent className="p-4">
                                <div className="flex items-start justify-between mb-2">
                                  <div>
                                    <h5 className="font-semibold text-sm text-gray-900">{rec.name}</h5>
                                    <p className="text-xs text-gray-500 capitalize">
                                      {rec.category} - {rec.portion}g
                                    </p>
                                  </div>
                                  <span className="bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full text-xs font-medium">
                                    {rec.calories} kkal
                                  </span>
                                </div>
                                <div className="grid grid-cols-3 gap-1 mb-3 text-xs">
                                  <div className="bg-green-50 p-1.5 rounded text-center">
                                    <p className="text-gray-600">P</p>
                                    <p className="font-semibold text-green-700">{rec.protein}g</p>
                                  </div>
                                  <div className="bg-emerald-50 p-1.5 rounded text-center">
                                    <p className="text-gray-600">K</p>
                                    <p className="font-semibold text-emerald-700">{rec.carbs}g</p>
                                  </div>
                                  <div className="bg-amber-50 p-1.5 rounded text-center">
                                    <p className="text-gray-600">L</p>
                                    <p className="font-semibold text-amber-700">{rec.fat}g</p>
                                  </div>
                                </div>
                                <Button
                                  onClick={() =>
                                    addToTracker({
                                      name: rec.name,
                                      calories: rec.calories,
                                      protein: rec.protein,
                                      carbs: rec.carbs,
                                      fat: rec.fat,
                                      amount: rec.portion,
                                      servingSize: rec.portion,
                                    })
                                  }
                                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700"
                                  size="sm"
                                  variant="ghost"
                                >
                                  <Plus className="h-3 w-3 mr-1" />
                                  Tambah
                                </Button>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Food Library Section */}
          <Card className="border-green-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
              <CardTitle className="flex items-center gap-2 text-green-900">
                <ChefHat className="h-6 w-6 text-green-600" />
                Perpustakaan Makanan
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Cari makanan..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <Button
                      key={cat.id}
                      variant={selectedCategory === cat.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={
                        selectedCategory === cat.id
                          ? "bg-green-600 hover:bg-green-700 text-white"
                          : "border-green-200 text-green-700 hover:bg-green-50"
                      }
                    >
                      {cat.name}
                    </Button>
                  ))}
                </div>

                {/* Food List */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[600px] overflow-y-auto">
                  {filteredLibrary.map((food) => (
                    <Card key={food.id} className="border-green-100 hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h5 className="font-semibold text-gray-900">{food.name}</h5>
                            <p className="text-xs text-gray-500 capitalize">{food.category}</p>
                          </div>
                        </div>
                        <p className="text-xs text-gray-600 mb-3">{food.description}</p>
                        <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                          <div className="bg-green-50 p-2 rounded">
                            <div className="text-gray-600">Kalori</div>
                            <div className="font-semibold text-green-600">{food.calories} kkal</div>
                          </div>
                          <div className="bg-teal-50 p-2 rounded">
                            <div className="text-gray-600">Protein</div>
                            <div className="font-semibold text-teal-600">{food.protein}g</div>
                          </div>
                          <div className="bg-emerald-50 p-2 rounded">
                            <div className="text-gray-600">Karbo</div>
                            <div className="font-semibold text-emerald-600">{food.carbs}g</div>
                          </div>
                          <div className="bg-cyan-50 p-2 rounded">
                            <div className="text-gray-600">Lemak</div>
                            <div className="font-semibold text-cyan-600">{food.fat}g</div>
                          </div>
                        </div>
                        <p className="text-xs text-gray-400 mb-2">Per {food.servingSize}g</p>
                        <Button
                          onClick={() =>
                            addToTracker({
                              ...food,
                              amount: food.servingSize,
                            })
                          }
                          className="w-full bg-green-600 hover:bg-green-700 text-white"
                          size="sm"
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Tambah ke Tracker
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredLibrary.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Apple className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>Tidak ada makanan yang ditemukan</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
