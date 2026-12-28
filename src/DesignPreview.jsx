import FormPreview from './FormPreview.jsx'
import { useState } from 'react'

import { Check, CircleAlert, CircleCheck, ArrowDown, RotateCcw, Search } from 'lucide-react'
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react'
import { motionPresets } from './styles/motion.js'

import {
  Avatar, Badge, BentoCard, Button, Card, Divider, Icon, IconButton,
  ProjectCard, SectionHeading, SocialLink, Typography,
} from './components/ui'

const scale = [
  ['Display', 'display'],
  ['H1', 'h1'],
  ['H2', 'h2'],
  ['H3', 'h3'],
  ['H4', 'h4'],
  ['H5', 'h5'],
  ['H6', 'h6'],
  ['Body large', 'body-large'],
  ['Body default', 'body-default'],
  ['Body small', 'body-small'],
  ['Caption', 'caption'],
]

const weights = ['Regular', 'Medium', 'Semibold', 'Bold']

const spacing = [
  [1, 'w-1'],
  [2, 'w-2'],
  [3, 'w-3'],
  [4, 'w-4'],
  [5, 'w-5'],
  [6, 'w-6'],
  [8, 'w-8'],
  [10, 'w-10'],
  [12, 'w-12'],
  [16, 'w-16'],
  [20, 'w-20'],
  [24, 'w-24'],
]

const radii = [
  ['XS', 'rounded-obsc-xs'],
  ['SM', 'rounded-obsc-sm'],
  ['MD', 'rounded-obsc-md'],
  ['LG', 'rounded-obsc-lg'],
  ['XL', 'rounded-obsc-xl'],
  ['2XL', 'rounded-obsc-2xl'],
  ['3XL', 'rounded-obsc-3xl'],
  ['FULL', 'rounded-obsc-full'],
]

const borders = [
  ['None', 'border-(length:--stroke-none)'],
  ['Transparent', 'border-(length:--stroke-default) border-stroke-transparent'],
  ['Subtle', 'border-(length:--stroke-default) border-stroke-subtle'],
  ['Default', 'border-(length:--stroke-default) border-stroke-default'],
  ['Hover', 'border-(length:--stroke-default) border-stroke-hover'],
  ['Active', 'border-(length:--stroke-emphasis) border-stroke-active'],
  ['Focus', 'border-(length:--stroke-emphasis) border-stroke-focus'],
]

const shadows = [
  ['None', 'shadow-obsc-none'],
  ['Small', 'shadow-obsc-sm'],
  ['Medium', 'shadow-obsc-md'],
  ['Large', 'shadow-obsc-lg'],
  ['Brand glow', 'shadow-brand-glow'],
]

