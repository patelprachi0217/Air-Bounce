import { FaQuestionCircle } from 'react-icons/fa'
import InnerHero from '../../components/common/InnerHero'
import PageCTA from '../../components/common/PageCTA'
import QueAns from './QueAns'

function FAQs() {
  return (
    <main>
      <InnerHero
        title="FAQs"
        subtitle="Everything you want to know before you bounce."
        icon={FaQuestionCircle}
        color="mint"
      />

      <QueAns />

      <PageCTA
        title="Still have questions?"
        text="Send us a message and our team will get back to you."
        label="Contact Us"
        to="/contact"
      />
    </main>
  )
}
export default FAQs
