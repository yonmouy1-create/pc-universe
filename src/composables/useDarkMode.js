import { ref } from 'vue'

// បង្កើត Global State មួយដែលអាចប្រើបានគ្រប់ File ទាំងអស់
const isDarkMode = ref(localStorage.getItem('theme') === 'dark')

export function useDarkMode() {
  const toggleDarkMode = () => {
    isDarkMode.value = !isDarkMode.value
    
    // រក្សាទុកស្ថានភាពចុងក្រោយក្នុង Browser (ទោះជើង Re-load Web ក៏មិនបាត់)
    if (isDarkMode.value) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }

  // មុខងារហៅដំណើរការដំបូងពេលបើក Web ភ្លាម (Check លក្ខខណ្ឌចាស់)
  const initDarkMode = () => {
    if (isDarkMode.value) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  } 

  return {
    isDarkMode,
    toggleDarkMode,
    initDarkMode
  }
}