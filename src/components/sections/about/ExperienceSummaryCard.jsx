import { experience } from '../../../data/about'
import { Card, Typography } from '../../ui'
import styles from './About.module.css'

export default function ExperienceSummaryCard() {
  return (
    <Card as="section" className={styles.history} data-reveal-on-view>
      <Typography as="h2" variant="body-small" className="uppercase">Experience</Typography>
      <ol className={styles.timeline}>
        {experience.map(job => (
          <li className={styles.entry} key={job.organization}>
            <Typography variant="body-small">{job.dates}</Typography>
            <Typography weight="medium">{job.role}</Typography>
            <Typography variant="body-small" className={styles.organization}>{job.organization}</Typography>
          </li>
        ))}
      </ol>
    </Card>
  )
}
