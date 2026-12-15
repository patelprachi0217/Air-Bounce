import { FaShieldAlt } from 'react-icons/fa'
import LegalContent from '../../components/legal/LegalContent'
import { privacyPolicy } from '../../data/privacyPage'

function PrivacyPolicy() {
  return (
    <LegalContent data={privacyPolicy} icon={FaShieldAlt} />
  )
}
export default PrivacyPolicy
