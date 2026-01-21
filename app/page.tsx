'use client'

import { useState } from 'react'
import {
  Apple, Dumbbell, Heart, Brain, Bone, Zap,
  Moon, Sun, Droplet, Leaf, Activity, TrendingUp
} from 'lucide-react'

interface HealthTip {
  id: string
  category: string
  icon: any
  title: string
  content: string
  tags: string[]
}

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const healthTips: HealthTip[] = [
    {
      id: '1',
      category: 'nutrition',
      icon: Apple,
      title: 'Protein for Bone Strength',
      content: 'Consuming 1.2-1.6g of protein per kg of body weight daily supports bone density and muscle mass. Protein provides amino acids that form the collagen matrix in bones. Best sources: lean meats, fish, eggs, legumes, and dairy.',
      tags: ['protein', 'bones', 'strength']
    },
    {
      id: '2',
      category: 'nutrition',
      icon: Apple,
      title: 'Vitamin D & Calcium Synergy',
      content: 'Vitamin D enhances calcium absorption by up to 30-40%. Adults need 600-800 IU of Vitamin D and 1000-1200mg of calcium daily. Get 15-30 minutes of sunlight exposure daily and include fortified foods, fatty fish, and dairy products.',
      tags: ['vitamin D', 'calcium', 'bones']
    },
    {
      id: '3',
      category: 'exercise',
      icon: Dumbbell,
      title: 'Resistance Training for Bone Growth',
      content: 'Weight-bearing exercises stimulate osteoblasts (bone-building cells). Train each major muscle group 2-3x per week with progressive overload. Compound movements like squats, deadlifts, and overhead presses are most effective for bone density.',
      tags: ['resistance training', 'bones', 'strength']
    },
    {
      id: '4',
      category: 'exercise',
      icon: Activity,
      title: 'Optimal Exercise Frequency',
      content: 'Mix 150 minutes of moderate cardio OR 75 minutes vigorous cardio weekly with 2-3 resistance training sessions. Rest days are crucial for recovery and adaptation. This balance optimizes cardiovascular health, muscle growth, and energy levels.',
      tags: ['cardio', 'recovery', 'energy']
    },
    {
      id: '5',
      category: 'sleep',
      icon: Moon,
      title: 'Deep Sleep for Growth Hormone',
      content: 'Growth hormone (GH) peaks during deep sleep stages (3-4), crucial for tissue repair and bone growth. Adults need 7-9 hours. Keep room temperature at 65-68°F (18-20°C) and maintain consistent sleep/wake times to optimize GH release.',
      tags: ['sleep', 'growth hormone', 'recovery']
    },
    {
      id: '6',
      category: 'sleep',
      icon: Moon,
      title: 'Circadian Rhythm Optimization',
      content: 'Expose yourself to bright light within 30 minutes of waking and avoid blue light 2 hours before bed. This regulates cortisol (peaks morning) and melatonin (peaks night), optimizing energy, metabolism, and sleep quality.',
      tags: ['circadian rhythm', 'energy', 'hormones']
    },
    {
      id: '7',
      category: 'hydration',
      icon: Droplet,
      title: 'Electrolyte Balance',
      content: 'Aim for 0.5-1 oz of water per pound of body weight daily. Sodium (2300mg), potassium (3400-4700mg), and magnesium (310-420mg) are critical for nerve function, muscle contraction, and energy production. Add electrolytes during intense exercise.',
      tags: ['hydration', 'electrolytes', 'energy']
    },
    {
      id: '8',
      category: 'nutrition',
      icon: Leaf,
      title: 'Micronutrients for Energy',
      content: 'B vitamins (B1, B2, B3, B6, B12) convert food into ATP energy. Iron carries oxygen to muscles. Magnesium activates 300+ enzymes. Zinc supports immune function and testosterone. Eat colorful vegetables, whole grains, nuts, seeds, and lean proteins.',
      tags: ['vitamins', 'minerals', 'energy']
    },
    {
      id: '9',
      category: 'habits',
      icon: Sun,
      title: 'Morning Sunlight Exposure',
      content: 'Get 10-30 minutes of direct sunlight within 2 hours of waking. This resets your circadian clock, boosts cortisol for alertness, increases serotonin (mood), and enhances vitamin D production. No sunglasses needed for full benefit.',
      tags: ['sunlight', 'mood', 'energy']
    },
    {
      id: '10',
      category: 'exercise',
      icon: Bone,
      title: 'Impact Exercise for Bone Density',
      content: 'High-impact activities (jumping, running, plyometrics) create mechanical stress that stimulates bone formation. Just 10-20 jumps daily can increase bone density. Start gradually if new to impact training and ensure proper form to prevent injury.',
      tags: ['impact training', 'bones', 'density']
    },
    {
      id: '11',
      category: 'nutrition',
      icon: Brain,
      title: 'Omega-3 for Brain Health',
      content: 'EPA and DHA omega-3 fatty acids reduce inflammation and support cognitive function. Target 250-500mg EPA+DHA daily from fatty fish (salmon, mackerel, sardines) or algae supplements. These also support cardiovascular health and recovery.',
      tags: ['omega-3', 'brain', 'inflammation']
    },
    {
      id: '12',
      category: 'habits',
      icon: Heart,
      title: 'Stress Management for Cortisol',
      content: 'Chronic stress elevates cortisol, which breaks down muscle and bone tissue. Practice 10-20 minutes daily of meditation, deep breathing, or nature walks. This reduces cortisol, improves recovery, and enhances immune function.',
      tags: ['stress', 'cortisol', 'recovery']
    },
    {
      id: '13',
      category: 'nutrition',
      icon: Zap,
      title: 'Meal Timing for Energy',
      content: 'Eat within 1 hour of waking to kickstart metabolism. Space meals every 3-4 hours to maintain stable blood sugar. Consume protein and carbs within 2 hours post-workout for optimal recovery. Finish eating 2-3 hours before bed for better sleep.',
      tags: ['meal timing', 'energy', 'metabolism']
    },
    {
      id: '14',
      category: 'exercise',
      icon: TrendingUp,
      title: 'Progressive Overload Principle',
      content: 'Gradually increase training volume (weight, reps, or sets) by 2-10% weekly. This progressive stimulus forces adaptations in muscle strength, size, and bone density. Track your workouts to ensure consistent progression over time.',
      tags: ['progressive overload', 'strength', 'growth']
    },
    {
      id: '15',
      category: 'habits',
      icon: Activity,
      title: 'Non-Exercise Activity (NEAT)',
      content: 'Daily movement outside formal exercise burns 15-30% of total calories. Take 8,000-10,000 steps daily, use standing desks, take stairs, and move every hour. NEAT improves metabolic health, energy expenditure, and cardiovascular function.',
      tags: ['NEAT', 'movement', 'metabolism']
    },
    {
      id: '16',
      category: 'nutrition',
      icon: Bone,
      title: 'Vitamin K2 for Bone Health',
      content: 'Vitamin K2 (MK-7) directs calcium into bones and teeth, not arteries. It works synergistically with vitamins D and A. Consume 90-120mcg daily from fermented foods (natto, sauerkraut), egg yolks, grass-fed dairy, and organ meats.',
      tags: ['vitamin K2', 'bones', 'calcium']
    },
    {
      id: '17',
      category: 'sleep',
      icon: Brain,
      title: 'Sleep Stages for Recovery',
      content: 'Complete 4-6 sleep cycles per night (90 mins each). Deep sleep (stages 3-4) repairs tissues and releases growth hormone. REM sleep consolidates memory and regulates emotions. Poor sleep reduces performance by up to 30% and increases injury risk.',
      tags: ['sleep stages', 'recovery', 'performance']
    },
    {
      id: '18',
      category: 'nutrition',
      icon: Zap,
      title: 'Carbohydrate Timing',
      content: 'Carbs are the primary fuel for high-intensity exercise. Active individuals need 3-7g per kg body weight daily. Time complex carbs around workouts for energy and recovery. Lower intake on rest days to optimize insulin sensitivity and fat adaptation.',
      tags: ['carbohydrates', 'energy', 'performance']
    },
    {
      id: '19',
      category: 'habits',
      icon: Droplet,
      title: 'Morning Hydration Ritual',
      content: 'Drink 16-24 oz of water upon waking to rehydrate after 7-9 hours without fluids. Add a pinch of sea salt for electrolytes. This jumpstarts metabolism, improves mental clarity, and supports detoxification processes.',
      tags: ['hydration', 'morning routine', 'energy']
    },
    {
      id: '20',
      category: 'exercise',
      icon: Heart,
      title: 'Zone 2 Cardio for Longevity',
      content: 'Train at 60-70% max heart rate (conversational pace) for 3-4 hours weekly. Zone 2 improves mitochondrial efficiency, fat oxidation, and cardiovascular health. It enhances recovery capacity and builds aerobic base for all activities.',
      tags: ['zone 2', 'cardio', 'longevity']
    }
  ]

  const categories = [
    { id: 'all', name: 'All Topics', icon: Activity },
    { id: 'nutrition', name: 'Nutrition', icon: Apple },
    { id: 'exercise', name: 'Exercise', icon: Dumbbell },
    { id: 'sleep', name: 'Sleep', icon: Moon },
    { id: 'hydration', name: 'Hydration', icon: Droplet },
    { id: 'habits', name: 'Habits', icon: Sun },
  ]

  const filteredTips = healthTips.filter(tip => {
    const matchesCategory = selectedCategory === 'all' || tip.category === selectedCategory
    const matchesSearch = tip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          tip.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          tip.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-green-500 p-3 rounded-xl">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Health Optimization Hub
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Evidence-based insights for peak performance
                </p>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search health tips..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
            <Activity className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
          </div>
        </div>
      </header>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg scale-105'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:shadow-md border border-gray-200 dark:border-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {category.name}
              </button>
            )
          })}
        </div>

        {/* Stats Banner */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl text-white">
            <Bone className="w-8 h-8 mb-2 opacity-80" />
            <div className="text-2xl font-bold">{filteredTips.filter(t => t.tags.includes('bones')).length}</div>
            <div className="text-sm opacity-90">Bone Health Tips</div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-xl text-white">
            <Zap className="w-8 h-8 mb-2 opacity-80" />
            <div className="text-2xl font-bold">{filteredTips.filter(t => t.tags.includes('energy')).length}</div>
            <div className="text-sm opacity-90">Energy Boosters</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-xl text-white">
            <Dumbbell className="w-8 h-8 mb-2 opacity-80" />
            <div className="text-2xl font-bold">{filteredTips.filter(t => t.tags.includes('strength')).length}</div>
            <div className="text-sm opacity-90">Strength Building</div>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-xl text-white">
            <TrendingUp className="w-8 h-8 mb-2 opacity-80" />
            <div className="text-2xl font-bold">{filteredTips.filter(t => t.tags.includes('recovery')).length}</div>
            <div className="text-sm opacity-90">Recovery Focus</div>
          </div>
        </div>

        {/* Health Tips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTips.map((tip) => {
            const Icon = tip.icon
            return (
              <div
                key={tip.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 hover:scale-[1.02]"
              >
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="bg-gradient-to-br from-blue-500 to-green-500 p-3 rounded-lg">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                        {tip.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4">
                    {tip.content}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {tip.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {filteredTips.length === 0 && (
          <div className="text-center py-16">
            <Activity className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
              No tips found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search or category filter
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-lg border-t border-gray-200 dark:border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-600 dark:text-gray-400 text-sm">
            <strong>Disclaimer:</strong> This information is for educational purposes only. Always consult healthcare professionals before making significant changes to your diet, exercise, or lifestyle.
          </p>
        </div>
      </footer>
    </div>
  )
}
