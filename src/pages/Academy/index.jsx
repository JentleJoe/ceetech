import Header from '../../layout/Header'
import Footer from '../../layout/Footer'
import { Phone } from 'lucide-react'
import SEO from '../../components/SEO'
import OptimizedPicture from '../../components/OptimizedPicture'
import FAQAccordion from '../../components/FAQAccordion'
import { socialLinks } from '../../components/SocialLinks'

// Import images: real photos from the academy in Benin City
import sawingAvif from '../../assets/academy-images/IMG-20260711-WA0063.jpg.jpeg?w=640;960;1280;1600;1920&format=avif&as=srcset&withoutEnlargement'
import sawingWebp from '../../assets/academy-images/IMG-20260711-WA0063.jpg.jpeg?w=640;960;1280;1600;1920&format=webp&as=srcset&withoutEnlargement'
import sawingJpgSrcSet from '../../assets/academy-images/IMG-20260711-WA0063.jpg.jpeg?w=640;960;1280;1600;1920&format=jpg&as=srcset&withoutEnlargement'
import sawingJpg from '../../assets/academy-images/IMG-20260711-WA0063.jpg.jpeg?w=1600&format=jpg&withoutEnlargement'
import sewingAvif from '../../assets/academy-images/IMG-20260711-WA0061.jpg.jpeg?w=400;640;960;1280&format=avif&as=srcset&withoutEnlargement'
import sewingWebp from '../../assets/academy-images/IMG-20260711-WA0061.jpg.jpeg?w=400;640;960;1280&format=webp&as=srcset&withoutEnlargement'
import sewingJpgSrcSet from '../../assets/academy-images/IMG-20260711-WA0061.jpg.jpeg?w=400;640;960;1280&format=jpg&as=srcset&withoutEnlargement'
import sewingJpg from '../../assets/academy-images/IMG-20260711-WA0061.jpg.jpeg?w=960&format=jpg&withoutEnlargement'
import certGroupAvif from '../../assets/academy-images/IMG-20260711-WA0042.jpg.jpeg?w=400;640;960;1280&format=avif&as=srcset&withoutEnlargement'
import certGroupWebp from '../../assets/academy-images/IMG-20260711-WA0042.jpg.jpeg?w=400;640;960;1280&format=webp&as=srcset&withoutEnlargement'
import certGroupJpgSrcSet from '../../assets/academy-images/IMG-20260711-WA0042.jpg.jpeg?w=400;640;960;1280&format=jpg&as=srcset&withoutEnlargement'
import certGroupJpg from '../../assets/academy-images/IMG-20260711-WA0042.jpg.jpeg?w=960&format=jpg&withoutEnlargement'
import certPortraitAvif from '../../assets/academy-images/IMG-20260711-WA0049.jpg.jpeg?w=400;640;960;1280&format=avif&as=srcset&withoutEnlargement'
import certPortraitWebp from '../../assets/academy-images/IMG-20260711-WA0049.jpg.jpeg?w=400;640;960;1280&format=webp&as=srcset&withoutEnlargement'
import certPortraitJpgSrcSet from '../../assets/academy-images/IMG-20260711-WA0049.jpg.jpeg?w=400;640;960;1280&format=jpg&as=srcset&withoutEnlargement'
import certPortraitJpg from '../../assets/academy-images/IMG-20260711-WA0049.jpg.jpeg?w=960&format=jpg&withoutEnlargement'
import stoolAvif from '../../assets/academy-images/IMG-20260711-WA0065.jpg.jpeg?w=400;640;960;1280&format=avif&as=srcset&withoutEnlargement'
import stoolWebp from '../../assets/academy-images/IMG-20260711-WA0065.jpg.jpeg?w=400;640;960;1280&format=webp&as=srcset&withoutEnlargement'
import stoolJpgSrcSet from '../../assets/academy-images/IMG-20260711-WA0065.jpg.jpeg?w=400;640;960;1280&format=jpg&as=srcset&withoutEnlargement'
import stoolJpg from '../../assets/academy-images/IMG-20260711-WA0065.jpg.jpeg?w=960&format=jpg&withoutEnlargement'
import benchAvif from '../../assets/academy-images/IMG-20260711-WA0059.jpg.jpeg?w=400;640;960;1280&format=avif&as=srcset&withoutEnlargement'
import benchWebp from '../../assets/academy-images/IMG-20260711-WA0059.jpg.jpeg?w=400;640;960;1280&format=webp&as=srcset&withoutEnlargement'
import benchJpgSrcSet from '../../assets/academy-images/IMG-20260711-WA0059.jpg.jpeg?w=400;640;960;1280&format=jpg&as=srcset&withoutEnlargement'
import benchJpg from '../../assets/academy-images/IMG-20260711-WA0059.jpg.jpeg?w=960&format=jpg&withoutEnlargement'
import uniformsAvif from '../../assets/academy-images/IMG-20260711-WA0071.jpg.jpeg?w=400;640;960;1280&format=avif&as=srcset&withoutEnlargement'
import uniformsWebp from '../../assets/academy-images/IMG-20260711-WA0071.jpg.jpeg?w=400;640;960;1280&format=webp&as=srcset&withoutEnlargement'
import uniformsJpgSrcSet from '../../assets/academy-images/IMG-20260711-WA0071.jpg.jpeg?w=400;640;960;1280&format=jpg&as=srcset&withoutEnlargement'
import uniformsJpg from '../../assets/academy-images/IMG-20260711-WA0071.jpg.jpeg?w=960&format=jpg&withoutEnlargement'
import certRowAvif from '../../assets/academy-images/IMG-20260711-WA0057.jpg.jpeg?w=400;640;960;1280&format=avif&as=srcset&withoutEnlargement'
import certRowWebp from '../../assets/academy-images/IMG-20260711-WA0057.jpg.jpeg?w=400;640;960;1280&format=webp&as=srcset&withoutEnlargement'
import certRowJpgSrcSet from '../../assets/academy-images/IMG-20260711-WA0057.jpg.jpeg?w=400;640;960;1280&format=jpg&as=srcset&withoutEnlargement'
import certRowJpg from '../../assets/academy-images/IMG-20260711-WA0057.jpg.jpeg?w=960&format=jpg&withoutEnlargement'

