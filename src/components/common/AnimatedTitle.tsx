import { motion } from 'motion/react'

// Headline whose words drop in one by one with a bounce.
function AnimatedTitle({ title }: { title: string }) {
    const words = title.split(' ')

    return (
        <h1
            className="mx-auto max-w-5xl font-display text-5xl font-bold leading-[1.05] text-white sm:text-7xl lg:text-8xl"
            aria-label={title}
        >
            {words.map((word, i) => (
                <motion.span
                    key={i}
                    aria-hidden="true"
                    className="mr-[0.25em] inline-block"
                    initial={{ y: -300, opacity: 0, rotate: -12 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    transition={{ type: 'spring', bounce: 0.55, duration: 1.4, delay: 0.3 + i * 0.12 }}
                >
                    {/* Words with "&" or "More!" get the sun color */}
                    <span className={word === '&' || word === 'More!' ? 'text-sun' : ''}>{word}</span>
                </motion.span>
            ))}
        </h1>
    )
}
export default AnimatedTitle