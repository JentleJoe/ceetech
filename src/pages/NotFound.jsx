import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Header from '../layout/Header'
import Footer from '../layout/Footer'

const destinations = [
  { name: 'Furniture', href: '/furniture', note: 'Custom furniture for homes and offices' },
  { name: 'Interiors', href: '/interiors', note: 'Interior design and finishing' },
  { name: 'Academy', href: '/academy', note: 'Furniture making training' },
  { name: 'Contact', href: '/contact', note: 'Talk to our team' },
]

const NotFound = () => {
  const { pathname } = useLocation()
  // The page is prerendered at /404, so the requested path is only known in the browser.
  const [missingPath, setMissingPath] = useState('')
  useEffect(() => {
    setMissingPath(pathname === '/404' ? '' : pathname)
  }, [pathname])

  return (
    <div className="min-h-screen bg-jet-black text-white">
      <Header />

      <main className="on-dark container mx-auto flex min-h-[85vh] flex-col justify-center px-4 pt-36 pb-20">
        <div className="max-w-3xl">
          <h1 className="font-display text-5xl leading-[1.05] text-ivory-gold md:text-7xl">
            We couldn&rsquo;t find that page
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            Error 404.{' '}
            {missingPath ? (
              <>
                There&rsquo;s nothing at <span className="font-medium text-white [overflow-wrap:anywhere]">{missingPath}</span>. The link may be
                out of date or mistyped.
              </>
            ) : (
              'The link may be out of date or mistyped.'
            )}{' '}
            Here&rsquo;s where to find what you came for.
          </p>

          <Link
            to="/"
            className="mt-10 inline-flex items-center gap-2 rounded-lg bg-ivory-gold px-6 py-3 text-base font-medium text-jet-black transition-colors duration-200 hover:bg-warm-gold"
          >
            Back to home
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <nav aria-label="Popular pages" className="mt-16 max-w-4xl border-t border-white/10">
          <ul className="grid sm:grid-cols-2">
            {destinations.map((item) => (
              <li key={item.href} className="border-b border-white/10">
                <Link
                  to={item.href}
                  className="group flex items-center justify-between gap-4 py-5 pr-2 transition-colors duration-200 sm:pr-8"
                >
                  <span>
                    <span className="block font-display text-2xl text-white transition-colors duration-200 group-hover:text-ivory-gold">
                      {item.name}
                    </span>
                    <span className="mt-1 block text-sm text-white/60">{item.note}</span>
                  </span>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-white/40 transition-[color,transform] duration-200 group-hover:translate-x-1 group-hover:text-ivory-gold"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>

      <div className="border-t border-white/10">
        <Footer />
      </div>
    </div>
  )
}

export default NotFound
