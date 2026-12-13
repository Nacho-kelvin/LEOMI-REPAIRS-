import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scrolls to top (or to a #hash target) on navigation and moves focus to <main> for keyboard/screen-reader users. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, hash])
  return null
}
