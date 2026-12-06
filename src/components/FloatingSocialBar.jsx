import SocialLinks from './SocialLinks'

// Desktop-only rail of social links pinned to the right edge.
const FloatingSocialBar = () => (
  <aside aria-label="Social media" className="on-dark fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 lg:block">
    <SocialLinks
      className="flex flex-col gap-1.5 rounded-xl border border-white/10 bg-jet-black/85 p-1.5 shadow-[0_12px_32px_-12px_rgb(0_0_0/0.5)] backdrop-blur-sm"
      linkClassName="flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors duration-200 hover:bg-ivory-gold hover:text-jet-black"
      iconClassName="h-[18px] w-[18px]"
    />
  </aside>
)

export default FloatingSocialBar