export default function DesignPreview() {
  const [count, setCount] = useState(0)
  const increment = () => setCount(value => value + 1)
  const [replay, setReplay] = useState(0)
  const [selected, setSelected] = useState(false)
  const presets = motionPresets(useReducedMotion())
  const [active, setActive] = useState(false)
  return (
    <main className="page-container flex flex-col gap-section-gap py-section-gap">
      <header className="flex flex-wrap items-center justify-between gap-content-gap border-b border-stroke-subtle pb-5">
        <h1 className="text-h4 font-semibold">ctrl.obsc</h1>
        <span className="text-caption uppercase tracking-widest">Form controls / 07</span>
      </header>

      <FormPreview />

      <section className="grid gap-grid-gap" aria-label="Composite controls">
        <SectionHeading title="Card surfaces" description="Default, outlined and transparent" />
        <div className="bento-grid">
          <Card className="md:col-span-2">Default</Card>
          <Card variant="outlined">Outlined</Card>
          <Card variant="transparent">Transparent</Card>
        </div>
        <div className="bento-grid">
          <BentoCard title="Thumbnail layouts" subtitle="Linked preview" to="#thumbnail-layouts"
            showNavigation className="md:col-span-2"
            media={<Typography variant="caption">Custom navigation symbol pending</Typography>}>
            <Button variant="outline" size="sm" onClick={increment}>Count {count}</Button>
          </BentoCard>
          <BentoCard title="Profile sizes" subtitle="Initials preview" className="md:col-span-2"
            media={
              <div className="flex flex-wrap items-end gap-3">
                {['sm', 'md', 'lg', 'xl'].map((size, index) => (
                  <Avatar key={size} size={size} shape={index % 2 ? 'rounded' : 'circle'}
                    alt="Carlo Bascuña" initials="CB" />
                ))}
              </div>
            }
          />
        </div>
      </section>

      <section id="thumbnail-layouts" tabIndex={-1} className="grid gap-grid-gap">
        <SectionHeading title="Thumbnail layouts" align="center"
          description="Temporary samples for proportions and labels. Original artwork pending." />
        <div className="bento-grid items-start">
          {['portrait', 'landscape', 'square', 'auto'].map(ratio => (
            <ProjectCard key={ratio} aspectRatio={ratio}
              title={ratio === 'auto' ? 'Content driven' : ratio}
              categories={['Preview']} description="Layout sample" />
          ))}
        </div>
      </section>

      <section className="grid gap-content-gap">
        <SectionHeading title="Social links" align="right" variant="h4"
          description="Temporary initials for Instagram and LinkedIn. Links open in a new tab." />
        <div className="flex justify-end gap-3">
          <SocialLink platform="Instagram" href="https://www.instagram.com/ctrl.obsc/" />
          <SocialLink platform="LinkedIn" href="https://www.linkedin.com/in/carlo-bascu%C3%B1a-272826220/" />
        </div>
      </section>

      <section className="grid min-w-0 gap-content-gap" aria-label="Basic controls">
        <Typography as="h2" variant="h4" weight="semibold">Buttons</Typography>
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={increment} leftIcon={Check}>Primary</Button>
          <Button onClick={increment} variant="secondary">Secondary</Button>
          <Button onClick={increment} variant="outline">Outline</Button>
          <Button onClick={increment} variant="ghost">Ghost</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={increment} size="sm">Small</Button>
          <Button onClick={increment}>Medium</Button>
          <Button onClick={increment} size="lg">Large</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <IconButton icon={Check} aria-label="Add one" onClick={increment} size="sm" />
          <IconButton icon={RotateCcw} aria-label="Reset count" onClick={() => setCount(0)} variant="outline" shape="rounded" />
          <IconButton icon={Check} aria-label="Unavailable" disabled size="lg" />
          <IconButton icon={Check} aria-label="Saving" loading />
          <Divider orientation="vertical" color="default" className="mx-1" />
          <Typography as="output" color="accent" aria-live="polite">Count {count}</Typography>
        </div>
        <Button href="#type-scale" variant="outline" rightIcon={ArrowDown} fullWidth>View type scale</Button>
        <Divider className="my-2" />
        <Typography as="h2" variant="h5" weight="medium">Category labels</Typography>
        <div className="flex flex-wrap items-center gap-3">
          <Badge size="sm">Print</Badge>
          <Badge>Identity</Badge>
          <Badge size="lg" variant="outline">Illustration</Badge>
        </div>
      </section>

      <section className="bento-grid" aria-label="Palette">
        <div className="bg-brand-primary rounded-bento p-card-padding md:col-span-2">Brand primary</div>
        <div className="bg-background rounded-bento border border-stroke-subtle p-card-padding">Background</div>
        <div className="bg-card rounded-bento p-card-padding">Card surface</div>
      </section>

      <div className="bento-grid">
        <section className="md:col-span-2" id="type-scale" tabIndex={-1} aria-label="Type scale">
          {scale.map(([label, variant]) => (
            <div key={label} className="grid grid-cols-[6rem_1fr] items-baseline border-b border-stroke-subtle py-3">
              <span className="text-body-small">{label}</span>
              <Typography as="span" variant={variant}>Glacial Indifference</Typography>
            </div>
          ))}
        </section>
        <section className="bg-card flex flex-col gap-content-gap rounded-bento p-card-padding">
          <h2 className="text-caption uppercase tracking-widest">Glacial Indifference / Weights</h2>
          {weights.map(label => (
            <Typography key={label} weight={label.toLowerCase()} variant="h4">{label}</Typography>
          ))}
        </section>
        <section className="bg-card flex flex-col gap-content-gap rounded-bento p-card-padding">
          <h2 className="text-caption uppercase tracking-widest">Spacing / 4px</h2>
          {spacing.map(([step, width]) => (
            <div key={step} className="flex items-center gap-3 text-body-small">
              <span className="w-10">{step * 4}px</span>
              <span className={width + ' h-3 bg-brand-primary'} />
            </div>
          ))}
        </section>
      </div>
      <section aria-label="Corner radius" className="bento-grid">
        {radii.map(([label, style]) => (
          <div key={label} className={style + ' bg-card p-card-padding text-center'}>
            Radius / {label}
          </div>
        ))}
      </section>

      <div className="bento-grid">
        <section className="md:col-span-2 bg-card rounded-bento p-card-padding">
          <h2 className="text-h5 font-medium">Borders</h2>
          <div className="mt-content-gap grid gap-content-gap sm:grid-cols-2">
            {borders.map(([label, style]) => (
              <div key={label} className={style + ' bg-background rounded-button px-4 py-3'}>
                {label}
              </div>
            ))}
          </div>
        </section>
        <section className="md:col-span-2 bg-card rounded-bento p-card-padding">
          <h2 className="text-h5 font-medium">Shadows</h2>
          <div className="mt-content-gap grid gap-6 sm:grid-cols-2">
            {shadows.map(([label, style]) => (
              <div key={label} className={style + ' bg-surface-start rounded-thumbnail p-4'}>
                {label}
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="flex flex-wrap items-center justify-between gap-content-gap">
        <div>
          <h2 className="text-h5 font-medium">Keyboard focus</h2>
          <p>Tab to the button. Press Space or Enter to toggle the active border.</p>
        </div>
        <Button variant="outline" aria-pressed={active} onClick={() => setActive(!active)}>
          Toggle active state
        </Button>
      </section>
      <section className="grid gap-content-gap" aria-label="Interface icons">
        <h2 className="text-h5 font-medium">Interface icons</h2>
        <div className="flex flex-wrap items-end gap-6">
          {['xs', 'sm', 'md', 'lg', 'xl', '2xl'].map(size => (
            <div key={size} className="grid justify-items-center gap-3">
              <Icon icon={Search} size={size} />
              <span className="text-caption uppercase">{size}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-content-gap">
        <h2 className="text-h5 font-medium">Interaction states</h2>
        <div className="flex flex-wrap items-center gap-content-gap">
          <Button leftIcon={RotateCcw} onClick={() => setReplay(replay + 1)}>Replay motion</Button>
          <Button disabled onClick={increment}>Disabled</Button>
          <Button loading onClick={increment}>Loading</Button>
          <span data-feedback="success" className="flex items-center gap-2"><CircleCheck aria-hidden="true" /> Success</span>
          <span data-feedback="error" className="flex items-center gap-2"><CircleAlert aria-hidden="true" /> Error</span>
        </div>
        <div className="bento-grid">
          <button type="button" aria-pressed={selected} onClick={() => setSelected(!selected)}
            className="interactive lift-hover scale-press glow-hover flex items-center justify-between gap-3 bg-card rounded-bento border-(length:--stroke-emphasis) border-stroke-transparent aria-pressed:border-stroke-active hover:border-stroke-hover p-card-padding md:col-span-2">
            Select card
            <Check aria-hidden="true" className={selected ? 'visible' : 'invisible'} />
          </button>
          <button disabled className="interactive rounded-bento p-card-padding md:col-span-2">Disabled card</button>
        </div>
      </section>

      <MotionConfig reducedMotion="user">
        <section className="grid gap-content-gap">
          <div className="flex items-center justify-between">
            <h2 className="text-h5 font-medium">Motion presets</h2>
            <IconButton icon={RotateCcw} aria-label="Replay motion presets" onClick={() => setReplay(replay + 1)} />
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={replay} variants={presets.page} initial="hidden" animate="visible" exit="exit" className="bento-grid">
              <motion.div variants={presets.fadeIn} className="bg-card rounded-bento p-card-padding">Fade in</motion.div>
              <motion.div variants={presets.fadeUp} className="bg-card rounded-bento p-card-padding">Fade up</motion.div>
              <motion.div variants={presets.stagger} className="grid grid-cols-3 gap-grid-gap md:col-span-2">
                {[1, 2, 3].map(step => (
                  <motion.div key={step} variants={presets.reveal} className="bg-card rounded-bento p-card-padding text-center">
                    0{step}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </section>
      </MotionConfig>
    </main>
  )
}
