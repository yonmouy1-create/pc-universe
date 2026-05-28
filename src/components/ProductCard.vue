<template>
  <section :class="[
    'w-full px-4 md:px-8 lg:px-20 py-20 transition-colors duration-300',
    isDarkMode ? 'bg-dark' : 'bg-slate-50'
  ]">

    <div class="flex items-center justify-between mb-10">
      <div>
        <h1 :class="[
          'text-3xl md:text-4xl font-black tracking-tight',
          isDarkMode ? 'text-white' : 'text-slate-900'
        ]">
          Trending Products
        </h1>

        <p :class="[
          'mt-2',
          isDarkMode ? 'text-slate-300' : 'text-slate-500'
        ]">
          Premium computer components and gaming accessories
        </p>
      </div>

      <button
        class="hidden md:flex px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition">
        View All
      </button>
    </div>

    <!-- Search Result Info -->
    <p v-if="searchQuery" class="mb-6 text-sm font-medium" 
       :class="isDarkMode ? 'text-sky-400' : 'text-blue-600'">
      {{ filteredProducts.length }} result{{ filteredProducts.length !== 1 ? 's' : '' }} for "{{ searchQuery }}"
    </p>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

      <div v-for="item in filteredProducts" :key="item.id" :class="[
        'group rounded-3xl overflow-hidden border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl',
        isDarkMode
          ? 'bg-dark border-slate-700/60 hover:border-sky-400/50 hover:shadow-black/50'
          : 'bg-white border-slate-200 hover:border-blue-400'
      ]">

        <div :class="[
          'relative overflow-hidden h-[260px] flex items-center justify-center',
          isDarkMode ? 'bg-slate-900/40' : 'bg-slate-100'
        ]">
          <img :src="item.imageURL" :alt="item.title"
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

          <div class="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            NEW
          </div>

          <div
            class="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
            <button
              class="px-5 py-2 rounded-xl bg-white text-slate-900 font-bold hover:bg-blue-600 hover:text-white transition">
              Quick View
            </button>
          </div>
        </div>

        <div class="p-5">

          <p :class="['text-sm font-semibold mb-2', isDarkMode ? 'text-sky-400' : 'text-blue-600']">
            {{ item.category }}
          </p>

          <h2 :class="[
            'text-lg font-bold line-clamp-2 min-h-[56px]',
            isDarkMode ? 'text-white' : 'text-slate-900'
          ]">
            {{ item.title }}
          </h2>

          <p :class="[
            'text-sm mt-2 line-clamp-2 min-h-[42px]',
            isDarkMode ? 'text-slate-300/90' : 'text-slate-500'
          ]">
            {{ item.description }}
          </p>

          <div class="flex items-center justify-between mt-5">
            <div>
              <p :class="['text-2xl font-black', isDarkMode ? 'text-red-400' : 'text-red-600']">
                ${{ item.price.toLocaleString() }}
              </p>
            </div>

            <div class="flex items-center gap-2">
               <button @click="handleFavorite(item)"
                 :class="[
                   'w-10 h-10 rounded-xl border flex items-center justify-center transition',
                   isDarkMode
                     ? 'border-slate-700 text-slate-300 hover:border-red-400 hover:text-red-400 hover:bg-slate-800/40'
                     : 'border-slate-200 text-slate-500 hover:border-red-400 hover:text-red-500'
                 ]" title="Add to Favorite">
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                   stroke="currentColor" class="w-5 h-5">
                   <path stroke-linecap="round" stroke-linejoin="round"
                     d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                 </svg>
               </button>

               <button @click="handleBuy(item)"
                 class="px-4 py-2 h-10 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition">
                 Buy Now
               </button>
             </div>
          </div>
        </div>
      </div>
    </div>

    <!-- No Results Message -->
    <div v-if="searchQuery && filteredProducts.length === 0" 
         class="text-center py-16">
      <p class="text-xl font-medium" :class="isDarkMode ? 'text-slate-400' : 'text-slate-600'">
        No products found for "{{ searchQuery }}"
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useDarkMode } from '../composables/useDarkMode'
import { useProductSearch } from '../composables/useProductSearch'
import { useCart } from '../composables/useCart'
import { useNotification } from '../composables/useNotification'

const { searchQuery } = useProductSearch()
const { isDarkMode } = useDarkMode()
const { addToCart, addToFavorites } = useCart()
const { addNotification } = useNotification()

const handleBuy = (product) => {
  const added = addToCart(product)
  addNotification(`${added ? 'Added to cart' : 'Already in cart'}: ${product.title}`, 'success')
}

const handleFavorite = (product) => {
  const added = addToFavorites(product)
  addNotification(`${added ? 'Added to favorites' : 'Already in favorites'}: ${product.title}`, 'info')
}

const products = [
  {
    id: 1,
    category: "Gaming PC",
    title: "RTX 4090 Gaming Desktop",
    description: "High-end gaming PC with RTX 4090 and Intel i9 processor.",
    price: 3299,
    imageURL: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800"
  },
  {
    id: 2,
    category: "Monitor",
    title: "27 Inch 240Hz Gaming Monitor",
    description: "Ultra-fast refresh rate with crystal clear QHD display.",
    price: 499,
    imageURL: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800"
  },
  {
    id: 3,
    category: "Keyboard",
    title: "RGB Mechanical Keyboard",
    description: "Premium mechanical switches with customizable RGB lighting.",
    price: 129,
    imageURL: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800"
  },
  {
    id: 4,
    category: "Mouse",
    title: "Wireless Gaming Mouse",
    description: "Ultra lightweight gaming mouse with low latency sensor.",
    price: 89,
    imageURL: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800"
  },
  {
    id: 5,
    category: "Laptop",
    title: "Gaming Laptop RTX Series",
    description: "Portable gaming performance with RTX graphics.",
    price: 1899,
    imageURL: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800"
  },
  {
    id: 6,
    category: "Headset",
    title: "Surround Sound Gaming Headset",
    description: "Crystal clear microphone and immersive surround sound.",
    price: 149,
    imageURL: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800"
  },
  {
    id: 7,
    category: "GPU",
    title: "RTX 4080 Graphics Card",
    description: "Next-gen GPU performance for gaming and creators.",
    price: 1399,
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800"
  },
  {
    id: 8,
    category: "CPU",
    title: "Intel Core i9 Processor",
    description: "Extreme gaming and productivity performance.",
    price: 699,
    imageURL: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
  }
]

// Computed filtered products (THIS WAS MISSING)
const filteredProducts = computed(() => {
  if (!searchQuery.value?.trim()) {
    return products
  }

  const query = searchQuery.value.toLowerCase().trim()

  return products.filter(item =>
    item.title.toLowerCase().includes(query) ||
    item.category.toLowerCase().includes(query) ||
    item.description.toLowerCase().includes(query)
  )
})
</script>

<style scoped>
/* រួមបញ្ចូល Style ពណ៌ខៀវប្រផេះក្រម៉ៅ (Slate) របស់អ្នក ដើម្បីឱ្យសមាសភាគ Trending Products ស៊ីគ្នាជាមួយ Slider ខាងលើ */
.bg-dark {
  background: linear-gradient(to bottom, #1e293b, #334155, #1e293b);
  /* ពណ៌ Slate 800 ទៅ 700 */
}
</style>