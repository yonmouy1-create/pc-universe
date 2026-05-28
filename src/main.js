import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/index.js'
import 'bootstrap-icons/font/bootstrap-icons.json'
// main.js
import '@tabler/icons-webfont/dist/tabler-icons.min.css'  // ✅ correct path

const app = createApp(App)
createApp(App)
app.use(router)
.mount('#app')
