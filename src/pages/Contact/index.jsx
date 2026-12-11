import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Phone } from 'lucide-react'
import Header from '../../layout/Header'
import Footer from '../../layout/Footer'
import FAQAccordion from '../../components/FAQAccordion'
import OptimizedPicture from '../../components/OptimizedPicture'
import SEO from '../../components/SEO'
import { socialLinks } from '../../components/SocialLinks'

// A living room finished by Ceetech Crafts (from the portfolio folder)
import roomAvif from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (4).jpeg?w=480;640;810&format=avif&as=srcset&withoutEnlargement'
import roomWebp from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (4).jpeg?w=480;640;810&format=webp&as=srcset&withoutEnlargement'
import roomJpgSrcSet from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (4).jpeg?w=480;640;810&format=jpg&as=srcset&withoutEnlargement'
import roomJpg from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (4).jpeg?w=810&format=jpg&withoutEnlargement'

const EMAIL = 'ceetechfurnitureandinteriors9@gmail.com'
const WHATSAPP_TEXT = '?text=Hello%20Ceetech%20Crafts%2C%20I%27m%20interested%20in%20your%20services'

const phones = [
  { id: 'phone-primary', label: 'Phone (primary)', display: '+234 816 541 0110', e164: '+2348165410110' },
  { id: 'phone-secondary', label: 'Phone (secondary)', display: '+234 813 846 1999', e164: '+2348138461999' },
]
const [primaryPhone] = phones
const whatsappHref = (phone) => `https://wa.me/${phone.e164.slice(1)}${WHATSAPP_TEXT}`

const locations = [
  {
    name: 'Main office & factory',
    address: '2nd Entrance, Evbuabogun Sawmill, off Sapele Road, Benin City',
    href: 'https://maps.google.com/?q=2nd+Entrance+Ebvuabugun+Sawmill+Off+Sapele+Road+Benin+City',
  },
  {
    name: 'Evbuabogun showroom',
    address: 'No 2 Evbuabogun Road, off Sapele Road, Benin City',
    href: 'https://maps.google.com/?q=No+2+evbuabogun+road+sapele+Rd+Benin+city',
  },
  {
    name: 'Oka showroom',
    address: '40 Country Home Road, Oka, Benin City 300102, Edo State',
    href: 'https://maps.google.com/?q=40+Country+Home+Rd+Oka+Benin+City+300102+Edo',
  },
  {
    name: 'PLB Plaza showroom',
    address: 'Shop 9, PLB Plaza, Sapele Road, Benin City',
    href: 'https://maps.google.com/?q=Shop+9+PLB+Plaza+Sapele+Road+Benin+City',
  },
]

const faqs = [
  {
    question: 'Which areas do you serve?',
    answer:
      'We are based in Benin City, Edo State, where most of our work happens, and we also take on projects in other states across Nigeria.',
  },
  {
    question: 'Where are your factory and showrooms?',
    answer:
      'Our main office, factory and first showroom are together at Evbuabogun, off Sapele Road: the factory at 2nd Entrance, Evbuabogun Sawmill, and the showroom at No 2 Evbuabogun Road. Our other showrooms are at 40 Country Home Road, Oka, and Shop 9, PLB Plaza, Sapele Road, all in Benin City.',
  },
  {
    question: 'Do you upgrade existing furniture?',
    answer:
      'Yes. We offer refurbishment, repair and upgrade services for existing furniture to extend its life and refresh its appearance.',
  },
  {
    question: 'Do you offer any warranty?',
    answer:
      'We provide a one-year warranty covering defects in workmanship for furniture made by Ceetech Crafts. Normal wear, misuse and accidental damage are excluded. Contact us for the full terms.',
  },
  {
    question: 'How long does it take to make custom furniture?',
    answer:
      'It depends on the complexity of the piece. We give you an estimated timeline after an initial consultation, so get in touch and tell us what you need.',
  },
]

const contactSeoSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Ceetech Crafts',
    url: 'https://ceetechcrafts.com/contact',
    description: 'Contact Ceetech Crafts for furniture and interior services in Benin City, Edo State.',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Ceetech Crafts',
    url: 'https://ceetechcrafts.com',
    email: EMAIL,
    telephone: '+234-816-541-0110',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2nd Entrance, Evbuabogun Sawmill, off Sapele Road',
      addressLocality: 'Benin City',
      addressRegion: 'Edo State',
      addressCountry: 'NG',
    },
    areaServed: ['Benin City', 'Edo State', 'Nigeria'],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '07:00',
        closes: '18:00',
      },
    ],
    contactPoint: phones.map((phone) => ({
      '@type': 'ContactPoint',
      telephone: phone.e164,
      contactType: 'customer service',
      areaServed: 'NG',
      availableLanguage: ['en'],
    })),
    sameAs: socialLinks.filter((s) => s.name !== 'WhatsApp').map((s) => s.href),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  },
]

const WhatsAppIcon = socialLinks.find((s) => s.name === 'WhatsApp').Icon
const followLinks = socialLinks.filter((s) => s.name !== 'WhatsApp')

const primaryButton =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-ivory-gold px-8 py-3 text-lg font-semibold text-jet-black press hover:bg-warm-gold'
const rowButton =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-charcoal/25 px-4 text-sm font-medium text-charcoal press hover:border-charcoal hover:bg-light-cream'

// Clipboard API first; the textarea fallback covers older browsers and non-secure origins.
const writeClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const field = document.createElement('textarea')
    field.value = text
    field.setAttribute('readonly', '')
    field.style.position = 'fixed'
    field.style.opacity = '0'
    document.body.appendChild(field)
    field.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    field.remove()
    return ok
  }
}

