import { motion } from 'motion/react'
import { aboutPage } from '../../data/aboutPage'

function Number() {
    return (
        <section className="px-5">
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 rounded-[2.5rem] bg-ink p-6 text-center text-white sm:p-10 lg:grid-cols-4">
                {aboutPage.stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, type: 'spring', bounce: 0.5 }}
                    >
                        <p className="font-display text-5xl font-bold text-sun sm:text-6xl">{stat.value}</p>
                        <p className="mt-2 font-bold">{stat.label}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
export default Number