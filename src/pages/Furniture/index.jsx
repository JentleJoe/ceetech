import Header from '../../layout/Header'
import Footer from '../../layout/Footer'
import { Link } from 'react-router-dom'
import { ArrowRight, Hammer, Phone, ShieldCheck, Store } from 'lucide-react'
import OptimizedPicture from '../../components/OptimizedPicture'
import SEO from '../../components/SEO'
import FAQAccordion from '../../components/FAQAccordion'

// Import images
import officeFurnitureAvif from '../../assets/office-furniture.jpg?w=320;480;640;768;960;1200;1500&format=avif&as=srcset&withoutEnlargement'
import officeFurnitureWebp from '../../assets/office-furniture.jpg?w=320;480;640;768;960;1200;1500&format=webp&as=srcset&withoutEnlargement'
import officeFurnitureJpgSrcSet from '../../assets/office-furniture.jpg?w=320;480;640;768;960;1200;1500&format=jpg&as=srcset&withoutEnlargement'
import officeFurnitureJpg from '../../assets/office-furniture.jpg?w=768&format=jpg&withoutEnlargement'
import hotelFurnitureAvif from '../../assets/hotel-furniture.jpg?w=320;480;640;768;960;1200;1500&format=avif&as=srcset&withoutEnlargement'
import hotelFurnitureWebp from '../../assets/hotel-furniture.jpg?w=320;480;640;768;960;1200;1500&format=webp&as=srcset&withoutEnlargement'
import hotelFurnitureJpgSrcSet from '../../assets/hotel-furniture.jpg?w=320;480;640;768;960;1200;1500&format=jpg&as=srcset&withoutEnlargement'
import hotelFurnitureJpg from '../../assets/hotel-furniture.jpg?w=768&format=jpg&withoutEnlargement'
import healthcareCabinetsAvif from '../../assets/healthcare-cabinets.png?w=320;480;640;768;960;1200;1500&format=avif&as=srcset&withoutEnlargement'
import healthcareCabinetsWebp from '../../assets/healthcare-cabinets.png?w=320;480;640;768;960;1200;1500&format=webp&as=srcset&withoutEnlargement'
import healthcareCabinetsJpgSrcSet from '../../assets/healthcare-cabinets.png?w=320;480;640;768;960;1200;1500&format=jpg&as=srcset&withoutEnlargement'
import healthcareCabinetsJpg from '../../assets/healthcare-cabinets.png?w=768&format=jpg&withoutEnlargement'
import tvConsoleAvif from '../../assets/tv_console.jpg?w=320;480;640;768;960;1200;1500&format=avif&as=srcset&withoutEnlargement'
import tvConsoleWebp from '../../assets/tv_console.jpg?w=320;480;640;768;960;1200;1500&format=webp&as=srcset&withoutEnlargement'
import tvConsoleJpgSrcSet from '../../assets/tv_console.jpg?w=320;480;640;768;960;1200;1500&format=jpg&as=srcset&withoutEnlargement'
import tvConsoleJpg from '../../assets/tv_console.jpg?w=768&format=jpg&withoutEnlargement'
import residentialFurnitureAvif from '../../assets/residential-furniture.jpg?w=320;480;640;768;960;1200;1500&format=avif&as=srcset&withoutEnlargement'
import residentialFurnitureWebp from '../../assets/residential-furniture.jpg?w=320;480;640;768;960;1200;1500&format=webp&as=srcset&withoutEnlargement'
import residentialFurnitureJpgSrcSet from '../../assets/residential-furniture.jpg?w=320;480;640;768;960;1200;1500&format=jpg&as=srcset&withoutEnlargement'
import residentialFurnitureJpg from '../../assets/residential-furniture.jpg?w=768&format=jpg&withoutEnlargement'
import workshopAvif from '../../assets/workshop.jpg?w=320;480;640;768;960;1200;1500;2000&format=avif&as=srcset&withoutEnlargement'
import workshopWebp from '../../assets/workshop.jpg?w=320;480;640;768;960;1200;1500;2000&format=webp&as=srcset&withoutEnlargement'
import workshopJpgSrcSet from '../../assets/workshop.jpg?w=320;480;640;768;960;1200;1500;2000&format=jpg&as=srcset&withoutEnlargement'
import workshopJpg from '../../assets/workshop.jpg?w=768&format=jpg&withoutEnlargement'
import diningAvif from '../../assets/dining.jpg?w=320;480;640;768;960;1200;1500&format=avif&as=srcset&withoutEnlargement'
import diningWebp from '../../assets/dining.jpg?w=320;480;640;768;960;1200;1500&format=webp&as=srcset&withoutEnlargement'
import diningJpgSrcSet from '../../assets/dining.jpg?w=320;480;640;768;960;1200;1500&format=jpg&as=srcset&withoutEnlargement'
import diningJpg from '../../assets/dining.jpg?w=768&format=jpg&withoutEnlargement'
import kitchenCabinetAvif from '../../assets/kitchen-cabinet.jpg?w=320;480;640;768;960;1200;1500&format=avif&as=srcset&withoutEnlargement'
import kitchenCabinetWebp from '../../assets/kitchen-cabinet.jpg?w=320;480;640;768;960;1200;1500&format=webp&as=srcset&withoutEnlargement'
import kitchenCabinetJpgSrcSet from '../../assets/kitchen-cabinet.jpg?w=320;480;640;768;960;1200;1500&format=jpg&as=srcset&withoutEnlargement'
import kitchenCabinetJpg from '../../assets/kitchen-cabinet.jpg?w=768&format=jpg&withoutEnlargement'
import backgroundAvif from '../../assets/livingroom.jpeg?w=640;960;1280;1600;1920;2048&format=avif&as=srcset&withoutEnlargement'
import backgroundWebp from '../../assets/livingroom.jpeg?w=640;960;1280;1600;1920;2048&format=webp&as=srcset&withoutEnlargement'
import backgroundJpgSrcSet from '../../assets/livingroom.jpeg?w=640;960;1280;1600;1920;2048&format=jpg&as=srcset&withoutEnlargement'
import backgroundJpg from '../../assets/livingroom.jpeg?w=1600&format=jpg&withoutEnlargement'
import schoolFurnitureAvif from '../../assets/school-furniture.jpg?w=320;480;640;768;960;1200;1500&format=avif&as=srcset&withoutEnlargement'
import schoolFurnitureWebp from '../../assets/school-furniture.jpg?w=320;480;640;768;960;1200;1500&format=webp&as=srcset&withoutEnlargement'
import schoolFurnitureJpgSrcSet from '../../assets/school-furniture.jpg?w=320;480;640;768;960;1200;1500&format=jpg&as=srcset&withoutEnlargement'
import schoolFurnitureJpg from '../../assets/school-furniture.jpg?w=768&format=jpg&withoutEnlargement'
import wardrobeAvif from '../../assets/wardrobe.jpeg?w=320;480;640;768;960;1200;1500&format=avif&as=srcset&withoutEnlargement'
import wardrobeWebp from '../../assets/wardrobe.jpeg?w=320;480;640;768;960;1200;1500&format=webp&as=srcset&withoutEnlargement'
import wardrobeJpgSrcSet from '../../assets/wardrobe.jpeg?w=320;480;640;768;960;1200;1500&format=jpg&as=srcset&withoutEnlargement'
import wardrobeJpg from '../../assets/wardrobe.jpeg?w=768&format=jpg&withoutEnlargement'

