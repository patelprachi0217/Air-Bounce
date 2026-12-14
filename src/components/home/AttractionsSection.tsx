import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react'
import { attractions } from '../../data/attractions'
import obstacle from '../../assets/Inflatable-Obstacle-Course.webp'
import castle from '../../assets/Giant-bouncy-castle.webp'
import arena from '../../assets/Sports-arena.webp'
import slide from '../../assets/Giant-Slide2.webp'

// Pictures in the SAME order as attractions.items in content.ts
const photos = [obstacle, castle, arena, slide]
import WordReveal from '../common/WordReveal'
import { ArrowIcon } from '../common/Icons'

type Item = (typeof attractions.items)[number]

type PhotoProps = {
  item: Item
  index: number
  total: number
  position: MotionValue<number> // 0 -> total-1 while you scroll through the section
}

// One photo in the "deck of cards". Cards waiting in line sit behind the top
// card (a little smaller and lower). When it is the card's turn, it flies
// to the left, turns in 3D and disappears, so the next card is revealed.
function PhotoCard({ item, index, total, position }: PhotoProps) {
  const isLast = index === total - 1

  // how far this card is "past" its turn: <0 waiting, 0..1 leaving
  const leaving = useTransform(position, (p) => (isLast ? 0 : Math.min(Math.max(p - index, 0), 1)))
  // how many places behind the top card: 0 = top, 1 = next, 2 = after that ...
  const behind = useTransform(position, (p) => Math.min(Math.max(index - p, 0), 3))

  const x = useTransform(leaving, (v) => `${-v * 120}%`)
  const rotate = useTransform(leaving, (v) => -v * 16)
  const rotateY = useTransform(leaving, (v) => v * 40)
  const opacity = useTransform(leaving, [0, 0.85, 1], [1, 1, 0])
  const y = useTransform(behind, (v) => v * 22)
  const scale = useTransform(behind, (v) => 1 - v * 0.07)

  return (
    <motion.div
      className="absolute inset-0 overflow-hidden rounded-4xl border-4 border-white bg-white shadow-2xl"
      style={{ x, y, scale, rotate, rotateY, opacity, zIndex: total - index }}
    >
      <img src={photos[index]} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
    </motion.div>
  )
}

function AttractionsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const total = attractions.items.length

  // Section is (total x screen height) tall; the pinned screen stays in place.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const position = useTransform(scrollYProgress, (p) => p * (total - 1))

  // The text on the left changes when a card is half way gone.
  useMotionValueEvent(position, 'change', (p) => setActive(Math.round(p)))

  const item = attractions.items[active]
  const darkText = item.color === 'bg-sun'

  return (
    <section ref={sectionRef} className="relative px-3 sm:px-6" style={{ height: `${total * 100}vh` }}>
      {/* Pinned screen */}
      <motion.div
        className={`sticky top-4 flex h-[calc(100vh-2rem)] flex-col overflow-hidden rounded-[2.5rem] px-5 pb-8 pt-24 sm:px-12 ${darkText ? 'text-ink' : 'text-white'
          }`}
        animate={{ backgroundColor: item.hex }}
        transition={{ duration: 0.6 }}
      >
        <WordReveal
          text={attractions.title}
          className="font-display text-3xl font-bold sm:text-5xl lg:text-6xl"
        />

        <div className="mt-4 grid min-h-0 flex-1 items-center gap-6 md:grid-cols-2 md:gap-12">
          {/* Left: text of the active attraction */}
          <div className="order-2 md:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.35 }}
              >
                <h3 className="font-display text-2xl font-bold leading-tight sm:text-4xl lg:text-5xl">{item.title}</h3>
                <p className="mt-3 text-sm font-medium leading-relaxed sm:mt-5 sm:text-lg">{item.text}</p>
              </motion.div>
            </AnimatePresence>

            {/* Progress dots: the active one stretches */}
            <div className="mt-6 flex items-center gap-2">
              {attractions.items.map((it, i) => (
                <motion.span
                  key={it.title}
                  className="h-2.5 rounded-full bg-current"
                  animate={{ width: i === active ? 48 : 10, opacity: i === active ? 1 : 0.4 }}
                />
              ))}
              <span className="ml-3 grid h-10 w-10 place-items-center rounded-full bg-ink text-white">
                <ArrowIcon className="h-4 w-4" />
              </span>
            </div>
          </div>

          {/* Right: deck of photo cards */}
          <div className="order-1 md:order-2" style={{ perspective: 1400 }}>
            <div className="relative mx-auto aspect-4/3 max-h-[42vh] w-full max-w-xl md:max-h-[55vh]">
              {attractions.items.map((it, i) => (
                <PhotoCard key={it.title} item={it} index={i} total={total} position={position} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
export default AttractionsSection