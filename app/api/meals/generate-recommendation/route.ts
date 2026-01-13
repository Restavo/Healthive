import { type NextRequest, NextResponse } from "next/server"

interface GenerateRecommendationRequest {
  dailyCaloriesTarget: number
  protein: number
  carbs: number
  fat: number
  currentCalories: number
  currentProtein: number
  currentCarbs: number
  currentFat: number
}

interface Food {
  id: number
  name: string
  category: string
  calories: number
  protein: number
  carbs: number
  fat: number
  description: string
  servingSize: number
}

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

const foodDatabase: Food[] = [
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
    id: 13,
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
    id: 14,
    name: "Bubur Beras",
    category: "karbohidrat",
    calories: 58,
    protein: 1.0,
    carbs: 13.0,
    fat: 0.1,
    description: "Nasi lembek",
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
    id: 48,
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
    id: 49,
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
    id: 50,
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
    id: 51,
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
    id: 52,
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
    id: 53,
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
    id: 54,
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
    id: 55,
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
    id: 56,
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
    id: 57,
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
    id: 58,
    name: "Tempe Goreng",
    category: "protein",
    calories: 265,
    protein: 20.0,
    carbs: 12.0,
    fat: 18.0,
    description: "Tempe yang digoreng",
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
    id: 91,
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
    id: 92,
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
    id: 93,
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
    id: 94,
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
    id: 95,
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
    id: 96,
    name: "Labu Kuning",
    category: "sayur",
    calories: 26,
    protein: 1.0,
    carbs: 6.5,
    fat: 0.1,
    description: "Labu orange",
    servingSize: 100,
  },

  // Buah (40 items)
  {
    id: 121,
    name: "Pisang",
    category: "buah",
    calories: 89,
    protein: 1.1,
    carbs: 23.0,
    fat: 0.3,
    description: "Energi cepat",
    servingSize: 100,
  },
  {
    id: 122,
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
    id: 123,
    name: "Jeruk",
    category: "buah",
    calories: 47,
    protein: 0.9,
    carbs: 12.0,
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
    description: "Kaya vitamin A",
    servingSize: 100,
  },
  {
    id: 125,
    name: "Pepaya",
    category: "buah",
    calories: 43,
    protein: 0.5,
    carbs: 11.0,
    fat: 0.3,
    description: "Kaya enzim papain",
    servingSize: 100,
  },
  {
    id: 126,
    name: "Semangka",
    category: "buah",
    calories: 30,
    protein: 0.6,
    carbs: 8.0,
    fat: 0.2,
    description: "Rendah kalori, menyegarkan",
    servingSize: 100,
  },
  {
    id: 127,
    name: "Melon",
    category: "buah",
    calories: 34,
    protein: 0.8,
    carbs: 8.0,
    fat: 0.2,
    description: "Menyegarkan",
    servingSize: 100,
  },
  {
    id: 128,
    name: "Anggur",
    category: "buah",
    calories: 69,
    protein: 0.7,
    carbs: 18.0,
    fat: 0.2,
    description: "Antioksidan tinggi",
    servingSize: 100,
  },
  {
    id: 129,
    name: "Alpukat",
    category: "buah",
    calories: 160,
    protein: 2.0,
    carbs: 9.0,
    fat: 15.0,
    description: "Lemak sehat",
    servingSize: 100,
  },
  {
    id: 130,
    name: "Strawberry",
    category: "buah",
    calories: 32,
    protein: 0.7,
    carbs: 8.0,
    fat: 0.3,
    description: "Antioksidan tinggi",
    servingSize: 100,
  },
  {
    id: 131,
    name: "Kiwi",
    category: "buah",
    calories: 61,
    protein: 1.1,
    carbs: 15.0,
    fat: 0.5,
    description: "Tinggi vitamin C",
    servingSize: 100,
  },
  {
    id: 132,
    name: "Nanas",
    category: "buah",
    calories: 50,
    protein: 0.5,
    carbs: 13.0,
    fat: 0.1,
    description: "Enzim bromelain",
    servingSize: 100,
  },

  // Lemak (40 items)
  {
    id: 161,
    name: "Minyak Zaitun",
    category: "lemak",
    calories: 884,
    protein: 0,
    carbs: 0,
    fat: 100.0,
    description: "Lemak tak jenuh",
    servingSize: 15,
  },
  {
    id: 162,
    name: "Minyak Kelapa",
    category: "lemak",
    calories: 862,
    protein: 0,
    carbs: 0,
    fat: 100.0,
    description: "MCT",
    servingSize: 15,
  },
  {
    id: 163,
    name: "Kacang Almond",
    category: "lemak",
    calories: 579,
    protein: 21.0,
    carbs: 22.0,
    fat: 50.0,
    description: "Lemak sehat",
    servingSize: 30,
  },
  {
    id: 164,
    name: "Kacang Mete",
    category: "lemak",
    calories: 553,
    protein: 18.0,
    carbs: 30.0,
    fat: 44.0,
    description: "Kaya magnesium",
    servingSize: 30,
  },
  {
    id: 165,
    name: "Kacang Tanah",
    category: "lemak",
    calories: 567,
    protein: 26.0,
    carbs: 16.0,
    fat: 49.0,
    description: "Protein dan lemak",
    servingSize: 30,
  },
  {
    id: 166,
    name: "Kacang Kenari",
    category: "lemak",
    calories: 654,
    protein: 15.0,
    carbs: 14.0,
    fat: 65.0,
    description: "Walnut",
    servingSize: 30,
  },
  {
    id: 167,
    name: "Biji Chia",
    category: "lemak",
    calories: 486,
    protein: 17.0,
    carbs: 41.0,
    fat: 31.0,
    description: "Superfood",
    servingSize: 30,
  },
  {
    id: 168,
    name: "Biji Bunga Matahari",
    category: "lemak",
    calories: 584,
    protein: 21.0,
    carbs: 20.0,
    fat: 51.0,
    description: "Sunflower seed",
    servingSize: 30,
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
    servingSize: 200,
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
    servingSize: 200,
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
    servingSize: 200,
  },
  {
    id: 204,
    name: "Yogurt Plain",
    category: "produk susu",
    calories: 59,
    protein: 10.0,
    carbs: 3.5,
    fat: 3.0,
    description: "Yogurt tawar",
    servingSize: 150,
  },
  {
    id: 205,
    name: "Yogurt Greek",
    category: "produk susu",
    calories: 97,
    protein: 10.0,
    carbs: 4.0,
    fat: 5.0,
    description: "Tinggi protein",
    servingSize: 150,
  },
  {
    id: 206,
    name: "Keju Cheddar",
    category: "produk susu",
    calories: 402,
    protein: 25.0,
    carbs: 1.3,
    fat: 33.0,
    description: "Keju kuning",
    servingSize: 30,
  },
  {
    id: 207,
    name: "Whey Protein",
    category: "produk susu",
    calories: 412,
    protein: 80.0,
    carbs: 8.0,
    fat: 6.0,
    description: "Suplemen protein",
    servingSize: 30,
  },
]

