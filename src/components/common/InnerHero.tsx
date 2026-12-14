import type { IconType } from 'react-icons'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { FiChevronRight } from 'react-icons/fi'

type Props = {
  title: string
  subtitle?: string
  icon?: IconType
  color?: 'sky' | 'sun' | 'coral' | 'mint'
}

// Each color decides the background, the text color and the "highlight" color.
const themes = {
  sky: { bg: 'bg-sky', text: 'text-white', highlight: 'text-sun', bubble: 'bg-white/20' },
  sun: { bg: 'bg-sun', text: 'text-ink', highlight: 'text-coral', bubble: 'bg-white/40' },
  coral: { bg: 'bg-coral', text: 'text-white', highlight: 'text-sun', bubble: 'bg-white/20' },
  mint: { bg: 'bg-mint', text: 'text-ink', highlight: 'text-white', bubble: 'bg-white/30' },
}

// Floating bubbles in the background (size, position, speed).
const bubbles = [
  { size: 'h-24 w-24', pos: 'left-[6%] top-[30%]', delay: 0 },
  { size: 'h-14 w-14', pos: 'left-[22%] top-[68%]', delay: 0.6 },
  { size: 'h-32 w-32', pos: 'right-[8%] top-[18%]', delay: 0.3 },
  { size: 'h-16 w-16', pos: 'right-[26%] top-[72%]', delay: 0.9 },
  { size: 'h-10 w-10', pos: 'left-[48%] top-[22%]', delay: 1.2 },
]

function InnerHero({ title, subtitle, icon: Icon, color = 'sky' }: Props) {
  const theme = themes[color]
  const words = title.split(' ')

  return (
    // The navbar floats on top of the page, so we add space at the top (pt-36)
    <section className="px-3 pt-3 sm:px-6">
      <div
        className={`relative overflow-hidden rounded-[2.5rem] px-5 pb-20 pt-36 text-center ${theme.bg} ${theme.text}`}
      >
        {/* Floating bubbles */}
        {bubbles.map((bubble, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className={`absolute rounded-full ${bubble.size} ${bubble.pos} ${theme.bubble}`}
            animate={{ y: [0, -28, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: bubble.delay }}
          />
        ))}

        <div className="relative z-10 mx-auto max-w-4xl">
          {/* Breadcrumb: Home > Page name */}
          <motion.nav
            aria-label="Breadcrumb"
            className="mb-6 inline-flex items-center gap-1 rounded-full bg-white/25 px-4 py-1.5 text-sm font-bold"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <FiChevronRight className="h-4 w-4" />
            <span>{title}</span>
          </motion.nav>

          {/* Icon that pops in and then wiggles */}
          {Icon && (
            <motion.div
              className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full bg-white text-4xl text-ink shadow-xl"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', bounce: 0.6, duration: 1, delay: 0.2 }}
            >
              <motion.span
                className="grid place-items-center"
                animate={{ rotate: [0, -12, 12, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
              >
                <Icon />
              </motion.span>
            </motion.div>
          )}

          {/* Title: every word drops down and bounces (same effect as the home hero) */}
          <h1 className="font-display text-5xl font-bold leading-[1.05] sm:text-7xl lg:text-8xl" aria-label={title}>
            {words.map((word, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="mr-[0.25em] inline-block"
                initial={{ y: -200, opacity: 0, rotate: -10 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ type: 'spring', bounce: 0.55, duration: 1.2, delay: 0.3 + i * 0.12 }}
              >
                {/* the last word gets the highlight color */}
                <span className={i === words.length - 1 ? theme.highlight : ''}>{word}</span>
              </motion.span>
            ))}
          </h1>

          {subtitle && (
            <motion.p
              className="mx-auto mt-6 max-w-2xl text-lg font-semibold sm:text-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  )
}
export default InnerHero
