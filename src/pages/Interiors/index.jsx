import Header from '../../layout/Header'
import Footer from '../../layout/Footer'
import { Link } from 'react-router-dom'
import { ArrowDown, Check, Phone } from 'lucide-react'
import OptimizedPicture from '../../components/OptimizedPicture'
import SEO from '../../components/SEO'
import FAQAccordion from '../../components/FAQAccordion'

// Import images
import popCeilingAvif from '../../assets/pop-ceiling.jpg?w=480;640;768;960;1280&format=avif&as=srcset&withoutEnlargement'
import popCeilingWebp from '../../assets/pop-ceiling.jpg?w=480;640;768;960;1280&format=webp&as=srcset&withoutEnlargement'
import popCeilingJpgSrcSet from '../../assets/pop-ceiling.jpg?w=480;640;768;960;1280&format=jpg&as=srcset&withoutEnlargement'
import popCeilingJpg from '../../assets/pop-ceiling.jpg?w=768&format=jpg&withoutEnlargement'
import stampedeAvif from '../../assets/stampede.jpg?w=480;640;768;960;1200;1500&format=avif&as=srcset&withoutEnlargement'
import stampedeWebp from '../../assets/stampede.jpg?w=480;640;768;960;1200;1500&format=webp&as=srcset&withoutEnlargement'
import stampedeJpgSrcSet from '../../assets/stampede.jpg?w=480;640;768;960;1200;1500&format=jpg&as=srcset&withoutEnlargement'
import stampedeJpg from '../../assets/stampede.jpg?w=768&format=jpg&withoutEnlargement'
import lightingAvif from '../../assets/lightning.jpg?w=480;640;768;960;1200;1500&format=avif&as=srcset&withoutEnlargement'
import lightingWebp from '../../assets/lightning.jpg?w=480;640;768;960;1200;1500&format=webp&as=srcset&withoutEnlargement'
import lightingJpgSrcSet from '../../assets/lightning.jpg?w=480;640;768;960;1200;1500&format=jpg&as=srcset&withoutEnlargement'
import lightingJpg from '../../assets/lightning.jpg?w=768&format=jpg&withoutEnlargement'
import interiorBgAvif from '../../assets/interiror.jpg?w=640;960;1280;1600;1920;2500&format=avif&as=srcset&withoutEnlargement'
import interiorBgWebp from '../../assets/interiror.jpg?w=640;960;1280;1600;1920;2500&format=webp&as=srcset&withoutEnlargement'
import interiorBgJpgSrcSet from '../../assets/interiror.jpg?w=640;960;1280;1600;1920;2500&format=jpg&as=srcset&withoutEnlargement'
import interiorBgJpg from '../../assets/interiror.jpg?w=1600&format=jpg&withoutEnlargement'

// Desktop crops these landscape photos to a square, so the browser needs more width than the column.
const CHAPTER_IMAGE_SIZES = '(max-width: 1023px) 100vw, 960px'

const faqs = [
  {
    question: 'Do you provide interior design services in Benin City?',
    answer: 'Yes. We offer complete interior finishing and design services across Benin City and Edo State.',
  },
  {
    question: 'Can you handle POP, painting and tiling projects?',
    answer: 'Yes. Our team handles POP work, professional painting, tiling, and other interior finishes.',
  },
  {
    question: 'Do you work with residential and commercial clients?',
    answer: 'Yes. We serve homes, offices, hotels, and public buildings with tailored interior solutions.',
  },
]

const interiorsSeoSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Interior Design Services in Benin City',
    serviceType: 'Interior Design, POP Work, Tiling, Window Treatments',
    provider: {
      '@type': 'LocalBusiness',
      name: 'Ceetech Crafts',
      url: 'https://ceetechcrafts.com',
      telephone: '+234-906-961-6141',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '2nd Entrance Evbuabogun sawmill opposite ekae market, Sapele Rd',
        addressLocality: 'Benin City',
        addressRegion: 'Edo State',
        addressCountry: 'NG',
      },
    },
    areaServed: ['Benin City', 'Edo State'],
    offers: {
      '@type': 'OfferCatalog',
      name: 'Interior Design & Finishing Services',
      itemListElement: [
        { '@type': 'Offer', name: 'POP & Painting' },
        { '@type': 'Offer', name: 'Tiling & Stampede Flooring' },
        { '@type': 'Offer', name: 'Window Treatments & Lighting' },
      ],
    },
    url: 'https://ceetechcrafts.com/interiors',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    // Same data as the visible FAQ below, so the markup always matches the page.
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  },
]

