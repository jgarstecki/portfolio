import { useEffect, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { arrived } from './pageArrival'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  // Before paint, so a page that slides in arrives at its top. Instant on purpose: the page's smooth
  // scrolling would otherwise glide there from the old page's position, and the case studies' scroll
  // snapping would stop it halfway down, with the sheets mid-fall
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    arrived()
  }, [pathname])

  return null
}
