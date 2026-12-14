import { FaHeadset } from 'react-icons/fa'
import InnerHero from '../../components/common/InnerHero'
import ContactSection from '../../components/home/ContactSection'

// The form and branch cards already exist in ContactSection (used on the home page).
// showTitle={false} hides its big title, because InnerHero already shows one.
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
