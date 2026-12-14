import { motion } from 'motion/react'
import Reveal from '../../components/common/Reveal'
import { about } from '../../data/about'
import aboutPhoto from '../../assets/Giant-bouncy-castle.webp'

function Story() {
    return (
        <section className="px-5 py-24">
            <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
                <motion.div
                    className="overflow-hidden border-8 border-white shadow-2xl"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    animate={{
                        borderRadius: [
                            '42% 58% 60% 40% / 50% 40% 60% 50%',
                            '60% 40% 40% 60% / 40% 60% 40% 60%',
                            '42% 58% 60% 40% / 50% 40% 60% 50%',
                        ],
                    }}
                    transition={{ borderRadius: { duration: 9, repeat: Infinity, ease: 'easeInOut' }, duration: 0.8 }}
                >
                    <img src={aboutPhoto} alt="Air Bounce" className="aspect-square w-full object-cover" />
                </motion.div>

                <Reveal>
                    <h2 className="font-display text-3xl font-bold sm:text-4xl">{about.heading}</h2>
                    {about.intro.map((text) => (
                        <p key={text} className="mt-5 text-lg font-medium leading-relaxed">
                            {text}
                        </p>
                    ))}
                    <p className="mt-5 text-lg font-medium leading-relaxed">{about.outro}</p>
                </Reveal>
            </div>
        </section>

    )
}
export default Story