import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import Header from '../../layout/Header'
import Footer from '../../layout/Footer'
import OptimizedPicture from '../../components/OptimizedPicture'
import { socialLinks } from '../../components/SocialLinks'
import Hero from './components/Hero'
import CustomerReviews from './components/CustomerReviews'
import Lightbox from '../../components/Lightbox'

// Real Ceetech Crafts work (portfolio-images) and workshop photos (academy-images)
import tvWallAvif from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.55 (1).jpeg?w=320;480;736&format=avif&as=srcset&withoutEnlargement'
import tvWallWebp from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.55 (1).jpeg?w=320;480;736&format=webp&as=srcset&withoutEnlargement'
import tvWallJpgSrcSet from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.55 (1).jpeg?w=320;480;736&format=jpg&as=srcset&withoutEnlargement'
import tvWallJpg from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.55 (1).jpeg?w=480&format=jpg&withoutEnlargement'
import livingRoomAvif from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (4).jpeg?w=320;480;810&format=avif&as=srcset&withoutEnlargement'
import livingRoomWebp from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (4).jpeg?w=320;480;810&format=webp&as=srcset&withoutEnlargement'
import livingRoomJpgSrcSet from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (4).jpeg?w=320;480;810&format=jpg&as=srcset&withoutEnlargement'
import livingRoomJpg from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (4).jpeg?w=480&format=jpg&withoutEnlargement'
import classAvif from '../../assets/academy-images/IMG-20260711-WA0034.jpg.jpeg?w=320;480;960&format=avif&as=srcset&withoutEnlargement'
import classWebp from '../../assets/academy-images/IMG-20260711-WA0034.jpg.jpeg?w=320;480;960&format=webp&as=srcset&withoutEnlargement'
import classJpgSrcSet from '../../assets/academy-images/IMG-20260711-WA0034.jpg.jpeg?w=320;480;960&format=jpg&as=srcset&withoutEnlargement'
import classJpg from '../../assets/academy-images/IMG-20260711-WA0034.jpg.jpeg?w=480&format=jpg&withoutEnlargement'
import benchAvif from '../../assets/academy-images/IMG-20260711-WA0059.jpg.jpeg?w=480;768;960;1280&format=avif&as=srcset&withoutEnlargement'
import benchWebp from '../../assets/academy-images/IMG-20260711-WA0059.jpg.jpeg?w=480;768;960;1280&format=webp&as=srcset&withoutEnlargement'
import benchJpgSrcSet from '../../assets/academy-images/IMG-20260711-WA0059.jpg.jpeg?w=480;768;960;1280&format=jpg&as=srcset&withoutEnlargement'
import benchJpg from '../../assets/academy-images/IMG-20260711-WA0059.jpg.jpeg?w=960&format=jpg&withoutEnlargement'
import litKitchenAvif from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.57 (1).jpeg?w=480;720;1080&format=avif&as=srcset&withoutEnlargement'
import litKitchenWebp from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.57 (1).jpeg?w=480;720;1080&format=webp&as=srcset&withoutEnlargement'
import litKitchenJpgSrcSet from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.57 (1).jpeg?w=480;720;1080&format=jpg&as=srcset&withoutEnlargement'
import litKitchenJpg from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.57 (1).jpeg?w=720&format=jpg&withoutEnlargement'
import deskAvif from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (3).jpeg?w=320;480;736&format=avif&as=srcset&withoutEnlargement'
import deskWebp from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (3).jpeg?w=320;480;736&format=webp&as=srcset&withoutEnlargement'
import deskJpgSrcSet from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (3).jpeg?w=320;480;736&format=jpg&as=srcset&withoutEnlargement'
import deskJpg from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (3).jpeg?w=480&format=jpg&withoutEnlargement'
import sofasAvif from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (1).jpeg?w=320;480;720;1080&format=avif&as=srcset&withoutEnlargement'
import sofasWebp from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (1).jpeg?w=320;480;720;1080&format=webp&as=srcset&withoutEnlargement'
import sofasJpgSrcSet from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (1).jpeg?w=320;480;720;1080&format=jpg&as=srcset&withoutEnlargement'
import sofasJpg from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (1).jpeg?w=480&format=jpg&withoutEnlargement'
import marbleTvAvif from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.57.jpeg?w=320;480;720&format=avif&as=srcset&withoutEnlargement'
import marbleTvWebp from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.57.jpeg?w=320;480;720&format=webp&as=srcset&withoutEnlargement'
import marbleTvJpgSrcSet from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.57.jpeg?w=320;480;720&format=jpg&as=srcset&withoutEnlargement'
import marbleTvJpg from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.57.jpeg?w=480&format=jpg&withoutEnlargement'
import greyKitchenAvif from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (2).jpeg?w=480;736&format=avif&as=srcset&withoutEnlargement'
import greyKitchenWebp from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (2).jpeg?w=480;736&format=webp&as=srcset&withoutEnlargement'
import greyKitchenJpgSrcSet from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (2).jpeg?w=480;736&format=jpg&as=srcset&withoutEnlargement'
import greyKitchenJpg from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56 (2).jpeg?w=480&format=jpg&withoutEnlargement'
import bedAvif from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.55.jpeg?w=320;480;736&format=avif&as=srcset&withoutEnlargement'
import bedWebp from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.55.jpeg?w=320;480;736&format=webp&as=srcset&withoutEnlargement'
import bedJpgSrcSet from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.55.jpeg?w=320;480;736&format=jpg&as=srcset&withoutEnlargement'
import bedJpg from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.55.jpeg?w=480&format=jpg&withoutEnlargement'
import wrapAAvif from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.55 (2).jpeg?w=480;720;1080&format=avif&as=srcset&withoutEnlargement'
import wrapAWebp from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.55 (2).jpeg?w=480;720;1080&format=webp&as=srcset&withoutEnlargement'
import wrapAJpgSrcSet from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.55 (2).jpeg?w=480;720;1080&format=jpg&as=srcset&withoutEnlargement'
import wrapAJpg from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.55 (2).jpeg?w=720&format=jpg&withoutEnlargement'
import wrapBAvif from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56.jpeg?w=480;720;1080&format=avif&as=srcset&withoutEnlargement'
import wrapBWebp from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56.jpeg?w=480;720;1080&format=webp&as=srcset&withoutEnlargement'
import wrapBJpgSrcSet from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56.jpeg?w=480;720;1080&format=jpg&as=srcset&withoutEnlargement'
import wrapBJpg from '../../assets/portfolio-images/WhatsApp Image 2026-07-28 at 13.04.56.jpeg?w=720&format=jpg&withoutEnlargement'

