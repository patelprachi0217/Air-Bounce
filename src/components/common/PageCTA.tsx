import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowIcon } from './Icons'
import WordReveal from './WordReveal'

// Colored "call to action" box shown at the bottom of inner pages.
// Usage: <PageCTA title="Ready to bounce?" text="..." label="Book Ticket" to="/contact" />
// `to` can be an inner page ("/contact") or a full web link ("https://...").

type Props = {
  title: string
  text: string
  label: string
  to: string
}

function PageCTA({ title, text, label, to }: Props) {
  const buttonClass = 'inline-flex items-center gap-2 rounded-full bg-sun px-8 py-4 font-bold text-ink'
  const isExternal = to.startsWith('http')

  return (
    <section className="px-5 py-20">
      <motion.div
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-ink px-6 py-16 text-center text-white sm:px-12"
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* two decorative circles */}
        <span aria-hidden="true" className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-sun" />
        <span aria-hidden="true" className="absolute -bottom-12 -right-8 h-48 w-48 rounded-full bg-coral" />

        <div className="relative z-10">
          <WordReveal text={title} className="font-display text-4xl font-bold sm:text-6xl" />
          <p className="mx-auto mt-5 max-w-2xl text-lg font-medium text-white/80">{text}</p>

          <motion.div className="mt-8 inline-block" whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}>
            {isExternal ? (
              <a href={to} target="_blank" rel="noreferrer" className={buttonClass}>
                {label}
                <ArrowIcon className="h-5 w-5" />
              </a>
            ) : (
              <Link to={to} className={buttonClass}>
                {label}
                <ArrowIcon className="h-5 w-5" />
              </Link>
            )}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
export default PageCTA
