import { FaChild } from 'react-icons/fa'
import InnerHero from '../../components/common/InnerHero'
import PageCTA from '../../components/common/PageCTA'
import { bookingUrl } from '../../data/booking'
import { aboutPage } from '../../data/aboutPage'
import Story from './Story'
import Number from './Number'
import WhoIsItFor from './WhoIsItFor'
import SafetyBanner from './SafetyBanner'

function About() {
  return (
    <main>
      <InnerHero title={aboutPage.hero.title} subtitle={aboutPage.hero.subtitle} icon={FaChild} color="sky" />

      {/* 1. Story: photo + text */}
      <Story />

      {/* 2. Numbers */}
      <Number />

      {/* 3. Who is it for */}
      <WhoIsItFor />

      {/* 4. Safety banner */}
      <SafetyBanner />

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
