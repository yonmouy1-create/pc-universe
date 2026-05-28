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
          Exclusive Promotions
        </h1>

        <p 
          :class="[
            'mt-2',
            isDarkMode ? 'text-slate-300' : 'text-slate-500'
          ]"
        >
          Limited-time deals on hardware, peripherals, and elite upgrades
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

          <div class="absolute top-4 left-4 bg-red-600 text-white text-xs font-black px-3 py-1 rounded-full shadow-lg">
            SAVE {{ item.discount }}%
          </div>

          <div class="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
            <button class="px-5 py-2 rounded-xl bg-white text-slate-900 font-bold hover:bg-blue-600 hover:text-white transition">
              View Deal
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
              <p class="text-xs text-slate-400 line-through">
                ${{ item.originalPrice.toLocaleString() }}
              </p>
              <p :class="['text-2xl font-black mt-0.5', isDarkMode ? 'text-red-400' : 'text-red-600']">
                ${{ item.promoPrice.toLocaleString() }}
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
                Claim Deal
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

const promotions = [
  {
    id: 1,
    category: "Gaming PC",
    title: "RTX 4090 Ultimate Gaming Desktop",
    description: "High-end liquid cooled gaming PC with RTX 4090 and Intel i9 processor.",
    originalPrice: 3500,
    promoPrice: 3149,
    discount: 10,
    imageURL: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800"
  },
  {
    id: 2,
    category: "Monitor",
    title: "27-Inch 240Hz QHD Gaming Monitor",
    description: "Ultra-fast refresh rate with crystal clear lightning fast panel tech.",
    originalPrice: 599,
    promoPrice: 449,
    discount: 25,
    imageURL: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800"
  },
  {
    id: 3,
    category: "Keyboard",
    title: "RGB Mechanical Keyboard - Linear Switches",
    description: "Premium mechanical switches with completely customizable per-key RGB.",
    originalPrice: 160,
    promoPrice: 112,
    discount: 30,
    imageURL: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800"
  },
  {
    id: 4,
    category: "Mouse",
    title: "Pro Wireless Gaming Mouse 26K DPI",
    description: "Ultra lightweight ergonomic design with a zero-latency optical sensor.",
    originalPrice: 120,
    promoPrice: 84,
    discount: 30,
    imageURL: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800"
  },
  {
    id: 5,
    category: "Laptop",
    title: "RTX 4070 Gaming Laptop Pro",
    description: "Portable powerhouse with 165Hz QHD panel and 1TB NVMe Gen4 SSD.",
    originalPrice: 1999,
    promoPrice: 1699,
    discount: 15,
    imageURL: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800"
  },
  {
    id: 6,
    category: "Headset",
    title: "Spatial Audio Wireless Gaming Headset",
    description: "Immersive 7.1 wireless surround sound with detachable broadcast mic.",
    originalPrice: 199,
    promoPrice: 139,
    discount: 30,
    imageURL: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800"
  },
  {
    id: 7,
    category: "GPU",
    title: "RTX 4080 Super OC Edition Graphics Card",
    description: "Next-gen GPU performance tailored for elite dynamic stream creators.",
    originalPrice: 1299,
    promoPrice: 1169,
    discount: 10,
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800"
  },
  {
    id: 8,
    category: "CPU",
    title: "Intel Core i9 14900K Processor",
    description: "Uncapped desktop multitasking processing powerhouse architecture.",
    originalPrice: 649,
    promoPrice: 519,
    discount: 20,
    imageURL: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
  },
  {
    id: 9,
    category: "Storage",
    title: "2TB NVMe PCIe 4.0 M.2 Solid State Drive",
    description: "Blistering transfer speeds climbing up to 7300MB/s for system speed.",
    originalPrice: 180,
    promoPrice: 135,
    discount: 25,
    imageURL: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800"
  },
  {
    id: 10,
    category: "RAM",
    title: "32GB DDR5 6000MHz RGB Desktop Memory KIT",
    description: "Optimized multi-threaded speed profile for performance setups.",
    originalPrice: 159,
    promoPrice: 127,
    discount: 20,
    imageURL: "https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?w=800"
  },
  {
    id: 11,
    category: "Cooling",
    title: "360mm AIO Liquid CPU Cooler",
    description: "Triple silent fans with customized customizable LCD radiator frame.",
    originalPrice: 210,
    promoPrice: 157,
    discount: 25,
    imageURL: "https://images.unsplash.com/photo-1626019310237-7708ce1dca46?w=800"
  },
  {
    id: 12,
    category: "Power Supply",
    title: "1000W 80+ Gold Fully Modular PSU",
    description: "High-grade Japanese caps delivering secure premium electric grids.",
    originalPrice: 189,
    promoPrice: 149,
    discount: 21,
    imageURL: "https://images.unsplash.com/photo-1591489320442-9f17163013d3?w=800"
  },
  {
    id: 13,
    category: "Case",
    title: "Panoramic Glass Mid-Tower PC Case",
    description: "Dual-chamber setup designed to house wide graphics setups cleanly.",
    originalPrice: 169,
    promoPrice: 129,
    discount: 23,
    imageURL: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=800"
  },
  {
    id: 14,
    category: "Chair",
    title: "Ergonomic Premium Fabric Gaming Chair",
    description: "Full lumbar adjustments crafted carefully to keep intense posture correct.",
    originalPrice: 399,
    promoPrice: 299,
    discount: 25,
    imageURL: "https://images.unsplash.com/photo-1598550476439-6847785fce6e?w=800"
  },
  {
    id: 15,
    category: "Microphone",
    title: "Studio-Grade USB Streaming Microphone",
    description: "Cardioid pickup pattern optimized for clean independent voice recording.",
    originalPrice: 149,
    promoPrice: 99,
    discount: 33,
    imageURL: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800"
  },
  {
    id: 16,
    category: "Webcam",
    title: "4K Ultra-HD Pro Live Streaming Camera",
    description: "Auto framing intelligence and low-light sensor optimization integration.",
    originalPrice: 199,
    promoPrice: 149,
    discount: 25,
    imageURL: "https://images.unsplash.com/photo-1600541519463-eebe3426e6d1?w=800"
  },
  {
    id: 17,
    category: "Controller",
    title: "Wireless Controller Elite Custom Edition",
    description: "Swappable thumbsticks and trigger-stop switches tailored for precision.",
    originalPrice: 179,
    promoPrice: 134,
    discount: 25,
    imageURL: "https://images.unsplash.com/photo-1600080972464-8e5f35802117?w=800"
  },
  {
    id: 18,
    category: "Desk",
    title: "Motorized L-Shaped Smart Standing Desk",
    description: "Dual motors with smooth collision-guarded height memory presets.",
    originalPrice: 499,
    promoPrice: 399,
    discount: 20,
    imageURL: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=800"
  },
  {
    id: 19,
    category: "Speakers",
    title: "Hi-Fi Desktop Bluetooth Gaming Speakers",
    description: "Dedicated deep subwoofers bringing theater mechanics to your desk.",
    originalPrice: 249,
    promoPrice: 189,
    discount: 24,
    imageURL: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800"
  },
  {
    id: 20,
    category: "Router",
    title: "Wi-Fi 7 Tri-Band Ultra Gaming Router",
    description: "Optimized extreme band throughput lanes ensuring lagless connection.",
    originalPrice: 349,
    promoPrice: 279,
    discount: 20,
    imageURL: "https://images.unsplash.com/photo-1631553127988-30113c54fb3e?w=800"
  },
  {
    id: 21,
    category: "VR Gear",
    title: "Next-Gen Standalone Virtual Reality Headset",
    description: "Immersive high resolution displays without demanding tracking sensors.",
    originalPrice: 549,
    promoPrice: 489,
    discount: 10,
    imageURL: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800"
  },
  {
    id: 22,
    category: "Capture Card",
    title: "External 4K 60FPS Game Capture Box",
    description: "Ultra-low latency pass-through stream capturing for dynamic feeds.",
    originalPrice: 179,
    promoPrice: 139,
    discount: 22,
    imageURL: "https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?w=800"
  },
  {
    id: 23,
    category: "Mousepad",
    title: "Extra Large Extended RGB Desk Mat",
    description: "Micro-textured fabric tracking optimized safely with splash proofing.",
    originalPrice: 45,
    promoPrice: 29,
    discount: 35,
    imageURL: "https://images.unsplash.com/photo-1589242180665-27a3c3f87057?w=800"
  },
  {
    id: 24,
    category: "Lighting",
    title: "Smart RGB Ambient LED Wall Panels",
    description: "Syncs audio streams into custom patterns lighting up battle stations.",
    originalPrice: 130,
    promoPrice: 91,
    discount: 30,
    imageURL: "https://images.unsplash.com/photo-1563089145-599997674d42?w=800"
  },
  {
    id: 25,
    category: "Console",
    title: "Next-Gen Pro Edition Gaming Console",
    description: "Upgraded custom computing engines giving smooth 8K native output options.",
    originalPrice: 599,
    promoPrice: 539,
    discount: 10,
    imageURL: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800"
  },
  {
    id: 26,
    category: "Earbuds",
    title: "Low-Latency True Wireless Earbuds",
    description: "Active ambient noise cancellation matching gaming audio speeds perfectly.",
    originalPrice: 129,
    promoPrice: 89,
    discount: 31,
    imageURL: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800"
  },
  {
    id: 27,
    category: "Motherboard",
    title: "Z790 Premium Wi-Fi 7 Motherboard",
    description: "Robust VRM structures ready for high level component overclocking.",
    originalPrice: 389,
    promoPrice: 311,
    discount: 20,
    imageURL: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=800"
  },
  {
    id: 28,
    category: "Fan Pack",
    title: "3x 120mm Magnetic Daisy-Chain Fans",
    description: "Clean link connections reducing cable nests throughout setups.",
    originalPrice: 99,
    promoPrice: 69,
    discount: 30,
    imageURL: "https://images.unsplash.com/photo-1562408590-e32931084e23?w=800"
  }
]

const filteredProducts = computed(() => {
  if (!searchQuery.value?.trim()) {
    return promotions
  }
  const query = searchQuery.value.toLowerCase().trim()
  return promotions.filter(item =>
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