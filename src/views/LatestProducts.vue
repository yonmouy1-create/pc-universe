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
          Latest Products
        </h1>

<p 
           :class="[
             'mt-2',
             isDarkMode ? 'text-slate-300' : 'text-slate-500'
           ]"
         >
           Just arrived: Discover our newest arrivals, next-gen hardware, and fresh accessories
         </p>
       </div>
     </div>

     <!-- Search Result Info -->
     <p v-if="searchQuery" class="mb-6 text-sm font-medium" :class="isDarkMode ? 'text-sky-400' : 'text-blue-600'">
       <!-- {{ filteredProducts.length }} result{{ filteredProducts.length !== 1 ? 's' : '' }} for "{{ searchQuery }}" -->
     </p>

     <!-- Product Grid -->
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

        <!-- Card Image Container -->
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

          <!-- New Status Badge -->
          <div class="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            {{ item.status || 'NEW' }}
          </div>

          <!-- Hover Quick View Overlays -->
          <div class="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
            <button class="px-5 py-2 rounded-xl bg-white text-slate-900 font-bold hover:bg-blue-600 hover:text-white transition">
              Quick View
            </button>
          </div>
        </div>

        <!-- Card Body -->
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

          <!-- Pricing & Interaction Row -->
          <div class="flex items-center justify-between mt-5">
            <div>
              <p :class="['text-2xl font-black', isDarkMode ? 'text-red-400' : 'text-red-600']">
                ${{ item.price.toLocaleString() }}
              </p>
            </div>

            <div class="flex items-center gap-2">
              
<!-- Wishlist/Favorite Action -->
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

               <!-- Main CTA -->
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
import { computed } from 'vue'
import { useDarkMode } from '../composables/useDarkMode'
import { useCart } from '../composables/useCart'
import { useNotification } from '../composables/useNotification'
import { useProductSearch } from '../composables/useProductSearch'

const { isDarkMode } = useDarkMode()
const { addToCart, addToFavorites } = useCart()
const { addNotification } = useNotification()
const { searchQuery } = useProductSearch()

