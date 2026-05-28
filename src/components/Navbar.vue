<template>
  <div class="fixed position-sticky top-0 left-0 w-full z-50 shadow-md pb80">
    <header :class="isDarkMode ? 'bg-gray-900 border-b border-gray-800' : 'bg-blue-800'"
      class="w-full flex justify-between px-4 md:px-6 lg:px-24 items-center py-8 relative z-50 transition-colors duration-300">

      <a class="text-2xl md:text-3xl text-white font-black whitespace-nowrap" href="#">PC Universe</a>

      <ul class="hidden lg:flex items-center space-x-2">
        <slot v-for="item in menu" :key="item.name">
          <li :class="isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-blue-400'"
            class="px-6 py-2 rounded-xl transition-all duration-300 ease-in-out cursor-pointer hover:scale-105">
            <a class="text-white text-xl" :href="item.link">{{ item.name }}</a>
          </li>
        </slot>
      </ul>

      <div class="flex items-center space-x-3 md:space-x-4">

        <div class="relative flex items-center">
          <div @click="isSearchOpen = true"
            :class="isDarkMode ? 'bg-gray-800 text-gray-400 border-gray-700 hover:bg-gray-700' : 'bg-blue-600/50 text-blue-200 border-blue-400/30 hover:bg-blue-600/70'"
            class="hidden md:block relative lg:w-[200px] md:w-[200px] pl-10 pr-4 py-2 border rounded-xl cursor-pointer transition-all text-sm md:text-base select-none">
            <span>Search products...</span>
            <span class="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
          </div>

          <button @click="isSearchOpen = true"
            class="block md:hidden text-white p-2 focus:outline-none hover:opacity-80 transition-opacity">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>

        <div class="hidden lg:flex items-center space-x-2">
          <router-link to="/home/favorites" class="relative text-white hover:text-red-200 p-2 focus:outline-none transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span v-if="favoritesCount > 0" class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{{ favoritesCount }}</span>
          </router-link>

          <router-link to="/home/cart" class="relative text-white hover:text-blue-200 p-2 focus:outline-none transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 3h2l.4 2M7 13h14l-1.35 5.75a2 2 0 01-2 1.25H5a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
            <span v-if="cartCount > 0" class="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{{ cartCount }}</span>
          </router-link>

          <button @click="toggleDarkMode"
            class="text-white hover:text-yellow-200 p-2 focus:outline-none transition-colors">
            <svg v-if="!isDarkMode" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
            <svg v-else class="w-6 h-6 text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>

          <button class="text-white hover:text-blue-200 p-2 focus:outline-none transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>

          <div class="relative">
            <button @click="isProfileOpen = !isProfileOpen"
              class="relative w-9 h-9 rounded-full overflow-hidden border-2 border-white/40 hover:border-white transition-all focus:outline-none hover:scale-105 duration-200">
              <img v-if="profileImage" :src="profileImage" alt="Profile" class="w-full h-full object-cover" />
              <div v-else class="w-full h-full flex items-center justify-center bg-blue-400 text-white">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </button>

            <transition name="fade-slide">
              <div v-if="isProfileOpen"
                class="absolute right-0 mt-2 w-44 rounded-2xl shadow-xl border z-50 p-2 bg-white border-gray-200">
                <router-link to="/register" @click="isProfileOpen = false"
                  class="flex items-center space-x-3 px-3 py-2 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
                  <span class="text-blue-500">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                  </span>
                  <span>Sign Up</span>
                </router-link>

                <div class="my-1 h-px bg-gray-100"></div>

                <router-link to="/login" @click="isProfileOpen = false"
                  class="flex items-center space-x-3 px-3 py-2 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
                  <span class="text-green-500">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                  </span>
                  <span>Sign In</span>
                </router-link>
              </div>
            </transition>
          </div>
        </div>

        <button @click="isOpen = !isOpen" class="lg:hidden text-white focus:outline-none p-2 z-50">
          <svg v-if="!isOpen" class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else :class="isDarkMode ? 'text-white' : 'text-black'" class="w-7 h-7 fixed top-8 right-4 md:right-6"
            fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <transition name="fade-slide">
        <div v-if="isSearchOpen"
          :class="isDarkMode ? 'bg-gray-900 border-gray-800 text-white' : 'bg-white border-gray-200 text-black'"
          class="absolute top-0 left-0 w-full h-[20vh] shadow-xl z-50 px-6 md:px-12 lg:px-24 flex items-center justify-between border-b">
          <div class="relative flex-1 mr-6 md:mr-12">
<input v-model="searchQuery" type="text" placeholder="What are you searching for?"
               @keyup.enter="handleSearch"
               :class="isDarkMode ? 'text-white placeholder-gray-500 border-gray-700 focus:border-blue-400' : 'text-gray-800 placeholder-gray-400 border-gray-300 focus:border-blue-500'"
               class="w-full pb-2 text-xl md:text-2xl border-b focus:outline-none transition-colors bg-transparent"
               autofocus />
          </div>
