import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { socialLinks } from './SocialLinks'

// A floating WhatsApp button, so visitors can message the business from anywhere on a page.
// It appears only once the hero has scrolled fully out of view, because every hero already
// carries its own WhatsApp button.
// The focus ring is black inside gold, so it reads on both light and dark sections.
// It stays mounted and eases in and out: rising 8px and growing from 90% over 200ms, leaving
// faster over 150ms. While hidden it is `invisible`, so it can't be tapped or tabbed to.
const whatsapp = socialLinks.find((s) => s.name === 'WhatsApp')

const FloatingSocialBar = () => {
  const [heroGone, setHeroGone] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => {
      // The hero is each page's first section. Until the page has rendered one, stay hidden.
      const hero = document.querySelector('section')
      setHeroGone(hero ? hero.getBoundingClientRect().bottom <= 0 : false)
    }
    // Re-check after the new page has rendered.
    const frame = requestAnimationFrame(onScroll)
    // Capture so a scrolling <body> is heard as well as the window.
    window.addEventListener('scroll', onScroll, { passive: true, capture: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll, { capture: true })
    }
  }, [pathname])

  return (
    <a
      href={whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsapp.label}
      title={whatsapp.label}
      aria-hidden={!heroGone}
      tabIndex={heroGone ? undefined : -1}
      className={`fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-ivory-gold text-jet-black shadow-[0_10px_28px_-8px_rgb(7_7_7/0.45)] transition-[opacity,transform,visibility,background-color] ease-out-strong active:scale-[0.97] ${
        heroGone ? 'visible translate-y-0 scale-100 opacity-100 duration-200' : 'invisible translate-y-2 scale-90 opacity-0 duration-150'
      } hover:bg-warm-gold focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_hsl(var(--jet-black)),0_0_0_6px_hsl(var(--ivory-gold))] lg:bottom-6 lg:right-6`}
    >
      <whatsapp.Icon className="h-7 w-7" />
    </a>
  )
}

export default FloatingSocialBar
