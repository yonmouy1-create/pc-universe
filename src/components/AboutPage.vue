<template>
  <section :class="['relative py-24 px-4 md:px-8 lg:px-20 overflow-hidden transition-colors duration-300', isDarkMode ? 'bg-black text-white' : 'bg-slate-50 text-slate-900']">

    <div
      :class="['absolute top-0 left-0 w-[350px] h-[350px] blur-[120px] rounded-full transition-colors duration-300', isDarkMode ? 'bg-blue-600/10' : 'bg-blue-200/40']"
    ></div>

    <div
      :class="['absolute bottom-0 right-0 w-[350px] h-[350px] blur-[120px] rounded-full transition-colors duration-300', isDarkMode ? 'bg-indigo-600/10' : 'bg-indigo-200/40']"
    ></div>

    <div class="relative z-10 text-center mb-24">
      <span
        :class="['px-5 py-2 rounded-full text-sm font-bold tracking-widest uppercase transition-colors duration-300', isDarkMode ? 'bg-neutral-900 text-blue-400 border border-neutral-800' : 'bg-blue-100 text-blue-600']"
      >
        The Team
      </span>

      <h1 :class="['mt-6 text-5xl md:text-6xl font-black transition-colors duration-300', isDarkMode ? 'text-white' : 'text-slate-900']">
        Meet The Developers
      </h1>

      <p
        :class="['mt-6 max-w-3xl mx-auto text-lg leading-relaxed transition-colors duration-300', isDarkMode ? 'text-neutral-400' : 'text-slate-500']"
      >
        PC Universe was created as a frontend development project
        by two passionate students from ETEC Institute.
        Built with Vue.js, Tailwind CSS, responsive layouts,
        and modern UI principles.
      </p>
    </div>

    <div class="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div
        v-for="dev in developers"
        :key="dev.id"
        :class="['group border rounded-[36px] p-8 shadow-sm hover:shadow-2xl transition-all duration-500', isDarkMode ? 'bg-neutral-950 border-neutral-800 hover:shadow-neutral-900/50 hover:border-neutral-700' : 'bg-white border-slate-200']"
      >
        <div class="flex flex-col lg:flex-row gap-8">
          <div class="flex-shrink-0">
            <div
              :class="['w-44 h-44 rounded-[32px] overflow-hidden shadow-xl border-4 transition-colors duration-300', isDarkMode ? 'border-neutral-800' : 'border-blue-100']"
            >
              <img
                :src="dev.image"
                :alt="dev.name"
                class="w-full h-full object-cover"
              />
            </div>

            <div class="mt-5 text-center">
              <span
                :class="['px-5 py-2 rounded-full text-sm font-bold transition-colors duration-300', isDarkMode ? 'bg-neutral-900 text-blue-400' : 'bg-blue-100 text-blue-600']"
              >
                Frontend Student
              </span>
            </div>
          </div>

          <div class="flex-1">
            <h2 :class="['text-4xl font-black transition-colors duration-300', isDarkMode ? 'text-white' : 'text-slate-900']">
              {{ dev.name }}
            </h2>

            <p :class="['font-bold mt-2 transition-colors duration-300', isDarkMode ? 'text-blue-400' : 'text-blue-600']">
              Frontend Developer
            </p>

            <p
              :class="['mt-6 leading-relaxed text-lg transition-colors duration-300', isDarkMode ? 'text-neutral-400' : 'text-slate-500']"
            >
              {{ dev.about }}
            </p>
          </div>
        </div>

        <div class="mt-12 space-y-6">
          <div>
            <div :class="['flex justify-between text-sm mb-2 transition-colors duration-300', isDarkMode ? 'text-neutral-400' : 'text-slate-600']">
              <span>Vue.js</span>
              <span>90%</span>
            </div>
            <div :class="['w-full h-3 rounded-full overflow-hidden transition-colors duration-300', isDarkMode ? 'bg-neutral-900' : 'bg-slate-100']">
              <div class="w-[90%] h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"></div>
            </div>
          </div>

          <div>
            <div :class="['flex justify-between text-sm mb-2 transition-colors duration-300', isDarkMode ? 'text-neutral-400' : 'text-slate-600']">
              <span>Tailwind CSS</span>
              <span>95%</span>
            </div>
            <div :class="['w-full h-3 rounded-full overflow-hidden transition-colors duration-300', isDarkMode ? 'bg-neutral-900' : 'bg-slate-100']">
              <div class="w-[95%] h-full bg-gradient-to-r from-indigo-500 to-blue-400 rounded-full"></div>
            </div>
          </div>

          <div>
            <div :class="['flex justify-between text-sm mb-2 transition-colors duration-300', isDarkMode ? 'text-neutral-400' : 'text-slate-600']">
              <span>Responsive Design</span>
              <span>85%</span>
            </div>
            <div :class="['w-full h-3 rounded-full overflow-hidden transition-colors duration-300', isDarkMode ? 'bg-neutral-900' : 'bg-slate-100']">
              <div class="w-[85%] h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"></div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-4 mt-12">
          <div :class="['border rounded-3xl p-6 text-center transition-colors duration-300', isDarkMode ? 'bg-neutral-900/50 border-neutral-800' : 'bg-slate-50 border-slate-100']">
            <h2 :class="['text-3xl font-black transition-colors duration-300', isDarkMode ? 'text-white' : 'text-slate-900']">12+</h2>
            <p :class="['text-sm mt-1 transition-colors duration-300', isDarkMode ? 'text-neutral-400' : 'text-slate-500']">Components</p>
          </div>

          <div :class="['border rounded-3xl p-6 text-center transition-colors duration-300', isDarkMode ? 'bg-neutral-900/50 border-neutral-800' : 'bg-slate-50 border-slate-100']">
            <h2 :class="['text-3xl font-black transition-colors duration-300', isDarkMode ? 'text-white' : 'text-slate-900']">20+</h2>
            <p :class="['text-sm mt-1 transition-colors duration-300', isDarkMode ? 'text-neutral-400' : 'text-slate-500']">Pages</p>
          </div>

          <div :class="['border rounded-3xl p-6 text-center transition-colors duration-300', isDarkMode ? 'bg-neutral-900/50 border-neutral-800' : 'bg-slate-50 border-slate-100']">
            <h2 :class="['text-3xl font-black transition-colors duration-300', isDarkMode ? 'text-white' : 'text-slate-900']">6</h2>
            <p :class="['text-sm mt-1 transition-colors duration-300', isDarkMode ? 'text-neutral-400' : 'text-slate-500']">Months</p>
          </div>
        </div>

        <div class="flex flex-wrap gap-3 mt-10">
          <div
            v-for="skill in dev.skills"
            :key="skill"
            :class="['px-5 py-2 rounded-2xl font-medium transition-colors duration-300', isDarkMode ? 'bg-neutral-900 text-neutral-300' : 'bg-slate-100 text-slate-700']"
          >
            {{ skill }}
          </div>
        </div>

        <div :class="['mt-10 p-7 rounded-[28px] transition-colors duration-300', isDarkMode ? 'bg-neutral-900/40' : 'bg-slate-100']"
        >
          <div class="flex items-center gap-3 mb-4">
            <div :class="['w-11 h-11 rounded-2xl flex items-center justify-center text-xl transition-colors duration-300', isDarkMode ? 'bg-neutral-800 text-blue-400' : 'bg-blue-100 text-blue-600']">
              ❝
            </div>
            <h3 :class="['font-bold text-xl transition-colors duration-300', isDarkMode ? 'text-white' : 'text-slate-900']">
              My Take
            </h3>
          </div>
          <p :class="['italic text-lg leading-relaxed transition-colors duration-300', isDarkMode ? 'text-neutral-400' : 'text-slate-600']">
            "{{ dev.quote }}"
          </p>
        </div>

        <div class="flex items-center gap-4 mt-10">
          <button :class="['w-14 h-14 rounded-2xl flex items-center justify-center transition duration-300 text-2xl', isDarkMode ? 'bg-neutral-900 text-neutral-300 hover:bg-blue-600 hover:text-white' : 'bg-slate-100 text-slate-700 hover:bg-blue-600 hover:text-white']">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-envelope-arrow-down" viewBox="0 0 16 16">
              <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4.5a.5.5 0 0 1-1 0V5.383l-7 4.2-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h5.5a.5.5 0 0 1 0 1H2a2 2 0 0 1-2-1.99zm1 7.105 4.708-2.897L1 5.383zM1 4v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1"/>
              <path d="M12.5 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7m.354-1.646a.5.5 0 0 1-.722-.016l-1.149-1.25a.5.5 0 1 1 .737-.676l.28.305V11a.5.5 0 0 1 1 0v1.793l.396-.397a.5.5 0 0 1 .708.708z"/>
            </svg>
          </button>

          <button :class="['w-14 h-14 rounded-2xl flex items-center justify-center transition duration-300 text-2xl', isDarkMode ? 'bg-neutral-900 text-neutral-300 hover:bg-blue-500 hover:text-white' : 'bg-slate-100 text-slate-700 hover:bg-blue-500 hover:text-white']">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-telegram" viewBox="0 0 16 16">
              <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.287 5.906q-1.168.486-4.666 2.01-.567.225-.595.442c-.03.243.275.339.69.47l.175.055c.408.133.958.288 1.243.294q.39.01.868-.32 3.269-2.206 3.374-2.23c.05-.012.12-.026.166.016s.042.12.037.141c-.03.129-1.227 1.241-1.846 1.817-.193.18-.33.307-.358.336a8 8 0 0 1-.188.186c-.38.366-.664.64.015 1.088.327.216.589.393.85.571.284.194.568.387.936.629q.14.092.27.187c.331.236.63.448.997.414.214-.02.435-.22.547-.82.265-1.417.786-4.486.906-5.751a1.4 1.4 0 0 0-.013-.315.34.34 0 0 0-.114-.217.53.53 0 0 0-.31-.093c-.3.005-.763.166-2.984 1.09"/>
            </svg>
          </button>

          <button :class="['w-14 h-14 rounded-2xl flex items-center justify-center transition duration-300 text-2xl', isDarkMode ? 'bg-neutral-900 text-neutral-300 hover:bg-pink-500 hover:text-white' : 'bg-slate-100 text-slate-700 hover:bg-pink-500 hover:text-white']">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-instagram" viewBox="0 0 16 16">
              <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334"/>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div class="relative z-10 mt-28 text-center">
      <h2 :class="['text-4xl font-black mb-12 transition-colors duration-300', isDarkMode ? 'text-white' : 'text-slate-900']">
        Technologies Used
      </h2>

      <div class="flex flex-wrap justify-center gap-5">
        <div :class="['tech transition-all duration-300', isDarkMode ? 'bg-neutral-950 border-neutral-800 text-white' : 'bg-white border-slate-200 text-slate-900']">Vue.js</div>
        <div :class="['tech transition-all duration-300', isDarkMode ? 'bg-neutral-950 border-neutral-800 text-white' : 'bg-white border-slate-200 text-slate-900']">Tailwind CSS</div>
        <div :class="['tech transition-all duration-300', isDarkMode ? 'bg-neutral-950 border-neutral-800 text-white' : 'bg-white border-slate-200 text-slate-900']">JavaScript</div>
        <div :class="['tech transition-all duration-300', isDarkMode ? 'bg-neutral-950 border-neutral-800 text-white' : 'bg-white border-slate-200 text-slate-900']">Vue Router</div>
        <div :class="['tech transition-all duration-300', isDarkMode ? 'bg-neutral-950 border-neutral-800 text-white' : 'bg-white border-slate-200 text-slate-900']">Responsive Design</div>
        <div :class="['tech transition-all duration-300', isDarkMode ? 'bg-neutral-950 border-neutral-800 text-white' : 'bg-white border-slate-200 text-slate-900']">UI/UX Design</div>
      </div>
    </div>

    <div
      :class="['relative z-10 mt-28 rounded-[40px] p-16 text-center overflow-hidden shadow-2xl transition-all duration-300', isDarkMode ? 'bg-gradient-to-r from-neutral-900 to-black border border-neutral-800' : 'bg-gradient-to-r from-blue-600 to-indigo-700']"
    >
      <div class="absolute top-0 right-0 w-[300px] h-[300px] bg-white/5 blur-[120px] rounded-full"></div>
      <h1 class="text-5xl font-black text-white mb-6">
        PC Universe
      </h1>
      <p :class="['max-w-3xl mx-auto text-lg leading-relaxed transition-colors duration-300', isDarkMode ? 'text-neutral-400' : 'text-blue-100']">
        A modern ecommerce frontend project designed and developed
        with creativity, passion, and six months of frontend learning experience.
      </p>
    </div>

  </section>
