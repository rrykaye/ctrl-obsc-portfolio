import { Link } from 'react-router-dom'
import symbol from '../assets/home/symbol.png'
import smiley from '../assets/works/gallery-smiley.png'
import alternateSmiley from '../assets/works/gallery-smiley-alt.png'
import divider from '../assets/works/gallery-divider.svg'
import { Badge, ProjectCard, Typography } from '../components/ui'
import { projects, sketches } from '../data/works'
import styles from './Works.module.css'

const groupSize = 12

function Gallery({ items, title, headingAs }) {
  const isSketches = headingAs === 'h2'
  const groups = Array.from({ length: Math.ceil(items.length / groupSize) }, (_, index) =>
    items.slice(index * groupSize, (index + 1) * groupSize)
  )

  return (
    <section className={styles.section} aria-label={title}>
      <Typography as={headingAs} variant="h1" weight="bold" className={styles.title}>
        {title}
      </Typography>
      {groups.map((group, groupIndex) => (
        <div className={styles.group} key={group[0].slug} data-complete={group.length === groupSize}>
          {group.map((project, index) => (
            <ProjectCard
              key={project.slug}
              {...project}
              alt={project.alt ?? `Portfolio artwork for ${project.title}`}
              headingAs={isSketches ? 'h3' : 'h2'}
              priority={!isSketches && groupIndex === 0 && index < 3}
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

export default function Works() {
  return (
    <div className={styles.works}>
      <Gallery items={projects} title="Works" headingAs="h1" />
      <Gallery items={sketches} title="Sketches" headingAs="h2" />
      <ul className={styles.legend} aria-label="Project categories">
        {['Brand Identity', 'Poster Design', 'Illustration', 'Publication', 'Social Media'].map(category => (
          <li key={category}><Badge data-category={category}>{category}</Badge></li>
        ))}
      </ul>
    </div>
  )
}

