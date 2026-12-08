import { useId, useState } from 'react'

const Chevron = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
    <path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const FAQAccordion = ({ items = [], defaultIndex = 0 }) => {
  const [openIndex, setOpenIndex] = useState(typeof defaultIndex === 'number' ? defaultIndex : -1)
  const baseId = useId()

  const toggle = (i) => setOpenIndex((current) => (current === i ? -1 : i))

  return (
    <div className="mx-auto max-w-4xl space-y-3">
      {items.map((it, i) => {
        const isOpen = openIndex === i
        const panelId = `${baseId}-panel-${i}`
        const btnId = `${baseId}-btn-${i}`
        return (
          <div key={i} className="overflow-hidden rounded-lg border border-border bg-white">
            <h3>
              <button
                type="button"
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-light-cream active:bg-light-cream focus-visible:outline-offset-[-2px]"
              >
                <span className="text-lg font-medium text-charcoal">{it.question}</span>
                <Chevron
                  className={`h-5 w-5 shrink-0 text-charcoal transition-transform ease-out-strong ${
                    isOpen ? 'rotate-180 duration-300' : 'duration-250'
                  }`}
                />
              </button>
            </h3>

            {/* grid-rows 0fr → 1fr animates to the answer's real height; `invisible` takes the
                closed answer out of the tab order and the accessibility tree once it has collapsed.
                Strong ease-out, matching the mobile menu: opens over 300ms, closes over 250ms,
                with the answer fading as it unfolds. */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`grid transition-[grid-template-rows,opacity,visibility] ease-out-strong ${
                isOpen ? 'visible grid-rows-[1fr] opacity-100 duration-300' : 'invisible grid-rows-[0fr] opacity-0 duration-250'
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="px-5 pb-5 text-base leading-relaxed text-charcoal/80">{it.answer}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default FAQAccordion
