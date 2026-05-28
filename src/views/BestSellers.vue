<template>
  <div 
    :class="[
      'px-4 md:px-8 lg:px-16 py-8 min-h-screen transition-colors duration-300',
      isDarkMode ? 'bg-slate-950' : 'bg-slate-50'
    ]"
  >
    
    <div class="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-3">
      <div>
        <h1 
          :class="[
            'text-2xl md:text-3xl font-black tracking-tight uppercase transition-colors',
            isDarkMode ? 'text-white' : 'text-slate-900'
          ]"
        >
          Best Sellers Products
        </h1>
<p class="text-sm mt-1 transition-colors"
           :class="isDarkMode ? 'text-slate-400' : 'text-slate-500'"
         >
           Our most popular and highly-rated products of the season. Updated daily.
         </p>
       </div>
     </div>

     <!-- Search Result Info -->
     <p v-if="searchQuery" class="mb-6 text-sm font-medium" :class="isDarkMode ? 'text-sky-400' : 'text-blue-600'">
       <!-- {{ filteredProducts.length }} result{{ filteredProducts.length !== 1 ? 's' : '' }} for "{{ searchQuery }}" -->
     </p>

     <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
       
       <div 
         v-for="product in filteredProducts" :key="product.id"
        :class="[
          'group border-2 rounded-[24px] p-4 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:-translate-y-1',
          isDarkMode 
            ? 'bg-slate-900 border-slate-800/80 hover:border-blue-500/50 hover:shadow-black/40' 
            : 'bg-white border-blue-100 hover:border-blue-300'
        ]"
      >
        
        <div 
          :class="[
            'relative w-full aspect-square rounded-xl overflow-hidden mb-3 flex items-center justify-center p-4 transition-colors',
            isDarkMode ? 'bg-slate-950' : 'bg-slate-50'
          ]"
        >
          <img 
            :src="product.image" 
            :alt="product.name"
            class="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
          />

          <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 rounded-xl">
            <button 
              @click="handleQuickView(product)"
              class="bg-white text-[#002b5e] px-5 py-2 rounded-xl font-bold text-[14px] shadow-lg hover:bg-slate-50 transition-all duration-200 active:scale-95 tracking-wide"
            >
              Quick View
            </button>
          </div>

          <span class="absolute top-2.5 left-2.5 bg-gradient-to-r from-orange-400 to-red-500 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md z-10">
            Best Seller
          </span>
        </div>

        <div class="flex-1 flex flex-col justify-between z-10">
          <div>
            <span 
              :class="[
                'text-[10px] font-bold uppercase tracking-wider transition-colors',
                isDarkMode ? 'text-slate-500' : 'text-slate-400'
              ]"
            >
              {{ product.category }}
            </span>
            <h3 
              :class="[
                'text-sm font-bold line-clamp-2 mt-0.5 group-hover:text-blue-500 transition-colors duration-200',
                isDarkMode ? 'text-slate-200' : 'text-slate-800'
              ]"
            >
              {{ product.name }}
            </h3>
          </div>

          <div 
            :class="[
              'flex items-center justify-between mt-4 pt-3 border-t gap-1 transition-colors',
              isDarkMode ? 'border-slate-800' : 'border-slate-100'
            ]"
          >
            
            <p class="text-xl font-black text-[#e3000f] tracking-tight whitespace-nowrap">
              ${{ product.price }}
            </p>

            <div class="flex items-center gap-1.5 flex-shrink-0">
              
              <button @click="handleFavorite(product)"
                :class="[
                  'w-9 h-9 rounded-[10px] border flex items-center justify-center transition-all hover:bg-red-50 hover:text-red-500 hover:border-red-200 active:scale-95 shadow-sm',
                  isDarkMode 
                    ? 'border-slate-700 bg-slate-800 text-slate-400' 
                    : 'border-slate-200 bg-white text-slate-500'
                ]"
                title="Add to Wishlist"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor" class="w-[18px] h-[18px]">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
              </button>

              <button @click="handleBuy(product)"
                class="px-3.5 h-9 rounded-[10px] bg-[#1a65ff] text-white font-black text-xs tracking-wide whitespace-nowrap transition-all hover:bg-blue-700 active:scale-95 shadow-md shadow-blue-500/10"
              >
                Buy Now
              </button>
              
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>

  <!-- No Results Message -->
  <div v-if="searchQuery && filteredProducts.length === 0" class="text-center py-16">
    <p class="text-xl font-medium" :class="isDarkMode ? 'text-slate-400' : 'text-slate-600'">No products found for "{{ searchQuery }}"</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useDarkMode } from '../composables/useDarkMode'