function generateSmartBundles(
  remainingCalories: number,
  remainingProtein: number,
  remainingCarbs: number,
  remainingFat: number,
): MealBundle[] {
  const bundles: MealBundle[] = []

  // Calculate proportions for each meal type
  // Sarapan: 25%, Makan Siang: 35%, Makan Malam: 30%, Snack: 10%
  const mealProportions = [
    { type: "Sarapan", proportion: 0.25, name: "Menu Sarapan Sehat" },
    { type: "Makan Siang", proportion: 0.35, name: "Menu Makan Siang Bergizi" },
    { type: "Makan Malam", proportion: 0.3, name: "Menu Makan Malam Seimbang" },
    { type: "Snack", proportion: 0.1, name: "Snack Sehat" },
  ]

  for (const meal of mealProportions) {
    const targetCalories = remainingCalories * meal.proportion
    const targetProtein = remainingProtein * meal.proportion
    const targetCarbs = remainingCarbs * meal.proportion
    const targetFat = remainingFat * meal.proportion

    const items: MealItem[] = []
    let totalCalories = 0
    let totalProtein = 0
    let totalCarbs = 0
    let totalFat = 0

    if (meal.type === "Snack") {
      // For snacks, pick fruits or dairy
      const snackFoods = foodDatabase.filter(
        (f) => f.category === "buah" || f.category === "produk susu" || f.category === "lemak",
      )
      const shuffled = [...snackFoods].sort(() => Math.random() - 0.5)

      for (const food of shuffled.slice(0, 2)) {
        if (totalCalories >= targetCalories * 0.9) break

        const portion = Math.min(
          food.servingSize,
          Math.floor(((targetCalories - totalCalories) / (food.calories / 100)) * 100),
        )
        if (portion < 20) continue

        const multiplier = portion / 100
        const item: MealItem = {
          name: food.name,
          portion: portion,
          calories: Math.round(food.calories * multiplier),
          protein: Math.round(food.protein * multiplier * 10) / 10,
          carbs: Math.round(food.carbs * multiplier * 10) / 10,
          fat: Math.round(food.fat * multiplier * 10) / 10,
        }

        items.push(item)
        totalCalories += item.calories
        totalProtein += item.protein
        totalCarbs += item.carbs
        totalFat += item.fat
      }
    } else {
      // For main meals, select balanced foods from each category

      // 1. Select carbohydrate source
      const carbFoods = foodDatabase.filter((f) => f.category === "karbohidrat")
      const selectedCarb = carbFoods[Math.floor(Math.random() * carbFoods.length)]

      // Calculate portion to meet ~40% of meal carbs from this food
      let carbPortion = Math.min(
        selectedCarb.servingSize * 1.5,
        Math.floor((targetCarbs * 0.6) / (selectedCarb.carbs / 100)),
      )
      carbPortion = Math.max(50, Math.min(200, carbPortion)) // Limit between 50-200g

      const carbMultiplier = carbPortion / 100
      items.push({
        name: selectedCarb.name,
        portion: carbPortion,
        calories: Math.round(selectedCarb.calories * carbMultiplier),
        protein: Math.round(selectedCarb.protein * carbMultiplier * 10) / 10,
        carbs: Math.round(selectedCarb.carbs * carbMultiplier * 10) / 10,
        fat: Math.round(selectedCarb.fat * carbMultiplier * 10) / 10,
      })

      // 2. Select protein source
      const proteinFoods = foodDatabase.filter((f) => f.category === "protein")
      const selectedProtein = proteinFoods[Math.floor(Math.random() * proteinFoods.length)]

      // Calculate portion to meet ~60% of meal protein from this food
      let proteinPortion = Math.min(
        selectedProtein.servingSize * 1.5,
        Math.floor((targetProtein * 0.7) / (selectedProtein.protein / 100)),
      )
      proteinPortion = Math.max(50, Math.min(150, proteinPortion)) // Limit between 50-150g

      const proteinMultiplier = proteinPortion / 100
      items.push({
        name: selectedProtein.name,
        portion: proteinPortion,
        calories: Math.round(selectedProtein.calories * proteinMultiplier),
        protein: Math.round(selectedProtein.protein * proteinMultiplier * 10) / 10,
        carbs: Math.round(selectedProtein.carbs * proteinMultiplier * 10) / 10,
        fat: Math.round(selectedProtein.fat * proteinMultiplier * 10) / 10,
      })

      // 3. Select vegetable
      const vegFoods = foodDatabase.filter((f) => f.category === "sayur")
      const selectedVeg = vegFoods[Math.floor(Math.random() * vegFoods.length)]

      const vegPortion = meal.type === "Sarapan" ? 50 : 100
      const vegMultiplier = vegPortion / 100
      items.push({
        name: selectedVeg.name,
        portion: vegPortion,
        calories: Math.round(selectedVeg.calories * vegMultiplier),
        protein: Math.round(selectedVeg.protein * vegMultiplier * 10) / 10,
        carbs: Math.round(selectedVeg.carbs * vegMultiplier * 10) / 10,
        fat: Math.round(selectedVeg.fat * vegMultiplier * 10) / 10,
      })

      // Calculate totals
      for (const item of items) {
        totalCalories += item.calories
        totalProtein += item.protein
        totalCarbs += item.carbs
        totalFat += item.fat
      }
    }

    if (items.length > 0) {
      bundles.push({
        mealType: meal.type,
        mealName: meal.name,
        items,
        totalCalories: Math.round(totalCalories),
        totalProtein: Math.round(totalProtein * 10) / 10,
        totalCarbs: Math.round(totalCarbs * 10) / 10,
        totalFat: Math.round(totalFat * 10) / 10,
      })
    }
  }

  return bundles
}