import workshopGroupAvif from '../../assets/academy-images/IMG-20260711-WA0034.jpg.jpeg?w=400;640;960;1280&format=avif&as=srcset&withoutEnlargement'
import workshopGroupWebp from '../../assets/academy-images/IMG-20260711-WA0034.jpg.jpeg?w=400;640;960;1280&format=webp&as=srcset&withoutEnlargement'
import workshopGroupJpgSrcSet from '../../assets/academy-images/IMG-20260711-WA0034.jpg.jpeg?w=400;640;960;1280&format=jpg&as=srcset&withoutEnlargement'
import workshopGroupJpg from '../../assets/academy-images/IMG-20260711-WA0034.jpg.jpeg?w=960&format=jpg&withoutEnlargement'
import certSoloAvif from '../../assets/academy-images/IMG-20260711-WA0046.jpg.jpeg?w=400;640;960;1280&format=avif&as=srcset&withoutEnlargement'
import certSoloWebp from '../../assets/academy-images/IMG-20260711-WA0046.jpg.jpeg?w=400;640;960;1280&format=webp&as=srcset&withoutEnlargement'
import certSoloJpgSrcSet from '../../assets/academy-images/IMG-20260711-WA0046.jpg.jpeg?w=400;640;960;1280&format=jpg&as=srcset&withoutEnlargement'
import certSoloJpg from '../../assets/academy-images/IMG-20260711-WA0046.jpg.jpeg?w=960&format=jpg&withoutEnlargement'
import apprenticesAvif from '../../assets/academy-images/IMG-20260711-WA0067.jpg.jpeg?w=400;640;960;1280&format=avif&as=srcset&withoutEnlargement'
import apprenticesWebp from '../../assets/academy-images/IMG-20260711-WA0067.jpg.jpeg?w=400;640;960;1280&format=webp&as=srcset&withoutEnlargement'
import apprenticesJpgSrcSet from '../../assets/academy-images/IMG-20260711-WA0067.jpg.jpeg?w=400;640;960;1280&format=jpg&as=srcset&withoutEnlargement'
import apprenticesJpg from '../../assets/academy-images/IMG-20260711-WA0067.jpg.jpeg?w=960&format=jpg&withoutEnlargement'
import fourTraineesAvif from '../../assets/academy-images/IMG-20260711-WA0069.jpg.jpeg?w=400;640;960;1280&format=avif&as=srcset&withoutEnlargement'
import fourTraineesWebp from '../../assets/academy-images/IMG-20260711-WA0069.jpg.jpeg?w=400;640;960;1280&format=webp&as=srcset&withoutEnlargement'
import fourTraineesJpgSrcSet from '../../assets/academy-images/IMG-20260711-WA0069.jpg.jpeg?w=400;640;960;1280&format=jpg&as=srcset&withoutEnlargement'
import fourTraineesJpg from '../../assets/academy-images/IMG-20260711-WA0069.jpg.jpeg?w=960&format=jpg&withoutEnlargement'
import classPhotoAvif from '../../assets/academy-images/IMG-20260711-WA0073.jpg.jpeg?w=400;640;960;1280&format=avif&as=srcset&withoutEnlargement'
import classPhotoWebp from '../../assets/academy-images/IMG-20260711-WA0073.jpg.jpeg?w=400;640;960;1280&format=webp&as=srcset&withoutEnlargement'
import classPhotoJpgSrcSet from '../../assets/academy-images/IMG-20260711-WA0073.jpg.jpeg?w=400;640;960;1280&format=jpg&as=srcset&withoutEnlargement'
import classPhotoJpg from '../../assets/academy-images/IMG-20260711-WA0073.jpg.jpeg?w=960&format=jpg&withoutEnlargement'