const picture = (avifSrcSet, webpSrcSet, fallbackSrcSet, fallbackSrc) => ({ avifSrcSet, webpSrcSet, fallbackSrcSet, fallbackSrc })

const services = [
  {
    to: '/furniture',
    title: 'Furniture',
    text: 'Custom and ready-made furniture for homes, offices, schools and hotels: kitchens, wardrobes, TV units, beds and more.',
    image: picture(tvWallAvif, tvWallWebp, tvWallJpgSrcSet, tvWallJpg),
  },
  {
    to: '/interiors',
    title: 'Interiors',
    text: 'POP ceilings, painting, tiling and stampede flooring, curtains, blinds and lighting, finished by our own team.',
    image: picture(livingRoomAvif, livingRoomWebp, livingRoomJpgSrcSet, livingRoomJpg),
  },
  {
    to: '/academy',
    title: 'Academy',
    text: 'Hands-on training in furniture making and upholstery, taught in our Benin City factory.',
    image: picture(classAvif, classWebp, classJpgSrcSet, classJpg),
  },
]

const facts = [
  { term: 'Since', detail: '2019, in Benin City' },
  { term: 'Customers', detail: '200+ homes and businesses' },
  { term: 'Locations', detail: 'Our factory off Sapele Road and three showrooms' },
  { term: 'Warranty', detail: 'One year on our workmanship' },
]

// Widths the Recent Work tiles actually display at, so phones and laptops pick the smallest photo that stays sharp.
// The page has 1rem padding each side and the container stops growing at 1400px (1368px inside); the grid is 2 columns
// (0.75rem gap, 1rem from md) up to 1023px, then 4 columns with a 1rem gap.
const FULL_TILE = '(max-width: 1023px) calc(100vw - 2rem), (max-width: 1399px) calc(50vw - 1.5rem), 676px'
const HALF_TILE =
  '(max-width: 767px) calc(50vw - 1.375rem), (max-width: 1023px) calc(50vw - 1.5rem), (max-width: 1399px) calc(25vw - 1.25rem), 330px'

