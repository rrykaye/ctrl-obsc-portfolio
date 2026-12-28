
import SelfSummary from '../components/sections/about/SelfSummary'
import ExperienceSummaryCard from '../components/sections/about/ExperienceSummaryCard'
import EducationSummaryCard from '../components/sections/about/EducationSummaryCard'
import SocialProfilesCard from '../components/sections/home/SocialProfilesCard'
import CredentialsCard from '../components/sections/home/CredentialsCard'
import ContactCTA from '../components/sections/home/ContactCTA'
import styles from '../components/sections/about/About.module.css'

export default function About() {
  return (
    <div className={styles.about}>
      <SelfSummary />
      <div className={`bento-grid ${styles.bento}`}>
        <ExperienceSummaryCard />
        <EducationSummaryCard />
        <SocialProfilesCard summary includeViber />
        <CredentialsCard summary />
      </div>
      <ContactCTA reverseSpiral />
    </div>
  )
}


