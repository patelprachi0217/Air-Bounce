import { motion } from 'motion/react'
import { about } from '../../data/about'
import aboutPhoto from '../../assets/Giant-bouncy-castle.webp'
import WordReveal from '../common/WordReveal'
import Reveal from '../common/Reveal'
import { ArrowIcon } from '../common/Icons'
import { Sparkles } from 'lucide-react'
import AnimatedButton from '../common/AnimatedButton'

function AboutSection() {
  return (
    <section id="about" className="px-5 py-16">
      <WordReveal text={about.title} className="text-center font-display text-5xl font-bold sm:text-7xl" />

      <div className="mx-auto mt-14 grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Photo inside a soft blob shape that slowly wobbles */}
        <motion.div
          className="overflow-hidden border-8 border-white shadow-2xl"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          animate={{ borderRadius: ['42% 58% 60% 40% / 50% 40% 60% 50%', '60% 40% 40% 60% / 40% 60% 40% 60%', '42% 58% 60% 40% / 50% 40% 60% 50%'] }}
          transition={{ borderRadius: { duration: 9, repeat: Infinity, ease: 'easeInOut' }, duration: 0.8 }}
        >
          <img src={aboutPhoto} alt="Air Bounce" className="aspect-square w-full object-cover" />
        </motion.div>

        <Reveal>
          <h3 className="font-display text-3xl font-bold sm:text-4xl"><Sparkles />{about.heading}</h3>
          {about.intro.map((text) => (
            <p key={text} className="mt-5 text-lg font-medium leading-relaxed">
              {text}
            </p>
          ))}
        </Reveal>
      </div>

      <div className="mx-auto mt-20 max-w-4xl text-center">
        <p className="mx-auto max-w-3xl text-lg font-medium leading-relaxed">{about.outro}</p>
        <AnimatedButton className="mt-8 inline-block">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-coral px-8 py-4 font-bold text-white"
          >
            {about.contactLabel}
            <ArrowIcon className="h-5 w-5" />
          </a>
        </AnimatedButton>
      </div>
    </section>
  )
}
export default AboutSection