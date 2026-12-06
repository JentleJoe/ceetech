import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import SocialLinks from '../components/SocialLinks'
import logoHorizontal from '../assets/logoHorizontal.png'

const services = [
  { page: 'Furniture', href: '/furniture', items: ['Custom Furniture', 'Kitchen Cabinets', 'Office Workstations'] },
  { page: 'Interiors', href: '/interiors', items: ['Interior Design', 'POP Ceiling', 'Tiling & Flooring'] },
]

const quickLinks = [
  { name: 'About Us', href: '/about' },
  { name: 'Academy', href: '/academy' },
  { name: 'Contact Us', href: '/contact' },
]

const linkClass = 'inline-block py-1 text-white/70 transition-colors duration-200 hover:text-ivory-gold'
const headingClass = 'mb-5 text-base font-semibold text-ivory-gold'

const Footer = () => {
  return (
    <footer className="on-dark bg-jet-black text-white">
      <div className="container mx-auto px-4 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Company info */}
          <div className="md:col-span-2 lg:col-span-4">
            <Link to="/" aria-label="Ceetech Crafts, home" className="inline-block rounded-sm transition-opacity duration-200 hover:opacity-80">
              <img src={logoHorizontal} alt="" className="h-10 w-auto" loading="lazy" decoding="async" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              Professional furniture manufacturing and interior design services in Benin City. Creating quality furniture and beautiful spaces since 2019.
            </p>
            <address className="mt-6 space-y-3 text-sm not-italic text-white/70">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ivory-gold" aria-hidden="true" />
                <span>Factory: 2nd Entrance Evbuabogun sawmill opposite ekae market, Sapele Rd, Benin City</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-ivory-gold" aria-hidden="true" />
                <a href="tel:+2348138461999" className="transition-colors duration-200 hover:text-ivory-gold">
                  +234 813 846 1999
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-ivory-gold" aria-hidden="true" />
                <a href="mailto:ceetechfurnitureandinteriors9@gmail.com" className="min-w-0 transition-colors duration-200 [overflow-wrap:anywhere] hover:text-ivory-gold">
                  ceetechfurnitureandinteriors9@gmail.com
                </a>
              </p>
            </address>
          </div>

          {/* Services */}
          <nav aria-labelledby="footer-services" className="lg:col-span-3">
            <h2 id="footer-services" className={headingClass}>Our Services</h2>
            <ul className="space-y-6 text-sm">
              {services.map((group) => (
                <li key={group.href}>
                  <Link to={group.href} className="group inline-flex items-center gap-1 py-1 font-medium text-white transition-colors duration-200 hover:text-ivory-gold">
                    {group.page}
                    <ArrowRight className="h-3.5 w-3.5 text-white/50 transition-colors duration-200 group-hover:text-ivory-gold" aria-hidden="true" />
                  </Link>
                  <ul className="mt-1 space-y-1.5 text-white/70">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </nav>

          {/* Quick links */}
          <nav aria-labelledby="footer-links" className="lg:col-span-2">
            <h2 id="footer-links" className={headingClass}>Quick Links</h2>
            <ul className="space-y-1.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className={linkClass}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Hours and social */}
          <div className="lg:col-span-3">
            <h2 className={headingClass}>Connect With Us</h2>
            <h3 className="mb-2 text-sm font-medium text-white">Business Hours</h3>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm text-white/70">
              <dt>Mon – Sat</dt>
              <dd className="tabular-nums">7:00 AM – 6:00 PM</dd>
              <dt>Sunday</dt>
              <dd>Closed</dd>
            </dl>

            <h3 className="mt-8 mb-3 text-sm font-medium text-white">Follow Us</h3>
            <SocialLinks
              className="flex gap-2"
              linkClassName="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-white transition-colors duration-200 hover:bg-ivory-gold hover:text-jet-black"
              iconClassName="h-[18px] w-[18px]"
            />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-white/60">
              &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> Ceetech Crafts. All rights reserved.
            </p>
            <p className="mt-1 text-white/60">Crafting Quality Furniture &amp; Interiors Since 2019</p>
          </div>

          <a
            href="https://joshuaoseghale.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 self-start py-1 text-white/60 transition-colors duration-200 hover:text-ivory-gold md:self-auto"
          >
            Built by <span className="font-medium text-white group-hover:text-ivory-gold">Joshua Oseghale</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
