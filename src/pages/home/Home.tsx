import HeroSection from '../../components/common/HeroSection'
import ReviewsSection from '../../components/home/ReviewsSection'
import NonStopFunSection from '../../components/home/NonStopFunSection'
import BranchesSection from '../../components/home/BranchesSection'
import SuratGallery from '../../components/home/SuratGallery'
import JodhpurGallery from '../../components/home/JodhpurGallery'
import AttractionsSection from '../../components/home/AttractionsSection'
import AboutSection from '../../components/home/AboutSection'
import FaqSection from '../../components/home/FaqSection'
import ContactSection from '../../components/home/ContactSection'

function Home() {
    return (
        <>
            <HeroSection />
            <ReviewsSection />
            <NonStopFunSection />
            <BranchesSection />
            <SuratGallery />
            <JodhpurGallery />
            <AttractionsSection />
            <AboutSection />
            <FaqSection />
            <ContactSection />
        </>
    )
}
export default Home