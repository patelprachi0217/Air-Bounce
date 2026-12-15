import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import WordReveal from "../common/WordReveal"
import { footer } from '../../data/footer'
import { FacebookIcon, InstagramIcon } from './Icons'

type Props = {
  title: string
  shareLabel: string
  photos: string[]
  loadMoreLabel?: string // when given, shows a "Load More" button
}

const COLUMNS = 3
const PAGE_SIZE = 6 // photos shown first, and added on every "Load More"

// Different heights make the grid look natural (like a masonry wall).
const shapes = ['aspect-[4/5]', 'aspect-square', 'aspect-[3/4]']

function Gallery({ title, shareLabel, photos, loadMoreLabel }: Props) {
  const [visibleCount, setVisibleCount] = useState(loadMoreLabel ? PAGE_SIZE : photos.length)
  const [selected, setSelected] = useState<number | null>(null) // index of the photo open in the lightbox
  const gridRef = useRef<HTMLDivElement>(null)

  // Each column moves at a different speed while scrolling (parallax).
  const { scrollYProgress } = useScroll({ target: gridRef, offset: ['start end', 'end start'] })
  const y0 = useTransform(scrollYProgress, [0, 1], [70, -70])
  const y1 = useTransform(scrollYProgress, [0, 1], [-30, 30])
  const y2 = useTransform(scrollYProgress, [0, 1], [90, -50])
  const columnY = [y0, y1, y2]

  // Split the photos into 3 columns: photo 0 -> column 0, photo 1 -> column 1 ...
  // (we keep each photo's number, so every photo has its own unique id)
  const shown = photos.slice(0, visibleCount).map((src, index) => ({ src, index }))
  const columns = Array.from({ length: COLUMNS }, (_, col) => shown.filter((photo) => photo.index % COLUMNS === col))

  return (
    <section className="px-5 py-14">
      <div className="mx-auto max-w-6xl text-center">
        <WordReveal text={title} className="font-display text-4xl font-bold sm:text-6xl" />
      </div>

      <div ref={gridRef} className="mx-auto mt-14 grid max-w-6xl grid-cols-3 gap-2 sm:gap-5">
        {columns.map((column, col) => (
          <motion.div key={col} style={{ y: columnY[col] }} className="flex flex-col gap-2 sm:gap-5">
            {column.map(({ src, index }, row) => (
              <motion.button
                key={index}
                onClick={() => setSelected(index)}
                className={`overflow-hidden rounded-2xl bg-white shadow-lg sm:rounded-4xl ${shapes[(row + col) % shapes.length]}`}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                aria-label="Open photo"
              >
                {/* layoutId links this image to the big one in the lightbox */}
                <motion.img
                  layoutId={`${title}-${index}`}
                  src={src}
                  alt="The Air Bounce"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </motion.button>
            ))}
          </motion.div>
        ))}
      </div>

      {loadMoreLabel && visibleCount < photos.length && (
        <div className="mt-16 text-center sm:mt-24">
          <motion.button
            onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
            className="rounded-full bg-ink px-8 py-3.5 font-bold text-white"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
          >
            {loadMoreLabel}
          </motion.button>
        </div>
      )}

      <div className="mt-16 flex items-center justify-center gap-4">
        <h3 className="font-display text-xl font-semibold">{shareLabel}</h3>
        <a href={footer.socials[1].href} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-ink text-white transition-transform hover:-translate-y-1">
          <FacebookIcon className="h-5 w-5" />
        </a>
        <a href={footer.socials[2].href} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-ink text-white transition-transform hover:-translate-y-1">
          <InstagramIcon className="h-5 w-5" />
        </a>
      </div>

      {/* Lightbox: the clicked photo flies to the center of the screen */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="fixed inset-0 z-70 grid cursor-zoom-out place-items-center bg-ink/90 p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.img layoutId={`${title}-${selected}`} src={photos[selected]} alt="The Air Bounce" className="max-h-[85vh] max-w-full rounded-3xl object-contain" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
export default Gallery