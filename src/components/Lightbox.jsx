import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import OptimizedPicture from './OptimizedPicture'

// A gallery of thumbnails that open full size in a native modal <dialog>.
// The dialog gives focus trapping, Escape to close and a backdrop for free;
// arrow keys and swipes move between photos.
//
// photos: [{ avifSrcSet, webpSrcSet, fallbackSrcSet, fallbackSrc, alt, tile?, sizes?, position? }]
// `position` is an object-position class for the cropped thumbnail; the viewer always shows the whole photo.
const Lightbox = ({ photos, className = '', tileClassName = '', imageClassName = '' }) => {
  const dialogRef = useRef(null)
  const [index, setIndex] = useState(-1)
  const touchX = useRef(null)
  // The last photo shown stays rendered after closing, so the viewer can fade out with it
  // instead of emptying first. Nothing renders until the first open, so no full-size photo
  // loads before it is asked for.
  const shownIndex = useRef(-1)
  const isOpen = index >= 0
  if (isOpen) shownIndex.current = index
  const photo = shownIndex.current >= 0 ? photos[shownIndex.current] : null
  // Which way the last swipe or arrow button moved (1 = next, -1 = previous, 0 = no slide),
  // and the photo that has finished loading, so the slide starts only once there is a picture.
  const [direction, setDirection] = useState(0)
  const [loadedSrc, setLoadedSrc] = useState('')

  const close = useCallback(() => dialogRef.current?.close(), [])
  // `slide` is false for keyboard arrows: those change photo instantly.
  const step = useCallback(
    (by, slide = true) => {
      setDirection(slide ? by : 0)
      setIndex((i) => (i + by + photos.length) % photos.length)
    },
    [photos.length]
  )
  const open = (i) => {
    setDirection(0)
    setIndex(i)
  }

  // Open the dialog after the photo has rendered, so focus lands on the close button.
  useEffect(() => {
    const dialog = dialogRef.current
    if (isOpen && dialog && !dialog.open) dialog.showModal()
  }, [isOpen])

  // Keep the page behind the dialog still while it is open.
  useEffect(() => {
    if (!isOpen) return
    const root = document.documentElement
    const previous = [root.style.overflow, document.body.style.overflow]
    root.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous[0]
      document.body.style.overflow = previous[1]
    }
  }, [isOpen])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1, false)
    if (e.key === 'ArrowLeft') step(-1, false)
  }

  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
  }

  const iconButton =
    'flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white press hover:bg-ivory-gold hover:text-jet-black'

  return (
    <>
      <ul className={className}>
        {photos.map((p, i) => (
          <li key={p.alt} className={`${tileClassName} ${p.tile ?? ''}`}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group block h-full w-full cursor-zoom-in overflow-hidden rounded-xl"
              aria-label={`View full image: ${p.alt}`}
            >
              <OptimizedPicture
                alt=""
                avifSrcSet={p.avifSrcSet}
                webpSrcSet={p.webpSrcSet}
                fallbackSrcSet={p.fallbackSrcSet}
                fallbackSrc={p.fallbackSrc}
                sizes={p.sizes}
                pictureClassName="block h-full"
                className={`h-full w-full object-cover transition-opacity duration-200 group-hover:opacity-90 ${p.position ?? ''} ${imageClassName}`}
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(-1)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label="Photo viewer"
        className="lightbox-dialog on-dark m-0 h-full max-h-none w-full max-w-none bg-jet-black/95 p-0 text-white"
      >
        {photo && (
          <div
            className="lightbox-stage flex h-full flex-col"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={onTouchEnd}
          >
            <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
              <p className="text-sm text-white/80" aria-live="polite">
                {shownIndex.current + 1} of {photos.length}
              </p>
              <button type="button" onClick={close} className={iconButton} aria-label="Close photo viewer" autoFocus>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
              <OptimizedPicture
                key={photo.fallbackSrc}
                alt={photo.alt}
                avifSrcSet={photo.avifSrcSet}
                webpSrcSet={photo.webpSrcSet}
                fallbackSrcSet={photo.fallbackSrcSet}
                fallbackSrc={photo.fallbackSrc}
                sizes="100vw"
                loading="eager"
                pictureClassName="flex h-full w-full items-center justify-center"
                className="lightbox-photo max-h-full max-w-full rounded-lg object-contain"
                data-dir={direction}
                data-loaded={loadedSrc === photo.fallbackSrc ? '' : undefined}
                onLoad={() => setLoadedSrc(photo.fallbackSrc)}
                onError={() => setLoadedSrc(photo.fallbackSrc)}
              />
              <button
                type="button"
                onClick={() => step(-1)}
                className={`${iconButton} absolute left-2 top-1/2 hidden -translate-y-1/2 md:flex md:left-6`}
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className={`${iconButton} absolute right-2 top-1/2 hidden -translate-y-1/2 md:flex md:right-6`}
                aria-label="Next photo"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 px-4 py-4 md:justify-center md:px-6">
              <button type="button" onClick={() => step(-1)} className={`${iconButton} md:hidden`} aria-label="Previous photo">
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <p className="max-w-2xl text-center text-white/85">{photo.alt}</p>
              <button type="button" onClick={() => step(1)} className={`${iconButton} md:hidden`} aria-label="Next photo">
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}

export default Lightbox
