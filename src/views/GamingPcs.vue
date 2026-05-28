<template>
  <section 
    :class="[
      'w-full px-4 md:px-8 lg:px-20 py-20 transition-colors duration-300',
      isDarkMode ? 'bg-dark' : 'bg-slate-50'
    ]"
  >

    <div class="flex items-center justify-between mb-10">
      <div>
        <h1 
          :class="[
            'text-3xl md:text-4xl font-black tracking-tight',
            isDarkMode ? 'text-white' : 'text-slate-900'
          ]"
        >
          Gaming Desktops & Custom Builds
        </h1>

        <p 
          :class="[
            'mt-2',
            isDarkMode ? 'text-slate-300' : 'text-slate-500'
          ]"
        >
          Premium pre-built systems and elite custom configurations engineered for maximum frames
        </p>
      </div>
    </div>

    <!-- Search Result Info -->
    <p v-if="searchQuery" class="mb-6 text-sm font-medium" :class="isDarkMode ? 'text-sky-400' : 'text-blue-600'">
      <!-- {{ filteredProducts.length }} result{{ filteredProducts.length !== 1 ? 's' : '' }} for "{{ searchQuery }}" -->
    </p>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      
      <div
        v-for="item in filteredProducts"
        :key="item.id"
        :class="[
          'group rounded-3xl overflow-hidden border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl',
          isDarkMode 
            ? 'bg-dark border-slate-700/60 hover:border-sky-400/50 hover:shadow-black/50' 
            : 'bg-white border-slate-200 hover:border-blue-400'
        ]"
      >

        <div 
          :class="[
            'relative overflow-hidden h-[260px] flex items-center justify-center',
            isDarkMode ? 'bg-slate-900/40' : 'bg-slate-100'
          ]"
        >
          <img
            :src="item.imageURL"
            :alt="item.title"
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />

          <div class="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            {{ item.status || 'NEW' }}
          </div>

          <div class="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
            <button class="px-5 py-2 rounded-xl bg-white text-slate-900 font-bold hover:bg-blue-600 hover:text-white transition">
              Quick View Specs
            </button>
          </div>
        </div>

        <div class="p-5">

          <p :class="['text-sm font-semibold mb-2', isDarkMode ? 'text-sky-400' : 'text-blue-600']">
            {{ item.category }}
          </p>

          <h2
            :class="[
              'text-lg font-bold line-clamp-2 min-h-[56px]',
              isDarkMode ? 'text-white' : 'text-slate-900'
            ]"
          >
            {{ item.title }}
          </h2>

          <p
            :class="[
              'text-sm mt-2 line-clamp-2 min-h-[42px]',
              isDarkMode ? 'text-slate-300/90' : 'text-slate-500'
            ]"
          >
            {{ item.description }}
          </p>

          <div class="flex items-center justify-between mt-5">
            <div>
              <p :class="['text-2xl font-black', isDarkMode ? 'text-red-400' : 'text-red-600']">
                ${{ item.price.toLocaleString() }}
              </p>
            </div>

            <div class="flex items-center gap-2">
              
              <button
                @click="handleFavorite(item)"
                :class="[
                  'w-10 h-10 rounded-xl border flex items-center justify-center transition',
                  isDarkMode 
                    ? 'border-slate-700 text-slate-300 hover:border-red-400 hover:text-red-400 hover:bg-slate-800/40' 
                    : 'border-slate-200 text-slate-500 hover:border-red-400 hover:text-red-500'
                ]"
                title="Add to Favorite"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
              </button>

              <button @click="handleBuy(item)" class="px-4 py-2 h-10 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition">
                Buy Now
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>

    <!-- No Results Message -->
    <div v-if="searchQuery && filteredProducts.length === 0" class="text-center py-16">
      <p class="text-xl font-medium" :class="isDarkMode ? 'text-slate-400' : 'text-slate-600'">No products found for "{{ searchQuery }}"</p>
    </div>
  </section>
</template>

<script setup>
import { useDarkMode } from '../composables/useDarkMode'
import { useCart } from '../composables/useCart'
import { useNotification } from '../composables/useNotification'
import { useProductSearch } from '../composables/useProductSearch'
import { computed } from 'vue'

const { isDarkMode } = useDarkMode()
const { addToCart, addToFavorites } = useCart()
const { addNotification } = useNotification()
const { searchQuery } = useProductSearch()

