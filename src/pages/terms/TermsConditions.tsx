import { FaFileAlt } from 'react-icons/fa'
import LegalContent from '../../components/legal/LegalContent'
import { termsConditions } from '../../data/termsPage'

function TermsConditions() {
  return (
    <LegalContent data={termsConditions} icon={FaFileAlt} />
  )
}
export default TermsConditions
