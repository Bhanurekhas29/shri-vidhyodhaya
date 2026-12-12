import { useGallery } from '../services/gallery.js'
import { useHome } from '../services/home.js'
import Joyful from '../components/home/Joyful.jsx'
import GalleryView from '../components/gallery/GalleryView.jsx'
// Gallery page: heading, filter tabs and photo grid; Joyful Beginnings is the Home section
export default function Gallery() {
  const gallery = useGallery()
  const home = useHome()
  return (
    <main>
      {gallery?.enabled && <GalleryView data={gallery} />}
      {home?.joyful.enabled && <Joyful data={home.joyful} />}
    </main>
  )
}
