import { motion } from 'motion/react'
import { announcement } from '../../data/content'
import { Balloon } from 'lucide-react'
// Top yellow strip with the Wednesday offer, scrolling from right to left.
function AnnouncementBar() {

  const items = [0, 1, 2, 3]

  return (
    <div className="overflow-hidden bg-sun/80 py-2 text-sm font-bold text-ink">
      <motion.div
        className="flex w-max whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
      >
        {items.map((i) => (
          <span key={i} className="flex items-center gap-12 pr-12">
            {announcement}
            <span aria-hidden="true"><Balloon /></span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
export default AnnouncementBar