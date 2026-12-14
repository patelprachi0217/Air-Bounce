import { motion } from 'motion/react'

type Props = {
  color: string
}

export default function Wave({ color }: Props) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 top-0 translate-y-[-99%] overflow-hidden leading-none ${color}`}>
      <motion.svg
        viewBox="0 0 2880 100"
        preserveAspectRatio="none"
        className="block h-10 w-[200%] md:h-16"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,50 C240,0 480,0 720,50 C960,100 1200,100 1440,50 C1680,0 1920,0 2160,50 C2400,100 2640,100 2880,50 L2880,100 L0,100 Z"
        />
      </motion.svg>
    </div>
  )
}