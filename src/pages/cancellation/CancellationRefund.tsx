import { FaUndoAlt } from 'react-icons/fa'
import LegalContent from '../../components/legal/LegalContent'
import { cancellationRefund } from '../../data/cancellationPage'

function CancellationRefund() {
  return (
    <LegalContent data={cancellationRefund} icon={FaUndoAlt} />
  )
}
export default CancellationRefund
