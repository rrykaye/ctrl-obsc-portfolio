import { Link } from 'react-router-dom'
import symbol from '../assets/home/symbol.png'
import smiley from '../assets/works/gallery-smiley.png'
import alternateSmiley from '../assets/works/gallery-smiley-alt.png'
import butterfly from '../assets/home/butterfly.png'
import divider from '../assets/works/gallery-divider.svg'
import { Badge, ProjectCard, Typography } from '../components/ui'
import { projects, sketches } from '../data/works'
import styles from './Works.module.css'
import WorksArchive from './WorksArchive'

const groupSize = 12

function Gallery({ items, title, recent = false }) {
  const groups = Array.from({ length: Math.ceil(items.length / groupSize) }, (_, index) =>
    items.slice(index * groupSize, (index + 1) * groupSize)
  )

  return (
    <section className={recent ? styles.section + ' ' + styles.recentSection : styles.section} aria-label={title}>
      <Typography as="h1" variant="h1" weight="bold" className={recent ? styles.recentTitle : styles.title}>
        {title}
      </Typography>
      {groups.map((group, groupIndex) => (
        <div className={styles.group} key={group[0].slug} data-complete={group.length === groupSize}>
          {group.map((project, index) => (
            <ProjectCard
              key={project.slug}
              {...project}
              alt={project.alt ?? `Portfolio artwork for ${project.title}`}
              headingAs="h2"
              priority={recent && groupIndex === 0 && index < 3}
              titleAction={project.detail && (
                <Link className={styles.arrow} to={`/works/${project.slug}`} aria-label={`View ${project.title}`}>
                  <img data-theme-ink src={symbol} alt="" width="799" height="562" />
                </Link>
              )}
              className={styles.project}
            />
          ))}
          <img className={`illustration-bob ${styles.smiley}`} data-light-brand src={groupIndex === 2 ? alternateSmiley : smiley}
            alt="" width="800" height="800" loading="lazy" />
        </div>
      ))}
      <img className={styles.divider} data-theme-ink src={divider} alt="" loading="lazy" />
    </section>
  )
}

export function WorksGallery({ collection }) {
  const recent = collection === 'projects'
  return (
    <div className={styles.works}>
      <Gallery items={recent ? projects : sketches} title={recent ? 'Highlights' : 'Sketches'} recent={recent} />
    </div>
  )
}

export default function Works() {
  return (
    <div className={styles.works}>
      <header className={styles.archiveHeader}>
        <Typography as="h1" variant="h1" weight="bold" className={styles.pageTitle}>Works</Typography>
        <div className={styles.archiveArt} aria-hidden="true">
          <img src={butterfly} alt="" data-light-brand />
          <img src={smiley} alt="" data-light-brand />
        </div>
      </header>
      <WorksArchive />
      <img className={styles.archiveDivider} data-theme-ink src={divider} alt="" loading="lazy" />
      <ul className={styles.legend} aria-label="Project categories">
        {[
          'Brand Identity', 'Poster Design', 'Illustration', 'Publication', 'Social Media',
          'Advertising', 'Animation Concept', 'Product Listings', 'Thumbnail Design', 'Apparel Design', 'Mockups',
        ].map(category => (
          <li key={category}><Badge data-category={category}>{category}</Badge></li>
        ))}
      </ul>
    </div>
  )
}

