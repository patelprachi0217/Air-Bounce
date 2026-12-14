import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { attractions } from '../../data/attractions'
import { hero } from '../../data/content'
import heroVideo from '../../assets/The-Air-Bounce.mp4'
import { ArrowIcon } from './Icons'
import { bookingUrl } from '../../data/booking'

function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  // The section is taller than the screen. While you scroll through it,
  // the full-screen video shrinks into a rounded card and the text fades up.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 0.78])
  const videoRadius = useTransform(scrollYProgress, [0, 1], [0, 64])
  const textY = useTransform(scrollYProgress, [0, 0.7], [0, -160])
  const textOpacity = useTransform(scrollYProgress, [0.4, 0.8], [1, 0])

  const words = hero.title.split(' ')
  // Attraction names are reused for the scrolling strip at the bottom.
  const strip = attractions.items.map((item) => item.title)

  return (
    <section id="home" ref={sectionRef} className="relative h-[180vh] bg-sky-soft">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {/* Full-screen video that shrinks while scrolling */}
        <motion.div
          style={{ scale: videoScale, borderRadius: videoRadius }}
          className="absolute inset-0 overflow-hidden bg-ink"
        >
          <video
            className="h-full w-full object-cover"
            src={heroVideo}
            autoPlay
            muted
            loop
            playsInline
          />
          {/* Dark gradient so the white text is always readable */}
          <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/30 to-ink/50" />
        </motion.div>

        {/* Headline + button */}
        <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10 px-5 text-center">
          <h1
            className="mx-auto max-w-5xl font-display text-5xl font-bold leading-[1.05] text-white sm:text-7xl lg:text-8xl"
            aria-label={hero.title}
          >
            {words.map((word, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="mr-[0.25em] inline-block"
                initial={{ y: -300, opacity: 0, rotate: -12 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ type: 'spring', bounce: 0.55, duration: 1.4, delay: 0.3 + i * 0.12 }}
              >
                {/* Words with "&" or "More!" get the sun color */}
                <span className={word === '&' || word === 'More!' ? 'text-sun' : ''}>{word}</span>
              </motion.span>
            ))}
          </h1>

          <motion.a
            href={bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-coral px-9 py-4 text-lg font-bold text-white shadow-xl"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', bounce: 0.6, delay: 1.6 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
          >
            Book Ticket
            <ArrowIcon className="h-5 w-5" />
          </motion.a>
        </motion.div>

        {/* Scrolling strip at the bottom */}
        <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden bg-sun py-3 font-display text-xl font-semibold text-ink">
          <motion.div
            className="flex w-max whitespace-nowrap"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
          >
            {[0, 1, 2, 3].map((copy) => (
              <div key={copy} className="flex">
                {strip.map((name) => (
                  <span key={name} className="pr-10">
                    {name} <span className="text-coral">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
export default HeroSection