const gamingPCs = [
  {
    id: 1,
    category: "Enthusiast Tier",
    title: "Aegis Horizon X1 - RTX 4090",
    description: "Intel Core i9-14900KS, RTX 4090 24GB, 64GB DDR5 RAM, 4TB Gen4 NVMe SSD.",
    price: 3599,
    status: "HOT",
    imageURL: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800"
  },
  {
    id: 2,
    category: "Pro Streamer Series",
    title: "Apex Vanguard Elite - RTX 4080 Super",
    description: "AMD Ryzen 9 7950X3D, RTX 4080 Super, 32GB DDR5, Dual-Chamber Panoramic Case.",
    price: 2549,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=800"
  },
  {
    id: 3,
    category: "Competitive Tier",
    title: "Strix Overlord Pro - RTX 4070 Ti Super",
    description: "Intel i7-14700K, RTX 4070 Ti Super, 32GB RAM, 240mm Liquid cooling setup.",
    price: 1979,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800"
  },
  {
    id: 4,
    category: "Performance Value",
    title: "Quantum Nexus 7 - RTX 4070 Super",
    description: "AMD Ryzen 7 7800X3D, RTX 4070 Super 12GB, 32GB DDR5, High-Airflow Mid Tower.",
    price: 1599,
    status: "BEST",
    imageURL: "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?w=800"
  },
  {
    id: 5,
    category: "Custom Hardline Liquid",
    title: "Chrono Hydro-Lux - RTX 4090 Build",
    description: "Intel i9-14900K, Custom Hardline Water-Loop, Clear Acrylic Tubing, Neon RGB.",
    price: 4499,
    status: "ELITE",
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800"
  },
  {
    id: 6,
    category: "Mid Tier Sweet Spot",
    title: "Viper Stealth 5 - RTX 4060 Ti",
    description: "Intel i5-14600K, RTX 4060 Ti 16GB, 32GB Memory, Silent Fan profile configuration.",
    price: 1199,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1572314493295-09c64aa1bc6b?w=800"
  },
  {
    id: 7,
    category: "Budget Entry Edition",
    title: "Nova Starter Core - RTX 4060",
    description: "AMD Ryzen 5 7600, RTX 4060 8GB, 16GB DDR5, Compact Tempered Glass Design.",
    price: 849,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=800"
  },
  {
    id: 8,
    category: "Extreme Team Red",
    title: "Radeon Valhalla - RX 7900 XTX",
    description: "AMD Ryzen 9 7900X, Radeon RX 7900 XTX 24GB, 64GB DDR5, 2TB PCIe 4.0 SSD.",
    price: 2299,
    status: "HOT",
    imageURL: "https://images.unsplash.com/photo-1600541519463-eebe3426e6d1?w=800"
  },
  {
    id: 9,
    category: "Pure AMD Midrange",
    title: "Pulse Interceptor - RX 7800 XT",
    description: "AMD Ryzen 7 7700X, Radeon RX 7800 XT 16GB, 32GB High-Performance RAM, 1TB SSD.",
    price: 1319,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1625842268584-8f3290363326?w=800"
  },
  {
    id: 10,
    category: "Ultra Workstation AI",
    title: "Titanium Forge - Dual RTX 4090",
    description: "Threadripper PRO 7995WX, 2x RTX 4090 GPUs, 128GB ECC RAM, 8TB Enterprise NVMe.",
    price: 8299,
    status: "BEAST",
    imageURL: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
  },
  {
    id: 11,
    category: "Small Form Factor",
    title: "Phantom Capsule S - RTX 4070 Ti",
    description: "Intel i7-14700K, RTX 4070 Ti, 32GB RAM, 11L Ultra Compact Sandwich Case Engine.",
    price: 1999,
    status: "MINI",
    imageURL: "https://images.unsplash.com/photo-1587202372574-61ef9561c2b5?w=800"
  },
  {
    id: 12,
    category: "Esports Edition",
    title: "Overdrive Velocity - RTX 4070",
    description: "AMD Ryzen 7 5800X3D, RTX 4070, 32GB Low Latency RAM, Tuned for competitive FPS titles.",
    price: 1449,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800"
  },
  {
    id: 13,
    category: "Full White Theme",
    title: "Blizzard Valkyrie - Snow RTX 4080",
    description: "Intel i9 White Edition, White RTX 4080 Super, White Sleeved Cable Setups, Dynamic RGB.",
    price: 2849,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1626019310237-7708ce1dca46?w=800"
  },
  {
    id: 14,
    category: "Creator Station",
    title: "Studio Prime X - RTX 4080",
    description: "Intel i9-14900K, RTX 4080 16GB, 64GB DDR5, Optimized Studio driver architectures.",
    price: 2699,
    status: "PRO",
    imageURL: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800"
  },
  {
    id: 15,
    category: "Retro Wood Case",
    title: "North Timber Core - RTX 4070 Ti",
    description: "AMD Ryzen 7 7800X3D, RTX 4070 Ti Super, Walnut Front Accent Case Chassis Design.",
    price: 2129,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=800"
  },
  {
    id: 16,
    category: "Silent Build",
    title: "Acoustic Silence Elite - RTX 4070",
    description: "Intel i5, BeQuiet Optimized Sound Dampened Frame Panels, Noctua Fan Cooling setup.",
    price: 1399,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1562408590-e32931084e23?w=800"
  },
  {
    id: 17,
    category: "Hardcore Overclocked",
    title: "Vulcan Nitro Beast - RTX 4090",
    description: "Delidded Core i9, Factory Overclocked RTX 4090, 1200W Titanium Certified PSU Line.",
    price: 3899,
    status: "HOT",
    imageURL: "https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?w=800"
  },
  {
    id: 18,
    category: "Value Starter",
    title: "Glitch Fighter Arc - Intel A770",
    description: "Intel i5-13400F, Intel Arc A770 16GB GPU, 16GB High Speed DDR4, Value King Setup.",
    price: 749,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800"
  },
  {
    id: 19,
    category: "Ultimate AMD",
    title: "Zenith Overlord - RX 7900 XT",
    description: "AMD Ryzen 9 7900X3D, RX 7900 XT 20GB, 32GB DDR5, Premium 360mm Liquid Radiator.",
    price: 1899,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1591489320442-9f17163013d3?w=800"
  },
  {
    id: 20,
    category: "Premium Compact",
    title: "Nebula SFF Extreme - RTX 4080",
    description: "AMD Ryzen 7 7800X3D, RTX 4080 Super, ITX high-efficiency compact premium power loop.",
    price: 2499,
    status: "MINI",
    imageURL: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800"
  },
  {
    id: 21,
    category: "Pro Sim-Racing Build",
    title: "Apex Carbon Sim Station - RTX 4090",
    description: "Intel i9 Monster setup multi-port display output profiles wired for triple-4K screen setups.",
    price: 3779,
    status: "SPEC",
    imageURL: "https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?w=800"
  },
  {
    id: 22,
    category: "Cyberpunk Vibe",
    title: "Neon Outlaw Core - RTX 4070 Ti",
    description: "AMD Ryzen 7, Modified Cyberpunk Bright Yellow Design Shell with Custom UV Graphics.",
    price: 2199,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1548345680-f5475ea5df84?w=800"
  },
  {
    id: 23,
    category: "Budget Upgrade Engine",
    title: "Stratum Horizon v2 - RTX 4060",
    description: "Intel i5-12400F, RTX 4060 GPU, 16GB Memory Base, Perfect baseline upgrade workstation.",
    price: 699,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=800"
  },
  {
    id: 24,
    category: "Liquid Cooled Value",
    title: "Frost Vanguard Plus - RTX 4070",
    description: "Intel i7, Dual-fan AIO loop engine keeping operation temperatures frosty.",
    price: 1499,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?w=800"
  },
  {
    id: 25,
    category: "Infinite Glass Loop",
    title: "Specter Prism 9 - RTX 4080 Super",
    description: "AMD Ryzen 9 X3D, 3-sided clear mirror display finish layout matching bright setups.",
    price: 2949,
    status: "HOT",
    imageURL: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800"
  },
  {
    id: 26,
    category: "Stealth No-RGB Engine",
    title: "Obsidian Void Core - RTX 4070 Ti",
    description: "Completely Blackout Metal Build, No LED elements, Absolute top performance layout.",
    price: 1849,
    status: "STEALTH",
    imageURL: "https://images.unsplash.com/photo-1587202372770-a3e426bf472b?w=800"
  },
  {
    id: 27,
    category: "Work & Play Fusion",
    title: "Omni Station Hybrid - RTX 4080",
    description: "Intel i9, 64GB DDR5 Memory, High capacity multi-drive system managing massive workloads.",
    price: 2789,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1598550476439-6847785fce6e?w=800"
  },
  {
    id: 28,
    category: "God Tier Custom",
    title: "Asgard Legacy Ultimate - RTX 4090",
    description: "Limited Edition Handcrafted Distro-Plate Chassis, AMD Ryzen 9 7950X3D, Top tier luxury specs.",
    price: 4999,
    status: "ELITE",
    imageURL: "https://images.unsplash.com/photo-1587301471361-c632bc375890?w=800"
  }
]

const filteredProducts = computed(() => {
  if (!searchQuery.value?.trim()) {
    return gamingPCs
  }
  const query = searchQuery.value.toLowerCase().trim()
  return gamingPCs.filter(item =>
    item.title.toLowerCase().includes(query) ||
    item.category.toLowerCase().includes(query) ||
    item.description.toLowerCase().includes(query)
  )
})

const handleBuy = (product) => {
  const added = addToCart(product)
  addNotification(`${added ? 'Added to cart' : 'Already in cart'}: ${product.title}`, 'success')
}

const handleFavorite = (product) => {
  const added = addToFavorites(product)
  addNotification(`${added ? 'Added to favorites' : 'Already in favorites'}: ${product.title}`, 'info')
}
</script>

<style scoped>
.bg-dark {
  background: linear-gradient(to bottom, #1e293b, #334155, #1e293b);
}
</style>