const interiorCategories = [
  {
    id: 'pop-painting',
    title: 'POP & Painting',
    summary: 'Ceilings, wall panels, moldings and paint finishes',
    description:
      'Professional Plaster of Paris work and premium painting services to transform your walls and ceilings.',
    image: {
      avifSrcSet: popCeilingAvif,
      webpSrcSet: popCeilingWebp,
      fallbackSrcSet: popCeilingJpgSrcSet,
      fallbackSrc: popCeilingJpg,
    },
    alt: 'Stepped POP ceiling with recessed lights',
    services: [
      {
        name: 'POP (Plaster of Paris) Work',
        items: [
          'False Ceiling Design & Installation',
          'Decorative Wall Panels',
          'Cornices & Moldings',
          'Archways & Columns',
          '3D Wall Textures',
          'Custom POP Designs',
        ],
      },
      {
        name: 'Professional Painting Services',
        items: [
          'Interior Wall Painting',
          'Exterior Building Painting',
          'Texture & Designer Paints',
          'Emulsion & Distemper',
          'Wood & Metal Painting',
          'Wallpaper Installation',
        ],
      },
    ],
    benefits: ['Dust-free, clean work environment', 'Expert color consultation', 'Professional surface preparation'],
  },
  {
    id: 'tiling-flooring',
    title: 'Tiling & Stampede Flooring',
    summary: 'Floor and wall tiles, stampede and polished concrete',
    description: 'Expert tiling and modern stampede flooring solutions for durable and beautiful surfaces.',
    image: {
      avifSrcSet: stampedeAvif,
      webpSrcSet: stampedeWebp,
      fallbackSrcSet: stampedeJpgSrcSet,
      fallbackSrc: stampedeJpg,
    },
    alt: 'Sunlit room with a polished herringbone floor',
    services: [
      {
        name: 'Professional Tiling Services',
        items: [
          'Floor Tile Installation',
          'Wall Tile Installation',
          'Bathroom & Kitchen Tiling',
          'Mosaic & Designer Tiles',
          'Marble & Granite Tiling',
          'Outdoor & Patio Tiling',
        ],
      },
      {
        name: 'Stampede Flooring Solutions',
        items: [
          'Residential Stampede Floors',
          'Commercial Stampede Surfaces',
          'Decorative Concrete Floors',
          'Polished Concrete Finishes',
          'Industrial Floor Coatings',
          'Floor Repairs & Maintenance',
        ],
      },
    ],
    benefits: ['Water-resistant, durable materials', 'Wide range of designs and patterns', 'Finishes that are easy to maintain'],
  },
  {
    id: 'windows-lighting',
    title: 'Curtains, Blinds & Lighting',
    summary: 'Window treatments and lighting, measured and installed',
    description: 'Complete window treatment and lighting solutions to enhance comfort and ambiance in your space.',
    image: {
      avifSrcSet: lightingAvif,
      webpSrcSet: lightingWebp,
      fallbackSrcSet: lightingJpgSrcSet,
      fallbackSrc: lightingJpg,
    },
    alt: 'Living room with a slatted wall, blinds and warm LED lighting',
    services: [
      {
        name: 'Window Treatments',
        items: [
          'Custom Curtains & Drapes',
          'Vertical & Horizontal Blinds',
          'Roman & Roller Blinds',
          'Motorized Window Blinds',
          'Outdoor Awnings & Shades',
          'Commercial Window Solutions',
        ],
      },
      {
        name: 'Lighting Solutions',
        items: [
          'LED Lighting Installation',
          'Decorative Light Fixtures',
          'Recessed & Track Lighting',
          'Chandelier Installation',
          'Smart Lighting Systems',
          'Emergency & Security Lighting',
        ],
      },
    ],
    benefits: ['Custom window measurements', 'UV protection and privacy control', 'Energy-efficient lighting'],
  },
]

