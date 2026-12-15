import { motion } from 'motion/react'
import { attractions } from '../../data/attractions'
import { hero } from '../../data/content'
import heroVideo from '../../assets/The-Air-Bounce.mp4'
import { bookingUrl } from '../../data/booking'
import { ArrowIcon } from './Icons'
import AnimatedButton from './AnimatedButton'
import ScrollShrinkVideo from './ScrollShrinkVideo'
import AnimatedTitle from './AnimatedTitle'
import ScrollingStrip from './ScrollingStrip'

function HeroSection() {
  // Attraction names are reused for the scrolling strip at the bottom.
  const strip = attractions.items.map((item) => item.title)

  return (
    <ScrollShrinkVideo videoSrc={heroVideo} footer={<ScrollingStrip items={strip} />}>
      <AnimatedTitle title={hero.title} />

      <AnimatedButton className="mx-auto mt-10">
        <motion.a
          href={bookingUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3 rounded-full bg-coral px-9 py-4 text-lg font-bold text-white shadow-xl"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', bounce: 0.6, delay: 1.6 }}
        >
          Book Ticket
          <ArrowIcon className="h-5 w-5" />
        </motion.a>
      </AnimatedButton>
    </ScrollShrinkVideo>
  )
}
export default HeroSection