const picture = (avifSrcSet, webpSrcSet, fallbackSrcSet, fallbackSrc) => ({ avifSrcSet, webpSrcSet, fallbackSrcSet, fallbackSrc })

const sawingImg = picture(sawingAvif, sawingWebp, sawingJpgSrcSet, sawingJpg)
const sewingImg = picture(sewingAvif, sewingWebp, sewingJpgSrcSet, sewingJpg)

const faqs = [
  {
    question: 'Is Ceetech Crafts a furniture academy in Benin City?',
    answer:
      'Yes. Ceetech Crafts runs a furniture academy in Benin City where students receive practical, factory-based training in furniture making.',
  },
  {
    question: 'Who can enroll in the furniture training programs?',
    answer:
      'Both beginners and experienced craftspeople can enroll. The academy offers a foundation track and an advanced mastery track.',
  },
  {
    question: 'Do students work on practical furniture projects?',
    answer:
      'Yes. Students complete hands-on projects in an active production environment to build job-ready furniture making skills.',
  },
]

const academySeoSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Ceetech Crafts Furniture Academy',
    url: 'https://ceetechcrafts.com/academy',
    description: 'Furniture academy in Benin City offering practical furniture making training for beginners and advanced learners.',
    telephone: '+234-906-961-6141',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Benin City',
      addressRegion: 'Edo State',
      addressCountry: 'NG',
    },
    areaServed: ['Benin City', 'Edo State'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Furniture Training Programs',
      itemListElement: [
        { '@type': 'Course', name: 'Foundation Program in Furniture Making', courseMode: 'onsite' },
        { '@type': 'Course', name: 'Advanced Mastery Program in Furniture Craftsmanship', courseMode: 'onsite' },
      ],
    },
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

const reasons = [
  { title: 'Factory-Based Learning', text: 'Train inside our active furniture factory, where design, fabrication, and finishing happen every day.' },
  { title: 'Hands-On Training', text: '80% practical work with professional-grade tools and equipment.' },
  { title: 'Experienced Instructors', text: 'Learn directly from the furniture makers who build for our clients, with close mentorship on precision and quality.' },
  { title: 'Complete Curriculum', text: 'From wood selection to final finishing, including client projects and professional workshop workflow.' },
  { title: 'Recognized Certification', text: 'Certificates valued by furniture workshops and employers.' },
]