const workProcess = [
  {
    title: 'Site Consultation',
    description: 'A free visit to assess your space, understand what you need, and talk through budget and timeline.',
  },
  {
    title: 'Design & Planning',
    description: 'We choose materials and colors with you, show you how the finished space will look, and agree a schedule.',
  },
  {
    title: 'Execution',
    description: 'Our craftsmen do the work with premium materials, checking progress and quality as they go.',
  },
  {
    title: 'Final Inspection',
    description: 'We walk through the finished work with you, handle any touch-ups, and issue a completion certificate.',
  },
]

const whyChooseUs = [
  { title: 'Expert Craftsmanship', description: 'Skilled professionals with years of experience in interior finishing.' },
  { title: 'Quality Materials', description: 'We use premium brands and high-quality materials for lasting results.' },
  { title: 'Timely Completion', description: 'Projects finished on schedule, with minimal disruption to your daily routine.' },
  { title: 'Competitive Pricing', description: 'Fair, transparent pricing with detailed quotations and no hidden costs.' },
  { title: 'After-Sales Support', description: 'Warranty and ongoing maintenance support for all our work.' },
  { title: 'Clean Work Environment', description: 'Dust-free, organized work practices that keep your space clean during the project.' },
]

const WHATSAPP_HREF =
  'https://wa.me/2348138461999?text=Hello%20Ceetech%20Crafts%2C%20I%27d%20like%20to%20schedule%20a%20free%20consultation%20for%20interior%20design%20services'

const WhatsAppIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.567-.01-.197 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.785" />
  </svg>
)

const primaryButton =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-ivory-gold px-8 py-3 text-lg font-semibold text-jet-black transition-colors duration-200 hover:bg-warm-gold'

