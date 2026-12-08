import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import SocialLinks from '../components/SocialLinks'
import logoVertical from '../assets/logoVertical.png?w=449'
import logoVerticalSmall from '../assets/logoVertical.png?w=224'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Furniture', href: '/furniture' },
  { name: 'Interiors', href: '/interiors' },
  { name: 'Academy', href: '/academy' },
]

// Ignore scroll movements smaller than this, so a resting finger or trackpad jitter
// doesn't flicker the header.
const SCROLL_TOLERANCE = 6

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  // `scrolled`: the page has left the very top, so the header needs its own solid background.
  // `hidden`: the visitor is scrolling down, so the header slides out of the way.
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const headerRef = useRef(null)
  const { pathname } = useLocation()

  // Close the mobile menu and show the header whenever the route changes.
  useEffect(() => {
    setIsMenuOpen(false)
    setHidden(false)
  }, [pathname])

  // Hide the header while scrolling down and bring it back as soon as the visitor scrolls up.
  // Reads are batched to one per frame.
  useEffect(() => {
    let lastY = Math.max(window.scrollY, 0)
    let frame = 0

    const update = () => {
      frame = 0
      // iOS rubber-banding can report a negative position at the top.
      const y = Math.max(window.scrollY, 0)
      setScrolled(y > 8)

      // Always show the header while it still sits over its own space at the top of the page.
      if (y <= (headerRef.current?.offsetHeight ?? 0)) {
        setHidden(false)
        lastY = y
        return
      }

      const delta = y - lastY
      if (Math.abs(delta) < SCROLL_TOLERANCE) return
      setHidden(delta > 0)
      lastY = y
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // Escape, or a tap anywhere outside the header, closes the mobile menu.
  useEffect(() => {
    if (!isMenuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setIsMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [isMenuOpen])

  const menuLabel = isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
  // Never slide away while the mobile menu is open.
  const isHidden = hidden && !isMenuOpen

  return (
    // Slides with a strong ease-out: in over 300ms, out a little faster over 200ms.
    // Keyboard focus landing inside a hidden header brings it back.
    // Under reduced motion the global rule makes the slide instant.
    <header
      ref={headerRef}
      onFocus={() => setHidden(false)}
      className={`on-dark fixed inset-x-0 top-0 z-[100] transition-transform ease-out-strong ${
        isHidden ? '-translate-y-full duration-200' : 'translate-y-0 duration-300'
      }`}
    >
      {/* Over the hero: a soft gradient keeps the white links readable on the photo. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-jet-black/60 via-jet-black/25 to-transparent transition-opacity duration-200 ease-out ${
          scrolled ? 'opacity-0' : 'opacity-100'
        }`}
      />
      {/* Anywhere else on the page: a solid bar, since the content behind can be light. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border-b border-white/10 bg-jet-black shadow-[0_8px_24px_-12px_rgb(7_7_7/0.5)] transition-opacity duration-200 ease-out ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        className={`relative container mx-auto px-4 transition-[padding] duration-200 ease-out ${scrolled ? 'py-3' : 'py-6'}`}
      >
        <nav aria-label="Main" className="flex items-center justify-between">
          <Link to="/" aria-label="Ceetech Crafts, home" className="rounded-sm transition-opacity duration-200 hover:opacity-80">
            <img
              src={logoVertical}
              srcSet={`${logoVerticalSmall} 224w, ${logoVertical} 449w`}
              sizes="(max-width: 768px) 112px, 185px"
              alt=""
              // The file's real size, so the browser reserves the logo's width before it
              // downloads and the desktop links don't slide sideways when it arrives.
              width={449}
              height={272}
              className={`w-auto transition-[height] duration-200 ease-out ${scrolled ? 'h-12' : 'h-16'}`}
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
          </Link>

          {/* Desktop navigation */}
          <ul className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  end={item.href === '/'}
                  className={({ isActive }) =>
                    `relative block py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                      isActive ? 'text-ivory-gold' : 'text-white hover:text-ivory-gold'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.name}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 bottom-0 h-px bg-ivory-gold transition-opacity duration-200 ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center">
            <Link
              to="/contact"
              className="hidden lg:block rounded-lg bg-ivory-gold px-6 py-2.5 text-sm font-medium text-jet-black press hover:bg-warm-gold"
            >
              Contact Us
            </Link>

            <button
              type="button"
              className="lg:hidden -mr-2.5 p-2.5 text-white press"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={menuLabel}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              {/* Both icons stay mounted and cross-fade; a slight blur and scale blend the swap. */}
              <span className="relative block h-6 w-6" aria-hidden="true">
                <Menu
                  className={`absolute inset-0 h-6 w-6 transition-[opacity,transform,filter] duration-150 ease-out ${
                    isMenuOpen ? 'scale-75 opacity-0 blur-[2px]' : 'scale-100 opacity-100 blur-0'
                  }`}
                />
                <X
                  className={`absolute inset-0 h-6 w-6 transition-[opacity,transform,filter] duration-150 ease-out ${
                    isMenuOpen ? 'scale-100 opacity-100 blur-0' : 'scale-75 opacity-0 blur-[2px]'
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile navigation: unfolds from under the bar and folds back up, as part of the header.
            The grid row animates from 0fr to 1fr, so the menu's real height is never hard-coded.
            Opens over 300ms, closes a little faster over 250ms. While closed it is `invisible`,
            which takes its links out of the tab order once the closing animation has finished. */}
        <div
          className={`lg:hidden grid transition-[grid-template-rows,opacity,visibility] ease-out-strong ${
            isMenuOpen ? 'visible grid-rows-[1fr] opacity-100 duration-300' : 'invisible grid-rows-[0fr] opacity-0 duration-250'
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <div
              id="mobile-navigation"
              className="mt-4 rounded-lg bg-jet-black/95 px-3 py-3 shadow-[0_16px_40px_-12px_rgb(0_0_0/0.6)] backdrop-blur-sm"
            >
              <ul className="flex flex-col">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <NavLink
                      to={item.href}
                      end={item.href === '/'}
                      className={({ isActive }) =>
                        `block rounded-md px-3 py-3 text-base font-medium transition-colors duration-200 ${
                          isActive ? 'bg-ivory-gold/10 text-ivory-gold' : 'text-white hover:bg-white/5 hover:text-ivory-gold'
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className="mt-3 block rounded-lg bg-ivory-gold px-4 py-3 text-center text-base font-medium text-jet-black press hover:bg-warm-gold"
              >
                Contact Us
              </Link>

              <div className="mt-4 border-t border-white/10 px-3 pt-4">
                <p className="mb-3 text-sm text-white/70">Follow us</p>
                <SocialLinks
                  className="flex gap-3"
                  linkClassName="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-white press hover:bg-ivory-gold hover:text-jet-black"
                  iconClassName="h-5 w-5"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