const work = [
  {
    ...picture(litKitchenAvif, litKitchenWebp, litKitchenJpgSrcSet, litKitchenJpg),
    alt: 'White kitchen by Ceetech Crafts with lit glass wall cabinets, a marble island and built-in ovens',
    tile: 'col-span-2 row-span-2',
    sizes: FULL_TILE,
  },
  {
    ...picture(deskAvif, deskWebp, deskJpgSrcSet, deskJpg),
    alt: 'Home study with a wooden desk, slatted wall panel and lit display shelf made by Ceetech Crafts',
    tile: 'row-span-2',
    sizes: HALF_TILE,
  },
  {
    ...picture(tvWallAvif, tvWallWebp, tvWallJpgSrcSet, tvWallJpg),
    alt: 'Wooden TV wall unit with slatted panels, warm strip lighting and open shelves',
    tile: 'row-span-2',
    sizes: HALF_TILE,
  },
  {
    ...picture(livingRoomAvif, livingRoomWebp, livingRoomJpgSrcSet, livingRoomJpg),
    alt: 'Living room with a lit POP ceiling, a large sectional sofa and a dark wood TV wall with shelving',
    tile: 'row-span-2',
    sizes: HALF_TILE,
  },
  {
    ...picture(greyKitchenAvif, greyKitchenWebp, greyKitchenJpgSrcSet, greyKitchenJpg),
    alt: 'Glossy grey kitchen cabinets with a marble backsplash and built-in oven',
    tile: 'col-span-2',
    sizes: FULL_TILE,
  },
  {
    ...picture(bedAvif, bedWebp, bedJpgSrcSet, bedJpg),
    alt: 'Upholstered bed frame with fabric samples laid out for the customer to choose from',
    tile: 'row-span-2',
    sizes: HALF_TILE,
  },
  {
    ...picture(wrapAAvif, wrapAWebp, wrapAJpgSrcSet, wrapAJpg),
    alt: 'New kitchen being fitted, with an island, wall units and built-in ovens still in their protective wrap',
    tile: 'col-span-2',
    sizes: FULL_TILE,
  },
  {
    ...picture(sofasAvif, sofasWebp, sofasJpgSrcSet, sofasJpg),
    alt: 'Grey fabric sofas and armchair with wooden legs in a living room fitted with blinds',
    tile: 'col-span-2 row-span-2',
    sizes: FULL_TILE,
  },
  {
    ...picture(marbleTvAvif, marbleTvWebp, marbleTvJpgSrcSet, marbleTvJpg),
    alt: 'TV wall with a marble panel, dark slatted columns and lit shelves',
    tile: 'col-span-2',
    sizes: FULL_TILE,
  },
  {
    ...picture(wrapBAvif, wrapBWebp, wrapBJpgSrcSet, wrapBJpg),
    alt: 'Kitchen installation in progress, with a pendant light over the island and cabinets still wrapped',
    tile: 'col-span-2',
    sizes: FULL_TILE,
  },
]

const WHATSAPP_HREF =
  'https://wa.me/2348138461999?text=Hello%20Ceetech%20Crafts%2C%20I%27m%20interested%20in%20your%20services'

const WhatsAppIcon = socialLinks.find((s) => s.name === 'WhatsApp').Icon

const primaryButton =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-ivory-gold px-8 py-3 text-lg font-semibold text-jet-black press hover:bg-warm-gold'

