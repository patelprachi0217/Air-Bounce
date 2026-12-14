import { jodhpurGallery } from '../../data/galleryData'
import Gallery from '../common/Gallery'
import photo1 from '../../assets/DSC00096.webp'
import photo2 from '../../assets/DSC09940.webp'
import photo3 from '../../assets/DSC00098.webp'
import photo4 from '../../assets/IMG_0516.webp'
import photo5 from '../../assets/IMG_0515.webp'
import photo6 from '../../assets/IMG_0514.webp'
import photo7 from '../../assets/IMG_0512.webp'
import photo8 from '../../assets/IMG_0511.webp'
import photo9 from '../../assets/IMG_0510.webp'
import photo10 from '../../assets/DSC09943.webp'
import photo11 from '../../assets/DSC09952.webp'
import photo12 from '../../assets/DSC09949.webp'
import photo13 from '../../assets/DSC09948.webp'
import photo14 from '../../assets/DSC09946.webp'
import photo15 from '../../assets/DSC09944.webp'
import photo16 from '../../assets/DSC09939.webp'
import photo17 from '../../assets/DSC09938.webp'
import photo18 from '../../assets/DSC00096.webp'


const photos = [
  photo1, photo2, photo3, photo4, photo5, photo6, photo7, photo8, photo9, photo10,
  photo11, photo12, photo13, photo14, photo15, photo16, photo17, photo18
]

// Jodhpur gallery: text from content.ts, photos imported from src/assets.
function JodhpurGallery() {
  return (
    <Gallery
      title={jodhpurGallery.title}
      shareLabel={jodhpurGallery.shareLabel}
      loadMoreLabel={jodhpurGallery.loadMoreLabel}
      photos={photos}
    />
  )
}
export default JodhpurGallery