import { motion } from 'motion/react'

type Props = {
  color: string
}

function Wave({ color }: Props) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 top-0 translate-y-[-99%] overflow-hidden leading-none ${color}`}>
      <motion.div
        className="h-10 w-[200%] bg-current rounded-[45%_45%_0_0/100%_100%_0_0] md:h-16"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 22,
          ease: 'linear',
          repeat: Infinity,
        }}
      />
    </div>
  )
}
export default Wave