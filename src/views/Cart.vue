<template>
  <div :class="['min-h-screen px-4 md:px-8 lg:px-20 py-12 transition-colors duration-300', isDarkMode ? 'bg-slate-950' : 'bg-slate-50']">
    <div class="max-w-6xl mx-auto">
      <h1 :class="['text-3xl md:text-4xl font-black mb-8', isDarkMode ? 'text-white' : 'text-slate-900']">Shopping Cart</h1>
      
      <div v-if="cartItems.length === 0" :class="['text-center py-20', isDarkMode ? 'text-slate-400' : 'text-slate-600']">
        <p class="text-xl">Your cart is empty. Add some products!</p>
        <router-link to="/home" :class="['inline-block mt-4 px-6 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500 transition']">Browse Products</router-link>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-2 space-y-4">
          <div v-for="item in cartItems" :key="item.id" :class="[
            'flex items-center gap-4 p-4 rounded-2xl border',
            isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'
          ]">
            <img :src="item.imageURL || item.image" :alt="item.title || item.name" class="w-20 h-20 object-cover rounded-xl" />
            <div class="flex-1">
              <h3 :class="['font-bold', isDarkMode ? 'text-white' : 'text-slate-900']">{{ item.title || item.name }}</h3>
              <p :class="['text-sm', isDarkMode ? 'text-slate-400' : 'text-slate-500']">{{ item.category }}</p>
              <p :class="['text-lg font-black', isDarkMode ? 'text-red-400' : 'text-red-600']">${{ item.price?.toLocaleString() || item.promoPrice?.toLocaleString() }}</p>
            </div>
            <button @click="removeFromCart(item.id)" :class="['px-3 py-1 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition']">Remove</button>
          </div>
        </div>
        
        <div :class="['p-6 rounded-2xl border h-fit', isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200']">
          <h2 :class="['text-xl font-bold mb-4', isDarkMode ? 'text-white' : 'text-slate-900']">Order Summary</h2>
          <p :class="['text-2xl font-black', isDarkMode ? 'text-red-400' : 'text-red-600']">Total: ${{ cartTotal.toLocaleString() }}</p>
          <button :class="['mt-4 w-full py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500 transition']">Checkout</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useDarkMode } from '../composables/useDarkMode'
import { useCart } from '../composables/useCart'

const { isDarkMode } = useDarkMode()
const { cartItems } = useCart()

const cartTotal = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + (item.price || item.promoPrice), 0)
})

const removeFromCart = (id) => {
  const index = cartItems.value.findIndex(item => item.id === id)
  if (index > -1) {
    cartItems.value.splice(index, 1)
    localStorage.setItem('cart', JSON.stringify(cartItems.value))
  }
}
</script>