<div class="flex items-center space-x-6" :class="isDarkMode ? 'text-gray-400' : 'text-gray-600'">
             <button @click="handleSearch" class="focus:outline-none hover:text-blue-500 transition-colors">
               <svg class="h-6 w-6 md:h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                   d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
               </svg>
             </button>
             <button @click="isSearchOpen = false" class="focus:outline-none hover:text-red-500 transition-colors">
               <svg class="h-6 w-6 md:h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
               </svg>
             </button>
           </div>
        </div>
      </transition>

      <transition name="slide">
        <div v-if="isOpen" :class="isDarkMode ? 'bg-gray-950 text-white' : 'bg-white text-black'"
          class="fixed inset-y-0 right-0 w-72 shadow-2xl z-40 p-6 flex flex-col lg:hidden overflow-y-auto">
          <div class="mt-16">
            <div class="flex items-center space-x-3 border-b pb-5 mb-5"
              :class="isDarkMode ? 'border-gray-800' : 'border-gray-100'">
              <div class="p-2 rounded-full"
                :class="isDarkMode ? 'bg-gray-800 text-blue-400' : 'bg-blue-100 text-blue-600'">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div class="flex flex-col">
                <span class="font-bold text-lg" :class="isDarkMode ? 'text-gray-200' : 'text-gray-800'">Your
                  Profile</span>
                <div class="flex items-center space-x-3 mt-1">
                  <router-link to="/register" @click="isOpen = false"
                    class="text-sm font-semibold text-blue-500 hover:underline">
                    Sign Up
                  </router-link>
                  <span class="text-gray-400 text-sm">|</span>
                  <router-link to="/login" @click="isOpen = false"
                    class="text-sm font-semibold text-green-500 hover:underline">
                    Sign In
                  </router-link>
                </div>
              </div>
            </div>

            <nav class="space-y-1 mb-6 border-b pb-5" :class="isDarkMode ? 'border-gray-800' : 'border-gray-100'">
              <a v-for="item in menu" :key="item.name" :href="item.link"
                :class="isDarkMode ? 'hover:bg-gray-900 text-gray-300' : 'hover:bg-gray-50 text-gray-700'"
                class="flex items-center space-x-4 px-4 py-3 rounded-xl transition-colors font-medium">
                <span class="text-blue-500">
                  <svg v-if="item.name === 'Home'" class="w-5 h-5" fill="none" stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <svg v-else-if="item.name === 'About'" class="w-5 h-5" fill="none" stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <svg v-else-if="item.name === 'Service'" class="w-5 h-5" fill="none" stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <svg v-else-if="item.name === 'Contact'" class="w-5 h-5" fill="none" stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <span>{{ item.name }}</span>
              </a>
            </nav>

            <div class="space-y-1">
              <span
                class="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Preferences</span>

              <button @click="toggleDarkMode"
                :class="isDarkMode ? 'hover:bg-gray-900 text-gray-300' : 'hover:bg-gray-50 text-gray-700'"
                class="w-full flex items-center space-x-4 px-4 py-3 rounded-xl transition-colors font-medium text-left">
                <span class="text-blue-500">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                </span>
                <span>{{ isDarkMode ? 'Light Mode' : 'Dark Mode' }}</span>
              </button>

<router-link :to="{ name: 'favorites' }"
                 :class="isDarkMode ? 'hover:bg-gray-900 text-gray-300' : 'hover:bg-gray-50 text-gray-700'"
                 class="flex items-center space-x-4 px-4 py-3 rounded-xl transition-colors font-medium">
                 <span class="text-blue-500">
                   <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                       d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                   </svg>
                 </span>
                 <span>Favorite</span>
               </router-link>
               
              <a href="/settings"
                :class="isDarkMode ? 'hover:bg-gray-900 text-gray-300' : 'hover:bg-gray-50 text-gray-700'"
                class="flex items-center space-x-4 px-4 py-3 rounded-xl transition-colors font-medium">
                <span class="text-blue-500">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <span>Setting</span>
              </a>
            </div>
          </div>
        </div>
      </transition>
    </header>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ProfileAvatar from './Profile.vue'
import { useProductSearch } from '../composables/useProductSearch'
import { useCart } from '../composables/useCart'
import { useDarkMode } from '../composables/useDarkMode'

const { searchQuery } = useProductSearch()
const { addToFavorites, favoritesCount, cartCount } = useCart()
const { isDarkMode, toggleDarkMode } = useDarkMode()

const handleSearch = () => {
  if (searchQuery.value?.trim()) {
    isSearchOpen.value = false
  }
}

const isOpen = ref(false)
const isSearchOpen = ref(false)

const menu = [
  { link: "/home", name: "Home" },
  { link: "/service", name: "Service" },
  { link: "/about", name: "About" },
  { link: "/contact", name: "Contact" },
]

// Profile
const isProfileOpen = ref(false)
const profileImage = ref(null)
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease-in-out;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.25s ease-out;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-15px);
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.25s ease-out;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>