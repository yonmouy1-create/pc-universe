<template>
  <div v-if="route.path.startsWith('/home')" class="w-full relative">
    
    <div class="w-full">
    </div>

    <div class="fixed bottom-6 right-6 z-50 flex flex-col gap-4 items-center pointer-events-auto">
      
      <div class="relative group cursor-pointer">
        <router-link :to="{ name: 'cart' }">
          <button
          :class="isDarkMode ? 'bg-gray-500 text-white hover:bg-slate-900' : 'bg-blue-500 text-white hover:bg-blue-600'"
          class="w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 transform hover:-translate-y-1 active:scale-95 border border-transparent"
          aria-label="Shopping Cart"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
          </svg>
        </button>
        </router-link>
        
      </div>

      <button
        @click="scrollToTop"
        :class="isDarkMode ? 'bg-gray-500 text-white hover:bg-slate-900' : 'bg-blue-500 text-white hover:bg-blue-600'"
        class="w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 transform hover:-translate-y-1 active:scale-95 border border-transparent"
        aria-label="Scroll to top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-5 h-5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
        </svg>
      </button>

    </div>

  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { useDarkMode } from '../composables/useDarkMode'

// 🌟 ជំហានសំខាន់បំផុត៖ បង្កើត Variable ចាប់យក Route បច្ចុប្បន្ន ដើម្បីឱ្យ v-if ស្គាល់
const route = useRoute()

// ចាប់យក state របស់ Dark Mode (លុប defineProps ចេញដើម្បីកុំឱ្យជាន់គ្នា)
const { isDarkMode } = useDarkMode()

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}
</script>