const Interiors = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Interior Designer in Benin City | Interiors & Finishing | Ceetech Crafts"
        description="Interior design and finishing services in Benin City — POP work, painting, tiling, window treatments, and complete interior projects for homes and businesses."
        keywords="interiors in benin, interior designer benin, interior company benin, interior decorator benin, interiors benin city, interior brands benin"
        canonical="https://ceetechcrafts.com/interiors"
        ogType="website"
        schema={interiorsSeoSchema}
      />
      <Header />

      {/* Hero */}
      <section className="on-dark relative flex min-h-[65vh] items-center overflow-hidden pt-32 pb-16">
        <OptimizedPicture
          alt=""
          avifSrcSet={interiorBgAvif}
          webpSrcSet={interiorBgWebp}
          fallbackSrcSet={interiorBgJpgSrcSet}
          fallbackSrc={interiorBgJpg}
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
              Professional <span className="text-ivory-gold">Interior Solutions</span>
            </h1>
            <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-white/90 drop-shadow-md md:text-xl">
              Complete interior solutions from painting and tiling to lighting and window treatments.
            </p>
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={primaryButton}>
              <WhatsAppIcon className="h-5 w-5" />
              Book a free consultation
            </a>
          </div>
        </div>
      </section>

      {/* Services index */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="mb-6 font-display text-3xl leading-tight text-charcoal md:text-5xl">Our Interior Services</h2>
              <p className="text-lg leading-relaxed text-charcoal/75">
                We specialize in three core areas of interior finishing, each designed to enhance the beauty, functionality, and comfort of your spaces.
              </p>
            </div>

            <ul className="border-b border-charcoal/15 lg:col-span-7">
              {interiorCategories.map((category) => (
                <li key={category.id}>
                  <a
                    href={`#${category.id}`}
                    className="group flex items-center justify-between gap-6 border-t border-charcoal/15 px-2 py-6 transition-colors duration-200 hover:bg-light-cream md:px-4"
                  >
                    <span>
                      <span className="block font-display text-2xl text-charcoal md:text-3xl">{category.title}</span>
                      <span className="mt-1 block text-charcoal/70">{category.summary}</span>
                    </span>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-charcoal/25 text-charcoal transition-colors duration-200 group-hover:border-ivory-gold group-hover:bg-ivory-gold">
                      <ArrowDown className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Service chapters */}
      {interiorCategories.map((category, index) => (
        <section
          key={category.id}
          id={category.id}
          className={`scroll-mt-20 py-16 md:py-24 ${index % 2 === 0 ? 'bg-light-cream' : 'bg-white'}`}
        >
          <div className="container mx-auto px-4">
            <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={`overflow-hidden rounded-2xl lg:sticky lg:top-28 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <OptimizedPicture
                  alt={category.alt}
                  avifSrcSet={category.image.avifSrcSet}
                  webpSrcSet={category.image.webpSrcSet}
                  fallbackSrcSet={category.image.fallbackSrcSet}
                  fallbackSrc={category.image.fallbackSrc}
                  sizes={CHAPTER_IMAGE_SIZES}
                  pictureClassName="block"
                  className="aspect-[4/3] h-full w-full object-cover lg:aspect-square"
                />
              </div>

              <div>
                <h2 className="mb-5 font-display text-3xl leading-tight text-charcoal md:text-5xl">{category.title}</h2>
                <p className="mb-10 text-lg leading-relaxed text-charcoal/75">{category.description}</p>

                <div className="space-y-10">
                  {category.services.map((service) => (
                    <div key={service.name}>
                      <h3 className="mb-3 font-display text-xl text-charcoal md:text-2xl">{service.name}</h3>
                      <ul className="grid grid-cols-2 gap-x-4 sm:gap-x-8">
                        {service.items.map((item) => (
                          <li key={item} className="border-t border-charcoal/15 py-2.5 text-[15px] leading-snug text-charcoal/85 sm:text-base">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-10 rounded-xl bg-ivory-gold/40 p-6">
                  <h3 className="mb-4 font-display text-xl text-charcoal">What you can expect</h3>
                  <ul className="space-y-3">
                    {category.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3 text-charcoal/85">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-charcoal text-ivory-gold">
                          <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Process */}
      <section className="on-dark bg-charcoal py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <h2 className="mb-6 font-display text-3xl text-white md:text-4xl">Our Work Process</h2>
            <p className="text-lg text-white/80">
              From the first site visit to the final walkthrough, four steps keep your project clear and on schedule.
            </p>
          </div>

          <ol className="mx-auto grid max-w-6xl gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {workProcess.map((step, index) => (
              <li key={step.title} className="relative flex gap-5 sm:block">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ivory-gold font-display text-xl text-jet-black"
                >
                  {index + 1}
                </span>
                {index < workProcess.length - 1 && (
                  <span aria-hidden="true" className="absolute top-6 -right-6 left-16 hidden h-px bg-white/25 lg:block"></span>
                )}
                <div>
                  <h3 className="mt-2.5 mb-2 font-display text-xl text-white sm:mt-5">
                    <span className="sr-only">Step {index + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="leading-relaxed text-white/75">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-6 font-display text-3xl text-charcoal md:text-4xl">Why Choose Ceetech Interiors?</h2>
            <p className="text-lg text-charcoal/70">
              We combine expertise, quality materials, and professional service to deliver exceptional interior solutions.
            </p>
          </div>

          <dl className="mx-auto grid max-w-6xl gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((feature) => (
              <div key={feature.title} className="border-t border-charcoal/20 pt-5">
                <dt className="mb-2 font-display text-xl text-charcoal">{feature.title}</dt>
                <dd className="text-charcoal/70">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-light-cream py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-10 text-center font-display text-3xl text-charcoal md:text-4xl">Common Questions</h2>
          <FAQAccordion items={faqs} defaultIndex={-1} />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="on-dark bg-charcoal py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-6 font-display text-3xl text-ivory-gold md:text-4xl">Ready to Transform Your Interior?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-white/90">
              Book a free site visit. We&apos;ll assess your space and send a detailed quote, with transparent pricing and no hidden costs.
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
                Call Now
              </a>
            </div>
            <p className="mt-6 text-white/75">
              Prefer to write? <Link to="/contact" className="font-medium text-ivory-gold underline underline-offset-4 hover:text-warm-gold">Send us a message</Link>.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Interiors
