import { suratGallery } from '../../data/galleryData'
import Gallery from '../common/Gallery'
import photo1 from '../../assets/UNR02515.webp'
import photo2 from '../../assets/UNR02129.webp'
import photo3 from '../../assets/UNR02177-rotated.webp'
import photo4 from '../../assets/UNR02462-rotated.webp'
import photo5 from '../../assets/UNR02173-rotated.webp'
import photo6 from '../../assets/UNR02223.webp'

const photos = [photo1, photo2, photo3, photo4, photo5, photo6]

// Surat gallery: text from content.ts, photos imported from src/assets.
function SuratGallery() {
  return <Gallery title={suratGallery.title} shareLabel={suratGallery.shareLabel} photos={photos} />
}
export default SuratGallery