const programs = [
  {
    title: 'Foundation Program',
    subtitle: 'For absolute beginners',
    duration: '3–6 months',
    description:
      'Perfect for those new to furniture making. Learn from the ground up with hands-on training in our fully equipped workshop.',
    highlights: [
      'Wood identification and selection',
      'Basic hand tools and power tools',
      'Fundamental joinery techniques',
      'Safety protocols and workshop practices',
      'Measuring, marking, and cutting',
      'Assembly and finishing basics',
    ],
    projects: ['Simple stool', 'Basic shelf', 'Small cabinet'],
    certification: 'Foundation Certificate in Furniture Making',
    dark: false,
  },
  {
    title: 'Advanced Mastery Program',
    subtitle: 'For experienced craftspeople',
    duration: '4–8 months',
    description:
      'Designed for those with furniture-making experience who want to refine their skills and learn advanced techniques.',
    highlights: [
      'Complex joinery and mortise techniques',
      'Advanced finishing and restoration',
      'Custom design and client consultation',
      'Business aspects of furniture making',
      'Quality control and precision work',
      'Specialized tools and machinery',
    ],
    projects: ['Dining table set', 'Custom wardrobe', 'Upholstered chair'],
    certification: 'Advanced Certificate in Furniture Craftsmanship',
    dark: true,
  },
]

// Bento gallery of every academy photo. `tile` sets the grid span; the grid packs densely so
// portrait and landscape tiles interlock on both the 2-column (mobile) and 4-column (desktop) grid.
const gallery = [
  {
    image: picture(certGroupAvif, certGroupWebp, certGroupJpgSrcSet, certGroupJpg),
    alt: 'Ceetech Crafts Academy graduates in workshop overalls holding their furniture making certificates',
    tile: 'col-span-2 row-span-2',
    sizes: '(max-width: 1024px) 100vw, 50vw',
  },
  {
    image: picture(certPortraitAvif, certPortraitWebp, certPortraitJpgSrcSet, certPortraitJpg),
    alt: 'Ceetech Crafts Academy student in a hard hat and safety vest holding his certificate',
    tile: 'row-span-2',
    sizes: '(max-width: 1024px) 50vw, 25vw',
  },
  {
    image: picture(stoolAvif, stoolWebp, stoolJpgSrcSet, stoolJpg),
    alt: 'Academy students gathered around a stool frame they built in the workshop',
    tile: '',
    sizes: '(max-width: 1024px) 50vw, 25vw',
  },
  {
    image: picture(benchAvif, benchWebp, benchJpgSrcSet, benchJpg),
    alt: 'Furniture making students measuring and cutting boards at a workbench in the Ceetech factory, Benin City',
    tile: '',
    sizes: '(max-width: 1024px) 50vw, 25vw',
  },
  {
    image: picture(certSoloAvif, certSoloWebp, certSoloJpgSrcSet, certSoloJpg),
    alt: 'Academy graduate in a hard hat and Ceetech safety vest holding his furniture making certificate',
    tile: 'row-span-2',
    sizes: '(max-width: 1024px) 50vw, 25vw',
  },
  {
    image: picture(workshopGroupAvif, workshopGroupWebp, workshopGroupJpgSrcSet, workshopGroupJpg),
    alt: 'Ceetech Crafts Academy students and trainees gathered inside the furniture workshop in Benin City',
    tile: 'col-span-2 row-span-2',
    sizes: '(max-width: 1024px) 100vw, 50vw',
  },
  {
    image: picture(fourTraineesAvif, fourTraineesWebp, fourTraineesJpgSrcSet, fourTraineesJpg),
    alt: 'Four Ceetech Crafts Academy trainees in uniform outside the training workshop',
    tile: 'row-span-2',
    sizes: '(max-width: 1024px) 50vw, 25vw',
    position: 'object-[50%_35%]',
  },
  {
    image: picture(uniformsAvif, uniformsWebp, uniformsJpgSrcSet, uniformsJpg),
    alt: 'Ceetech Crafts Academy students in branded uniforms outside the workshop in Benin City',
    tile: 'col-span-2',
    sizes: '(max-width: 1024px) 100vw, 50vw',
    position: 'object-[50%_30%]',
  },
  {
    image: picture(apprenticesAvif, apprenticesWebp, apprenticesJpgSrcSet, apprenticesJpg),
    alt: 'Furniture apprentices in Ceetech overalls and school uniforms outside the training workshop',
    tile: 'col-span-2',
    sizes: '(max-width: 1024px) 100vw, 50vw',
    position: 'object-[50%_30%]',
  },
  {
    image: picture(certRowAvif, certRowWebp, certRowJpgSrcSet, certRowJpg),
    alt: 'A row of Ceetech Crafts Academy graduates holding certificates in the furniture showroom',
    tile: 'col-span-2',
    sizes: '(max-width: 1024px) 100vw, 50vw',
    position: 'object-[50%_35%]',
  },
  {
    image: picture(classPhotoAvif, classPhotoWebp, classPhotoJpgSrcSet, classPhotoJpg),
    alt: 'Ceetech Crafts Academy class photo outside the furniture workshop in Benin City',
    tile: 'col-span-2',
    sizes: '(max-width: 1024px) 100vw, 50vw',
    position: 'object-[50%_30%]',
  },
]

