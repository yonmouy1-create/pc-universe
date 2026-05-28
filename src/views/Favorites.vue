<template>
  <div :class="['min-h-screen px-4 md:px-8 lg:px-20 py-12 transition-colors duration-300', isDarkMode ? 'bg-slate-950' : 'bg-slate-50']">
    <div class="max-w-6xl mx-auto">
      <h1 :class="['text-3xl md:text-4xl font-black mb-8', isDarkMode ? 'text-white' : 'text-slate-900']">My Favorites</h1>
      
      <div v-if="favoriteItems.length === 0" :class="['text-center py-20', isDarkMode ? 'text-slate-400' : 'text-slate-600']">
        <p class="text-xl">No favorites yet. Add some products to your favorites!</p>
        <router-link to="/home" :class="['inline-block mt-4 px-6 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500 transition']">Browse Products</router-link>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div v-for="item in favoriteItems" :key="item.id" :class="[
          'group rounded-2xl overflow-hidden border transition-all duration-300',
          isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'
        ]">
          <div :class="['relative h-[200px] flex items-center justify-center', isDarkMode ? 'bg-slate-900/40' : 'bg-slate-100']">
            <img :src="item.imageURL || item.image" :alt="item.title || item.name" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          </div>
          <div class="p-4">
            <p :class="['text-xs font-semibold mb-1', isDarkMode ? 'text-sky-400' : 'text-blue-600']">{{ item.category }}</p>
            <h3 :class="['font-bold line-clamp-2', isDarkMode ? 'text-white' : 'text-slate-900']">{{ item.title || item.name }}</h3>
            <p :class="['text-lg font-black mt-2', isDarkMode ? 'text-red-400' : 'text-red-600']">${{ (item.price || item.promoPrice).toLocaleString() }}</p>
            <button @click="removeFromFavorites(item.id)" :class="['mt-3 w-full py-2 rounded-lg bg-red-100 text-red-600 font-medium hover:bg-red-200 transition']">Remove</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useDarkMode } from '../composables/useDarkMode'
import { useCart } from '../composables/useCart'

const { isDarkMode } = useDarkMode()
const { favoriteItems } = useCart()

const removeFromFavorites = (id) => {
  const index = favoriteItems.value.findIndex(item => item.id === id)
  if (index > -1) {
    favoriteItems.value.splice(index, 1)
    localStorage.setItem('favorites', JSON.stringify(favoriteItems.value))
  }
}
</script>