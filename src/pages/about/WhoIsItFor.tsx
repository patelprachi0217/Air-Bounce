import { motion } from 'motion/react'
import { FaBirthdayCake, FaBriefcase, FaDumbbell, FaSchool, FaUsers } from 'react-icons/fa'
import SectionTitle from '../../components/common/SectionTitle'
import { aboutPage } from '../../data/aboutPage'

function WhoIsItFor() {
    const icons = {
        family: FaUsers,
        cake: FaBirthdayCake,
        school: FaSchool,
        work: FaBriefcase,
        fitness: FaDumbbell,
    }

    const cardColors = ['bg-sun', 'bg-sky text-white', 'bg-coral text-white', 'bg-mint', 'bg-white']

    return (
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
    )
}
export default WhoIsItFor