const ENROLL_HREF =
  'https://wa.me/2348138461999?text=Hello%20Ceetech%20Crafts%2C%20I%27d%20like%20to%20enroll%20in%20your%20academy%20courses'
const ACADEMY_CHAT_HREF =
  'https://wa.me/2348215410110?text=Hello%20Ceetech%20Crafts%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20academy%20courses'
const programHref = (title) =>
  `https://wa.me/2348138461999?text=${encodeURIComponent(`Hello Ceetech Crafts, I'm interested in the ${title} at your academy`)}`

const WhatsAppIcon = socialLinks.find((s) => s.name === 'WhatsApp').Icon

const primaryButton =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-ivory-gold px-8 py-3 text-lg font-semibold text-jet-black transition-colors duration-200 hover:bg-warm-gold'

const Academy = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Furniture Academy in Benin City | Professional Furniture Training | Ceetech Crafts"
        description="Join Ceetech Crafts Furniture Academy in Benin City for practical furniture making training. Learn from master craftsmen through beginner and advanced programs."
        keywords="furniture academy benin, furniture training benin city, furniture making school in benin, furniture apprenticeship benin, furniture craftsmanship training edo state"
        canonical="https://ceetechcrafts.com/academy"
        ogType="website"
        schema={academySeoSchema}
      />
      <Header />

      {/* Hero */}
      <section className="on-dark relative flex min-h-[65vh] items-center overflow-hidden pt-32 pb-16">
        <OptimizedPicture
          alt="Ceetech Crafts Academy students sawing timber during a woodwork lesson in Benin City"
          {...sawingImg}
          sizes="100vw"
          pictureClassName="absolute inset-0 block"
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-black/55"></div>
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 font-display text-4xl leading-tight text-white drop-shadow-lg md:text-6xl">
              Ceetech Crafts <span className="text-ivory-gold">Academy</span>
            </h1>
            <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-white/90 drop-shadow-md md:text-xl">
              We train visionaries, not just designers. Master the craft of furniture making and turn your creative passion into professional expertise.
            </p>
            <a href={ENROLL_HREF} target="_blank" rel="noopener noreferrer" className={primaryButton}>
              <WhatsAppIcon className="h-5 w-5" />
              Enroll today
            </a>
          </div>
        </div>
      </section>

      {/* Why learners choose us */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="mb-6 font-display text-3xl leading-tight text-charcoal md:text-5xl">
                Why Learners Choose Our Furniture Academy in Benin
              </h2>
              <p className="mb-10 text-lg leading-relaxed text-charcoal/75">
                Our academy combines classroom guidance with real workshop execution, so students gain practical skills that match modern furniture industry standards. Training is delivered in Benin City with close mentorship, production exposure, and structured project work.
              </p>
              <dl className="border-b border-charcoal/15">
                {reasons.map((reason) => (
                  <div key={reason.title} className="border-t border-charcoal/15 py-5 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-6">
                    <dt className="mb-1 font-display text-xl text-charcoal sm:mb-0">{reason.title}</dt>
                    <dd className="text-charcoal/75">{reason.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <OptimizedPicture
              alt="Instructor teaching Ceetech Crafts Academy students to use an industrial sewing machine for upholstery"
              {...sewingImg}
              sizes="(max-width: 1024px) 100vw, 50vw"
              pictureClassName="block lg:sticky lg:top-28"
              className="aspect-[4/3] w-full rounded-2xl object-cover lg:aspect-[4/5]"
            />
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="bg-soft-gold py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="mb-6 font-display text-3xl text-charcoal md:text-5xl">Our Training Programs</h2>
            <p className="text-lg text-charcoal/80">
              Choose the program that matches your current skill level and career goals. Both combine theory with extensive hands-on practice.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
            {programs.map((program) => {
              const tone = program.dark
                ? {
                    panel: 'on-dark bg-charcoal',
                    title: 'text-ivory-gold',
                    body: 'text-white/80',
                    strong: 'text-white',
                    rule: 'border-white/20',
                    chip: 'border-white/30 text-white/90',
                  }
                : {
                    panel: 'bg-white',
                    title: 'text-charcoal',
                    body: 'text-charcoal/75',
                    strong: 'text-charcoal',
                    rule: 'border-charcoal/15',
                    chip: 'border-charcoal/25 text-charcoal/85',
                  }
              return (
                <article key={program.title} className={`flex flex-col rounded-2xl p-6 sm:p-8 md:p-10 ${tone.panel}`}>
                  <h3 className={`font-display text-3xl md:text-4xl ${tone.title}`}>{program.title}</h3>
                  <p className={`mt-2 text-lg font-medium ${tone.strong}`}>{program.subtitle}</p>

                  <dl className={`mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-y py-4 ${tone.rule}`}>
                    <dt className={tone.body}>Duration</dt>
                    <dd className={`font-medium ${tone.strong}`}>{program.duration}</dd>
                    <dt className={tone.body}>Certificate</dt>
                    <dd className={`font-medium ${tone.strong}`}>{program.certification}</dd>
                  </dl>

                  <p className={`mt-6 leading-relaxed ${tone.body}`}>{program.description}</p>

                  <h4 className={`mt-8 mb-3 font-display text-xl ${tone.strong}`}>What you&apos;ll learn</h4>
                  <ul>
                    {program.highlights.map((highlight) => (
                      <li key={highlight} className={`border-t py-2.5 ${tone.rule} ${tone.body}`}>
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <h4 className={`mt-8 mb-3 font-display text-xl ${tone.strong}`}>Projects you&apos;ll build</h4>
                  <ul className="flex flex-wrap gap-2">
                    {program.projects.map((project) => (
                      <li key={project} className={`rounded-full border px-4 py-1.5 text-sm font-medium ${tone.chip}`}>
                        {project}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-10">
                    <a
                      href={programHref(program.title)}
                      aria-label={`Ask about the ${program.title} on WhatsApp`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${primaryButton} w-full`}
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      Ask about this program
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="mb-6 font-display text-3xl text-charcoal md:text-5xl">Inside the Academy</h2>
            <p className="text-lg text-charcoal/75">
              Our students at work in the factory, and on the day they receive their certificates.
            </p>
          </div>
          <ul className="mx-auto grid max-w-6xl auto-rows-[10rem] grid-flow-row-dense grid-cols-2 gap-3 md:auto-rows-[14rem] md:gap-4 lg:grid-cols-4">
            {gallery.map((photo) => (
              <li key={photo.alt} className={`overflow-hidden rounded-xl bg-light-cream ${photo.tile}`}>
                <OptimizedPicture
                  alt={photo.alt}
                  {...photo.image}
                  sizes={photo.sizes}
                  pictureClassName="block h-full"
                  className={`h-full w-full object-cover ${photo.position ?? ''}`}
                />
              </li>
            ))}
          </ul>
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
            <h2 className="mb-6 font-display text-3xl text-ivory-gold md:text-4xl">Ready to Start Your Journey?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-white/90">
              Tell us about your experience and goals, and we&apos;ll help you choose the right program.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a href={ACADEMY_CHAT_HREF} target="_blank" rel="noopener noreferrer" className={primaryButton}>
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
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Academy
