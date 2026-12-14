import { motion } from 'motion/react'
import { reviews } from '../../data/content'
import WordReveal from '../common/WordReveal'

// Card colors, used in order.
const cardColors = ['bg-white', 'bg-sun', 'bg-white', 'bg-mint/30']

function ReviewsSection() {
  return (
    <section className="relative px-5 py-24">
      <WordReveal text="Reviews" className="mb-14 text-center font-display text-6xl font-bold sm:text-8xl" />

      {/* On phones the cards scroll sideways, on desktop they sit in one row */}
      <div className="mx-auto flex max-w-7xl snap-x gap-5 overflow-x-auto px-2 pb-10 pt-10 lg:grid lg:grid-cols-4 lg:overflow-visible">
        {reviews.map((text, i) => (
          // Outer div: bobs up and down. Each card starts a little later
          // than the one before, so together they make a wave.
          <motion.div
            key={i}
            className="w-72 shrink-0 snap-center lg:w-auto"
            animate={{ y: [0, -28, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.45 }}
          >
            {/* Inner div: slides in once when scrolled into view */}
            <motion.div
              className={`relative h-full rounded-4xl p-7 shadow-xl shadow-sky/20 ${cardColors[i % cardColors.length]}`}
              initial={{ opacity: 0, y: 80, rotate: i % 2 === 0 ? -6 : 6 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -2 : 2 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: 'spring', bounce: 0.4, duration: 1, delay: i * 0.12 }}
              whileHover={{ rotate: 0, scale: 1.04 }}
            >
              <span className="font-display text-7xl leading-none text-coral" aria-hidden="true">
                “
              </span>
              <p className="-mt-3 text-base font-medium leading-relaxed">{text}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
export default ReviewsSection