import { createRouter, createWebHashHistory } from 'vue-router'

// Components
import FormRegister from '../components/FromRegister.vue'
import FormLogin from '../components/FromLogin.vue'
import ServicePage from '../components/ServicePage.vue'
import ContactPage from '../components/ContactPage.vue'
import AboutPage from '../components/AboutPage.vue'

const routes = [
  // Register
  {
    path: '/register',
    name: 'register',
    component: FormRegister
  },

  // Login
  {
    path: '/login',
    name: 'login',
    component: FormLogin
  },

  // Default Redirect
  {
    path: '/',
    redirect: '/home'
  },

  // Home Layout + Nested Routes
  {
    path: '/home',
    component: () => import('../components/HomeLayout.vue'),
    children: [
      // Home Page
      {
        path: '',
        name: 'home',
        component: () => import('../views/Home.vue')
      },

      // All Products
      {
        path: 'all-products',
        name: 'all-products',
        component: () => import('../views/AllProducts.vue')
      },

      // Best Sellers
      {
        path: 'best-sellers',
        name: 'best-sellers',
        component: () => import('../views/BestSellers.vue')
      },

      // Promotions
      {
        path: 'promotions',
        name: 'promotions',
        component: () => import('../views/Promotions.vue')
      },

      // Gaming PCs
      {
        path: 'gaming-pcs',
        name: 'gaming-pcs',
        component: () => import('../views/GamingPcs.vue')
      },

      // Latest Products
      {
        path: 'latest-products',
        name: 'latest-products',
        component: () => import('../views/LatestProducts.vue')
      },

// Brands
       {
         path: 'brands',
         name: 'brands',
         component: () => import('../views/Brands.vue')
       },

       // Favorites
       {
         path: 'favorites',
         name: 'favorites',
         component: () => import('../views/Favorites.vue')
       },

       // Cart
       {
         path: 'cart',
         name: 'cart',
         component: () => import('../views/Cart.vue')
       }
     ]
   },

  // Service Page
  {
    path: '/service',
    name: 'service',
    component: ServicePage
  },

  // Services Page (Hide Shop Elements)
  {
    path: '/services',
    name: 'services',
    component: () => import('../components/ServicePage.vue'),
    meta: {
      hideShopElements: true
    }
  },

  // Contact Page
  {
    path: '/contact',
    name: 'contact',
    component: ContactPage
  },

  // About Page
  {
    path: '/about',
    name: 'about',
    component: AboutPage
  },

  // 404 Page Redirect
  {
    path: '/:pathMatch(.*)*',
    redirect: '/home'
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router