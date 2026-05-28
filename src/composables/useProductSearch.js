import { ref } from 'vue'

// Global Search State
const searchQuery = ref('')

export function useProductSearch() {
  return {
    searchQuery
  }
}