const TWO_COLUMN_IMAGE_SIZES = '(max-width: 1024px) 100vw, 50vw'
const GRID_IMAGE_SIZES = '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw'

const officeFurnitureImg = {
  avifSrcSet: officeFurnitureAvif,
  webpSrcSet: officeFurnitureWebp,
  fallbackSrcSet: officeFurnitureJpgSrcSet,
  fallbackSrc: officeFurnitureJpg,
}

const hotelFurnitureImg = {
  avifSrcSet: hotelFurnitureAvif,
  webpSrcSet: hotelFurnitureWebp,
  fallbackSrcSet: hotelFurnitureJpgSrcSet,
  fallbackSrc: hotelFurnitureJpg,
}

const healthcareCabinetsImg = {
  avifSrcSet: healthcareCabinetsAvif,
  webpSrcSet: healthcareCabinetsWebp,
  fallbackSrcSet: healthcareCabinetsJpgSrcSet,
  fallbackSrc: healthcareCabinetsJpg,
}

const tvConsoleImg = {
  avifSrcSet: tvConsoleAvif,
  webpSrcSet: tvConsoleWebp,
  fallbackSrcSet: tvConsoleJpgSrcSet,
  fallbackSrc: tvConsoleJpg,
}

const residentialFurnitureImg = {
  avifSrcSet: residentialFurnitureAvif,
  webpSrcSet: residentialFurnitureWebp,
  fallbackSrcSet: residentialFurnitureJpgSrcSet,
  fallbackSrc: residentialFurnitureJpg,
}

