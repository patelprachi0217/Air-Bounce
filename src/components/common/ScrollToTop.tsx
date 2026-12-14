import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Every time the page (route) changes, jump back to the top.
// Without this, a new page can open already scrolled down.
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
export default ScrollToTop