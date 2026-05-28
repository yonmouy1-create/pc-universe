<template>
  <section 
    :class="[
      'w-full px-4 md:px-8 lg:px-20 py-20 transition-colors duration-300',
      isDarkMode ? 'bg-dark' : 'bg-slate-50'
    ]"
  >

    <div class="flex items-center justify-between mb-10">
      <div>
        <h1 
          :class="[
            'text-3xl md:text-4xl font-black tracking-tight',
            isDarkMode ? 'text-white' : 'text-slate-900'
          ]"
        >
          Featured Brands
        </h1>

        <p 
          :class="[
            'mt-2',
            isDarkMode ? 'text-slate-300' : 'text-slate-500'
          ]"
        >
          Explore leading industry manufacturers, next-gen hardware innovators, and elite gaming gear ecosystems.
        </p>
      </div>

    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      
      <div
        v-for="item in techBrands"
        :key="item.id"
        :class="[
          'group rounded-3xl overflow-hidden border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl',
          isDarkMode 
            ? 'bg-dark border-slate-700/60 hover:border-sky-400/50 hover:shadow-black/50' 
            : 'bg-white border-slate-200 hover:border-blue-400'
        ]"
      >

        <div 
          :class="[
            'relative overflow-hidden h-[260px] flex items-center justify-center',
            isDarkMode ? 'bg-slate-900/40' : 'bg-slate-100'
          ]"
        >
          <img
            :src="item.imageURL"
            :alt="item.title"
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />

          <div class="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            {{ item.status || 'PARTNER' }}
          </div>

          <div class="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
            <button class="px-5 py-2 rounded-xl bg-white text-slate-900 font-bold hover:bg-blue-600 hover:text-white transition">
              View Ecosystem
            </button>
          </div>
        </div>

        <div class="p-5">

          <p :class="['text-sm font-semibold mb-2', isDarkMode ? 'text-sky-400' : 'text-blue-600']">
            {{ item.category }}
          </p>

          <h2
            :class="[
              'text-lg font-bold line-clamp-2 min-h-[56px]',
              isDarkMode ? 'text-white' : 'text-slate-900'
            ]"
          >
            {{ item.title }}
          </h2>

          <p
            :class="[
              'text-sm mt-2 line-clamp-2 min-h-[42px]',
              isDarkMode ? 'text-slate-300/90' : 'text-slate-500'
            ]"
          >
            {{ item.description }}
          </p>

          <div class="flex items-center justify-between mt-5">
            <div>
              <p :class="['text-sm uppercase tracking-wider font-bold opacity-60', isDarkMode ? 'text-slate-400' : 'text-slate-500']">
                Est. Products
              </p>
              <p :class="['text-xl font-black', isDarkMode ? 'text-red-400' : 'text-red-600']">
                {{ item.productCount.toLocaleString() }}+
              </p>
            </div>

            <div class="flex items-center gap-2">
              
              <button
                :class="[
                  'w-10 h-10 rounded-xl border flex items-center justify-center transition',
                  isDarkMode 
                    ? 'border-slate-700 text-slate-300 hover:border-red-400 hover:text-red-400 hover:bg-slate-800/40' 
                    : 'border-slate-200 text-slate-500 hover:border-red-400 hover:text-red-500'
                ]"
                title="Follow Brand"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
              </button>

              <button class="px-4 py-2 h-10 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition white-space-nowrap">
                Explore
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useDarkMode } from '../composables/useDarkMode'

const { isDarkMode } = useDarkMode()