const workshopImg = {
  avifSrcSet: workshopAvif,
  webpSrcSet: workshopWebp,
  fallbackSrcSet: workshopJpgSrcSet,
  fallbackSrc: workshopJpg,
}

const diningImg = {
  avifSrcSet: diningAvif,
  webpSrcSet: diningWebp,
  fallbackSrcSet: diningJpgSrcSet,
  fallbackSrc: diningJpg,
}

const kitchenCabinetImg = {
  avifSrcSet: kitchenCabinetAvif,
  webpSrcSet: kitchenCabinetWebp,
  fallbackSrcSet: kitchenCabinetJpgSrcSet,
  fallbackSrc: kitchenCabinetJpg,
}

const schoolFurnitureImg = {
  avifSrcSet: schoolFurnitureAvif,
  webpSrcSet: schoolFurnitureWebp,
  fallbackSrcSet: schoolFurnitureJpgSrcSet,
  fallbackSrc: schoolFurnitureJpg,
}

const wardrobeImg = {
  avifSrcSet: wardrobeAvif,
  webpSrcSet: wardrobeWebp,
  fallbackSrcSet: wardrobeJpgSrcSet,
  fallbackSrc: wardrobeJpg,
}

const faqs = [
  {
    question: 'Do you sell ready-made furniture in Benin City?',
    answer:
      'Yes. Ceetech Crafts has a showroom in Benin City where customers can buy ready-made furniture for homes, offices, schools, and hospitality spaces.',
  },
  {
    question: 'Do you also manufacture custom furniture?',
    answer:
      'Yes. We design and manufacture custom furniture to client specifications, including wardrobes, kitchen cabinets, office furniture, and complete interior furniture packages.',
  },
  {
    question: 'Where do you deliver furniture?',
    answer:
      'We serve customers across Benin City and surrounding areas in Edo State with consultation, design, production, and delivery support.',
  },
]

const furnitureSeoSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Furniture Maker in Benin City',
    serviceType: 'Custom Furniture Manufacturing and Ready-Made Furniture Sales',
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
      name: 'Furniture Services and Showroom Collection',
      itemListElement: [
        { '@type': 'Offer', name: 'Custom Furniture Manufacturing' },
        { '@type': 'Offer', name: 'Ready-Made Furniture in Benin' },
        { '@type': 'Offer', name: 'Commercial Furniture Solutions' },
        { '@type': 'Offer', name: 'Residential Furniture Collection' },
      ],
    },
    url: 'https://ceetechcrafts.com/furniture',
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

