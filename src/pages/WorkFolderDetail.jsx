import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, ChevronDown, Clapperboard, Eye, RotateCw, ZoomIn, ZoomOut } from 'lucide-react'
import { Badge, Button, Typography } from '../components/ui'
import hint from '../assets/works/details/instagram-hint.png'
import { home } from '../data/home'
import RevealImage from '../components/ui/RevealImage'
import { artworkUrl, folders, folderSections } from '../data/worksArchive'
import { schoolPosters } from '../data/schoolPosters'
import works from './Works.module.css'
import styles from './WorkFolderDetail.module.css'

// Focal points for the two close-ups in the Other Posters collection.
const posterFocus = {
  '0001': ['45% 12%', '62% 81%'],
  '0002': ['28% 15%', '67% 81%'],
  '0003': ['24% 19%', '74% 67%'],
  '0005': ['70% 30%', '36% 72%'],
  '0007': ['28% 45%', '66% 78%'],
  '0008': ['31% 32%', '79% 83%'],
  '04-typography-postera3-3': ['68% 19%', '28% 78%'],
  '2023-11-30-mural': ['17% 39%', '80% 68%'],
  'dawg-shirt-design-03-cmyk-jpeg-copy': ['49% 25%', '62% 84%'],
  'pink-venom': ['40% 22%', '72% 76%'],
  'songposter-bascun-a-carlo': ['24% 28%', '75% 71%'],
}

const gigilPreviewFocus = {
  'gigil/rccolalitro-kv.webp': '50% 60%',
  'gigil/grabfood.webp': '50% 33%',
}

function ArtworkPanels({ artworks, first, onView, posterLayout, wideArtwork, fillPreviews }) {
  const standalone = artworks.length === 1
  const previews = standalone && posterLayout ? Array(3).fill(artworks[0]) : artworks

  return (
    <div className={styles.panels} data-fill-previews={fillPreviews || undefined}>
      <div className={posterLayout ? works.collage : styles.squareGrid}>
          {previews.map((artwork, index) => {
            const preview = posterLayout && standalone && index > 0
            const slug = artwork.path.split('/').at(-1).replace('.webp', '')
            const focus = posterLayout && preview ? posterFocus[slug]?.[index - 1] : undefined
            const label = preview ? `View detail ${index} of ${artwork.label}` : `View artwork: ${artwork.label}`
            return (
              <div key={preview ? index : artwork.path} className={styles.previewFrame} data-wide={artwork.path === wideArtwork || undefined}
                style={artwork.path === wideArtwork ? { aspectRatio: artwork.width + ' / ' + artwork.height } : undefined}>
                <button type="button" aria-label={label} aria-haspopup="dialog"
                  className={styles.artwork} data-detail={preview ? index : undefined}
                  onClick={event => onView(event, artwork)}>
                  <RevealImage src={artworkUrl(artwork.path)} alt="" width={artwork.width} height={artwork.height}
                    style={focus ? { '--poster-focus': focus } : fillPreviews
                      ? { objectPosition: gigilPreviewFocus[artwork.path] } : undefined}
                    decoding="async" loading={first && index < 3 ? 'eager' : 'lazy'} />
                  {!posterLayout && <span className={styles.previewChip} aria-hidden="true">
                    <Eye size={16} strokeWidth={1.75} />
                    <span className={styles.previewTooltip}>Preview</span>
                  </span>}
                </button>
              </div>
            )
          })}
      </div>
    </div>
  )
}

const instagram = home.profiles.links.find(link => link.platform === 'Instagram')

