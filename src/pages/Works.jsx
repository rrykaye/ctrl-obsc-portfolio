import { useRef, useState } from 'react'
import { ArrowDownUp, ChevronDown, Search, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import SpiralBackdrop from '../components/layout/SpiralBackdrop'
import symbol from '../assets/home/symbol.png'
import smiley from '../assets/works/gallery-smiley.png'
import alternateSmiley from '../assets/works/gallery-smiley-alt.png'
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
    <section className={styles.section} aria-label={title}>
      <Typography as="h1" variant="h1" weight="bold" className={styles.title}>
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
      <Gallery items={recent ? projects : sketches} title={recent ? 'Showcase' : 'Sketches'} recent={recent} />
    </div>
  )
}

const sortOptions = { featured: 'Featured', asc: 'A-Z', desc: 'Z-A' }

export default function Works() {
  const [query, setQuery] = useState('')
  const searchInput = useRef(null)
  const [sort, setSort] = useState('featured')

  return (
    <div className={styles.works + ' ' + styles.archivePage}>
      <SpiralBackdrop />
      <header className={styles.archiveHeader}>
        <Typography as="h1" variant="h1" weight="bold" className={styles.pageTitle}>Works</Typography>
        <div className={styles.archiveControls}>
          <div className={styles.archiveSearch}>
            <Search size={17} aria-hidden="true" />
            <input ref={searchInput} aria-label="Search artwork folders" type="search" placeholder="Search posters, branding, ads?" value={query}
              onChange={event => setQuery(event.target.value)} />
            {query && <button type="button" aria-label="Clear search" className={styles.clearSearch} onClick={() => {
              setQuery('')
              searchInput.current?.focus()
            }}>
              <X size={15} aria-hidden="true" />
            </button>}
          </div>
          <details className={styles.archiveSort}
            onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
            }}
            onKeyDown={event => {
              if (event.key !== 'Escape' || !event.currentTarget.open) return
              event.preventDefault()
              event.currentTarget.open = false
              event.currentTarget.querySelector('summary').focus()
            }}>
            <summary aria-label={`Sort artwork folders: ${sortOptions[sort]}`}>
              <ArrowDownUp size={16} aria-hidden="true" />
              <span>{sortOptions[sort]}</span>
              <ChevronDown size={14} aria-hidden="true" />
            </summary>
            <div className={styles.sortOptions}>
              {Object.entries(sortOptions).map(([value, label]) => (
                <button key={value} type="button" aria-pressed={sort === value} onClick={event => {
                  setSort(value)
                  const menu = event.currentTarget.closest('details')
                  menu.open = false
                  menu.querySelector('summary').focus()
                }}>
                  {label}
                </button>
              ))}
            </div>
          </details>
        </div>
      </header>
      <WorksArchive query={query} sort={sort} />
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