const Index = () => {
  return (
    <div className="relative m-0 min-h-screen bg-white p-0">
      <Header />
      <Hero />

      {/* What we do */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <h2 className="mb-6 font-display text-3xl leading-tight text-charcoal md:text-5xl">What We Do</h2>
              <p className="text-lg leading-relaxed text-charcoal/75">
                We design, build and fit everything in-house, from the first sketch in our factory to the finished room.
              </p>
            </div>
            <ul className="border-b border-charcoal/15 lg:col-span-8">
              {services.map((service) => (
                <li key={service.to}>
                  <Link
                    to={service.to}
                    className="group flex items-center gap-5 border-t border-charcoal/15 px-2 py-6 transition-colors duration-200 hover:bg-light-cream active:bg-light-cream md:gap-8 md:px-4"
                  >
                    <OptimizedPicture
                      alt=""
                      {...service.image}
                      sizes="(max-width: 767px) 96px, 176px"
                      pictureClassName="block shrink-0"
                      className="aspect-square w-24 rounded-xl object-cover md:aspect-[4/3] md:w-44"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-2xl text-charcoal md:text-4xl">{service.title}</span>
                      <span className="mt-1 hidden max-w-xl text-charcoal/75 sm:block">{service.text}</span>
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

      {/* Who we are */}
      <section className="on-dark bg-charcoal py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="mb-6 font-display text-3xl leading-tight text-ivory-gold md:text-5xl">Made in Benin City</h2>
              <div className="space-y-5 text-lg leading-relaxed text-white/85">
                <p>
                  Ceetech Crafts is a furniture maker and interior company. Since 2019 we have built furniture in our own factory off Sapele Road and finished the rooms around it, for homes and businesses across Edo State and beyond.
                </p>
                <p>
                  We believe furniture should do more than fill a space. It should fit the way you live, and last.
                </p>
              </div>
              <dl className="mt-10 border-b border-white/20">
                {facts.map((fact) => (
                  <div key={fact.term} className="grid grid-cols-[7rem_1fr] gap-4 border-t border-white/20 py-4">
                    <dt className="font-display text-lg text-ivory-gold">{fact.term}</dt>
                    <dd className="text-white/85">{fact.detail}</dd>
                  </div>
                ))}
              </dl>
              <Link
                to="/about"
                className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-ivory-gold underline underline-offset-4 hover:text-warm-gold"
              >
                Read our story
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <OptimizedPicture
              alt="Furniture makers measuring and cutting boards at a workbench in the Ceetech Crafts factory, Benin City"
              avifSrcSet={benchAvif}
              webpSrcSet={benchWebp}
              fallbackSrcSet={benchJpgSrcSet}
              fallbackSrc={benchJpg}
              sizes="(max-width: 1023px) calc(100vw - 2rem), (max-width: 1399px) calc(50vw - 3rem), 652px"
              pictureClassName="block"
              className="aspect-[4/3] w-full rounded-2xl object-cover lg:aspect-[5/4]"
            />
          </div>
        </div>
      </section>

      {/* Recent work */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="mb-4 font-display text-3xl leading-tight text-charcoal md:text-5xl">Recent Work</h2>
              <p className="max-w-xl text-lg text-charcoal/75">Kitchens, living rooms, bedrooms and studies we have built and fitted, some finished and some still in progress. Tap a photo to see it in full.</p>
            </div>
            <p className="flex flex-wrap gap-x-6">
              <Link to="/furniture" className="inline-flex min-h-11 items-center gap-2 font-semibold text-charcoal underline underline-offset-4 hover:decoration-2">
                See furniture <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/interiors" className="inline-flex min-h-11 items-center gap-2 font-semibold text-charcoal underline underline-offset-4 hover:decoration-2">
                See interiors <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </div>
          <Lightbox
            photos={work}
            className="grid grid-flow-row-dense auto-rows-[10rem] grid-cols-2 gap-3 md:auto-rows-[14rem] md:gap-4 lg:grid-cols-4"
          />
        </div>
      </section>

      <CustomerReviews />

      {/* Closing CTA */}
      <section className="on-dark bg-charcoal py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-6 font-display text-3xl text-ivory-gold md:text-5xl">Start Your Project</h2>
            <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-white/90">
              Tell us about your space. Consultations are free, and you are welcome to see our work in person at our factory and showrooms.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={primaryButton}>
                <WhatsAppIcon className="h-5 w-5" />
                Chat on WhatsApp
              </a>
              <a
                href="tel:+2348138461999"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-ivory-gold px-8 py-3 text-lg font-semibold text-ivory-gold press hover:bg-ivory-gold hover:text-jet-black"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call +234 813 846 1999
              </a>
            </div>
            <Link
              to="/contact#locations"
              className="mt-8 inline-flex min-h-11 items-center gap-2 font-medium text-ivory-gold underline underline-offset-4 hover:text-warm-gold"
            >
              Find our factory and showrooms
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Index
