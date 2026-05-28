<template>
  <div :class="[
      'w-full px-4 md:px-8 lg:px-20 py-20 transition-colors duration-300 min-h-screen flex flex-col',
      isDarkMode ? 'bg-slate-950' : 'bg-slate-50'
    ]">

    <section class="w-full flex-grow">

      <div class="flex items-center justify-between mb-12">
        <div>
          <h1 
            :class="[
              'text-3xl md:text-5xl font-black tracking-tight transition-colors',
              isDarkMode ? 'text-white' : 'text-slate-900'
            ]"
          >
            Discount Products
          </h1>

          <p 
            :class="[
              'mt-3 text-lg transition-colors',
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            ]"
          >
            Save more with exclusive gaming and PC hardware deals
          </p>
        </div>

        <button
          class="hidden md:flex px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition shadow-lg"
        >
          View All Deals
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

        <div
          v-for="item in products"
          :key="item.id"
          :class="[
            'group rounded-[30px] overflow-hidden border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl',
            isDarkMode 
              ? 'bg-slate-900 border-slate-800/80 hover:border-sky-400/50 hover:shadow-black/50' 
              : 'bg-white border-slate-200 hover:border-blue-400'
          ]"
        >

          <div 
            :class="[
              'relative h-[270px] overflow-hidden transition-colors',
              isDarkMode ? 'bg-slate-950' : 'bg-slate-100'
            ]"
          >

            <img
              :src="item.imageURL"
              :alt="item.title"
              class="w-full h-full object-cover group-hover:scale-110 transition duration-500"
            />

            <div
              v-if="item.discount"
              class="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-red-500 text-white text-sm font-black shadow-xl"
            >
              -{{ item.discount }}%
            </div>

            <div
              class="absolute top-4 right-4 px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold"
            >
              NEW
            </div>

            <div
              class="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center"
            >
              <button
                class="px-6 py-3 rounded-2xl bg-white text-slate-900 font-bold hover:bg-blue-600 hover:text-white transition"
              >
                Quick View
              </button>
            </div>

          </div>

          <div class="p-6">

            <p 
              :class="[
                'text-sm font-bold mb-2 uppercase tracking-wide transition-colors',
                isDarkMode ? 'text-blue-400' : 'text-blue-600'
              ]"
            >
              {{ item.category }}
            </p>

            <h2
              :class="[
                'text-xl font-black line-clamp-2 min-h-[60px] transition-colors',
                isDarkMode ? 'text-white' : 'text-slate-900'
              ]"
            >
              {{ item.title }}
            </h2>

            <p
              :class="[
                'mt-3 text-sm line-clamp-2 min-h-[45px] transition-colors',
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              ]"
            >
              {{ item.description }}
            </p>

            <div class="flex items-center justify-between mt-6">

              <div>
                <div class="flex items-center gap-3">
                  <p 
                    :class="[
                      'text-2xl font-black transition-colors',
                      isDarkMode ? 'text-red-500' : 'text-red-600'
                    ]"
                  >
                    ${{ discountedPrice(item.price, item.discount) }}
                  </p>

                  <p
                    v-if="item.discount"
                    :class="[
                      'text-sm line-through transition-colors',
                      isDarkMode ? 'text-slate-500' : 'text-slate-400'
                    ]"
                  >
                    ${{ item.price }}
                  </p>
                </div>
              </div>

              <div class="flex items-center gap-3">

                <button
                  :class="[
                    'w-11 h-11 rounded-2xl border flex items-center justify-center transition active:scale-95',
                    isDarkMode 
                      ? 'border-slate-800 bg-slate-850 text-slate-400 hover:border-red-500 hover:text-red-400 hover:bg-red-950/20' 
                      : 'border-slate-200 bg-white text-slate-500 hover:border-red-400 hover:text-red-500 hover:bg-red-50'
                  ]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                    stroke="currentColor"
                    class="w-5 h-5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                    />
                  </svg>
                </button>

                <button
                  class="px-5 h-11 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition shadow-md active:scale-95"
                >
                  Buy Now
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

    <footer 
      :class="[
        'w-full border-t pt-16 pb-8 mt-20 transition-colors duration-300',
        isDarkMode ? 'border-slate-900 bg-slate-900' : 'border-slate-200 bg-white'
      ]"
    >

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">

        <div class="lg:col-span-2">
          <div class="flex items-center gap-2.5 mb-4">
            <div class="w-9 h-9 rounded-xl flex items-center justify-center"
              style="background: linear-gradient(135deg, #6366f1, #a855f7);">
              <svg class="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <h1 
              :class="[
                'text-xl font-black tracking-tight transition-colors',
                isDarkMode ? 'text-white' : 'text-slate-900'
              ]"
            >
              PC Universe
            </h1>
          </div>

          <p 
            :class="[
              'text-sm leading-relaxed max-w-xs transition-colors',
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            ]"
          >
            Premium gaming PCs, accessories, and components for gamers and creators who demand the best.
          </p>

          <div class="flex gap-3 mt-6">
            <button v-for="s in ['𝕏','▲','▶']" :key="s"
              :class="[
                'w-9 h-9 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center border text-slate-400 hover:bg-indigo-50 hover:text-indigo-500 hover:border-indigo-200',
                isDarkMode ? 'border-slate-800 hover:bg-indigo-950/30 hover:text-indigo-400 hover:border-indigo-800' : 'border-slate-200'
              ]"
            >
              {{ s }}
            </button>
          </div>
        </div>

        <div>
          <h2 
            :class="[
              'text-xs font-bold uppercase tracking-widest mb-5 transition-colors',
              isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
            ]"
          >
            Shop
          </h2>
          <ul class="space-y-3">
            <li v-for="link in ['Gaming PCs','Monitors','Keyboards','Accessories','Headsets']" :key="link">
              <a href="#" 
                :class="[
                  'text-sm transition-colors duration-150',
                  isDarkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'
                ]"
              >
                {{ link }}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 
            :class="[
              'text-xs font-bold uppercase tracking-widest mb-5 transition-colors',
              isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
            ]"
          >
            Support
          </h2>
          <ul class="space-y-3">
            <li v-for="link in ['Help Center','Warranty','Return Policy','Shipping','Track Order']" :key="link">
              <a href="#" 
                :class="[
                  'text-sm transition-colors duration-150',
                  isDarkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'
                ]"
              >
                {{ link }}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 
            :class="[
              'text-xs font-bold uppercase tracking-widest mb-5 transition-colors',
              isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
            ]"
          >
            Contact
          </h2>
          <ul 
            :class="[
              'space-y-4 text-sm transition-colors',
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            ]"
          >
            <li v-for="item in [
              { icon: '✉', text: 'customer@pcuniverse.com' },
              { icon: '☎', text: '+855 85 777 999' },
              { icon: '⌖', text: 'Phnom Penh, Cambodia' }
            ]" :key="item.text" class="flex items-start gap-2.5">
              <span 
                :class="[
                  'text-base leading-none mt-0.5 transition-colors',
                  isDarkMode ? 'text-indigo-400' : 'text-indigo-500'
                ]"
              >
                {{ item.icon }}
              </span>
              <span>{{ item.text }}</span>
            </li>
          </ul>
        </div>

      </div>

      <div 
        :class="[
          'rounded-2xl px-6 py-5 mb-10 flex flex-col sm:flex-row items-center justify-between gap-4 border transition-colors',
          isDarkMode ? 'bg-slate-850 border-slate-800' : 'bg-slate-50 border-slate-200'
        ]"
      >
        <div>
          <p 
            :class="[
              'font-bold text-sm transition-colors',
              isDarkMode ? 'text-slate-200' : 'text-slate-800'
            ]"
          >
            Get deals in your inbox
          </p>
          <p 
            :class="[
              'text-xs mt-0.5 transition-colors',
              isDarkMode ? 'text-slate-500' : 'text-slate-400'
            ]"
          >
            Weekly drops. No spam, ever.
          </p>
        </div>
        <div class="flex gap-2 w-full sm:w-auto">
          <input type="email" placeholder="your@email.com"
            :class="[
              'flex-1 sm:w-56 px-4 py-2.5 rounded-xl text-sm border transition-all duration-200 focus:outline-none',
              isDarkMode 
                ? 'border-slate-700 bg-slate-900 text-slate-200 placeholder-slate-600 focus:border-indigo-500' 
                : 'border-slate-200 bg-white text-slate-700 placeholder-slate-300 focus:border-indigo-400'
            ]"
          />
          <button class="px-5 py-2.5 rounded-xl font-bold text-sm text-white whitespace-nowrap active:scale-95"
            style="background: linear-gradient(135deg, #6366f1, #a855f7);">
            Subscribe
          </button>
        </div>
      </div>

      <div 
        :class="[
          'w-full h-px mb-6 transition-colors',
          isDarkMode ? 'bg-slate-800' : 'bg-slate-200'
        ]"
      ></div>

      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        <p 
          :class="[
            'text-xs transition-colors',
            isDarkMode ? 'text-slate-500' : 'text-slate-400'
          ]"
        >
          © 2026 PC Universe. All rights reserved.
        </p>
        <div class="flex items-center gap-3">
          <span 
            :class="[
              'text-xs transition-colors',
              isDarkMode ? 'text-slate-500' : 'text-slate-400'
            ]"
          >
            Accepted payments:
          </span>
          <span v-for="p in ['VISA','MasterCard','ABA PAY']" :key="p"
            :class="[
              'px-3 py-1 rounded-lg text-xs font-semibold tracking-wide border transition-colors',
              isDarkMode 
                ? 'bg-slate-850 border-slate-700 text-slate-400' 
                : 'bg-slate-100 border-slate-200 text-slate-500'
            ]"
          >
            {{ p }}
          </span>
        </div>
      </div>

    </footer>
  </div>
