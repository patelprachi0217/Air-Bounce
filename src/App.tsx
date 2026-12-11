import { MotionConfig } from 'motion/react'
import AnnouncementBar from './components/common/AnnouncementBar'
import Header from './components/common/Header'
import Hero from './components/common/Hero'
import Reviews from './components/home/Reviews'
import NonStopFun from './components/home/NonStopFun'
import Branches from './components/home/Branches'
import SuratGallery from './components/home/SuratGallery'
import JodhpurGallery from './components/home/JodhpurGallery'
import Attractions from './components/home/Attractions'
import About from './components/home/About'
import Faq from './components/home/Faq'
import Contact from './components/home/Contact'
import Footer from './components/common/Footer'

export default function App() {
  return (
    // reducedMotion="user": people who turned off animations in their
    // system settings get a calmer site automatically.
    <MotionConfig reducedMotion="user">
      <AnnouncementBar />
      <Header />

      <main>
        <Hero />
        <Reviews />
        <NonStopFun />
        <Branches />
        <SuratGallery />
        <JodhpurGallery />
        <Attractions />
        <About />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  )
}
