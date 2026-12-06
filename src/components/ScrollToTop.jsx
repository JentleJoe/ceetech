import { useEffect, useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// React Router keeps the scroll position between routes. Start each newly visited page at the
// top; leave back/forward (POP) and in-page #hash links alone.
// useLayoutEffect resets before paint in the browser; the prerender (SSR) pass uses useEffect
// to avoid React's server warning.
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

const ScrollToTop = () => {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()

  useIsomorphicLayoutEffect(() => {
    if (navigationType === 'POP' || hash) return
    window.scrollTo(0, 0)
  }, [pathname, hash, navigationType])

  return null
}

export default ScrollToTop
