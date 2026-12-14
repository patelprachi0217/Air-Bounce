import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { navLinks } from '../../data/navLinks'
import logo from '../../assets/air-bounce-1.svg'

function Navbar() {
  const [hidden, setHidden] = useState(false) // slides away while scrolling down
  const [menuOpen, setMenuOpen] = useState(false) // mobile full-screen menu
  const { scrollY } = useScroll()
  const MotionLink = motion.create(Link)
  // Hide the header when scrolling down, show it again when scrolling up.
  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0
    setHidden(current > previous && current > 200)
  })

  return (
    <>
      {/* h-0 wrapper: the header floats over the hero instead of pushing it down */}
      <div className="sticky top-3 z-50 h-0 px-3">
        <motion.header
          animate={{ y: hidden && !menuOpen ? -120 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-white/90 px-5 py-2.5 shadow-lg shadow-sky/20 backdrop-blur"
        >
          <Link to="/" aria-label="Air Bounce home">
            <img src={logo} alt="Air Bounce" className="h-10 w-auto" />
          </Link>

          {/* Desktop menu */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="rounded-full px-4 py-2 text-sm font-bold transition-colors hover:bg-sky-soft"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            to="/"
            className="hidden rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-white transition-transform hover:scale-105 md:block"
          >
            Booking
          </Link>

          {/* Mobile menu button (3 lines that turn into an X) */}
          <button
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Menu"
            className="relative grid h-11 w-11 place-items-center rounded-full bg-ink md:hidden"
          >
            <motion.span
              className="absolute h-0.5 w-5 bg-white"
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 0 : -6 }}
            />
            <motion.span className="absolute h-0.5 w-5 bg-white" animate={{ opacity: menuOpen ? 0 : 1 }} />
            <motion.span
              className="absolute h-0.5 w-5 bg-white"
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? 0 : 6 }}
            />
          </button>
        </motion.header>
      </div>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-5 bg-sky"
            initial={{ clipPath: 'circle(0% at 90% 5%)' }}
            animate={{ clipPath: 'circle(150% at 90% 5%)' }}
            exit={{ clipPath: 'circle(0% at 90% 5%)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {navLinks.map((item, i) => (
              <MotionLink
                key={item.label}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="font-display text-5xl font-semibold text-white"
                initial={{ y: 40, opacity: 0 }}
                animate={{
                  y: 0,
                  opacity: 1,
                  transition: { delay: 0.25 + i * 0.07 },
                }}
              >
                {item.label}
              </MotionLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
export default Navbar