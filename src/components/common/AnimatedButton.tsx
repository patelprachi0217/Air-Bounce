import type { ReactNode } from 'react'
import { motion } from 'motion/react'

// Wrap ANY button or link with this to give it a jelly wobble on hover
// and a squish on click.
function AnimatedButton({ children, className = '' }: { children: ReactNode; className?: string }) {
    return (
        <motion.div
            className={`w-fit ${className}`}
            whileHover={{
                scaleX: [1, 1.14, 0.94, 1.06, 1], // wider, thinner, wider, back to normal
                scaleY: [1, 0.86, 1.08, 0.97, 1], // shorter, taller, shorter, back to normal
                transition: { duration: 0.6 },
            }}
            whileTap={{ scale: 0.9 }}
        >
            {children}
        </motion.div>
    )
}
export default AnimatedButton