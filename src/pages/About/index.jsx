import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import Header from '../../layout/Header'
import Footer from '../../layout/Footer'
import OptimizedPicture from '../../components/OptimizedPicture'
import SEO from '../../components/SEO'
import { socialLinks } from '../../components/SocialLinks'

// Import images
import workshopAvif from '../../assets/workshop.jpg?w=640;960;1280;1600;1920&format=avif&as=srcset&withoutEnlargement'
import workshopWebp from '../../assets/workshop.jpg?w=640;960;1280;1600;1920&format=webp&as=srcset&withoutEnlargement'
import workshopJpgSrcSet from '../../assets/workshop.jpg?w=640;960;1280;1600;1920&format=jpg&as=srcset&withoutEnlargement'
import workshopJpg from '../../assets/workshop.jpg?w=1600&format=jpg&withoutEnlargement'
import workmanAvif from '../../assets/workman.jpg?w=480;640;768;960;1200;1600&format=avif&as=srcset&withoutEnlargement'
import workmanWebp from '../../assets/workman.jpg?w=480;640;768;960;1200;1600&format=webp&as=srcset&withoutEnlargement'
import workmanJpgSrcSet from '../../assets/workman.jpg?w=480;640;768;960;1200;1600&format=jpg&as=srcset&withoutEnlargement'
import workmanJpg from '../../assets/workman.jpg?w=960&format=jpg&withoutEnlargement'

const aboutSeoSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Ceetech Crafts',
    url: 'https://ceetechcrafts.com/about',
    description: 'Learn about Ceetech Crafts, a furniture manufacturer and interior design company in Benin City, Edo State.',
    isPartOf: {
      '@type': 'WebSite',
      name: 'Ceetech Crafts',
      url: 'https://ceetechcrafts.com',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Ceetech Crafts',
    url: 'https://ceetechcrafts.com',
    telephone: '+234-816-541-0110',
    foundingDate: '2019',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2nd Entrance Ebvuabugun Sawmill Off Sapele Road',
      addressLocality: 'Benin City',
      addressRegion: 'Edo State',
      addressCountry: 'NG',
    },
    areaServed: ['Benin City', 'Edo State', 'Nigeria'],
    sameAs: socialLinks.filter((s) => s.name !== 'WhatsApp').map((s) => s.href),
  },
]

const facts = [
  { term: 'Founded', detail: '2019, in Benin City' },
  { term: 'Locations', detail: 'Our factory on Sapele Road and three showrooms' },
  { term: 'Customers', detail: '200+ homes and businesses served across Edo State' },
]

const services = [
  {
    to: '/furniture',
    title: 'Custom Furniture',
    text: 'Residential and commercial furniture tailored to your specific needs and space requirements.',
  },
  {
    to: '/interiors',
    title: 'Interior Design',
    text: 'Complete interior transformations including space planning, design consultation, and execution.',
  },
  {
    to: '/interiors#pop-painting',
    title: 'Installation Services',
    text: 'POP ceiling installation, tiling, flooring, and complete renovation services.',
  },
  {
    to: '/academy',
    title: 'Training Academy',
    text: 'Professional training in furniture design, interior decoration, and business skills.',
  },
]

const whyChooseUs = [
  { title: 'Local Manufacturing', description: 'We manufacture right here in Benin City, ensuring quality control and supporting the local economy.' },
  { title: 'Custom Solutions', description: 'Every project is tailored to your specific requirements, space, and budget.' },
  { title: 'End-to-End Service', description: 'From initial consultation to final installation, we handle every aspect of your project.' },
  { title: 'Fair Pricing', description: 'Competitive prices without compromising on quality or service delivery.' },
]

const WHATSAPP_HREF =
  'https://wa.me/2348138461999?text=Hello%20Ceetech%20Crafts%2C%20I%27m%20interested%20in%20your%20services'

const WhatsAppIcon = socialLinks.find((s) => s.name === 'WhatsApp').Icon
const followLinks = socialLinks.filter((s) => s.name !== 'WhatsApp')