</template>

<script setup>
import { useDarkMode } from '../composables/useDarkMode'

const { isDarkMode } = useDarkMode()

const developers = [
  {
    id: 1,
    name: "Yon Mouy",
    image: "/mouy.png",
    about: "Frontend developer student passionate about building modern websites and user-friendly interfaces with Vue.js and Tailwind CSS.",
    quote: "I never thought I could build a full website from scratch. This project proved I can.",
    skills: ["Vue.js", "Tailwind CSS", "JavaScript", "Responsive Design", "UI Design"]
  },
  {
    id: 2,
    name: "Aoeun Kolkanika",
    image: "/kolkanika.png",
    about: "Frontend student and teammate who helped design and develop PC Universe with responsive layouts and creative UI components.",
    quote: "Working on a real project with a friend made learning much more fun and meaningful.",
    skills: ["Vue Router", "Frontend UI", "Tailwind", "JavaScript", "Responsive Design"]
  }
]
</script>

<style scoped>
.tech {
  padding: 14px 28px;
  border-radius: 20px;
  font-weight: 700;
  box-shadow: 0 4px 20px rgba(0,0,0,0.03);
}

.tech:hover {
  transform: translateY(-5px);
  background: rgb(37 99 235);
  color: white;
  border-color: rgb(37 99 235);
}
</style>