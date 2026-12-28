import { useEffect, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { arrived } from './pageArrival'
import { countPage } from '../visits'

// The last page counted: a development render runs effects twice
let counted = ''

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useEffect(() => {
    if (counted === pathname) return
    counted = pathname
    countPage(pathname)
  }, [pathname])

  // Before paint, so a page that slides in arrives at its top. Instant on purpose: the page's smooth
  // scrolling would otherwise glide there from the old page's position
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    arrived()
  }, [pathname])

  return null
}
