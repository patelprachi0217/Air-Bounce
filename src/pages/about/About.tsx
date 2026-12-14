import { motion } from 'motion/react'
import { FaBirthdayCake, FaBriefcase, FaChild, FaDumbbell, FaSchool, FaUsers } from 'react-icons/fa'
import { FiShield } from 'react-icons/fi'
import InnerHero from '../../components/common/InnerHero'
import SectionTitle from '../../components/common/SectionTitle'
import Reveal from '../../components/common/Reveal'
import PageCTA from '../../components/common/PageCTA'
import { about } from '../../data/about'
import { bookingUrl } from '../../data/booking'
import { aboutPage } from '../../data/aboutPage'
import aboutPhoto from '../../assets/Giant-bouncy-castle.webp'

// Turns the icon name in aboutPage.ts into a real icon
const icons = {
  family: FaUsers,
  cake: FaBirthdayCake,
  school: FaSchool,
  work: FaBriefcase,
  fitness: FaDumbbell,
}

const cardColors = ['bg-sun', 'bg-sky text-white', 'bg-coral text-white', 'bg-mint', 'bg-white']

function About() {
  return (
    <main>
      <InnerHero title={aboutPage.hero.title} subtitle={aboutPage.hero.subtitle} icon={FaChild} color="sky" />

      {/* 1. Story: photo + text */}
      <section className="px-5 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <motion.div
            className="overflow-hidden border-8 border-white shadow-2xl"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            animate={{
              borderRadius: [
                '42% 58% 60% 40% / 50% 40% 60% 50%',
                '60% 40% 40% 60% / 40% 60% 40% 60%',
                '42% 58% 60% 40% / 50% 40% 60% 50%',
              ],
            }}
            transition={{ borderRadius: { duration: 9, repeat: Infinity, ease: 'easeInOut' }, duration: 0.8 }}
          >
            <img src={aboutPhoto} alt="Air Bounce" className="aspect-square w-full object-cover" />
          </motion.div>

          <Reveal>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">{about.heading}</h2>
            {about.intro.map((text) => (
              <p key={text} className="mt-5 text-lg font-medium leading-relaxed">
                {text}
              </p>
            ))}
            <p className="mt-5 text-lg font-medium leading-relaxed">{about.outro}</p>
          </Reveal>
        </div>
      </section>

      {/* 2. Numbers */}
      <section className="px-5">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 rounded-[2.5rem] bg-ink p-6 text-center text-white sm:p-10 lg:grid-cols-4">
          {aboutPage.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: 'spring', bounce: 0.5 }}
            >
              <p className="font-display text-5xl font-bold text-sun sm:text-6xl">{stat.value}</p>
              <p className="mt-2 font-bold">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Who is it for */}
      <section className="px-5 py-28">
        <SectionTitle title={aboutPage.whoTitle} text={aboutPage.whoText} />

        <div className="mx-auto mt-14 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {aboutPage.who.map((item, i) => {
            const Icon = icons[item.icon as keyof typeof icons]
            return (
              <motion.article
                key={item.title}
                className={`rounded-4xl p-6 shadow-xl shadow-sky/20 ${cardColors[i]}`}
                initial={{ opacity: 0, y: 80, rotate: -4 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: 'spring', bounce: 0.4, duration: 0.9, delay: i * 0.08 }}
                whileHover={{ y: -10, rotate: i % 2 === 0 ? -2 : 2 }}
              >
                <Icon className="text-4xl" />
                <h3 className="mt-4 font-display text-2xl font-bold">{item.title}</h3>
                <p className="mt-2 font-medium">{item.text}</p>
              </motion.article>
            )
          })}
        </div>
      </section>

      {/* 4. Safety banner */}
      <section className="px-5">
        <Reveal className="mx-auto flex max-w-6xl flex-col items-center gap-6 rounded-[2.5rem] bg-mint p-8 text-center sm:p-14 md:flex-row md:text-left">
          <span className="grid h-24 w-24 shrink-0 place-items-center rounded-full bg-white text-5xl">
            <FiShield />
          </span>
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-5xl">{aboutPage.safetyTitle}</h2>
            <p className="mt-4 text-lg font-medium">{aboutPage.safetyText}</p>
          </div>
        </Reveal>
      </section>

      <PageCTA
        title="Ready to bounce?"
        text="Pick a day, book your ticket and come jump with us."
        label="Book Ticket"
        to={bookingUrl}
      />
    </main>
  )
}
export default About