function FolderSectionCopy({ title, description, id, path, folder, posterLayout }) {
  const category = posterLayout && !path.includes('mural') && !path.includes('shirt')
    ? 'Poster Design'
    : folder.title

  return (
    <div className={works.copy + ' ' + styles.posterCopy}>
      <div><Badge data-category={category}>{category}</Badge></div>
      <Typography as="h2" variant="h1" weight="bold" id={id}>{title}</Typography>
      {description && <p>{description}</p>}
      <div>
        <Button href={instagram.href} variant="secondary" target="_blank" rel="noopener noreferrer"
          aria-label="View more works on Instagram (opens in a new tab)">View more</Button>
        <div className="mt-2 flex items-center gap-1">
          <img src={hint} width="22" height="25" alt="" />
          <Typography variant="caption" className="max-w-28 opacity-75">View more works on Instagram</Typography>
        </div>
      </div>
    </div>
  )
}

const featuredFolders = {
  affinnity: {
    title: 'Affinity',
    categories: ['Social Media'],
    featured: ['affinnity/jan8-introduction-ilo.webp', 'affinnity/jan26-initiative.webp'],
    last: artwork => artwork.path.startsWith('affinnity/ilo-'),
    description: [
      'A series of social media graphics about circular economy and recycling, featuring Ilo and illustrated environmental themes.',
      'The collection includes campaign teasers, character variations, and graphics that introduce individual topics.',
    ],
  },
  'art-tests': {
    title: 'Art Tests',
    categories: ['Advertising', 'Animation Concept'],
    featured: ['art-tests/05-animation.webp'],
    last: artwork => artwork.path === 'art-tests/02-banner.webp',
    wideArtwork: 'art-tests/02-banner.webp',
    hiddenArtworks: ['art-tests/01-producthero.webp'],
    description: [
      'A collection of design tests exploring how products can be presented through lighting, composition, and typography.',
      'The featured artwork shows frames from an animation concept. The gallery below includes social ads, an infographic, and a banner.',
    ],
  },
  gigil: {
    title: 'GIGIL',
    categories: ['Advertising', 'Social Media'],
    featured: ['gigil/move-it/1x1-move-it-social-card.webp', 'gigil/grabfood.webp'],
    leadGallery: [
      'gigil/8th-anniv-posters/gigil-8th-anniversary-poster-01.webp',
      'gigil/8th-anniv-posters/gigil-8th-anniversary-poster-02.webp',
      'gigil/8th-anniv-posters/gigil-8th-anniversary-poster-03.webp',
      'gigil/rccolalitro-kv.webp',
      'gigil/jollibeeapp-kv.webp',
      'gigil/onehitwonder-kv.webp',
      'gigil/unionelectricfan-kvrework.webp',
    ],
    hiddenArtworks: [
      'gigil/mama-tuna/dala-02-final.webp',
      'gigil/move-it/1200x600-move-it-social-card.webp',
      'gigil/move-it/1200x600-move-it-social-cards-no-text.webp',
      'gigil/move-it/16x9-move-it-social-card.webp',
      'gigil/move-it/2000x1000-move-it-social-card.webp',
      'gigil/move-it/9x16-move-it-social-card.webp',
    ],
    storyboardPrefix: 'Grab Iwas Coding/',
    description: [
      'Advertising and social media work from my art internship at GIGIL, featuring a MOVE IT social card and the GrabFood ?Crush? billboard.',
      'Explore the campaign key visuals below and view the Grab Iwas Coding storyboard as a separate slide deck.',
    ],
  },
  mlbb: {
    title: 'MLBB',
    categories: ['Social Media'],
    featured: ['mlbb/june28-fyang.webp', 'mlbb/jan11-m4-congratulatory.webp'],
    description: [
      'A collection of Mobile Legends: Bang Bang social graphics, led by the Fyang artwork and the Laban, Pilipinas! M4 World Championship graphic.',
      'The gallery below includes champion announcements, character artwork, and other promotional graphics.',
    ],
  },
  'new-aura': {
    title: 'New Aura',
    categories: ['Advertising', 'Product Listings'],
    featured: ['new-aura/008.webp', 'new-aura/hero-image-fam-1.webp'],
    last: artwork => artwork.path === 'new-aura/000.webp',
    leadGallery: [
      'new-aura/011.webp',
      'new-aura/hero-image-fam-10.webp',
      'new-aura/hero-image-fam-8.webp',
      'new-aura/hero-image-fam-9.webp',
      'new-aura/static-365-01h1.webp',
      'new-aura/hero-image-fam-6.webp',
    ],
    description: [
      'Product-led graphics for New Aura, with a skincare product shot and a promotional layout in the featured row.',
      'The gallery brings together product listing images, hero compositions, and ad variations.',
    ],
  },
  'simply-herbal': {
    title: 'Simply Herbal',
    categories: ['Advertising', 'Social Media'],
    featured: ['simply-herbal/01-final.webp', 'simply-herbal/02-final.webp'],
    description: [
      'Social media ad designs for Simply Herbal, with two final creatives featured above the remaining campaign artwork.',
    ],
  },
  'vitality-cycles': {
    title: 'Vitality Cycles',
    categories: ['Advertising', 'Product Listings'],
    featured: [
      'vitality-cycles/task-01-hydro-a-content/this-is-what-finishes-the-clean.webp',
      'vitality-cycles/task-06-candida-ads/1.webp',
    ],
    hiddenArtworks: [
      'vitality-cycles/ad-01/ibs09-v2.webp',
      'vitality-cycles/ad-02/vcr01-v2.webp',
      'vitality-cycles/ad-02/vcr01-v4.webp',
      'vitality-cycles/ad-02/vcr01-v5.webp',
      'vitality-cycles/ad-02/vcr06-v3.webp',
      'vitality-cycles/ad-02/vcr08-v2.webp',
      'vitality-cycles/ad-02/vcr08-v3.webp',
      'vitality-cycles/extra-strength-carousel/vce01-v2.webp',
      'vitality-cycles/extra-strength-carousel/vce01-v3.webp',
      'vitality-cycles/extra-strength-carousel/vce06-v2.webp',
      'vitality-cycles/extra-strength-carousel/vce08-v2.webp',
      'vitality-cycles/extra-strength-carousel/vce08-v3.webp',
      'vitality-cycles/task-01-hydro-a-content/clean-from-the-inside.webp',
      'vitality-cycles/task-01-hydro-a-content/clear-inside-clear-outside.webp',
      'vitality-cycles/task-01-hydro-a-content/the-enema-redefined.webp',
    ],
    description: [
      'Product-focused graphics for Vitality Cycles, featuring a Hydro product listing image and a supplement ad.',
      'The gallery includes product listing graphics, carousel designs, and promotional variations.',
    ],
  },
  'youtube-thumbnails': {
    title: 'YouTube Thumbnails',
    categories: ['Thumbnail Design', 'Social Media'],
    featured: [
      'youtube-thumbnails/ahon-17-prediction.webp',
      'youtube-thumbnails/m-zhayt-vs-baltz-thumbnail.webp',
    ],
    slideshow: true,
    description: [
      'YouTube thumbnail designs for battle rap coverage, featuring Ahon 17 predictions and M Zhayt vs. Baltz.',
    ],
  },
  'vaultera-labs': {
    title: 'Vaultera Labs',
    categories: ['Brand Identity', 'Publication'],
    featured: [
      'vaultera-labs/vl-trifold-brochure/vl-trifold-rgb-front.webp',
      'vaultera-labs/vl-trifold-brochure/vl-trifold-rgb-back.webp',
    ],
    leadGallery: [
      'vaultera-labs/vl-trifold-brochure/vl-trifold-mockup.webp',
      'vaultera-labs/vl-letterhead-envelope/vl-letterhead-envelope.webp',
      'vaultera-labs/vl-business-card/vl-business-card.webp',
      'vaultera-labs/vl-business-card/front.webp',
      'vaultera-labs/vl-business-card/back.webp',
      'vaultera-labs/vl-button-pin/001.webp',
      'vaultera-labs/vl-button-pin/002.webp',
      'vaultera-labs/vl-button-pin/01.webp',
      'vaultera-labs/vl-button-pin/02.webp',
      'vaultera-labs/vl-notebook/dns-notebook-01.webp',
      'vaultera-labs/vl-notebook/0001.webp',
      'vaultera-labs/vl-hoodie/vl-mockup.webp',
      'vaultera-labs/vl-hoodie/vl-front-hoodie.webp',
      'vaultera-labs/vl-hoodie/vl-back-hoodie.webp',
      'vaultera-labs/vl-polo-and-shirt/vl-polo-black.webp',
      'vaultera-labs/vl-polo-and-shirt/vl-shirt.webp',
      'vaultera-labs/vl-polo-and-shirt/vl-polo-blue.webp',
      'vaultera-labs/vl-tote-bag/02.webp',
      'vaultera-labs/vl-tote-bag/01.webp',
      'vaultera-labs/vl-tote-bag/04.webp',
      'vaultera-labs/vl-tote-bag/03.webp',
    ],
    description: [
      'A visual identity shown across apparel, printed materials, stationery, and merchandise. The featured pair shows the front and back of the trifold brochure.',
    ],
  },
  nadcore: {
    title: 'Nadcore',
    categories: ['Advertising', 'Social Media'],
    featured: ['nadcore/static-04-01h1.webp', 'nadcore/static-05-01h1.webp'],
    pairedGallery: true,
    description: [
      'A set of social ads for Nadcore, featuring the product packaging and variations in layout and messaging.',
    ],
  },
  'shirt-designs': {
    title: 'Shirt Designs',
    categories: ['Apparel Design', 'Mockups'],
    featured: [
      'shirt-designs/os-moss-green-01.webp',
      'shirt-designs/oversized-shirt-mockup-white.webp',
    ],
    last: artwork => [
      'shirt-designs/carlo-back-01.webp',
      'shirt-designs/carlo-front-01.webp',
      'shirt-designs/undrctrl-mockup-01.webp',
    ].includes(artwork.path),
    description: [
      'Shirt graphics presented across colorways, flat mockups, and on-model views. The featured designs show the moss-green and white shirts.',
    ],
  },
  'the-golden-hour': {
    title: 'The Golden Hour',
    categories: ['Brand Identity', 'Publication'],
    featured: [
      'the-golden-hour/the-golden-hour-menu-2-mockup.webp',
      'the-golden-hour/logo-enhanced.webp',
    ],
    pairedGallery: true,
    description: [
      'The Golden Hour identity and menu design, featuring the logo and a menu mockup. The cream and pink menu versions are shown below.',
    ],
  },
  vistory: {
    title: 'Vistory',
    categories: ['Brand Identity'],
    featured: ['vistory/ipad-pro-mockup.webp', 'vistory/outdoor-billboard-mockup.webp'],
    leadGallery: [
      'vistory/vistory-logo-stylescape.webp',
      'vistory/clothing-abel-tag-mockup.webp',
      'vistory/letterhead-and-envelope-mockup.webp',
      'vistory/mockup-business-card-copy.webp',
      'vistory/post-mockup.webp',
      'vistory/facebook-mobile-post-mockup.webp',
    ],
    description: [
      'A personal visual identity shown through digital and outdoor mockups, with logo studies and portfolio layouts below.',
    ],
  },
}