const primaryButton =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-ivory-gold px-8 py-3 text-lg font-semibold text-jet-black transition-colors duration-200 hover:bg-warm-gold'

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="About Ceetech Crafts | Furniture & Interior Company in Benin City"
        description="Learn about Ceetech Crafts, a Benin City furniture manufacturer and interior design company delivering custom furniture, installations, and professional training."
        keywords="about ceetech crafts, furniture company benin city, furniture manufacturer edo state, interior design company benin, custom furniture benin"
        canonical="https://ceetechcrafts.com/about"
        ogType="website"
        schema={aboutSeoSchema}
      />
      <Header />

      {/* Hero */}
      <section className="on-dark relative flex min-h-[60vh] items-center overflow-hidden pt-32 pb-16">
        <OptimizedPicture
          alt=""
          avifSrcSet={workshopAvif}
          webpSrcSet={workshopWebp}
          fallbackSrcSet={workshopJpgSrcSet}
          fallbackSrc={workshopJpg}
          sizes="100vw"
          pictureClassName="absolute inset-0 block"
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 font-display text-4xl leading-tight text-white drop-shadow-lg md:text-6xl">
              About <span className="text-ivory-gold">Ceetech Crafts</span>
            </h1>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-white/90 drop-shadow-md md:text-xl">
              Crafted to inspire. Your trusted partner for custom furniture, interior design, and professional training.
            </p>
          </div>
        </div>
      </section>

      {/* Our story */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="mb-6 font-display text-3xl leading-tight text-charcoal md:text-5xl">Our Story</h2>
              <div className="space-y-5 text-lg leading-relaxed text-charcoal/80">
                <p>
                  At Ceetech Crafts, every detail tells a story. Since 2019 we have grown from a passion project in Benin City into a destination for custom furniture and interior design. Our factory on Sapele Road is both our manufacturing hub and our main showroom, where visitors can watch the whole creation process firsthand.
                </p>
                <p>
                  We are not just furniture makers. From residential kitchens to commercial offices, and from POP ceilings to complete interior renovations, we handle every part of transforming a space.
                </p>
                <p>
                  Through the Ceetech Academy, we also train the next generation of furniture craftsmen and interior designers, so quality craftsmanship keeps thriving in our community.
                </p>
              </div>
            </div>
            <OptimizedPicture
              alt="Craftsman assembling a wooden panel in a furniture workshop"
              avifSrcSet={workmanAvif}
              webpSrcSet={workmanWebp}
              fallbackSrcSet={workmanJpgSrcSet}
              fallbackSrc={workmanJpg}
              sizes="(max-width: 1024px) 100vw, 50vw"
              pictureClassName="block"
              className="aspect-[4/3] w-full rounded-2xl object-cover lg:aspect-[4/5]"
            />
          </div>
        </div>
      </section>

      {/* Mission and facts */}
      <section className="on-dark bg-charcoal py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="mb-6 font-display text-3xl text-ivory-gold md:text-5xl">Our Mission</h2>
              <p className="text-xl leading-relaxed text-white/85 md:text-2xl md:leading-relaxed">
                We don&apos;t just design interiors; we craft experiences. Our mission is to be Nigeria&apos;s leading furniture manufacturer and interior design company, combining traditional craftsmanship with modern innovation to turn ordinary spaces into ones that reflect the people who use them.
              </p>
            </div>
            <dl className="self-end border-b border-white/20 lg:col-span-5">
              {facts.map((fact) => (
                <div key={fact.term} className="grid grid-cols-[7rem_1fr] gap-4 border-t border-white/20 py-5">
                  <dt className="font-display text-lg text-ivory-gold">{fact.term}</dt>
                  <dd className="text-white/85">{fact.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <h2 className="mb-6 font-display text-3xl leading-tight text-charcoal md:text-5xl">What We Do</h2>
              <p className="text-lg leading-relaxed text-charcoal/75">
                Four services under one roof, from the workshop to the finished room.
              </p>
            </div>
            <ul className="border-b border-charcoal/15 lg:col-span-8">
              {services.map((service) => (
                <li key={service.title}>
                  <Link
                    to={service.to}
                    className="group flex items-center justify-between gap-6 border-t border-charcoal/15 px-2 py-6 transition-colors duration-200 hover:bg-light-cream md:px-4"
                  >
                    <span>
                      <span className="block font-display text-2xl text-charcoal md:text-3xl">{service.title}</span>
                      <span className="mt-1 block max-w-xl text-charcoal/70">{service.text}</span>
                    </span>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-charcoal/25 text-charcoal transition-colors duration-200 group-hover:border-ivory-gold group-hover:bg-ivory-gold">
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-light-cream py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-3xl text-charcoal md:text-4xl">Why Choose Ceetech Crafts?</h2>
          </div>
          <dl className="mx-auto grid max-w-6xl gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((feature) => (
              <div key={feature.title} className="border-t border-charcoal/20 pt-5">
                <dt className="mb-2 font-display text-xl text-charcoal">{feature.title}</dt>
                <dd className="text-charcoal/75">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="on-dark bg-charcoal py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-6 font-display text-3xl text-ivory-gold md:text-4xl">Ready to Start Your Project?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-white/90">
              Visit our factory showroom to see our craftsmanship firsthand, or contact us for a free consultation.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={primaryButton}>
                <WhatsAppIcon className="h-5 w-5" />
                Chat on WhatsApp
              </a>
              <a
                href="tel:+2348138461999"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-ivory-gold px-8 py-3 text-lg font-semibold text-ivory-gold transition-colors duration-200 hover:bg-ivory-gold hover:text-jet-black"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call +234 813 846 1999
              </a>
            </div>
            <p className="mt-8 text-white/75">
              See our latest projects on{' '}
              {followLinks.map((link, i) => (
                <span key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-ivory-gold underline underline-offset-4 hover:text-warm-gold"
                  >
                    {link.name}
                  </a>
                  {i < followLinks.length - 2 ? ', ' : i === followLinks.length - 2 ? ' and ' : '.'}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default About
