import { useCallback, useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'theme'

/** Resolve the initial theme: saved preference first, then OS preference. */
function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'

  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

/**
 * Manages the active colour theme.
 * - Respects the OS preference on first visit.
 * - Persists only a manual selection to localStorage.
 * - Follows live OS changes until the user picks a theme themselves.
 */
export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)
  const userChosen = useRef(false)

  // Reflect the theme on <html>; persist only manual choices.
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    if (userChosen.current) {
      window.localStorage.setItem(STORAGE_KEY, theme)
    }
  }, [theme])

  // Track OS changes only while the user has not made a manual choice.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (event) => {
      if (!window.localStorage.getItem(STORAGE_KEY)) {
        setTheme(event.matches ? 'dark' : 'light')
      }
    }

    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  const toggleTheme = useCallback(() => {
    userChosen.current = true
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, toggleTheme }
}