function StoryboardDeck({ chapters, onView, inline = false, square = false, label = 'Thumbnail slideshow' }) {
  const [chapterIndex, setChapterIndex] = useState(0)
  const [slide, setSlide] = useState(0)
  const chapter = chapters[chapterIndex]
  const frames = inline ? chapter.artworks : [...chapter.artworks].sort((a, b) => a.label.localeCompare(b.label, 'en', { numeric: true }))
  const artwork = frames[slide]
  const fillSlide = square && (label === 'Characters slideshow' ||
    artwork.path.startsWith('vaultera-labs/vl-tote-bag/') && /^0[1-4]\.webp$/.test(artwork.path.split('/').at(-1)))

  return (
    <section className={inline ? styles.storyboard + ' ' + styles.inlineSlideshow + ' ' + styles.panels : styles.storyboard}
      data-square={square || undefined} aria-label={inline ? label : undefined} aria-labelledby={inline ? undefined : 'gigil-storyboard-title'}>
      {!inline && <div className={styles.storyboardHeader}>
        <div className={styles.storyboardTitle}>
          <span className={styles.headerIcon} aria-hidden="true"><Clapperboard size={20} /></span>
          <Typography as="h2" variant="h3" weight="bold" id="gigil-storyboard-title">Grab Iwas Coding Storyboard</Typography>
        </div>
      <div className={styles.chapterPicker}>
        <span>Storyboard</span>
        <details className={styles.chapterControl}
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
          }}
          onKeyDown={event => {
            if (event.key !== 'Escape' || !event.currentTarget.open) return
            event.preventDefault()
            event.currentTarget.open = false
            event.currentTarget.querySelector('summary').focus()
          }}>
          <summary aria-label={`Storyboard chapter: ${chapter.title.split('/').at(-1)}`}>
            {chapter.title.split('/').at(-1)}
            <ChevronDown aria-hidden="true" size={16} />
          </summary>
          <div className={styles.chapterOptions}>
            {chapters.map((item, index) => (
              <button type="button" key={item.title} aria-pressed={index === chapterIndex} onClick={event => {
                setChapterIndex(index)
                setSlide(0)
                const menu = event.currentTarget.closest('details')
                menu.open = false
                menu.querySelector('summary').focus()
              }}>
                {item.title.split('/').at(-1)}
                {index === chapterIndex && <Check aria-hidden="true" size={14} />}
              </button>
            ))}
          </div>
        </details>
      </div>
      </div>}
      <button className={styles.storyboardFrame} data-fill-slide={fillSlide || undefined} data-dark-logo={square && artwork.label.endsWith('Black') || undefined} type="button" aria-haspopup="dialog"
        aria-label={`View artwork: ${artwork.label}`} onClick={event => onView(event, artwork)}>
        <RevealImage key={artwork.path} src={artworkUrl(artwork.path)} alt={artwork.label}
          width={artwork.width} height={artwork.height} decoding="async" loading={inline && slide === 0 ? "eager" : "lazy"} />
        {square && <span className={styles.previewChip} aria-hidden="true">
          <Eye size={16} strokeWidth={1.75} />
          <span className={styles.previewTooltip}>Preview</span>
        </span>}
      </button>
      <div className={styles.storyboardControls}>
        <Button size="sm" variant="outline" iconOnly={square} shape={square ? 'circle' : undefined} aria-label="Previous slide"
          disabled={slide === 0} onClick={() => setSlide(slide - 1)}>
          {square ? <ArrowLeft size={19} strokeWidth={2.75} aria-hidden="true" /> : 'Previous'}
        </Button>
        <p className="text-body-small text-copy-soft" aria-live="polite">Slide {slide + 1} of {frames.length}</p>
        <Button size="sm" variant="primary" iconOnly={square} shape={square ? 'circle' : undefined} aria-label="Next slide"
          disabled={slide === frames.length - 1} onClick={() => setSlide(slide + 1)}>
          {square ? <ArrowRight size={19} strokeWidth={2.75} aria-hidden="true" /> : 'Next'}
        </Button>
      </div>
    </section>
  )
}

