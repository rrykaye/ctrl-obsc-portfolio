import spiral from '../../assets/home/spiral.png'
import styles from './SpiralBackdrop.module.css'

export default function SpiralBackdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <img src={spiral} alt="" data-theme-ink />
      <img src={spiral} alt="" data-theme-ink loading="lazy" />
    </div>
  )
}
