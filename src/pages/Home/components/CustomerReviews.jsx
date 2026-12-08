import { useEffect, useRef, useState } from 'react'
import { Star } from 'lucide-react'

const ELFSIGHT_SCRIPT_SRC = 'https://elfsightcdn.com/platform.js'

// Space held for the Google reviews widget before it loads, so the sections below don't jump
// down when it arrives. Each value is the smallest final height measured in that width range
// (Dec 2026, 5 reviews, widget title on), so the box never ends up taller than the widget.
// Re-measure if the widget's layout or title changes in the Elfsight dashboard.
const WIDGET_SPACE = 'min-h-[900px] sm:min-h-[835px] lg:min-h-[904px]'

// Google reviews lost from the Business Profile in a glitch; shown here alongside the live widget.
const reviews = [
  {
    name: 'Nanen George',
    role: 'Customer',
    text: "They are very noble and so superb with their work, like your comfort is always their priority and the durability of their job is mind blowing. I promise you won't regret giving them a chance to handle your project.",
  },
  {
    name: 'Friday Daniel',
    role: 'Academy graduate',
    text: 'Ceetech Crafts Academy goes beyond teaching skills. It shapes mindset and professionalism. The instructors were patient, experienced, and committed to excellence. I graduated with practical knowledge, discipline, and a clear understanding of industry standards.',
  },
  {
    name: 'Ishicheli Ike',
    role: 'Academy graduate',
    text: 'The training at Ceetech Crafts Academy exceeded my expectations. I learned not just how to create, but how to think, plan, and deliver professional results. It was a solid foundation that prepared me for real-world projects.',
  },
]

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')

// All three were five-star Google reviews.
const Stars = ({ className }) => (
  <span className={`flex gap-1 ${className}`} role="img" aria-label="Rated 5 out of 5">
    {Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
    ))}
  </span>
)

const Reviewer = ({ review, dark }) => (
  <figcaption className="mt-8 flex items-center gap-4">
    <span
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-lg ${
        dark ? 'bg-ivory-gold text-jet-black' : 'bg-charcoal text-ivory-gold'
      }`}
      aria-hidden="true"
    >
      {initials(review.name)}
    </span>
    <span>
      <span className={`block font-semibold ${dark ? 'text-white' : 'text-charcoal'}`}>{review.name}</span>
      <span className={`block text-sm ${dark ? 'text-white/75' : 'text-charcoal/70'}`}>{review.role} · Google review</span>
    </span>
  </figcaption>
)

const CustomerReviews = () => {
  const widgetSectionRef = useRef(null)
  const widgetHostRef = useRef(null)
  const [shouldLoadWidget, setShouldLoadWidget] = useState(false)
  const [isWidgetReady, setIsWidgetReady] = useState(false)

  // Defer the third-party widget until the visitor scrolls near this section.
  useEffect(() => {
    const section = widgetSectionRef.current
    if (!section) return

    if (!('IntersectionObserver' in window)) {
      setShouldLoadWidget(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadWidget(true)
          observer.disconnect()
        }
      },
      { root: null, rootMargin: '1500px 0px', threshold: 0.01 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!shouldLoadWidget) return

    const existingScript =
      document.querySelector('script[data-elfsight-platform="true"]') ||
      document.querySelector(`script[src="${ELFSIGHT_SCRIPT_SRC}"]`)
    if (existingScript) return

    const script = document.createElement('script')
    script.src = ELFSIGHT_SCRIPT_SRC
    script.async = true
    script.defer = true
    script.dataset.elfsightPlatform = 'true'
    document.body.appendChild(script)
  }, [shouldLoadWidget])

  useEffect(() => {
    if (!shouldLoadWidget) {
      setIsWidgetReady(false)
      return
    }

    const host = widgetHostRef.current
    if (!host) return

    const markReadyIfMounted = () => {
      if (host.childElementCount > 0) setIsWidgetReady(true)
    }
    markReadyIfMounted()

    const observer = new MutationObserver(markReadyIfMounted)
    observer.observe(host, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [shouldLoadWidget])

  const [featured, ...others] = reviews

  return (
    <section id="reviews" className="bg-light-cream py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="mb-4 font-display text-3xl leading-tight text-charcoal md:text-5xl">What Our Customers Say</h2>
          <p className="max-w-2xl text-lg text-charcoal/75">From the people we have built for and the students we have trained.</p>
        </div>

        <div className="mb-16 grid gap-6 lg:grid-cols-12">
          <figure className="on-dark flex flex-col justify-between rounded-2xl bg-charcoal p-8 shadow-[0_12px_32px_-12px_rgba(7,7,7,0.45)] md:p-12 lg:col-span-7 lg:row-span-2">
            <div>
              <span className="block font-display text-7xl leading-none text-ivory-gold" aria-hidden="true">&ldquo;</span>
              <Stars className="mt-2 text-ivory-gold" />
              <blockquote className="mt-6 font-display text-2xl leading-snug text-white md:text-3xl md:leading-snug lg:text-[2.375rem] lg:leading-[1.25]">
                <p>{featured.text}</p>
              </blockquote>
            </div>
            <Reviewer review={featured} dark />
          </figure>
          {others.map((review) => (
            <figure
              key={review.name}
              className="flex flex-col justify-between rounded-2xl border border-charcoal/10 bg-white p-8 shadow-[0_8px_24px_-12px_rgba(7,7,7,0.18)] lg:col-span-5"
            >
              <div>
                <Stars className="text-rich-gold" />
                <blockquote className="mt-5 text-lg leading-relaxed text-charcoal/85">
                  <p>&ldquo;{review.text}&rdquo;</p>
                </blockquote>
              </div>
              <Reviewer review={review} />
            </figure>
          ))}
        </div>

        <div ref={widgetSectionRef}>
          <h3 className="mb-6 font-display text-2xl text-charcoal md:text-3xl">More Reviews on Google</h3>
          {shouldLoadWidget ? (
            <div className={`relative ${WIDGET_SPACE} rounded-2xl border border-charcoal/10 bg-white px-4 py-4 sm:px-6 sm:py-6 lg:px-8`}>
              {/* The reviews fade in over 300ms once the widget has rendered, while the loading
                  note fades out a little faster over 150ms. */}
              {/* The fade sits on a wrapper so the widget's own element is never re-rendered. */}
              <div className={`transition-opacity duration-300 ease-out-strong ${isWidgetReady ? 'opacity-100' : 'opacity-0'}`}>
                <div ref={widgetHostRef} className="elfsight-app-96fad6cf-47ff-4f0b-acb0-f25bee36f551" data-elfsight-app-lazy></div>
              </div>
              <p
                className={`pointer-events-none absolute inset-x-0 top-24 text-center text-charcoal/75 transition-[opacity,visibility] duration-150 ease-out-strong ${
                  isWidgetReady ? 'invisible opacity-0' : 'visible opacity-100'
                }`}
                role="status"
              >
                Loading Google reviews…
              </p>
            </div>
          ) : (
            <div className={`${WIDGET_SPACE} rounded-2xl border border-charcoal/10 bg-white`} aria-hidden="true"></div>
          )}
        </div>
      </div>
    </section>
  )
}

export default CustomerReviews