const commercialFurniture = [
  {
    title: 'Office Furniture',
    description: 'Complete office solutions designed for productivity and comfort',
    image: officeFurnitureImg,
    services: [
      'Executive Desks & Workstations',
      'Ergonomic Office Chairs',
      'Conference & Meeting Tables',
      'Reception Furniture',
      'Filing Cabinets & Storage',
      'Office Partitions & Screens',
    ],
  },
  {
    title: 'School Furniture',
    description: 'Durable and safe furniture designed for educational environments',
    image: schoolFurnitureImg,
    services: [
      'Student Desks & Chairs',
      "Teacher's Furniture",
      'Library Furniture',
      'Laboratory Tables & Stools',
      'Classroom Storage Solutions',
      'Auditorium & Hall Seating',
    ],
  },
  {
    title: 'Hospitality Furniture',
    description: 'Elegant furniture for hotels, restaurants, and hospitality venues',
    image: hotelFurnitureImg,
    services: [
      'Restaurant Tables & Chairs',
      'Bar Furniture & Counter Stools',
      'Hotel Room Furniture',
      'Lobby & Lounge Seating',
      'Reception & Concierge Desks',
      'Outdoor Patio Furniture',
    ],
  },
  {
    title: 'Healthcare Furniture',
    description: 'Specialized furniture for hospitals, clinics, and medical facilities',
    image: healthcareCabinetsImg,
    services: [
      'Patient Room Furniture',
      'Waiting Area Seating',
      'Medical Storage Cabinets',
      'Examination Tables',
      'Nurse Station Furniture',
      'Laboratory Workbenches',
    ],
  },
]

const householdFurniture = [
  {
    title: 'Kitchen Cabinets',
    description: 'Custom kitchen solutions with modern designs and premium finishes',
    image: kitchenCabinetImg,
    services: ['Upper & Base Cabinets', 'Kitchen Islands', 'Pantry Solutions', 'Wine Storage', 'Pull-out Drawers', 'Soft-close Hardware'],
  },
  {
    title: 'Wardrobes',
    description: 'Spacious and organized storage solutions for your bedroom',
    image: wardrobeImg,
    services: ['Built-in Wardrobes', 'Walk-in Closets', 'Sliding Door Systems', 'Shoe Racks & Storage', 'Interior Organizers', 'Mirror Integration'],
  },
  {
    title: 'TV Consoles',
    description: 'Modern entertainment centers with smart cable management',
    image: tvConsoleImg,
    services: ['Wall-mounted Units', 'Floor-standing Consoles', 'Media Storage', 'Cable Management Systems', 'Sound Equipment Housing', 'LED Accent Lighting'],
  },
  {
    title: 'Sofas & Seating',
    description: 'Comfortable and stylish seating for every living space',
    image: residentialFurnitureImg,
    services: ['L-shaped Sectionals', '3-Seater & 2-Seater Sofas', 'Recliners & Armchairs', 'Ottoman & Footrests', 'Custom Upholstery', 'Modular Seating Systems'],
  },
  {
    title: 'Dining Furniture',
    description: 'Beautiful dining sets for family gatherings and entertaining',
    image: diningImg,
    services: ['Dining Tables (4-12 Seaters)', 'Dining Chairs & Benches', 'Bar Tables & Stools', 'Buffets & Sideboards', 'Display Cabinets', 'Kitchen Breakfast Bars'],
  },
  {
    title: 'Custom Furniture',
    description: 'Bespoke furniture pieces designed specifically for your needs',
    image: workshopImg,
    services: ['Made-to-measure Solutions', 'Unique Design Concepts', 'Space Optimization', 'Material Selection', 'Personalized Finishes', 'One-of-a-kind Pieces'],
  },
]