function getIndividualRecommendations(
  remainingCalories: number,
  remainingProtein: number,
  remainingCarbs: number,
  remainingFat: number,
) {
  // Score foods based on how well they fit remaining needs
  const scoredFoods = foodDatabase
    .map((food) => {
      const portion = food.servingSize
      const multiplier = portion / 100

      const foodCalories = food.calories * multiplier
      const foodProtein = food.protein * multiplier
      const foodCarbs = food.carbs * multiplier
      const foodFat = food.fat * multiplier

      // Skip if food provides more calories than remaining
      if (foodCalories > remainingCalories) return null

      // Calculate score based on macro balance
      let score = 0

      // Prefer foods that help meet protein goals if protein is low
      if (remainingProtein > 0) {
        score += (foodProtein / remainingProtein) * 30
      }

      // Balance carbs contribution
      if (remainingCarbs > 0) {
        score += (foodCarbs / remainingCarbs) * 20
      }

      // Balance fat contribution
      if (remainingFat > 0) {
        score += (foodFat / remainingFat) * 15
      }

      // Penalty for foods that exceed any macro
      if (foodProtein > remainingProtein) score -= 10
      if (foodCarbs > remainingCarbs) score -= 10
      if (foodFat > remainingFat) score -= 10

      return {
        name: food.name,
        category: food.category,
        portion,
        calories: Math.round(foodCalories),
        protein: Math.round(foodProtein * 10) / 10,
        carbs: Math.round(foodCarbs * 10) / 10,
        fat: Math.round(foodFat * 10) / 10,
        description: food.description,
        score,
      }
    })
    .filter((f) => f !== null)

  // Sort by score and return top recommendations
  scoredFoods.sort((a, b) => (b?.score || 0) - (a?.score || 0))

  return scoredFoods.slice(0, 6)
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRecommendationRequest = await request.json()

    const remainingCalories = Math.max(0, body.dailyCaloriesTarget - body.currentCalories)
    const remainingProtein = Math.max(0, body.protein - body.currentProtein)
    const remainingCarbs = Math.max(0, body.carbs - body.currentCarbs)
    const remainingFat = Math.max(0, body.fat - body.currentFat)

    // Check if daily target is already met
    if (remainingCalories <= 50) {
      return NextResponse.json({
        success: false,
        message: "Target kalori harian sudah tercapai! Anda telah memenuhi kebutuhan nutrisi hari ini.",
        recommendations: [],
        bundles: [],
      })
    }

    // Generate smart meal bundles
    const bundles = generateSmartBundles(remainingCalories, remainingProtein, remainingCarbs, remainingFat)

    // Also get individual food recommendations
    const recommendations = getIndividualRecommendations(
      remainingCalories,
      remainingProtein,
      remainingCarbs,
      remainingFat,
    )

    // Calculate total from bundles
    const bundleTotals = bundles.reduce(
      (acc, bundle) => ({
        calories: acc.calories + bundle.totalCalories,
        protein: acc.protein + bundle.totalProtein,
        carbs: acc.carbs + bundle.totalCarbs,
        fat: acc.fat + bundle.totalFat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 },
    )

    return NextResponse.json({
      success: true,
      remainingCalories: Math.round(remainingCalories),
      remainingProtein: Math.round(remainingProtein * 10) / 10,
      remainingCarbs: Math.round(remainingCarbs * 10) / 10,
      remainingFat: Math.round(remainingFat * 10) / 10,
      bundles,
      bundleTotals,
      recommendations,
      message: `Berhasil membuat ${bundles.length} bundling menu dan ${recommendations.length} rekomendasi makanan untuk memenuhi sisa kebutuhan nutrisi Anda!`,
    })
  } catch (error) {
    console.error("Error generating recommendations:", error)
    return NextResponse.json(
      { success: false, message: "Gagal membuat rekomendasi. Silakan coba lagi.", error: String(error) },
      { status: 500 },
    )
  }
}