const filteredProducts = computed(() => {
  if (!searchQuery.value?.trim()) {
    return latestProducts
  }
  const query = searchQuery.value.toLowerCase().trim()
  return latestProducts.filter(item =>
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

const latestProducts = [
  {
    id: 1,
    category: "Gaming PC",
    title: "RTX 4090 Gaming Desktop",
    description: "High-end gaming PC with RTX 4090 and Intel i9 processor.",
    price: 3299,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800"
  },
  {
    id: 2,
    category: "Monitor",
    title: "27 Inch 240Hz Gaming Monitor",
    description: "Ultra-fast refresh rate with crystal clear QHD display.",
    price: 499,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800"
  },
  {
    id: 3,
    category: "Keyboard",
    title: "RGB Mechanical Keyboard",
    description: "Premium mechanical switches with customizable RGB lighting.",
    price: 129,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800"
  },
  {
    id: 4,
    category: "Mouse",
    title: "Wireless Gaming Mouse",
    description: "Ultra lightweight gaming mouse with low latency sensor.",
    price: 89,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800"
  },
  {
    id: 5,
    category: "Laptop",
    title: "Gaming Laptop RTX Series",
    description: "Portable gaming performance with RTX graphics.",
    price: 1899,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800"
  },
  {
    id: 6,
    category: "Headset",
    title: "Surround Sound Gaming Headset",
    description: "Crystal clear microphone and immersive surround sound.",
    price: 149,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800"
  },
  {
    id: 7,
    category: "GPU",
    title: "RTX 4080 Graphics Card",
    description: "Next-gen GPU performance for gaming and creators.",
    price: 1399,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800"
  },
  {
    id: 8,
    category: "CPU",
    title: "Intel Core i9 Processor",
    description: "Extreme gaming and productivity performance.",
    price: 699,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
  },
  {
    id: 9,
    category: "Storage",
    title: "4TB NVMe PCIe 5.0 SSD",
    description: "Next-gen Gen5 storage speeds up to 14,000 MB/s reads.",
    price: 349,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800"
  },
  {
    id: 10,
    category: "RAM",
    title: "64GB DDR5 6400MHz RGB Kit",
    description: "Ultra-low latency dual channel enthusiast desktop memory.",
    price: 249,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?w=800"
  },
  {
    id: 11,
    category: "Cooling",
    title: "420mm Liquid AIO CPU Cooler",
    description: "Massive radiator footprint equipped with smart digital display cap.",
    price: 219,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1626019310237-7708ce1dca46?w=800"
  },
  {
    id: 12,
    category: "Power Supply",
    title: "1200W ATX 3.1 PCIe 5.0 PSU",
    description: "80 Plus Platinum certified modular unit for heavy multi-GPU arrays.",
    price: 279,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1591489320442-9f17163013d3?w=800"
  },
  {
    id: 13,
    category: "Case",
    title: "Panoramic Glass Dual-Chamber Tower",
    description: "Seamless front-side glass view optimized for clean hidden cabling setups.",
    price: 189,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=800"
  },
  {
    id: 14,
    category: "Chair",
    title: "Ergonomic Mesh Gaming Throne",
    description: "Advanced lumbar system with breathable knit styling and memory padding.",
    price: 349,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1598550476439-6847785fce6e?w=800"
  },
  {
    id: 15,
    category: "Microphone",
    title: "XLR Condenser Broadcast Microphone",
    description: "Studio grade voice capsule designed cleanly for creators and stream channels.",
    price: 199,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800"
  },
  {
    id: 16,
    category: "Webcam",
    title: "4K 60FPS AI Tracking Webcam",
    description: "Instant autofocus frame mapping tailored smoothly for high tier recording.",
    price: 169,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1600541519463-eebe3426e6d1?w=800"
  },
  {
    id: 17,
    category: "Controller",
    title: "Pro Wireless Gamepad Pro",
    description: "Hall-effect directional sticks with swappable paddles and hair triggers.",
    price: 149,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1600080972464-8e5f35802117?w=800"
  },
  {
    id: 18,
    category: "Desk",
    title: "Smart Motorized Ergonomic Desk",
    description: "Dual motor lifter with custom presets and touch interface panel.",
    price: 449,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=800"
  },
  {
    id: 19,
    category: "Speakers",
    title: "Studio Monitor Desktop Speakers",
    description: "Crisp acoustic resolution tuning paired with deep bluetooth subs.",
    price: 299,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800"
  },
  {
    id: 20,
    category: "Router",
    title: "Wi-Fi 7 Quad-Band Gaming Router",
    description: "Unprecedented bandwidth arrays ensuring zero packet wireless frames.",
    price: 399,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1631553127988-30113c54fb3e?w=800"
  },
  {
    id: 21,
    category: "VR Gear",
    title: "Lightweight Standalone VR Headset",
    description: "Micro-OLED high density panels offering stunning visual depth views.",
    price: 649,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800"
  },
  {
    id: 22,
    category: "Capture Card",
    title: "PCIe 4K 144Hz Passthrough Capture",
    description: "Zero delay internal board captures smooth lossless gaming sessions.",
    price: 229,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?w=800"
  },
  {
    id: 23,
    category: "Mousepad",
    title: "Cordura Splash-Proof Desk Mat",
    description: "Military-grade fabric surface keeping sensory input tracking flawless.",
    price: 39,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1589242180665-27a3c3f87057?w=800"
  },
  {
    id: 24,
    category: "Lighting",
    title: "Smart Hexagon Smart Wall Panels",
    description: "Dynamic layout blocks that illuminate setups with audio spectrum synchronization.",
    price: 119,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1563089145-599997674d42?w=800"
  },
  {
    id: 25,
    category: "Earbuds",
    title: "Low-Latency ANC Wireless Buds",
    description: "Includes dedicated 2.4Ghz Type-C wireless adapter for ultra-low latency.",
    price: 159,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800"
  },
  {
    id: 26,
    category: "Motherboard",
    title: "X670E High-End Gaming Board",
    description: "Robust power layout optimized safely for high-tier component overclocking.",
    price: 369,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=800"
  },
  {
    id: 27,
    category: "Fan Pack",
    title: "Daisy-Chain 120mm Magnetic Fans",
    description: "Modular interlinked fans reducing messy cabling frameworks layout loops.",
    price: 89,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1562408590-e32931084e23?w=800"
  },
  {
    id: 28,
    category: "Storage",
    title: "External 2TB Rugged NVMe SSD",
    description: "Shock-resistant aluminum enclosure giving swift file transfers on the move.",
    price: 179,
    status: "NEW",
    imageURL: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
  }
]
</script>

<style scoped>
.bg-dark {
  background: linear-gradient(to bottom, #1e293b, #334155, #1e293b);
}
</style>