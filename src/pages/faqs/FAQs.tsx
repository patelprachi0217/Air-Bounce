import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FaQuestionCircle } from 'react-icons/fa'
import { FiSearch } from 'react-icons/fi'
import InnerHero from '../../components/common/InnerHero'
import PageCTA from '../../components/common/PageCTA'
import { faqs } from '../../data/faqsData'

function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0) // which question is open
  const [search, setSearch] = useState('') // text typed in the search box

  // Keep only the questions that match the search text
  const shown = faqs.items.filter((item) => item.q.toLowerCase().includes(search.toLowerCase()))

  return (
    <main>
      <InnerHero
        title="FAQs"
        subtitle="Everything you want to know before you bounce."
        icon={FaQuestionCircle}
        color="mint"
      />

      <section className="px-5 py-24">
        <div className="mx-auto max-w-4xl">
          {/* Search box */}
          <label className="flex items-center gap-3 rounded-full bg-white px-6 py-4 shadow-xl shadow-sky/20">
            <FiSearch className="text-xl text-sky" />
            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value)
                setOpenIndex(null)
              }}
              placeholder="Search a question... (try “parking”)"
              className="w-full bg-transparent font-medium outline-none"
            />
          </label>

          <div className="mt-8 space-y-3">
            {shown.length === 0 && (
              <p className="py-10 text-center text-lg font-bold">No question found. Try another word or contact us!</p>
            )}

            {shown.map((item, i) => {
              const isOpen = openIndex === i
              return (
                <motion.div
                  key={item.q}
                  layout
                  className="overflow-hidden rounded-3xl bg-white shadow-lg shadow-sky/10"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4 }}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-lg font-semibold sm:text-xl"
                    aria-expanded={isOpen}
                  >
                    {item.q}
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

      <PageCTA
        title="Still have questions?"
        text="Send us a message and our team will get back to you."
        label="Contact Us"
        to="/contact"
      />
    </main>
  )
}
export default FAQs
