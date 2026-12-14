import { FiShield } from 'react-icons/fi'
import Reveal from '../../components/common/Reveal'
import { aboutPage } from '../../data/aboutPage'

function SafetyBanner() {
    return (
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
    )
}
export default SafetyBanner