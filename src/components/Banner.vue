<template>
  <section
    :class="[
      'relative overflow-hidden flex items-center border-b',
      isDarkMode ? 'bg-dark border-blue-900/30' : 'bg-gradient-to-b from-sky-50/60 via-slate-50 to-white border-sky-100/40'
    ]"
    style="min-height: auto;"
  >
    <div
      class="absolute inset-0 pointer-events-none"
      :style="{
        opacity: isDarkMode ? 0.08 : 0.06,
        backgroundImage: 'linear-gradient(to right, #0284c7 1px, transparent 1px), linear-gradient(to bottom, #0284c7 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }"
    ></div>

    <div
      class="absolute top-5 right-10 w-[150px] sm:w-[500px] h-[150px] sm:h-[500px] rounded-full pointer-events-none animate-pulse-slow"
      :class="isDarkMode ? 'bg-blue-800/20 blur-[60px] sm:blur-[120px]' : 'bg-sky-200/20 blur-[60px] sm:blur-[120px]'"
    ></div>

    <button @click="goTo(current - 1)" :class="isDarkMode ? 'nav-arrow-dark' : 'nav-arrow-light'" class="nav-arrow left-2 sm:left-4 lg:left-6" aria-label="Previous">&#8592;</button>
    <button @click="goTo(current + 1)" :class="isDarkMode ? 'nav-arrow-dark' : 'nav-arrow-light'" class="nav-arrow right-2 sm:right-4 lg:right-6" aria-label="Next">&#8594;</button>

    <div class="relative z-10 w-full overflow-hidden">
      <div
        class="flex"
        :style="{
          transform: `translateX(-${current * 100}%)`,
          transition: 'transform 0.7s cubic-bezier(0.77,0,0.175,1)'
        }"
      >
        <div
          v-for="(slide, index) in slides"
          :key="index"
          class="shrink-0 w-full"
        >
          <div class="flex flex-row items-center justify-between gap-3 sm:gap-8 px-4 sm:px-14 lg:px-24 w-full max-w-7xl mx-auto h-[30vh] md:h-[40vh] lg:h-[80vh] xl:h-screen overflow-hidden">

            <div class="w-[58%] sm:w-[50%] flex flex-col justify-center text-left py-1">

              <div
                class="inline-flex items-center gap-1 px-1.5 py-0.5 sm:px-3 sm:py-1.5 rounded-full w-fit mb-1 sm:mb-4 border"
                :class="isDarkMode ? 'bg-blue-900/40 border-blue-700/40' : 'bg-sky-100/50 border-sky-200/40'"
              >
                <span class="w-1 h-1 sm:w-2 sm:h-2 rounded-full bg-sky-400 animate-ping"></span>
                <p
                  class="text-[8px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.2em]"
                  :class="isDarkMode ? 'text-blue-300' : 'text-sky-600'"
                >{{ slide.tag }}</p>
              </div>

              <h1
                class="text-sm xs:text-base sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl font-black tracking-tight leading-[1.15] mb-1 sm:mb-4"
                :class="isDarkMode ? 'text-white' : 'text-slate-900'"
              >
                {{ slide.titleLine1 }}<br />
                <span class="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-600 to-indigo-600">
                  {{ slide.titleLine2 }}
                </span>
              </h1>

              <p
                class="hidden sm:block text-xs md:text-base lg:text-lg mb-4 max-w-md leading-relaxed line-clamp-2 md:line-clamp-none"
                :class="isDarkMode ? 'text-slate-400' : 'text-slate-500'"
              >{{ slide.desc }}</p>

              <div class="flex flex-wrap items-center gap-1 sm:gap-3 mb-1.5 sm:mb-4">
                <button class="font-bold px-2 py-1 sm:px-5 sm:py-2.5 rounded-md sm:rounded-xl transition-all duration-300 shadow-sm sm:shadow-lg transform hover:-translate-y-0.5 bg-sky-600 hover:bg-sky-500 text-white text-[9px] xs:text-[10px] sm:text-sm whitespace-nowrap">
                  {{ slide.btn1 }}
                </button>
                <button
                  class="font-bold px-2 py-1 sm:px-5 sm:py-2.5 rounded-md sm:rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 border text-[9px] xs:text-[10px] sm:text-sm whitespace-nowrap"
                  :class="isDarkMode
                    ? 'bg-transparent border-blue-600 text-blue-400 hover:bg-blue-900/30'
                    : 'bg-white border-sky-200 hover:border-sky-400 text-sky-600'"
                >{{ slide.btn2 }}</button>
              </div>

              <div class="flex items-center gap-1 sm:gap-2">
                <button
                  v-for="(_, i) in slides"
                  :key="i"
                  @click="goTo(i)"
                  class="dot rounded-full border-none cursor-pointer p-0 transition-all duration-300"
                  :class="current === i
                    ? 'w-3 h-1 sm:w-6 sm:h-2.5 bg-sky-500'
                    : isDarkMode ? 'w-1 h-1 sm:w-2.5 sm:h-2.5 bg-slate-600' : 'w-1 h-1 sm:w-2.5 sm:h-2.5 bg-sky-200'"
                ></button>
              </div>
            </div>

            <div class="w-[42%] sm:w-[50%] flex justify-center items-center h-full">
              <div class="relative w-full max-w-[105px] xs:max-w-[125px] sm:max-w-[320px] md:max-w-[380px] lg:max-w-[540px] h-[85px] xs:h-[100px] sm:h-[260px] md:h-[300px] lg:h-[450px]">

                <div
                  class="absolute left-0 top-[15%] rounded sm:rounded-xl overflow-hidden shadow-sm sm:shadow-xl border z-10 -rotate-6 hover:rotate-0 transition-transform duration-500 w-[42px] xs:w-[50px] sm:w-[120px] lg:w-[220px] aspect-[4/3]"
                  :class="isDarkMode ? 'border-blue-900/40' : 'border-sky-100/60'"
                >
                  <img :src="slide.img1" :alt="slide.titleLine2" class="w-full h-full object-cover" />
                </div>

                <div
                  class="absolute right-0 bottom-[8%] rounded sm:rounded-xl overflow-hidden shadow-sm sm:shadow-xl border z-10 rotate-[8deg] hover:rotate-0 transition-transform duration-500 w-[34px] xs:w-[40px] sm:w-[95px] lg:w-[180px] aspect-[3/4]"
                  :class="isDarkMode ? 'border-blue-900/40' : 'border-sky-100/60'"
                >
                  <img :src="slide.img2" :alt="slide.titleLine2" class="w-full h-full object-cover" />
                </div>

                <div
                  class="absolute right-[15%] top-[2%] rounded-md sm:rounded-[20px] overflow-hidden shadow-md sm:shadow-2xl border z-20 hover:scale-[1.02] transition-all duration-500 w-[52px] xs:w-[62px] sm:w-[150px] lg:w-[270px] aspect-[4/5]"
                  :class="isDarkMode ? 'border-blue-900/50' : 'border-sky-100/80'"
                >
                  <img :src="slide.img3" :alt="slide.titleLine2" class="w-full h-full object-cover object-center" />
                  <div class="absolute bottom-0 left-0 right-0 h-[1px] sm:h-[4px] bg-gradient-to-r from-sky-400 to-sky-600"></div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// ទាញយក Global Dark Mode មកប្រើដើម្បីរត់ស្របគ្នាជាមួយ Navbar
