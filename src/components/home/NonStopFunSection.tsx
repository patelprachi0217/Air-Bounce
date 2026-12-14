import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { nonStopFun } from '../../data/content'
import circle1 from '../../assets/Ellipse-8.webp'
import circle2 from '../../assets/Ellipse-11.webp'
import circle3 from '../../assets/Ellipse-10.webp'

const circleImages = [circle1, circle2, circle3]
import Wave from '../common/Wave'

// One word of the paragraph. It lights up from faded to full white
// when the scroll position reaches its part of the paragraph.
function Word({ word, index, total, progress }: { word: string; index: number; total: number; progress: MotionValue<number> }) {
  const start = index / total
  const end = (index + 1) / total
  const opacity = useTransform(progress, [start, end], [0.2, 1])

  return (
    <motion.span style={{ opacity }} className="mr-[0.3em] inline-block">
      {word}
    </motion.span>
  )
}

function NonStopFunSection() {
  const textRef = useRef<HTMLParagraphElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  // progress: 0 -> 1 while the paragraph moves through the screen
  const { scrollYProgress: progress } = useScroll({
    target: textRef,
    offset: ['start 0.85', 'end 0.55'],
  })

  // The three round photos move at different speeds (parallax)
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const y1 = useTransform(sectionProgress, [0, 1], [80, -120])
  const y2 = useTransform(sectionProgress, [0, 1], [-40, 120])
  const y3 = useTransform(sectionProgress, [0, 1], [120, -60])
  const circleStyles = [
    { y: y1, className: 'left-[3%] top-[8%] w-24 sm:w-40' },
    { y: y2, className: 'right-[4%] top-[30%] w-28 sm:w-48' },
    { y: y3, className: 'bottom-[6%] left-[10%] w-20 sm:w-36' },
  ]

  const words = nonStopFun.text.split(' ')

  return (
    <section ref={sectionRef} className="relative overflow-x-clip bg-ink px-5 py-32 text-white">
      <Wave color="text-ink" />

      {circleStyles.map((c, i) => (
        <motion.img
          key={i}
          src={circleImages[i]}
          alt=""
          style={{ y: c.y }}
          className={`absolute rounded-full ${c.className}`}
        />
      ))}

      <div className="relative mx-auto max-w-4xl text-center">
        <h2 className="font-display text-5xl font-bold text-sun sm:text-7xl">{nonStopFun.title}</h2>
        <p ref={textRef} className="mt-12 font-display text-2xl font-medium leading-snug sm:text-4xl">
          {words.map((word, i) => (
            <Word key={i} word={word} index={i} total={words.length} progress={progress} />
          ))}
        </p>
      </div>
    </section>
  )
}
export default NonStopFunSection