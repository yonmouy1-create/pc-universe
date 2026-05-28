<template>
  <div class="relative">

    <button 
      @click="isProfileOpen = !isProfileOpen"
      class="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white/80 shadow-md hover:shadow-blue-500/50 hover:scale-105 transition-all focus:outline-none duration-200"
    >
      <img v-if="profileImage" :src="profileImage" alt="Profile" class="w-full h-full object-cover" />
      <div id="profile" v-else class="w-full h-full flex items-center justify-center bg-gradient-to-tr from-blue-500 to-sky-400 text-white shadow-inner">
        <svg class="w-5 h-5 drop-shadow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      </div>
    </button>

    <transition name="fade-slide">
      <div 
        v-if="isProfileOpen"
        :class="[
          'absolute right-0 mt-2 w-44 rounded-2xl shadow-xl border z-50 p-2 transition-all duration-300 backdrop-blur-md',
          isDarkMode ? 'bg-slate-800/95 border-slate-700/80 text-white shadow-black/40' : 'bg-white border-gray-100/80 text-gray-800'
        ]"
      >
        <router-link 
          to="/register"
          @click="isProfileOpen = false"
          :class="[
            'flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-colors text-sm font-semibold group',
            isDarkMode ? 'hover:bg-slate-700/60 text-slate-200' : 'hover:bg-gray-100 text-black'
          ]"
        >
          <span :class="['transition-transform group-hover:scale-110', isDarkMode ? 'text-sky-400' : 'text-blue-500']">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </span>
          <span>Sign Up</span>
        </router-link>

        <div :class="['my-1 h-px', isDarkMode ? 'bg-slate-700/60' : 'bg-gray-100']"></div>

        <router-link 
          to="/login"
          @click="isProfileOpen = false"
          :class="[
            'flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-colors text-sm font-semibold group',
            isDarkMode ? 'hover:bg-slate-700/60 text-slate-200' : 'hover:bg-gray-100 text-black'
          ]"
        >
          <span :class="['transition-transform group-hover:scale-110', isDarkMode ? 'text-emerald-400' : 'text-green-500']">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
          </span>
          <span>Sign In</span>
        </router-link>
      </div>
    </transition>

  </div>
</template>

<script setup>
import { ref } from 'vue'

// ភ្ជាប់ទៅកាន់ Global Dark Mode Composable
import { useDarkMode } from '../composables/useDarkMode'
const { isDarkMode } = useDarkMode()

const isProfileOpen = ref(false)
const profileImage = ref(null)
</script>

<style scoped>

.fade-slide-enter-active, .fade-slide-leave-active { transition: all 0.2s ease-out; }
.fade-slide-enter-from, .fade-slide-leave-to { opacity: 0; transform: translateY(-8px); }
</style>