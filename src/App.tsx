import { MotionConfig } from 'motion/react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AnnouncementBar from './components/common/AnnouncementBar'
import Navbar from './components/common/Navbar'
import Home from './pages/home/Home'
import About from './pages/about/About'
import FAQs from './pages/faqs/FAQs'
import ContactUs from './pages/contactus/ContactUs'
import Footer from './components/common/Footer'
import ScrollToTop from './components/common/ScrollToTop'

export default function App() {
  return (
    // reducedMotion="user": people who turned off animations in their
    // system settings get a calmer site automatically.
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />

        <AnnouncementBar />
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQs />} />
          <Route path="/contact" element={<ContactUs />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </MotionConfig>
  )
}