</template>

<script setup>
import { useDarkMode } from '../composables/useDarkMode'

const { isDarkMode } = useDarkMode()

const discountedPrice = (price, discount) => {
  if (!discount) return price
  return (price - (price * discount) / 100).toFixed(0)
}

const products = [
  {
    id: 1,
    category: "Gaming PC",
    title: "RTX 4090 Gaming Desktop",
    description: "High-end gaming PC with RTX 4090 and Intel i9 processor.",
    price: 3299,
    discount: 15,
    imageURL: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800"
  },
  {
    id: 2,
    category: "Monitor",
    title: "27 Inch 240Hz Gaming Monitor",
    description: "Ultra-fast refresh rate with crystal clear QHD display.",
    price: 499,
    discount: 20,
    imageURL: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800"
  },
  {
    id: 3,
    category: "Keyboard",
    title: "RGB Mechanical Keyboard",
    description: "Premium mechanical switches with customizable RGB lighting.",
    price: 129,
    discount: 10,
    imageURL: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800"
  },
  {
    id: 4,
    category: "Mouse",
    title: "Wireless Gaming Mouse",
    description: "Ultra lightweight gaming mouse with low latency sensor.",
    price: 89,
    discount: 25,
    imageURL: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800"
  },
  {
    id: 5,
    category: "Laptop",
    title: "Gaming Laptop RTX Series",
    description: "Portable gaming performance with RTX graphics.",
    price: 1899,
    discount: 12,
    imageURL: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800"
  },
  {
    id: 6,
    category: "Headset",
    title: "Surround Sound Gaming Headset",
    description: "Crystal clear microphone and immersive surround sound.",
    price: 149,
    discount: 18,
    imageURL: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800"
  }
]
</script>

<style scoped>
.bg-slate-850 {
  background-color: #1e293b;
}
</style>