const Contact = () => {
  const [copied, setCopied] = useState({ id: '', message: '' })
  const timer = useRef()
  // Focus moves inside the map's own document, so CSS :focus-visible can't see it.
  const [mapFocused, setMapFocused] = useState(false)
  const mapRef = useRef()

  useEffect(() => {
    // The page window blurs when focus enters the map frame and refocuses when it leaves.
    const check = () => setTimeout(() => setMapFocused(document.activeElement === mapRef.current))
    window.addEventListener('blur', check)
    window.addEventListener('focus', check)
    return () => {
      window.removeEventListener('blur', check)
      window.removeEventListener('focus', check)
    }
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async (id, text, what) => {
    const ok = await writeClipboard(text)
    setCopied({
      id: ok ? id : '',
      message: ok ? `${what} copied` : `Couldn't copy the ${what.toLowerCase()}. Select it and copy it instead.`,
    })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied({ id: '', message: '' }), 2500)
  }

  const copyButton = (id, text, what) => {
    const done = copied.id === id
    // Both icons and both words stay rendered and cross-fade, the icons with a slight shrink and
    // blur. The words share one grid cell, so the button keeps the width of "Copied" and the row
    // doesn't jump when the label changes.
    const swap = (shown) =>
      `transition-[opacity,transform,filter] duration-150 ease-out-strong ${
        shown ? 'scale-100 opacity-100 blur-0' : 'scale-75 opacity-0 blur-[2px]'
      }`
    const fade = (shown) => `[grid-area:1/1] transition-opacity duration-150 ease-out-strong ${shown ? 'opacity-100' : 'opacity-0'}`
    return (
      <button type="button" onClick={() => copy(id, text, what)} className={rowButton} aria-label={`Copy ${what.toLowerCase()}`}>
        <span className="relative h-4 w-4" aria-hidden="true">
          <Copy className={`absolute inset-0 h-4 w-4 ${swap(!done)}`} />
          <Check className={`absolute inset-0 h-4 w-4 ${swap(done)}`} />
        </span>
        <span className="grid justify-items-start" aria-hidden="true">
          <span className={fade(!done)}>Copy</span>
          <span className={fade(done)}>Copied</span>
        </span>
      </button>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Contact Ceetech Crafts | Furniture & Interior Services in Benin City"
        description="Contact Ceetech Crafts for custom furniture, interior design, installation, and training inquiries in Benin City, Edo State. Call, WhatsApp, or visit our factory and showrooms."
        keywords="contact ceetech crafts, furniture company contact benin city, interior design consultation benin, ceetech phone number, furniture showroom benin contact"
        canonical="https://ceetechcrafts.com/contact"
        ogType="website"
        schema={contactSeoSchema}
      />
      <Header />

      {/* Hero: the main way to reach us, in the first view */}
      <section className="on-dark bg-jet-black pt-32 pb-16 md:pb-20">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h1 className="mb-6 font-display text-4xl leading-tight text-white md:text-6xl">
                Get in <span className="text-ivory-gold">Touch</span>
              </h1>
              <p className="mb-8 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
                Call, send a WhatsApp message or visit us in Benin City. Consultations are free, and we usually reply within a few hours.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a href={whatsappHref(primaryPhone)} target="_blank" rel="noopener noreferrer" className={primaryButton}>
                  <WhatsAppIcon className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
                <a
                  href={`tel:${primaryPhone.e164}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-ivory-gold px-8 py-3 text-lg font-semibold text-ivory-gold press hover:bg-ivory-gold hover:text-jet-black"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  Call {primaryPhone.display}
                </a>
              </div>
            </div>
            <OptimizedPicture
              alt="Living room with a lit TV wall unit and display shelves finished by Ceetech Crafts"
              avifSrcSet={roomAvif}
              webpSrcSet={roomWebp}
              fallbackSrcSet={roomJpgSrcSet}
              fallbackSrc={roomJpg}
              sizes="(max-width: 1023px) 100vw, 540px"
              pictureClassName="block lg:col-span-5"
              className="aspect-[4/3] w-full rounded-2xl object-cover object-[50%_40%] lg:aspect-[4/5]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* Contact details */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <h2 className="mb-6 font-display text-3xl leading-tight text-charcoal md:text-5xl">Contact Details</h2>
              <p className="text-lg leading-relaxed text-charcoal/75">
                Both lines take calls and WhatsApp messages. For drawings, measurements or photos of your space, email works best.
              </p>
            </div>
            <div className="lg:col-span-8">
              <dl className="border-b border-charcoal/15">
                {phones.map((phone) => (
                  <div key={phone.id} className="grid gap-3 border-t border-charcoal/15 py-5 sm:grid-cols-[10rem_1fr] sm:items-center">
                    <dt className="text-charcoal/70">{phone.label}</dt>
                    <dd className="flex flex-col items-start gap-2">
                      <a
                        href={`tel:${phone.e164}`}
                        className="inline-flex min-h-11 items-center font-display text-2xl text-charcoal underline-offset-4 hover:underline md:text-3xl"
                      >
                        {phone.display}
                      </a>
                      <span className="flex flex-wrap gap-2">
                        <a href={`tel:${phone.e164}`} className={rowButton} aria-label={`Call ${phone.display}`}>
                          <Phone className="h-4 w-4" aria-hidden="true" />
                          Call
                        </a>
                        <a
                          href={whatsappHref(phone)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={rowButton}
                          aria-label={`WhatsApp ${phone.display}`}
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          WhatsApp
                        </a>
                        {copyButton(phone.id, phone.e164, `Phone number ${phone.display}`)}
                      </span>
                    </dd>
                  </div>
                ))}
                <div className="grid gap-3 border-t border-charcoal/15 py-5 sm:grid-cols-[10rem_1fr] sm:items-center">
                  <dt className="text-charcoal/70">Email</dt>
                  <dd className="flex flex-col items-start gap-2">
                    <a
                      href={`mailto:${EMAIL}?subject=Inquiry%20about%20Ceetech%20Crafts%20Services`}
                      className="inline-flex min-h-11 min-w-0 items-center break-all text-lg font-medium text-charcoal underline-offset-4 hover:underline md:text-xl"
                    >
                      {EMAIL}
                    </a>
                    {copyButton('email', EMAIL, 'Email address')}
                  </dd>
                </div>
                <div className="grid gap-3 border-t border-charcoal/15 py-5 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-charcoal/70">Opening hours</dt>
                  <dd className="text-lg text-charcoal">
                    Monday to Saturday, 7:00 AM to 6:00 PM
                    <span className="block text-charcoal/70">Closed on Sunday</span>
                  </dd>
                </div>
              </dl>
              <p className="sr-only" role="status" aria-live="polite">
                {copied.message}
              </p>
              {copied.message && !copied.id && (
                <p className="enter-fade mt-4 text-charcoal" aria-hidden="true">
                  {copied.message}
                </p>
              )}
              <p className="mt-8 text-charcoal/75">
                See our latest projects on{' '}
                {followLinks.map((link, i) => (
                  <span key={link.name}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-charcoal underline decoration-charcoal/40 underline-offset-4 hover:decoration-charcoal"
                    >
                      {link.name}
                    </a>
                    {i < followLinks.length - 2 ? ', ' : i === followLinks.length - 2 ? ' and ' : '.'}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Locations and map */}
      <section id="locations" className="scroll-mt-20 bg-light-cream py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <h2 className="mb-6 font-display text-3xl leading-tight text-charcoal md:text-5xl">Visit Us</h2>
              <p className="text-lg leading-relaxed text-charcoal/75">
                Our main office, factory and first showroom are together at Evbuabogun, off Sapele Road. Call ahead and we&apos;ll have someone ready to show you around.
              </p>
            </div>
            <ul className="border-b border-charcoal/15 lg:col-span-8">
              {locations.map((place) => (
                <li key={place.name}>
                  <a
                    href={place.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Directions to the ${place.name}, ${place.address} (opens Google Maps)`}
                    className="group flex items-center justify-between gap-6 border-t border-charcoal/15 px-2 py-6 transition-colors duration-200 hover:bg-white active:bg-white md:px-4"
                  >
                    <span>
                      <span className="block font-display text-2xl text-charcoal md:text-3xl">{place.name}</span>
                      <span className="mt-1 block max-w-xl text-charcoal/75">{place.address}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3 text-sm font-medium text-charcoal">
                      <span className="hidden sm:inline">Directions</span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/25 transition-colors duration-200 group-hover:border-ivory-gold group-hover:bg-ivory-gold">
                        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <figure className="mt-12 md:mt-16">
            <div className="overflow-hidden rounded-2xl border border-charcoal/15 bg-white data-[focused=true]:outline data-[focused=true]:outline-[3px] data-[focused=true]:outline-offset-[3px] data-[focused=true]:outline-charcoal" data-focused={mapFocused}>
              <iframe
                src="https://maps.google.com/maps?q=Evbuabogun+Road,+Benin+City&z=15&output=embed"
                className="block h-[22rem] w-full md:h-[28rem]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                ref={mapRef}
                title="Map of Evbuabogun Road, Benin City, where the Ceetech Crafts main office and factory are"
              ></iframe>
            </div>
            <figcaption className="mt-3 text-charcoal/75">The map shows Evbuabogun Road, home to our main office, factory and first showroom.</figcaption>
          </figure>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-10 max-w-4xl text-center">
            <h2 className="mb-4 font-display text-3xl text-charcoal md:text-4xl">Frequently Asked Questions</h2>
            <p className="text-charcoal/75">About where we work, our locations and what to expect.</p>
          </div>
          <FAQAccordion items={faqs} defaultIndex={-1} />
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Contact
