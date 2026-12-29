import HomeTile from './HomeTile'
import { home } from '../../../data/home'
import styles from './Home.module.css'

export default function ServicesCard() {
  return (
    <HomeTile item={home.services} className={styles.services} animateArtwork>
      <div className={styles.icons}>
        {home.services.images.map(src => <img key={src} data-light-purple src={src} width="800" height="800" loading="lazy" alt="" />)}
      </div>
    </HomeTile>
  )
}
