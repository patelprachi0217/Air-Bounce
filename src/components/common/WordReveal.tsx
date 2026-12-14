import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

type Props = {
  text: string
  className?: string
}

// Headline animation: every word slides up from behind a mask.
// We watch the whole heading (not the words) to know when it is on screen,
// because the words start hidden inside the mask.
function WordReveal({ text, className = '' }: Props) {
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const words = text.split(' ')

  return (
    <h2 ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.15em] align-bottom" aria-hidden="true">
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            animate={{ y: inView ? 0 : '110%' }}
            transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </h2>
  )
}
export default WordReveal