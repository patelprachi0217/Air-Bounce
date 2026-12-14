import { FaHeadset } from 'react-icons/fa'
import InnerHero from '../../components/common/InnerHero'
import ContactSection from '../../components/home/ContactSection'

function ContactUs() {
  return (
    <main>
      <InnerHero
        title="Contact Us"
        subtitle="Questions, party plans or feedback? We would love to hear from you."
        icon={FaHeadset}
        color="sun"
      />
      <ContactSection showTitle={false} />
    </main>
  )
}
export default ContactUs
