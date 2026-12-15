import { MotionConfig } from 'motion/react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
//import AnnouncementBar from './components/common/AnnouncementBar'
import Navbar from './components/common/Navbar'
import Home from './pages/home/Home'
import About from './pages/about/About'
import FAQs from './pages/faqs/FAQs'
import ContactUs from './pages/contactus/ContactUs'
import CancellationRefund from './pages/cancellation/CancellationRefund'
import PrivacyPolicy from './pages/privacy/PrivacyPolicy'
import TermsConditions from './pages/terms/TermsConditions'
import Footer from './components/common/Footer'
import ScrollToTop from './components/common/ScrollToTop'
import Seo from './components/common/Seo'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Seo />
        {/*<AnnouncementBar /> */}

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/cancellation-refund-policy" element={<CancellationRefund />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </MotionConfig>
  )
}