const deliveryProcess = [
  { title: 'Consultation', description: 'A free first conversation about your needs, style preferences, budget and timeline.' },
  { title: 'Site Survey', description: 'We measure and assess your space, including access and technical constraints.' },
  { title: '3D Design', description: 'You see detailed 3D renderings and material options, and approve before we build.' },
  { title: 'Construction', description: 'Skilled craftsmen build your pieces in our workshop, with quality checks and progress updates.' },
  { title: 'Installation & Delivery', description: 'We transport, install and inspect, then walk you through the finished work.' },
]

const whyChooseUs = [
  { title: 'Building Since 2019', description: 'Designing and making furniture for homes and businesses in Benin City since 2019.' },
  { title: '3D Visualization', description: "See your furniture before it's built with our 3D design process." },
  { title: 'Quality Materials', description: 'We use premium hardwoods, metals, and hardware for lasting durability.' },
  { title: 'Custom Solutions', description: 'Every piece can be customized to fit your space and style.' },
]

const WHATSAPP_HREF =
  'https://wa.me/2348138461999?text=Hello%20Ceetech%20Crafts%2C%20I%27d%20like%20to%20schedule%20a%20free%20consultation%20for%20furniture%20services'

const WhatsAppIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.567-.01-.197 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.785" />
  </svg>
)

const primaryButton =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-ivory-gold px-8 py-3 text-lg font-semibold text-jet-black transition-colors duration-200 hover:bg-warm-gold'

