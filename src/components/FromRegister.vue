<template>
  <div :class="[
    'min-h-screen flex items-center justify-center px-4 py-12',
    isDarkMode ? 'bg-dark' : 'bg-gray-50'
  ]">
    <div class="bg-white rounded-2xl shadow-md w-full max-w-md p-8">

      <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Create Account</h2>

      <div class="mb-4">
        <label class="text-sm text-gray-600 font-medium">
          Gender <span class="text-red-500">(Required)</span>
        </label>
        <div class="flex items-center space-x-6 mt-2">
          <label class="flex items-center space-x-2 cursor-pointer">
            <input type="radio" v-model="form.gender" value="male" class="accent-black w-4 h-4" />
            <span class="text-gray-700 text-sm">Male</span>
          </label>
          <label class="flex items-center space-x-2 cursor-pointer">
            <input type="radio" v-model="form.gender" value="female" class="accent-black w-4 h-4" />
            <span class="text-gray-700 text-sm">Female</span>
          </label>
        </div>
      </div>

      <div class="flex space-x-3 mb-4">
        <div class="flex-1">
          <label class="text-sm text-gray-600 font-medium">First name <span class="text-red-500">*</span></label>
          <input 
            v-model="form.firstName" type="text" placeholder="Enter firstname"
            class="mt-1 w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-500 transition-colors"
          />
        </div>
        <div class="flex-1">
          <label class="text-sm text-gray-600 font-medium">Last name <span class="text-red-500">*</span></label>
          <input 
            v-model="form.lastName" type="text" placeholder="Enter lastname"
            class="mt-1 w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-500 transition-colors"
          />
        </div>
      </div>

      <div class="mb-4">
        <label class="text-sm text-gray-600 font-medium">Telephone</label>
        <input 
          v-model="form.telephone" type="tel" placeholder="Enter phone number"
          class="mt-1 w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-500 transition-colors"
        />
      </div>

      <div class="mb-4">
        <label class="text-sm text-gray-600 font-medium">Email</label>
        <input 
          v-model="form.email" type="email" placeholder="Enter email"
          class="mt-1 w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-500 transition-colors"
        />
      </div>

      <div class="mb-4">
        <label class="text-sm text-gray-600 font-medium">Password <span class="text-red-500">*</span></label>
        <div class="relative mt-1">
          <input 
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            placeholder="Enter password"
            class="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-500 transition-colors pr-12"
          />
          <button @click="showPassword = !showPassword" class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 focus:outline-none">
            <svg v-if="showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
            </svg>
          </button>
        </div>
      </div>

      <div class="flex space-x-3 mb-6">
        <div class="flex-1">
          <select v-model="form.country" class="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-500 bg-white">
            <option value="Cambodia">Cambodia</option>
            <option value="Thailand">Thailand</option>
            <option value="Vietnam">Vietnam</option>
            <option value="Singapore">Singapore</option>
          </select>
        </div>
        <div class="flex-1">
          <select v-model="form.city" class="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-500 bg-white text-gray-500">
            <option value="" disabled>City / province *</option>
            <option value="Phnom Penh">Phnom Penh</option>
            <option value="Siem Reap">Siem Reap</option>
            <option value="Battambang">Battambang</option>
            <option value="Sihanoukville">Sihanoukville</option>
          </select>
        </div>
      </div>

      <button class="w-full bg-black text-white font-bold py-3 rounded-xl hover:bg-gray-800 transition-colors">
        Sign Up
      </button>

      <p class="text-center text-sm text-gray-500 mt-4">
        Already have an account?
        <router-link to="/login" class="font-semibold text-black hover:underline">Sign In</router-link>
      </p>

    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'

// ភ្ជាប់ទៅកាន់ Global Dark Mode Composable សម្រាប់ប្តូរពណ៌ Background
import { useDarkMode } from '../composables/useDarkMode'
const { isDarkMode } = useDarkMode()

const showPassword = ref(false)
const form = reactive({
  gender: '',
  firstName: '',
  lastName: '',
  telephone: '',
  email: '',
  password: '',
  country: 'Cambodia',
  city: ''
})
</script>

<style scoped>
/* ពណ៌ផ្ទៃក្រោយពេល Dark Mode ស្រទន់ស្រាលដូចទំព័រមុនៗ */
.bg-dark {
  background: linear-gradient(to bottom, #1e293b, #334155, #1e293b);
}
</style>