import { motion } from 'motion/react'

// Endless horizontal strip of names.
function ScrollingStrip({ items }: { items: string[] }) {
    return (
        <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden bg-sun py-3 font-display text-xl font-semibold text-ink">
            <motion.div
                className="flex w-max whitespace-nowrap"
                animate={{ x: ['0%', '-50%'] }}
                transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
            >
                {[0, 1, 2, 3].map((copy) => (
                    <div key={copy} className="flex">
                        {items.map((name) => (
                            <span key={name} className="pr-10">
                                {name} <span className="text-coral">✦</span>
                            </span>
                        ))}
                    </div>
                ))}
            </motion.div>
        </div>
    )
}
export default ScrollingStrip