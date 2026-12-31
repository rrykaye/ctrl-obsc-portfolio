import leftHand from '../assets/services/hand-left.png'
import rightHand from '../assets/services/hand-right.png'
import smileys from '../assets/services/smileys.png'
import eyes from '../assets/services/eyes.png'
import CredentialsCard from '../components/sections/home/CredentialsCard'
import ContactCTA from '../components/sections/home/ContactCTA'
import SocialProfilesCard from '../components/sections/home/SocialProfilesCard'
import SpiralBackdrop from '../components/layout/SpiralBackdrop'
import { Card, Typography } from '../components/ui'
import { home } from '../data/home'
import styles from './Services.module.css'
import homeStyles from '../components/sections/home/Home.module.css'

const categories = ['Brand Identity', 'Illustrations', 'Poster Designs', 'Publication', 'Social Media']

const descriptions = [
  ['Brand Identity', 'Brand identity projects focused on building distinct visual systems that communicate a brand’s personality, values, and purpose.'],
  ['Social Media', 'SocMed designs created to capture attention, communicate ideas, and maintain a consistent visual presence across digital platforms.'],
  ['Poster Designs', 'Poster designs that turn ideas, stories, and messages into bold visual compositions made to catch attention and leave an impression.'],
  ['Publication', 'Publication designs that organize information through purposeful layouts, typography, and visual storytelling.'],
]

export default function Services() {
  return (
    <div className={styles.page}>
      <SpiralBackdrop />
      <div className={styles.overview}>
        <header className={styles.header} data-reveal-on-view>
          <img data-theme-ink src={leftHand} alt="" />
          <Typography as="h1" variant="h1" weight="bold">Services</Typography>
          <img data-theme-ink src={rightHand} alt="" />
        </header>
        <Card className={styles.categories} data-reveal-on-view>
          <div className={styles.smileys} aria-hidden="true">
            <img data-theme-ink src={smileys} width="800" height="800" alt="" />
          </div>
          <ul aria-label="Service categories">
            {categories.map((name, index) => (
              <li key={name}>
                <img data-theme-ink src={home.services.images[index]} width="800" height="800" alt="" />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className={styles.details} data-reveal-on-view>
          {descriptions.map(([name, description]) => (
            <Card as="section" key={name} variant="transparent" className={styles.service}>
              <Typography as="h2" variant="body-default" className={styles.serviceTitle}>{name}</Typography>
              <Typography as="p" variant="body-default">{description}</Typography>
            </Card>
          ))}
        </Card>
      </div>
      <div className={styles.related + ' ' + homeStyles.linkedCardRow} data-reveal-on-view>
        <SocialProfilesCard />
        <ContactCTA showSpiral={false} decoration={<img className={styles.eyes} data-light-brand src={eyes} alt="" />} className={styles.contact} />
        <CredentialsCard />
      </div>
    </div>
  )
}