import { useCart } from '../composables/useCart'
import { useNotification } from '../composables/useNotification'
import { useProductSearch } from '../composables/useProductSearch'

const { isDarkMode } = useDarkMode()
const { addToCart, addToFavorites } = useCart()
const { addNotification } = useNotification()
const { searchQuery } = useProductSearch()

const handleBuy = (product) => {
  const added = addToCart(product)
  addNotification(`${added ? 'Added to cart' : 'Already in cart'}: ${product.name}`, 'success')
}

const handleFavorite = (product) => {
  const added = addToFavorites(product)
  addNotification(`${added ? 'Added to favorites' : 'Already in favorites'}: ${product.name}`, 'info')
}

const bestSellers = ref([
   { id: 1, category: "Laptops", price: 1899, name: "Apple MacBook Pro M3 Max 16-inch", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80" },
   { id: 2, category: "Gaming", price: 499, name: "Sony PlayStation 5 Console", image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=400&q=80" },
   { id: 3, category: "Audio", price: 348, name: "Sony WH-1000XM5 Wireless Headphones", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c247dcb?auto=format&fit=crop&w=400&q=80" },
   { id: 4, category: "Components", price: 1599, name: "NVIDIA GeForce RTX 4090 GPU", image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=400&q=80" },
   { id: 5, category: "Smartphones", price: 999, name: "iPhone 15 Pro 256GB Titanium", image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=400&q=80" },
   { id: 6, category: "Components", price: 599, name: "Intel Core i9-14900K Processor", image: "https://images.unsplash.com/photo-1591799264318-7e698ddb7c1d?auto=format&fit=crop&w=400&q=80" },
   { id: 7, category: "Cameras", price: 2199, name: "Sony Alpha a7 IV Mirrorless Camera", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400&q=80" },
   { id: 8, category: "Monitors", price: 899, name: "Samsung Odyssey OLED G8 Monitor", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=400&q=80" },
   { id: 9, category: "Audio", price: 249, name: "Apple AirPods Pro (2nd Gen)", image: "https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?auto=format&fit=crop&w=400&q=80" },
   { id: 10, category: "Gaming", price: 449, name: "Nintendo Switch (OLED Model)", image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=400&q=80" },
   { id: 11, category: "Storage", price: 179, name: "Samsung 990 Pro 2TB NVMe SSD", image: "https://images.unsplash.com/photo-1597872200319-3827e7afb722?auto=format&fit=crop&w=400&q=80" },
   { id: 12, category: "Gaming", price: 179, name: "Xbox Elite Series 2 Controller", image: "https://images.unsplash.com/photo-1605902711622-cfb43c4437b5?auto=format&fit=crop&w=400&q=80" },
   { id: 13, category: "Laptops", price: 1299, name: "ASUS ROG Zephyrus G14 Laptop", image: "https://images.unsplash.com/photo-1592478411313-9751994308d7?auto=format&fit=crop&w=400&q=80" },
   { id: 14, category: "Desktops", price: 3499, name: "Alienware Aurora R16 Custom Liquid Cooled PC", image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=400&q=80" },
   { id: 15, category: "Accessories", price: 149, name: "Logitech G Pro X Wireless Mouse", image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=400&q=80" },
   { id: 16, category: "Drones", price: 759, name: "DJI Mini 3 Pro Drone & RC", image: "https://images.unsplash.com/photo-1524143897461-8b20bd4d88e0?auto=format&fit=crop&w=400&q=80" },
   { id: 17, category: "Smartphones", price: 799, name: "Google Pixel 8 Pro 128GB", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=400&q=80" },
   { id: 18, category: "Laptops", price: 1199, name: "Dell XPS 13 Evo Laptop", image: "https://images.unsplash.com/photo-1593640495253-23196b27a05f?auto=format&fit=crop&w=400&q=80" },
   { id: 19, category: "Audio", price: 299, name: "Bose QuietComfort Headphones", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80" },
   { id: 20, category: "Components", price: 349, name: "Corsair RM1000x Power Supply", image: "https://images.unsplash.com/photo-1602837385569-08ac19ec83af?auto=format&fit=crop&w=400&q=80" }
])

const filteredProducts = computed(() => {
  if (!searchQuery.value?.trim()) {
    return bestSellers.value
  }
  const query = searchQuery.value.toLowerCase().trim()
  return bestSellers.value.filter(item =>
    item.name.toLowerCase().includes(query) ||
    item.category.toLowerCase().includes(query)
  )
})
</script>