import { useHref } from 'react-router-dom'
import profileCoins from '../assets/credentials/profile-coins.png'
import aboutSmiley from '../assets/credentials/about-smiley.png'
import experienceCoins from '../assets/credentials/experience-coins.png'
import educationBalloons from '../assets/credentials/education-balloons.png'
import RevealImage from '../components/ui/RevealImage'
import { Card, SocialLink } from '../components/ui'
import { credentials } from '../data/credentials'
import { home } from '../data/home'
import styles from './Credentials.module.css'

function ProfileSidebar() {
  const contact = useHref('/contact')
  return <Card as="section" className={styles.profile} data-reveal-on-view>
    <RevealImage src={credentials.portrait} alt="Portrait of Carlo Bascuña" width="533" height="800" fetchPriority="high" />
    <h1>{credentials.name}</h1>
    <p className={styles.muted}>{credentials.handle}</p>
    <div className={styles.social}>{credentials.social.map(link => <SocialLink key={link.platform} {...link} />)}</div>
    <a className={styles.message} href={contact}>Message Me</a>
    <div className={styles.profileDecoration} aria-hidden="true">
      <img src={profileCoins} data-theme-ink alt="" width="800" height="800" />
    </div>
  </Card>
}

function SkillsCard() {
  return <Card as="section" className={styles.skills} data-reveal-on-view>
    <h2>Skills</h2>
    <ul>
      {credentials.skills.map(({ name, icon }) => (
        <li key={name}>
          <img src={icon} alt="" width="800" height="800" loading="lazy" />
          <span>{name}</span>
        </li>
      ))}
    </ul>
    <div className={styles.skillsDecoration} aria-hidden="true">
      <img src={home.contact.spiral} data-theme-ink alt="" width="800" height="800" loading="lazy" />
    </div>
  </Card>
}

function Highlight({ text }) {
  return text.split(/(six years|Summa Cum Laude)/).map((part, index) =>
    index % 2 ? <strong key={part} className={styles.highlight}>{part}</strong> : part
  )
}

function BiographyCard() {
  return <Card as="section" className={styles.copy + ' ' + styles.biography} data-reveal-on-view>
    <img className={styles.cardDecoration} src={aboutSmiley} alt="" data-theme-ink width="800" height="800" loading="lazy" />
    <h2>About Me</h2>
    {credentials.biography.map(text => <p className={styles.entry} key={text}><Highlight text={text} /></p>)}
  </Card>
}

function ExperienceTimeline() {
  return <Card as="section" className={styles.copy + ' ' + styles.experience} data-reveal-on-view>
    <img className={styles.cardDecoration} src={experienceCoins} alt="" data-theme-ink width="800" height="800" loading="lazy" />
    <h2>Experience</h2>
    <ol>{credentials.experience.map(job => <li className={styles.entry} key={job.company}>
      <p className={styles.muted}>{job.dates} · {job.role} · <strong data-company={job.company}>{job.company}</strong></p>
      <p>{job.description}</p>
    </li>)}</ol>
  </Card>
}

function EducationCard() {
  return <Card as="section" className={styles.copy + ' ' + styles.education} data-reveal-on-view>
    <img className={styles.cardDecoration} src={educationBalloons} alt="" data-theme-ink width="800" height="800" loading="lazy" />
    <h2>Education</h2>
    <ol>{credentials.education.map(school => <li className={styles.entry} key={school.institution}>
      <p className={styles.muted}>{school.dates} · {school.institution}</p>
      <p><Highlight text={school.detail} /></p>
    </li>)}</ol>
  </Card>
}

export default function Credentials() {
  return <div className={styles.layout}>
    <div className={styles.backdrop} aria-hidden="true">
      <img className={styles.spiral} data-theme-ink src={home.contact.spiral} alt="" width="800" height="800" />
      <img className={styles.spiralRight} data-theme-ink src={home.contact.spiral} alt="" width="800" height="800" loading="lazy" />
    </div>
    <div className={styles.sidebar}><ProfileSidebar /><SkillsCard /></div>
    <div className={styles.main}><BiographyCard /><ExperienceTimeline /><EducationCard /></div>
  </div>
}

