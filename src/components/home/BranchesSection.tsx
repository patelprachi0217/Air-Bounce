import { motion } from 'motion/react'
import { branches, events } from '../../data/branches'
import WordReveal from '../common/WordReveal'
import { ArrowIcon } from '../common/Icons'
import { bookingUrl } from '../../data/booking'
import AnimatedButton from '../common/AnimatedButton'

const colors = ['bg-sun']

function BranchesSection() {
  return (
    <section className="px-5 py-18">
      <div className="mx-auto max-w-6xl text-center">
        {/* Big main heading */}
        <WordReveal text={events.title} className="font-display text-6xl font-bold sm:text-8xl" />
        <p className="mt-6 font-display text-xl font-semibold text-sky sm:text-3xl">{events.subtitle}</p>
      </div>

      <div className="mx-auto mt-14 max-w-xl gap-6 text-center">
        {branches.map((branch, i) => (
          <motion.article
            key={branch.name}
            className={`flex min-h-72 flex-col justify-between rounded-4xl p-7 shadow-xl shadow-sky/20 ${colors[i]}`}
            initial={{ opacity: 0, y: 120, rotateX: -30 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', bounce: 0.35, duration: 1, delay: i * 0.1 }}
            whileHover={{ y: -10, rotate: i % 2 === 0 ? -2 : 2 }}
          >
            <div>
              <h4 className="font-display text-3xl font-bold">{branch.name}</h4>
              <hr className="my-4 border-current opacity-30" />
              {branch.lines.map((line) => (
                <p key={line} className="wrap-break-word font-medium">
                  {line}
                </p>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <AnimatedButton>
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white"
                >
                  {events.bookLabel}
                  <ArrowIcon className="h-4 w-4" />
                </a>
              </AnimatedButton>
            </div>
          </motion.article>
        ))}

      </div>
    </section>
  )
}
export default BranchesSection