import { useDarkMode } from '../composables/useDarkMode'
const { isDarkMode, toggleDarkMode } = useDarkMode()

const slides = [
  {
    tag: 'Premium Hardware 2026',
    titleLine1: 'Build Your',
    titleLine2: 'Dream PC',
    desc: 'Create the ultimate custom setup. Explore next-generation computer parts, powerful gaming hardware, and premium desk accessories.',
    btn1: 'Shop Hardware',
    btn2: 'Explore Builds',
    img1: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn0AC32iwpkL_8pwL9INNmydc0UFGN95KldQ&s',
    img2: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj4dAeWxWa8XW2rhpgzPNKFd3GxUsoNHjozw&s',
    img3: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi0pmTQYkpnDBUm757B2sIdyctCBPYWGtTYw&s',
  },
  {
    tag: 'New Arrivals 2026',
    titleLine1: 'Power Up Your',
    titleLine2: 'Gaming Rig',
    desc: 'Dominate every game with top-tier GPUs, high-refresh monitors, and mechanical keyboards built for champions.',
    btn1: 'Shop Gaming',
    btn2: 'View Specs',
    img1: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW-AJJBlQRhGdLrwZ-J-3Bib1ddoF3CMdY1Q&s',
    img2: 'https://images.unsplash.com/photo-1542393545-10f5cde2c810?q=80&w=600&auto=format&fit=crop',
    img3: 'https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?q=80&w=800&auto=format&fit=crop',
  },
  {
    tag: 'Office & Creator Picks',
    titleLine1: 'Upgrade Your',
    titleLine2: 'Workspace',
    desc: 'Boost productivity with ultra-wide monitors, ergonomic peripherals, and silent mechanical keyboards for creators.',
    btn1: 'Shop Workspace',
    btn2: 'Learn More',
    img1: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?q=80&w=600&auto=format&fit=crop',
    img2: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE2-9lKDyH5uUEhiqnNBsFUL-SnT4_RnnJ-A&s',
    img3: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?q=80&w=800&auto=format&fit=crop',
  }
]

const current = ref(0)
const total = slides.length

const goTo = (n) => {
  current.value = ((n % total) + total) % total
}

let timer = null
onMounted(() => {
  timer = setInterval(() => goTo(current.value + 1), 5000)
})
onUnmounted(() => {
  clearInterval(timer)
})
</script>

<style scoped>
/* កែសម្រួលពណ៌ Background ឱ្យកាន់តែស្រាល និងត្រជាក់ភ្នែកជាងមុន */
.bg-dark {
  background: linear-gradient(to bottom, #1e293b, #334155, #1e293b); /* ពណ៌ Slate 800 ទៅ 700 */
}

@keyframes pulseSlow {
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50%       { opacity: 0.7; transform: scale(1.02); }
}
.animate-pulse-slow {
  animation: pulseSlow 7s ease-in-out infinite;
}

.nav-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 20;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(8px);
  transition: all 0.2s;
}

/* ប៊ូតុងព្រួញសម្រាប់ Light Mode */
.nav-arrow-light {
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(2, 132, 199, 0.25);
  color: #0284c7;
}
.nav-arrow-light:hover {
  background: #0284c7;
  color: white;
  border-color: #0284c7;
}

/* ប៊ូតុងព្រួញសម្រាប់ Dark Mode ឱ្យស៊ីនឹងពណ៌ Background ស្រាលថ្មី */
.nav-arrow-dark {
  background: rgba(51, 65, 85, 0.6);
  border: 1px solid rgba(14, 165, 233, 0.4);
  color: #38bdf8;
}
.nav-arrow-dark:hover {
  background: #38bdf8;
  color: #1e293b;
  border-color: #38bdf8;
}

@media (max-width: 768px) {
  .nav-arrow {
    display: none;
  }
}
</style>