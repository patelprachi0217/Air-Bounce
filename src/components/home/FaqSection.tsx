import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { faqs } from '../../data/faqsData'
import WordReveal from '../common/WordReveal'

function FaqSection() {
  // Index of the open question (null = all closed). Only one is open at a time.
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faqs" className="px-5 py-16">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.6fr]">
        {/* Title stays on screen while the questions scroll */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <WordReveal text={faqs.title} className="font-display text-5xl font-bold sm:text-6xl" />
          <motion.div
            className="mt-8 h-3 w-32 rounded-full bg-coral"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            style={{ originX: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </div>

        <div className="space-y-3">
          {faqs.items.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <motion.div
                key={item.q}
                className="overflow-hidden rounded-3xl bg-white shadow-lg shadow-sky/10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-lg font-semibold sm:text-xl"
                  aria-expanded={isOpen}
                >
                  {item.q}
                  {/* Plus sign that turns into an X when open */}
                  <motion.span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sun text-2xl leading-none"
                    animate={{ rotate: isOpen ? 45 : 0, backgroundColor: isOpen ? '#ff5d5d' : '#ffc83d' }}
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="space-y-3 px-5 pb-6 font-medium leading-relaxed">
                        {item.a.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                        {item.bullets && (
                          <ul className="space-y-3">
                            {item.bullets.map((bullet) => (
                              <li key={bullet.title} className="rounded-2xl bg-sky-soft p-4">
                                <strong>{bullet.title}</strong> {bullet.text}
                              </li>
                            ))}
                          </ul>
                        )}
                        {item.after && <p>{item.after}</p>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
export default FaqSection