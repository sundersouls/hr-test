import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import type { Theme } from '@/types/general'

export const useThemeStore = defineStore('theme', () => {
  const theme = ref<Theme>(
    (localStorage.getItem('theme') as Theme) ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  )

  const isDark = computed(() => theme.value === 'dark')

  function setTheme(value: Theme) {
    theme.value = value
  }

  function toggleTheme() {
    theme.value = isDark.value ? 'light' : 'dark'
  }

  watch(
    theme,
    (value) => {
      document.documentElement.classList.toggle('dark', value === 'dark')
      localStorage.setItem('theme', value)
    },
    { immediate: true },
  )

  return {
    theme,
    isDark,
    setTheme,
    toggleTheme,
  }
})
