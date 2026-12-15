import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

type ScrollShrinkVideoProps = {
    videoSrc: string
    children: ReactNode // content shown on top of the video
    footer?: ReactNode // content pinned to the bottom of the screen
}

// The section is taller than the screen. While you scroll through it,
// the full-screen video shrinks into a rounded card and the content fades up.
function ScrollShrinkVideo({ videoSrc, children, footer }: ScrollShrinkVideoProps) {
    const sectionRef = useRef<HTMLElement>(null)

    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
    const videoScale = useTransform(scrollYProgress, [0, 1], [1, 0.78])
    const videoRadius = useTransform(scrollYProgress, [0, 1], [0, 64])
    const contentY = useTransform(scrollYProgress, [0, 0.7], [0, -160])
    const contentOpacity = useTransform(scrollYProgress, [0.4, 0.8], [1, 0])

    return (
        <section id="home" ref={sectionRef} className="relative h-[180vh] bg-sky-soft">
            <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
                {/* Full-screen video that shrinks while scrolling */}
                <motion.div
                    style={{ scale: videoScale, borderRadius: videoRadius }}
                    className="absolute inset-0 overflow-hidden bg-ink"
                >
                    <video
                        className="h-full w-full object-cover"
                        src={videoSrc}
                        autoPlay
                        muted
                        loop
                        playsInline
                    />
                    {/* Dark gradient so the white text is always readable */}
                    <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/30 to-ink/50" />
                </motion.div>

                <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative z-10 px-5 text-center">
                    {children}
                </motion.div>

                {footer}
            </div>
        </section>
    )
}
export default ScrollShrinkVideo