const Furniture = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Furniture Maker in Benin City | Custom & Ready-Made Furniture | Ceetech Crafts"
        description="Looking for furniture in Benin? Ceetech Crafts is a trusted furniture maker and furniture company in Benin City, offering custom manufacturing and ready-made showroom furniture."
        keywords="furniture maker in benin, furniture company in benin, furniture brands in benin, furniture manufacturer in benin, furnitures in benin, ready made furniture benin city, furniture showroom benin, custom furniture benin"
        canonical="https://ceetechcrafts.com/furniture"
        ogType="website"
        schema={furnitureSeoSchema}
      />
      <Header />

      {/* Hero */}
      <section className="on-dark relative flex min-h-[65vh] items-center overflow-hidden pt-32 pb-16">
        <OptimizedPicture
          alt=""
          avifSrcSet={backgroundAvif}
          webpSrcSet={backgroundWebp}
          fallbackSrcSet={backgroundJpgSrcSet}
          fallbackSrc={backgroundJpg}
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
              Ceetech Crafts <span className="text-ivory-gold">Furniture Solutions</span>
            </h1>
            <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-white/90 drop-shadow-md md:text-xl">
              Custom furniture solutions that combine functionality, style, and durability to transform your spaces.
            </p>
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={primaryButton}>
              <WhatsAppIcon className="h-5 w-5" />
              Book a free consultation
            </a>
          </div>
        </div>
      </section>

      {/* Service categories overview */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-6 font-display text-3xl text-charcoal md:text-4xl">Our Furniture Services</h2>
            <p className="text-lg text-charcoal/70">
              We specialize in both commercial and residential furniture solutions, delivering exceptional quality and craftsmanship in every project.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
            {[
              {
                href: '#commercial',
                title: 'Commercial Furniture',
                text: 'Complete furniture solutions for offices, schools, hotels, and healthcare facilities. Built for durability and designed for productivity.',
                cta: 'See commercial furniture',
                image: officeFurnitureImg,
              },
              {
                href: '#residential',
                title: 'Residential Furniture',
                text: 'Custom furniture for your home including kitchen cabinets, wardrobes, TV consoles, sofas, and unique pieces tailored to your lifestyle.',
                cta: 'See residential furniture',
                image: residentialFurnitureImg,
              },
            ].map((panel) => (
              <a
                key={panel.href}
                href={panel.href}
                className="on-dark group relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-2xl bg-jet-black p-8 md:min-h-[32rem] md:p-10"
              >
                <OptimizedPicture
                  alt=""
                  avifSrcSet={panel.image.avifSrcSet}
                  webpSrcSet={panel.image.webpSrcSet}
                  fallbackSrcSet={panel.image.fallbackSrcSet}
                  fallbackSrc={panel.image.fallbackSrc}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  pictureClassName="absolute inset-0 block"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-jet-black/95 via-jet-black/60 to-jet-black/10"></div>
                <div className="relative">
                  <h3 className="mb-3 font-display text-3xl text-white md:text-4xl">{panel.title}</h3>
                  <p className="mb-6 max-w-md text-lg leading-relaxed text-white/85">{panel.text}</p>
                  <span className="inline-flex items-center gap-2 rounded-lg bg-ivory-gold px-5 py-3 font-semibold text-jet-black transition-colors duration-200 group-hover:bg-warm-gold">
                    {panel.cta}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial furniture */}
      <section id="commercial" className="on-dark scroll-mt-20 bg-charcoal py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-16 max-w-4xl text-center">
            <h2 className="mb-6 font-display text-3xl text-white md:text-5xl">Commercial Furniture Solutions</h2>
            <p className="text-lg text-white/80 md:text-xl">
              Professional furniture solutions designed to enhance productivity, comfort, and aesthetics in commercial environments.
            </p>
          </div>

          <div className="space-y-16 lg:space-y-20">
            {commercialFurniture.map((category, index) => (
              <div key={category.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div className={`relative h-80 overflow-hidden rounded-xl md:h-96 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <OptimizedPicture
                    alt={`${category.title} made by Ceetech Crafts`}
                    avifSrcSet={category.image.avifSrcSet}
                    webpSrcSet={category.image.webpSrcSet}
                    fallbackSrcSet={category.image.fallbackSrcSet}
                    fallbackSrc={category.image.fallbackSrc}
                    sizes={TWO_COLUMN_IMAGE_SIZES}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <h3 className="mb-4 font-display text-2xl text-ivory-gold md:text-3xl">{category.title}</h3>
                  <p className="mb-6 text-lg text-white/80">{category.description}</p>
                  <ul className="grid gap-x-8 sm:grid-cols-2">
                    {category.services.map((service) => (
                      <li key={service} className="border-t border-white/15 py-3 text-white/90">
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Residential furniture */}
      <section id="residential" className="on-dark scroll-mt-20 bg-jet-black py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-14 max-w-4xl text-center">
            <h2 className="mb-6 font-display text-3xl text-white md:text-5xl">Residential Furniture Collection</h2>
            <p className="text-lg text-white/80 md:text-xl">
              Transform your home with our custom furniture solutions, designed to perfectly fit your space and reflect your personal style.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {householdFurniture.map((category, index) => (
              <div
                key={category.title}
                className={`relative flex min-h-[24rem] flex-col justify-end overflow-hidden rounded-2xl p-6 md:p-7 ${
                  index === 0 ? 'md:col-span-2 lg:row-span-2 lg:min-h-[48rem]' : ''
                }`}
              >
                <OptimizedPicture
                  alt={`${category.title} made by Ceetech Crafts`}
                  avifSrcSet={category.image.avifSrcSet}
                  webpSrcSet={category.image.webpSrcSet}
                  fallbackSrcSet={category.image.fallbackSrcSet}
                  fallbackSrc={category.image.fallbackSrc}
                  sizes={index === 0 ? '(max-width: 1024px) 100vw, 66vw' : GRID_IMAGE_SIZES}
                  pictureClassName="absolute inset-0 block"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-jet-black/95 via-jet-black/70 to-jet-black/10"></div>
                <div className="relative">
                  <h3 className={`mb-2 font-display text-white ${index === 0 ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>{category.title}</h3>
                  <p className="mb-4 max-w-lg text-white/85">{category.description}</p>
                  <ul className="flex flex-wrap gap-2">
                    {category.services.map((service) => (
                      <li key={service} className="rounded-full border border-white/25 bg-jet-black/40 px-3 py-1 text-sm text-white/90">
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="on-dark bg-charcoal py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <h2 className="mb-6 font-display text-3xl text-white md:text-4xl">Our Delivery Process</h2>
            <p className="text-lg text-white/80">
              From first consultation to final installation, five steps keep the project clear and on track.
            </p>
          </div>

          <ol className="mx-auto grid max-w-6xl gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {deliveryProcess.map((step, index) => (
              <li key={step.title} className="relative">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory-gold font-display text-xl text-jet-black"
                >
                  {index + 1}
                </span>
                {index < deliveryProcess.length - 1 && (
                  <span aria-hidden="true" className="absolute top-6 -right-6 left-16 hidden h-px bg-white/25 lg:block"></span>
                )}
                <h3 className="mt-5 mb-2 font-display text-xl text-white">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-white/75">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-6 font-display text-3xl text-charcoal md:text-4xl">Why Choose Ceetech Crafts?</h2>
            <p className="text-lg text-charcoal/70">
              We combine traditional craftsmanship with modern technology to deliver exceptional furniture solutions.
            </p>
          </div>

          <dl className="mx-auto grid max-w-6xl gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((feature) => (
              <div key={feature.title} className="border-t border-charcoal/20 pt-5">
                <dt className="mb-2 font-display text-xl text-charcoal">{feature.title}</dt>
                <dd className="text-charcoal/70">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Showroom and manufacturing */}
      <section className="bg-soft-gold py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-12">
            <div className="on-dark flex flex-col justify-between rounded-2xl bg-charcoal p-8 md:p-12 lg:col-span-5">
              <div>
                <h2 className="mb-6 font-display text-3xl leading-tight text-ivory-gold md:text-5xl">
                  Furniture Showroom and Manufacturing in Benin City
                </h2>
                <p className="text-lg leading-relaxed text-white/85">
                  Ceetech Crafts operates as both a furniture manufacturer and a ready-made furniture destination in Benin City. Whether you need bespoke pieces crafted to your measurements or fast access to quality showroom furniture, our team supports homes, offices, schools, and commercial spaces across Edo State.
                </p>
              </div>
              <ul className="mt-10 flex flex-wrap gap-2" aria-label="Who we serve">
                {['Homes', 'Offices', 'Schools', 'Commercial spaces'].map((who) => (
                  <li key={who} className="rounded-full border border-ivory-gold/60 px-4 py-1.5 text-sm font-medium text-ivory-gold">
                    {who}
                  </li>
                ))}
              </ul>
            </div>

            <ul className="grid gap-6 lg:col-span-7">
              {[
                { icon: Hammer, title: 'Furniture Maker in Benin', text: 'We design and build custom furniture with precision joinery, durable materials, and finishing options for modern and classic spaces.' },
                { icon: Store, title: 'Ready-Made Showroom Furniture', text: 'Visit our Benin City showroom for ready-made sofas, wardrobes, dining sets, office desks, and other furniture pieces available for immediate selection.' },
                { icon: ShieldCheck, title: 'Trusted Furniture Company', text: 'From consultation and design to production and delivery, we provide end-to-end furniture solutions for residential and commercial clients.' },
              ].map((item) => (
                <li key={item.title} className="flex items-start gap-5 rounded-2xl bg-white p-6 md:gap-6 md:p-8">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-ivory-gold text-charcoal">
                    <item.icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="mb-2 font-display text-2xl text-charcoal">{item.title}</h3>
                    <p className="text-lg leading-relaxed text-charcoal/75">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-10 text-center font-display text-3xl text-charcoal md:text-4xl">Common Questions</h2>
          <FAQAccordion items={faqs} defaultIndex={-1} />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="on-dark bg-charcoal py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-6 font-display text-3xl text-ivory-gold md:text-4xl">Ready to Transform Your Space?</h2>
            <p className="mb-8 text-xl text-white/90">
              Let our experts help you create beautiful, functional furniture that fits your needs and space. Get started with a free consultation today.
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

export default Furniture
