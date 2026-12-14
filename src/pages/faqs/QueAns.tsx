import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { faqs } from '../../data/faqsData'

function QueAns() {
    const [openIndex, setOpenIndex] = useState<number | null>(0) // which question is open

    // Keep only the questions that match the search text
    const shown = faqs.items.filter((item) => item.q.toLowerCase())

    return (
        <section className="px-5 py-24">
            <div className="mx-auto max-w-4xl">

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
    )
}
export default QueAns