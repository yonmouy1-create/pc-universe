<template>
  <div 
    :class="[
      'min-h-screen transition-colors duration-300',
      isDarkMode ? 'bg-slate-950' : 'bg-slate-50'
    ]"
  >
    <section 
      v-if="route.path.startsWith('/home')" 
      :class="[
        'w-full py-10 transition-colors border-y',
        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      ]"
    >
      
      <div class="flex items-center gap-4 overflow-x-auto px-4 md:px-8 lg:px-16 scrollbar-hide">

        <router-link
          v-for="item in menus"
          :key="item.name"
          :to="item.path"
          class="group min-w-[220px] h-[90px] rounded-[26px] border flex items-center flex-shrink-0 gap-4 px-5 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          :class="[
            isActive(item.path)
              ? (isDarkMode ? 'bg-blue-600 text-white border-blue-400' : 'bg-blue-400 text-white border-black')
              : (isDarkMode ? 'bg-slate-850 border-slate-700/80 hover:bg-slate-800' : 'bg-slate-50 border-slate-200 hover:bg-white')
          ]"
        >
          <div
            class="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition"
            :class="[
              isActive(item.path)
                ? 'bg-black/10'
                : (isDarkMode ? 'bg-slate-800 group-hover:bg-slate-700' : 'bg-slate-100 group-hover:bg-blue-50')
            ]"
          >
            <svg 
              v-if="item.icon === 'grid'" 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke-width="2" 
              stroke="currentColor" 
              class="w-7 h-7"
              :class="isActive(item.path) || isDarkMode ? 'text-white' : 'text-slate-900'"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 3.75h6v6h-6v-6Zm10.5 0h6v6h-6v-6Zm-10.5 10.5h6v6h-6v-6Zm10.5 0h6v6h-6v-6Z"/>
            </svg>
            
            <svg 
              v-if="item.icon === 'star'" 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke-width="2" 
              stroke="currentColor" 
              class="w-7 h-7"
              :class="isActive(item.path) || isDarkMode ? 'text-white' : 'text-slate-900'"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m11.48 3.499 2.122 4.3 4.748.69-3.435 3.348.81 4.728L11.48 14.5l-4.245 2.065.81-4.728L4.61 8.49l4.748-.69 2.122-4.3Z"/>
            </svg>
            
            <svg 
              v-if="item.icon === 'tag'" 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke-width="2" 
              stroke="currentColor" 
              class="w-7 h-7"
              :class="isActive(item.path) || isDarkMode ? 'text-white' : 'text-slate-900'"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m9 14 6-6m-5.25-.75h.008v.008H9.75V7.25Zm4.5 4.5h.008v.008h-.008v-.008Zm5.25-7.757V15a2.25 2.25 0 0 1-.659 1.591l-6.75 6.75a2.25 2.25 0 0 1-3.182 0l-6.75-6.75A2.25 2.25 0 0 1 1.5 15V6A2.25 2.25 0 0 1 3.75 3.75H15a2.25 2.25 0 0 1 1.591.659l6.75 6.75a2.25 2.25 0 0 1 0 3.182Z"/>
            </svg>
            
            <svg 
              v-if="item.icon === 'game'" 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke-width="2" 
              stroke="currentColor" 
              class="w-7 h-7"
              :class="isActive(item.path) || isDarkMode ? 'text-white' : 'text-slate-900'"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 7.5h10.5a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3H6.75a3 3 0 0 1-3-3v-3a3 3 0 0 1 3-3Zm2.25 4.5h3m-1.5-1.5v3m7.5-.75h.008v.008h-.008v-.008Z"/>
            </svg>
            
            <svg 
              v-if="item.icon === 'clock'" 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke-width="2" 
              stroke="currentColor" 
              class="w-7 h-7"
              :class="isActive(item.path) || isDarkMode ? 'text-white' : 'text-slate-900'"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6l4 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
            </svg>
            
            <svg 
              v-if="item.icon === 'building'" 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke-width="2" 
              stroke="currentColor" 
              class="w-7 h-7"
              :class="isActive(item.path) || isDarkMode ? 'text-white' : 'text-slate-900'"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3.75h15v17.25h-15V3.75Zm3 3h3v3h-3v-3Zm0 6h3v3h-3v-3Zm6-6h3v3h-3v-3Zm0 6h3v3h-3v-3Z"/>
            </svg>
          </div>

          <div class="min-w-0 flex-1">
            <h2
              class="text-base font-black uppercase tracking-wide whitespace-nowrap overflow-hidden text-ellipsis transition-colors"
              :class="
                isActive(item.path) 
                  ? 'text-white' 
                  : (isDarkMode ? 'text-slate-100 group-hover:text-blue-400' : 'text-slate-900')
              "
            >
              {{ item.name }}
            </h2>
            <p
              class="text-xs whitespace-nowrap overflow-hidden text-ellipsis transition-colors"
              :class="
                isActive(item.path) 
                  ? 'text-slate-200' 
                  : (isDarkMode ? 'text-slate-400' : 'text-slate-500')
              "
            >
              {{ item.sub }}
            </p>
          </div>
        </router-link>
      </div>
    </section>

    <main class="w-full">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { useDarkMode } from '../composables/useDarkMode'

const route = useRoute()
const { isDarkMode } = useDarkMode()

const menus = [
  { name: "All Products", sub: "Store Directory", path: "/home/all-products", icon: "grid" },
  { name: "Best Sellers", sub: "Popular Products", path: "/home/best-sellers", icon: "star" },
  { name: "Promotions", sub: "Hot Discounts", path: "/home/promotions", icon: "tag" },
  { name: "Gaming PCs", sub: "Gaming Setup", path: "/home/gaming-pcs", icon: "game" },
  { name: "Latest Products", sub: "New Arrivals", path: "/home/latest-products", icon: "clock" },
  { name: "Brands", sub: "Top Technology", path: "/home/brands", icon: "building" }
]

// ឆែកមើល active status ឱ្យបានត្រឹមត្រូវ
const isActive = (menuPath) => {
  return route.path === menuPath
}
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.bg-slate-850 {
  background-color: #1e293b;
}
</style>