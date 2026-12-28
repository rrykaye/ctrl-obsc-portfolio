import { education } from '../../../data/about'
import { Card, Typography } from '../../ui'
import styles from './About.module.css'

export default function EducationSummaryCard() {
  return (
    <Card as="section" className={styles.history} data-reveal-on-view>
      <Typography as="h2" variant="body-small" className="uppercase">Education</Typography>
      <div className={styles.entry}>
        <Typography variant="body-small">{education.dates}</Typography>
        <Typography weight="medium">{education.degree}</Typography>
        <Typography variant="body-small">{education.specialization}</Typography>
        <Typography variant="body-small" className={styles.organization}>{education.institution}</Typography>
      </div>
    </Card>
  )
}
