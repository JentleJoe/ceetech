import { useEffect, useState } from 'react'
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

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { pathname } = useLocation()

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!isMenuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isMenuOpen])

  const menuLabel = isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'

  return (
    <header className="on-dark absolute inset-x-0 top-0 z-[100] bg-gradient-to-b from-jet-black/60 via-jet-black/25 to-transparent">
      <div className="container mx-auto px-4 py-6">
        <nav aria-label="Main" className="flex items-center justify-between">
          <Link to="/" aria-label="Ceetech Crafts, home" className="rounded-sm transition-opacity duration-200 hover:opacity-80">
            <img
              src={logoVertical}
              srcSet={`${logoVerticalSmall} 224w, ${logoVertical} 449w`}
              sizes="(max-width: 768px) 112px, 185px"
              alt=""
              className="h-16 w-auto"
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
              className="hidden lg:block rounded-lg bg-ivory-gold px-6 py-2.5 text-sm font-medium text-jet-black transition-colors duration-200 hover:bg-warm-gold"
            >
              Contact Us
            </Link>

            <button
              type="button"
              className="lg:hidden -mr-2.5 p-2.5 text-white"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={menuLabel}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {/* Mobile navigation */}
        <div
          id="mobile-navigation"
          hidden={!isMenuOpen}
          className="lg:hidden mt-4 rounded-lg bg-jet-black/95 px-3 py-3 shadow-[0_16px_40px_-12px_rgb(0_0_0/0.6)] backdrop-blur-sm"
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
            className="mt-3 block rounded-lg bg-ivory-gold px-4 py-3 text-center text-base font-medium text-jet-black transition-colors duration-200 hover:bg-warm-gold"
          >
            Contact Us
          </Link>

          <div className="mt-4 border-t border-white/10 px-3 pt-4">
            <p className="mb-3 text-sm text-white/70">Follow us</p>
            <SocialLinks
              className="flex gap-3"
              linkClassName="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-white transition-colors duration-200 hover:bg-ivory-gold hover:text-jet-black"
              iconClassName="h-5 w-5"
            />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