function FeaturedFolder({ folder, onView }) {
  const config = featuredFolders[folder.id]
  const fillPreviews = ['gigil', 'nadcore', 'shirt-designs', 'the-golden-hour', 'vaultera-labs', 'vistory'].includes(folder.id)
  const sections = folderSections(folder)
  const storyboard = config.storyboardPrefix
    ? sections.filter(group => group.title.startsWith(config.storyboardPrefix))
    : []
  const brandDecks = folder.id === 'vaultera-labs' ? [
    ...sections.filter(group => ['Logos and wordmarks', 'Characters'].includes(group.title)),
    {
      title: 'Merchandise',
      artworks: sections.flatMap(group => group.artworks).filter(artwork =>
        artwork.path === 'vaultera-labs/vl-lanyard/vl-lanyard-final-design.webp' ||
        /^vaultera-labs\/vl-tote-bag\/00?[1-4]\.webp$/.test(artwork.path)
      ),
    },
  ] : []
  const slidePaths = new Set(brandDecks.flatMap(deck => deck.artworks.map(artwork => artwork.path)))
  const artworks = sections.filter(group => !storyboard.includes(group))
    .flatMap(group => group.artworks).filter(artwork => !slidePaths.has(artwork.path))
  const featured = config.featured.map(path => artworks.find(artwork => artwork.path === path)).filter(Boolean)
  const leadPaths = config.leadGallery ?? []
  const leadGallery = leadPaths.map(path => artworks.find(artwork => artwork.path === path)).filter(Boolean)
  const nonFeatured = artworks.filter(artwork =>
    !config.featured.includes(artwork.path) && !leadPaths.includes(artwork.path) && !config.hiddenArtworks?.includes(artwork.path)
  )
  const remaining = config.last
    ? [...nonFeatured.filter(artwork => !config.last(artwork)), ...nonFeatured.filter(config.last)]
    : nonFeatured

  return (
    <div className={styles.featuredFolder} data-paired-gallery={config.pairedGallery || undefined}>
      <section className={works.detail + ' ' + styles.detailSection} data-poster="true">
        <div className={works.copy + ' ' + styles.featuredTitle}>
          <div className="flex flex-wrap gap-2">
            {config.categories.map(category => <Badge key={category} data-category={category}>{category}</Badge>)}
          </div>
          <Typography as="h1" variant="h1" weight="bold">{config.title}</Typography>
          {config.description?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <div>
            <Button href={instagram.href} variant="secondary" target="_blank" rel="noopener noreferrer"
              aria-label="View more works on Instagram (opens in a new tab)">View more</Button>
            <div className="mt-2 flex items-center gap-1">
              <img src={hint} width="22" height="25" alt="" />
              <Typography variant="caption" className="max-w-28 opacity-75">View more works on Instagram</Typography>
            </div>
          </div>
        </div>
        {config.slideshow
          ? <StoryboardDeck chapters={[{ artworks: [...featured, ...remaining] }]} onView={onView} inline />
          : <ArtworkPanels artworks={featured} first onView={onView} fillPreviews={fillPreviews} />}
      </section>
      {!config.slideshow && <section aria-label={`More ${config.title} artworks`}>
        <ArtworkPanels artworks={[...leadGallery, ...remaining]} onView={onView} wideArtwork={config.wideArtwork} fillPreviews={fillPreviews} />
      </section>}
      {brandDecks.length > 0 && <div className={styles.brandSlideshows}>
        {brandDecks.map(deck => (
          <StoryboardDeck key={deck.title} chapters={[deck]} onView={onView} inline square
            label={`${deck.title} slideshow`} />
        ))}
      </div>}
      {storyboard.length > 0 && <StoryboardDeck chapters={storyboard} onView={onView} />}
    </div>
  )
}

function FolderArtwork({ folder }) {
  const posterLayout = folder.id === '2023-2024'
  const dialog = useRef(null)
  const trigger = useRef(null)
  const pan = useRef(null)
  const [selected, setSelected] = useState(null)
  const [zoom, setZoom] = useState(100)
  const [rotation, setRotation] = useState(0)
  const zoomed = zoom > 100

  function viewArtwork(event, artwork) {
    trigger.current = event.currentTarget
    setSelected(artwork)
    setZoom(100)
    setRotation(0)
    dialog.current.showModal()
  }

  function startPan(event) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const viewport = event.currentTarget
    pan.current = { x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop }
    viewport.setPointerCapture(event.pointerId)
    event.preventDefault()
  }

  function movePan(event) {
    if (!pan.current) return
    const { x, y, left, top } = pan.current
    event.currentTarget.scrollLeft = left + x - event.clientX
    event.currentTarget.scrollTop = top + y - event.clientY
  }

  function stopPan() {
    pan.current = null
  }

  return (
    <article className={works.works}>
      {featuredFolders[folder.id] ? <FeaturedFolder folder={folder} onView={viewArtwork} /> : <>
      <h1 className="sr-only">{folder.title}{folder.subtitle && ` (${folder.subtitle})`}</h1>
      <div className={styles.sections} data-poster-layout={posterLayout}>
        {folderSections(folder).map(({ title, artworks }, index) => {
          const key = artworks[0].path.split('/').at(-1).replace('.webp', '')
          const [displayTitle, description] = (posterLayout && schoolPosters[key]) || [title]
          const displayedArtworks = posterLayout ? artworks.map(artwork => ({ ...artwork, label: displayTitle })) : artworks
          return (
            <section key={artworks[0].path} className={works.detail + ' ' + styles.detailSection} data-poster={posterLayout}
              data-reverse={index % 2 === 1} aria-labelledby={`folder-section-${index}`}>
              <FolderSectionCopy title={displayTitle} description={description} path={artworks[0].path} folder={folder}
                id={`folder-section-${index}`} posterLayout={posterLayout} />
              <ArtworkPanels artworks={displayedArtworks} first={index === 0} onView={viewArtwork} posterLayout={posterLayout} />
            </section>
          )
        })}
      </div>
      </>}
      <dialog className={styles.viewer} data-compact="true" ref={dialog} aria-labelledby="folder-artwork-title" onClose={() => trigger.current?.focus()}>
        <header className={styles.viewerHeader}>
          <div className={styles.viewerTitle}>
              <span className={styles.headerIcon} aria-hidden="true"><Eye size={20} /></span>
              <div>
                <Typography as="h2" variant="body-default" weight="bold" id="folder-artwork-title">Artwork Preview</Typography>
                {selected && <p className={styles.viewerFilename}>{selected.label}</p>}
              </div>
            </div>

          <div className={styles.controls}>
            <Button size="sm" variant="outline" onClick={() => dialog.current.close()}>Close</Button>
          </div>
        </header>
        {selected && <div className={styles.viewerStage}>
        <div className={styles.viewport} data-zoomed={zoomed} tabIndex={0}
          role="region" aria-label="Artwork view"
          onPointerDown={zoomed ? startPan : undefined}
          onPointerMove={zoomed ? movePan : undefined}
          onLostPointerCapture={stopPan}>
          <RevealImage draggable={false} src={artworkUrl(selected.path)} alt={selected.label}
            width={selected.width} height={selected.height}
            className={styles.adjustableArtwork}
            style={{ width: zoom + '%', rotate: rotation + 'deg' }} />
        </div>
        <div className={styles.zoomToolbar} role="group" aria-label="Zoom controls">
          <button type="button" aria-label="Zoom out" disabled={zoom <= 100} onClick={() => setZoom(value => value - 25)}>
            <ZoomOut aria-hidden="true" size={18} />
          </button>
          <output aria-label="Zoom level">{zoom}%</output>
          <button type="button" aria-label="Zoom in" disabled={zoom >= 250} onClick={() => setZoom(value => value + 25)}>
            <ZoomIn aria-hidden="true" size={18} />
          </button>
          <button type="button" aria-label="Rotate clockwise" onClick={() => setRotation(value => (value + 90) % 360)}>
            <RotateCw aria-hidden="true" size={17} />
          </button>
        </div>
        </div>}
      </dialog>
    </article>
  )
}

export default function WorkFolderDetail() {
  const { folderId } = useParams()
  const folder = folders.find(item => item.id === folderId)

  return folder ? <FolderArtwork key={folder.id} folder={folder} /> : (
    <section className="grid gap-content-gap">
      <Typography as="h1" variant="h2" weight="bold">Artwork folder not found</Typography>
      <Link className={works.back} to="/works">Back to Works</Link>
    </section>
  )
}
