import { ref, computed } from 'vue'

const cartItems = ref(JSON.parse(localStorage.getItem('cart') || '[]'))
const favoriteItems = ref(JSON.parse(localStorage.getItem('favorites') || '[]'))

export function useCart() {
  const addToCart = (product) => {
    const existingItem = cartItems.value.find(item => item.id === product.id)
    if (!existingItem) {
      cartItems.value.push({ ...product, quantity: 1 })
      localStorage.setItem('cart', JSON.stringify(cartItems.value))
      return true
    }
    return false
  }

  const addToFavorites = (product) => {
    const existingItem = favoriteItems.value.find(item => item.id === product.id)
    if (!existingItem) {
      favoriteItems.value.push(product)
      localStorage.setItem('favorites', JSON.stringify(favoriteItems.value))
      return true
    }
    return false
  }

  const cartCount = computed(() => cartItems.value.length)
  const favoritesCount = computed(() => favoriteItems.value.length)

  return {
    cartItems,
    favoriteItems,
    addToCart,
    addToFavorites,
    cartCount,
    favoritesCount
  }
}