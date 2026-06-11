import { ref, readonly } from 'vue'

export type Theme = 'dark' | 'light'

// Detect initial preference: localStorage → system preference → dark fallback
function getInitialTheme(): Theme {
  const stored = localStorage.getItem('aura-theme') as Theme | null
  if (stored === 'dark' || stored === 'light') return stored
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

// ─── Singleton reactive state ──────────────────────────────────────────────
const _theme = ref<Theme>(getInitialTheme())

function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.setAttribute('data-theme', theme)
  localStorage.setItem('aura-theme', theme)
}

// Apply immediately on module load (before Vue mounts, prevents FOUC)
applyTheme(_theme.value)

export function useTheme() {
  const theme = _theme

  const setTheme = (t: Theme) => {
    _theme.value = t
    applyTheme(t)
  }

  const toggleTheme = () => setTheme(_theme.value === 'dark' ? 'light' : 'dark')

  return { theme: readonly(theme), setTheme, toggleTheme }
}