const techBrands = [
  {
    id: 1,
    category: "Hardware & Laptops",
    title: "MSI (Micro-Star International)",
    description: "A global leader in gaming, content creation, Business & Productivity, and AIoT solutions.",
    productCount: 450,
    status: "OFFICIAL",
    imageURL: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800"
  },
  {
    id: 2,
    category: "Components & Displays",
    title: "ASUS & ROG",
    description: "Driven by innovation and committed to creating the ultimate PC gaming experiences via Republic of Gamers.",
    productCount: 620,
    status: "ELITE",
    imageURL: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800"
  },
  {
    id: 3,
    category: "PC Cases & Peripherals",
    title: "Corsair",
    description: "High-performance gear and technology for gamers, content creators, and PC enthusiasts globally.",
    productCount: 380,
    status: "POPULAR",
    imageURL: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800"
  },
  {
    id: 4,
    category: "Graphics & AI Processors",
    title: "NVIDIA",
    description: "The pioneer of GPU-accelerated computing, reshaping gaming graphics and deep learning networks.",
    productCount: 120,
    status: "PREMIUM",
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800"
  },
  {
    id: 5,
    category: "Processors & Graphics",
    title: "AMD",
    description: "Pushing the boundaries of high-performance computing, graphics, and visualization technologies.",
    productCount: 140,
    status: "OFFICIAL",
    imageURL: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
  },
  {
    id: 6,
    category: "Compute Power Houses",
    title: "Intel",
    description: "Industry giant producing world-class processors, architectures, and foundational tech infrastructure.",
    productCount: 210,
    status: "ELITE",
    imageURL: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800"
  },
  {
    id: 7,
    category: "Gaming Peripherals",
    title: "Razer",
    description: "The leading global lifestyle brand for gamers, renowned for premium lifestyle peripherals and ecosystems.",
    productCount: 290,
    status: "POPULAR",
    imageURL: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800"
  },
  {
    id: 8,
    category: "Peripherals & Audio",
    title: "Logitech G",
    description: "Focused on advancing performance and pushing boundaries of play through science and engineering.",
    productCount: 340,
    status: "OFFICIAL",
    imageURL: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800"
  },
  {
    id: 9,
    category: "Solid State Storage",
    title: "Samsung Electronics",
    description: "Global standard setter for consumer storage arrays, dynamic OLED monitors, and semiconductor speed.",
    productCount: 180,
    status: "PREMIUM",
    imageURL: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800"
  },
  {
    id: 10,
    category: "Performance Memory",
    title: "G.SKILL",
    description: "Enthusiast-grade memory modules engineered for extreme overclocking and absolute system reliability.",
    productCount: 95,
    status: "ELITE",
    imageURL: "https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?w=800"
  },
  {
    id: 11,
    category: "Thermal Solutions",
    title: "NZXT",
    description: "Crafting beautiful, award-winning PC cases, liquid coolers, and clean minimalist prebuilt software.",
    productCount: 130,
    status: "POPULAR",
    imageURL: "https://images.unsplash.com/photo-1626019310237-7708ce1dca46?w=800"
  },
  {
    id: 12,
    category: "Power & Cases",
    title: "EVGA",
    description: "Legendary architectures offering heavy duty modular power units tailored for tech enthusiasts.",
    productCount: 80,
    status: "LEGACY",
    imageURL: "https://images.unsplash.com/photo-1591489320442-9f17163013d3?w=800"
  },
  {
    id: 13,
    category: "Thermal Engineering",
    title: "Noctua",
    description: "Renowned premium quiet cooling components guaranteeing near-silent operation loops safely.",
    productCount: 75,
    status: "OFFICIAL",
    imageURL: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=800"
  },
  {
    id: 14,
    category: "Gaming Furniture",
    title: "Secretlab",
    description: "Ergonomic gaming chairs engineered precisely to deliver unmatched structural support for streams.",
    productCount: 60,
    status: "PREMIUM",
    imageURL: "https://images.unsplash.com/photo-1598550476439-6847785fce6e?w=800"
  },
  {
    id: 15,
    category: "Audio & Microphones",
    title: "Audio-Technica",
    description: "Studio grade acoustics mapping incredible depth channels cleanly for streamers and audiophiles.",
    productCount: 190,
    status: "OFFICIAL",
    imageURL: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800"
  },
  {
    id: 16,
    category: "Streaming Gear",
    title: "Elgato",
    description: "Leading provider of hardware and software for content creators, powered by Corsair ecosystems.",
    productCount: 85,
    status: "ELITE",
    imageURL: "https://images.unsplash.com/photo-1600541519463-eebe3426e6d1?w=800"
  },
  {
    id: 17,
    category: "Audio & Sound",
    title: "SteelSeries",
    description: "Pioneers of competitive gaming gear, specialized in surround sound technology frameworks.",
    productCount: 220,
    status: "POPULAR",
    imageURL: "https://images.unsplash.com/photo-1600080972464-8e5f35802117?w=800"
  },
  {
    id: 18,
    category: "Motherboards & GPUs",
    title: "Gigabyte & AORUS",
    description: "Delivering a comprehensive product lineup from ultra-durable motherboards to extreme gaming units.",
    productCount: 410,
    status: "OFFICIAL",
    imageURL: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=800"
  },
  {
    id: 19,
    category: "High-End Memory",
    title: "Kingston FURY",
    description: "High performance memory configurations offering blistering speeds for extreme system rigs.",
    productCount: 165,
    status: "POPULAR",
    imageURL: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800"
  },
  {
    id: 20,
    category: "Network Architecture",
    title: "ASUS ROG Networking",
    description: "Unprecedented bandwidth arrays ensuring high-speed packet delivery across massive local grids.",
    productCount: 55,
    status: "ELITE",
    imageURL: "https://images.unsplash.com/photo-1631553127988-30113c54fb3e?w=800"
  },
  {
    id: 21,
    category: "Display Technology",
    title: "BenQ ZOWIE",
    description: "E-Sports specific hardware tuned uniquely for fluid frame clarity and motion accuracy.",
    productCount: 110,
    status: "OFFICIAL",
    imageURL: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800"
  },
  {
    id: 22,
    category: "Liquid Cooling Engineering",
    title: "EKWB",
    description: "Premium custom loop hardware and water blocks designed flawlessly for computer enthusiasts.",
    productCount: 310,
    status: "PREMIUM",
    imageURL: "https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?w=800"
  },
  {
    id: 23,
    category: "Cases & Fans",
    title: "Lian Li",
    description: "Renowned aluminum case designs and unique daisy-chained RGB cooling structural systems.",
    productCount: 145,
    status: "ELITE",
    imageURL: "https://images.unsplash.com/photo-1589242180665-27a3c3f87057?w=800"
  },
  {
    id: 24,
    category: "Chassis & Power",
    title: "be quiet!",
    description: "Premium silent PC components prioritizing ultra-low noise levels across active system power arrays.",
    productCount: 115,
    status: "OFFICIAL",
    imageURL: "https://images.unsplash.com/photo-1563089145-599997674d42?w=800"
  },
  {
    id: 25,
    category: "Solid State Media",
    title: "Crucial Micron",
    description: "Industry-standard flash architectural designs delivering solid storage and memory compatibility.",
    productCount: 135,
    status: "PARTNER",
    imageURL: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800"
  },
  {
    id: 26,
    category: "Mainboards & Minis",
    title: "ASRock",
    description: "Mainboard innovation concepts focused closely on robust performance and balanced pricing tier values.",
    productCount: 260,
    status: "OFFICIAL",
    imageURL: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=800"
  },
  {
    id: 27,
    category: "Custom Storage",
    title: "Western Digital Black",
    description: "High capacity storage environments engineered dynamically to handle heavy asset loads cleanly.",
    productCount: 195,
    status: "POPULAR",
    imageURL: "https://images.unsplash.com/photo-1562408590-e32931084e23?w=800"
  },
  {
    id: 28,
    category: "Enthusiast Components",
    title: "Thermaltake",
    description: "Key peripheral manufacturer building high-end cooling matrix units and open-frame chassis loops.",
    productCount: 295,
    status: "OFFICIAL",
    imageURL: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
  }
]
</script>

<style scoped>
.bg-dark {
  background: linear-gradient(to bottom, #1e293b, #334155, #1e293b);
}
</style>