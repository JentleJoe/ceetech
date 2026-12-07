import { useEffect, useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// React Router keeps the scroll position between routes. Start each newly visited page at the
// top; leave back/forward (POP) alone. A link to another page's #section (e.g. /interiors#pop-painting)
// waits for that lazily loaded page to render the target, then scrolls to it.
// useLayoutEffect resets before paint in the browser; the prerender (SSR) pass uses useEffect
// to avoid React's server warning.
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

const ScrollToTop = () => {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()

  useIsomorphicLayoutEffect(() => {
    if (navigationType === 'POP') return
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }

    let frame
    let tries = 0
    const scrollToTarget = () => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        target.scrollIntoView({ block: 'start' })
      } else if (tries++ < 120) {
        frame = requestAnimationFrame(scrollToTarget)
      }
    }
    scrollToTarget()
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, navigationType])

  return null
}

export default ScrollToTop
