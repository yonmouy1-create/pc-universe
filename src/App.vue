<template>
  <div class="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white transition-colors duration-300 pt-20">
    <Navbar />
    <Notification />
    <shop />
    <RouterView />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import Navbar from './components/Navbar.vue'
import Notification from './components/Notification.vue'
import shop from './components/shop.vue'

// ហៅ Composable ដែលយើងបានបង្កើតសម្រាប់គ្រប់គ្រង Dark Mode មកប្រើ
import { useDarkMode } from './composables/useDarkMode'

const { initDarkMode } = useDarkMode()

// ឱ្យវាដំណើរការ Check ស្ថានភាព Dark/Light Mode ភ្លាមៗនៅពេលដែល Web ដើរដំបូង
onMounted(() => {
  initDarkMode()
})
</script>