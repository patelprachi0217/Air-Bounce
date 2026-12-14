import { FiArrowRight } from 'react-icons/fi'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react'

import { navLinks } from '../../data/navLinks'
import { bookingUrl } from '../../data/booking'
import logo from '../../assets/air-bounce-1.svg'

function Navbar() {
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const { scrollY } = useScroll()
  const MotionLink = motion.create(Link)

  // Hide navbar when scrolling down and show when scrolling up.
  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0
    setHidden(current > previous && current > 200)
  })

  return (
    <>
      {/* Navbar */}
      <div className="sticky top-3 z-50 h-0 px-3">
        <motion.header
          animate={{ y: hidden && !menuOpen ? -120 : 0 }}
          transition={{
            duration: 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-white/90 px-5 py-2.5 shadow-lg shadow-sky/20 backdrop-blur"
        >
          {/* Logo */}
          <Link to="/" aria-label="Air Bounce home">
            <img
              src={logo}
              alt="Air Bounce"
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="rounded-full px-3 py-2 text-sm font-bold transition-colors hover:bg-sky-soft"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Booking Button */}
          <a
            href={bookingUrl}
            className="group relative hidden items-center justify-center overflow-hidden rounded-full border-2 border-coral bg-transparent px-8 py-2.5 text-sm font-bold text-coral transition-colors duration-300 hover:text-white md:inline-flex"
          >
            {/* Sliding background */}
            <span className="absolute left-0 top-1/2 h-0 w-full -translate-y-1/2 bg-coral transition-all duration-400 ease-in-out group-hover:top-0 group-hover:h-full group-hover:translate-y-0" />

            {/* Arrow icon */}
            <span className="absolute right-0 flex h-9 w-9 translate-x-full items-center justify-start transition-transform duration-300 ease-in-out group-hover:-translate-x-1">
              <FiArrowRight className="h-5 w-5" />
            </span>

            {/* Button text */}
            <span className="relative z-10 transition-transform duration-300 group-hover:-translate-x-2">
              Booking
            </span>
          </a>
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="relative grid h-11 w-11 place-items-center rounded-full bg-ink md:hidden"
          >
            <motion.span
              className="absolute h-0.5 w-5 bg-white"
              animate={{
                rotate: menuOpen ? 45 : 0,
                y: menuOpen ? 0 : -6,
              }}
            />

            <motion.span
              className="absolute h-0.5 w-5 bg-white"
              animate={{
                opacity: menuOpen ? 0 : 1,
              }}
            />

            <motion.span
              className="absolute h-0.5 w-5 bg-white"
              animate={{
                rotate: menuOpen ? -45 : 0,
                y: menuOpen ? 0 : 6,
              }}
            />
          </button>
        </motion.header>
      </div>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-5 bg-sky"
            initial={{
              clipPath: 'circle(0% at 90% 5%)',
            }}
            animate={{
              clipPath: 'circle(150% at 90% 5%)',
            }}
            exit={{
              clipPath: 'circle(0% at 90% 5%)',
            }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Mobile Navigation Links */}
            {navLinks.map((item, i) => (
              <MotionLink
                key={item.label}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="font-display text-4xl font-semibold text-white"
                initial={{
                  y: 40,
                  opacity: 0,
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                  transition: {
                    delay: 0.25 + i * 0.07,
                  },
                }}
              >
                {item.label}
              </MotionLink>
            ))}

            {/* Mobile Booking Button */}
            <motion.a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-full bg-coral px-8 py-3 font-display text-2xl font-semibold text-white"
              initial={{
                y: 40,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
                transition: {
                  delay: 0.25 + navLinks.length * 0.07,
                },
              }}
            >
              Booking
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar