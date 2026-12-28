import { SymbolMark } from './HomeTile'
import { home } from '../../../data/home'
import styles from './Home.module.css'

export default function InstructionBanner({ className = '' }) {
  return (
    <p data-animate-artwork className={styles.banner + ' bg-card rounded-obsc-full font-semibold ' + className}>
      <img src={home.mascot} alt="" className={`illustration-bob ${styles.mascot}`} width="150" height="150" />
      <span className={styles.instruction}>
        <span>Click this <SymbolMark /></span>{' '}
        <span>icon for more info!</span>
      </span>
    </p>
  )
}
