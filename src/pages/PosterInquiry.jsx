import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { CheckCircleIcon } from '@solar-icons/react/bold/check-circle'
import { PenIcon } from '@solar-icons/react/bold/pen'
import { AddCircleIcon } from '@solar-icons/react/bold/add-circle'
import { ArrowLeftIcon } from '@solar-icons/react/bold/arrow-left'
import { DownloadIcon } from '@solar-icons/react/bold/download'
import { HourglassIcon } from '@solar-icons/react/bold/hourglass'
import { ChatRoundQuestionMarkIcon } from '@solar-icons/react/broken/chat-round-question-mark'
import { Button, Card, Typography } from '../components/ui'
import mascot from '../assets/home/mascot.png'
import coil from '../assets/home/spiral.png'
import InquiryQuestion from '../components/inquiry/InquiryQuestion'
import styles from './PosterInquiry.module.css'
import { inquiryExample, inquiryExampleDetails } from '../data/inquiryExamples'
import { inquiryEndpoint, openSubmission } from '../data/inquiryDelivery'
import { stages, steps, visibleSteps, visibleFields, updateAnswers, briefSections, validate, prepareLocalBrief } from '../data/posterInquiry'

const inquiryStyles = 'text-body-default [--radius-button:var(--radius-obsc-full)] [--radius-obsc-md:var(--radius-obsc-full)] [--inquiry-button-height:52px] [&_button]:min-h-(--inquiry-button-height) [&_summary]:min-h-(--inquiry-button-height)'
const inquiryAccent = 'border-brand-primary! bg-action/15 text-action-focus'
const liveSummaryEnabled = false
const reviewChip = 'max-w-full rounded-full border border-brand-primary bg-action/15 px-3 py-0.5 text-body-small text-action-focus wrap-anywhere'
const reviewHeadings = {
  commission: 'Service',
  start: 'Design approach',
  quickBrief: 'Project brief',
  purpose: 'Project brief',
  category: 'Poster category',
  style: 'Visual style',
  elements: 'Poster elements',
  deadline: 'Timeline',
  battleVenue: 'Event logistics',
}
const implicitLabels = new Set(['start', 'commission', 'quickBrief', 'category', 'style', 'elements'])
const reviewLabels = {
  quickDrive: 'Source images',
  assetDrive: 'Google Drive folder',
  links: 'Reference links',
}

function ReviewSectionHeading({ title, onAction, action = 'Edit' }) {
  const ActionIcon = action === 'Add' ? AddCircleIcon : PenIcon
  return <div className="flex items-center justify-between gap-2">
    <h3 className="min-w-0 text-body-default font-medium wrap-anywhere">{title}</h3>
    {onAction && <button type="button" aria-label={action + ' ' + title}
      className="scale-press inline-flex min-h-[28px]! shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full border border-stroke-default px-1.5 text-[length:calc(var(--text-body-small)_-_2px)] text-action-focus hover:border-action-focus hover:bg-action/15 motion-safe:transition-[background-color,border-color,scale] motion-safe:duration-(--motion-fast)"
      onClick={onAction}>
      <ActionIcon aria-hidden="true" size={12} className="shrink-0" />
      <span className="translate-y-[1.5px] leading-none">{action}</span>
    </button>}
  </div>
}

function Summary({ sections, edit }) {
  const filled = sections.filter(section => section.rows.length)
  const empty = edit ? sections.filter(section => !section.rows.length) : []
  if (!filled.length && !empty.length) return <p>Your selections will appear here.</p>
  return <div className="grid min-w-0 grid-cols-1 gap-6">
    {filled.map(({ title, step, rows }) => {
      const firstField = step.fields[0]?.id
      const isProjectBrief = firstField === 'quickBrief' || firstField === 'purpose'
      return (
      <section key={steps.indexOf(step)} className="grid min-w-0 grid-cols-1 gap-3 border-t border-stroke-subtle pt-5 first:border-t-0 first:pt-0">
        <ReviewSectionHeading title={reviewHeadings[firstField] ?? title} onAction={edit && (() => edit(step))} />
        <dl className="grid min-w-0 grid-cols-1 gap-3">
          {rows.map(row => <div key={row.id} className={implicitLabels.has(row.id)
            ? 'min-w-0'
            : isProjectBrief
              ? 'grid min-w-0 gap-1'
              : 'grid min-w-0 gap-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:items-baseline sm:gap-4'}>
            <dt className={implicitLabels.has(row.id) ? 'sr-only' : 'text-body-small text-(--color-interface-muted)'}>{reviewLabels[row.id] ?? row.label}</dt>
            {row.id === 'commission' || row.id === 'start' ? (
              <dd className="flex flex-wrap gap-1.5">
                <span className={reviewChip}>{row.value}</span>
              </dd>
            ) : (
              <dd className={isProjectBrief
                ? 'min-w-0 rounded-[12px] border border-(--inquiry-field-border) bg-(--inquiry-field-surface) px-3 py-[calc(0.625rem_-_4px)] text-body-small text-(--color-interface-text) whitespace-pre-wrap wrap-anywhere'
                : 'min-w-0 text-body-small text-(--color-interface-text) whitespace-pre-line wrap-anywhere'}>
                {row.value}
              </dd>
            )}
          </div>)}
        </dl>
      </section>
      )})}
    {empty.length > 0 && <details className="border-t border-stroke-subtle pt-5">
      <summary className="cursor-pointer text-body-default font-medium text-action-focus">Add optional details</summary>
      <ul className="mt-2 grid gap-3">
        {empty.map(({ title, step }) => <li key={steps.indexOf(step)}>
          <ReviewSectionHeading title={reviewHeadings[step.fields[0]?.id] ?? title} onAction={() => edit(step)} action="Add" />
        </li>)}
      </ul>
    </details>}
  </div>
}

function BackToPortfolio() {
  return <Link to="/" className="inline-flex min-h-target w-fit items-center gap-2 text-body-small md:hidden">
    <ArrowLeftIcon size={16} aria-hidden="true" />Back to portfolio
  </Link>
}

function Result({ blob, sections, resume }) {
  const download = useRef(null)
  useEffect(() => {
    const url = URL.createObjectURL(blob)
    download.current.href = url
    return () => URL.revokeObjectURL(url)
  }, [blob])
  return <div className="mx-auto max-w-3xl">
    <div className="mb-3 md:hidden"><BackToPortfolio /></div>
    <Card className="grid gap-5">
    <p role="status" className="flex items-center gap-2 text-success-text"><CheckCircleIcon aria-hidden="true" size={20} />Prepared locally</p>
    <Typography as="h1" variant="h2" weight="bold">YOUR IDEA IS NOW ON THE TABLE.</Typography>
    <p>Your brief is ready to download on this device and includes any reference links you entered.</p>
    <a ref={download} download="ctrl-obsc-commission-brief.txt" className="inline-flex min-h-target w-fit items-center gap-2 text-action-focus underline"><DownloadIcon aria-hidden="true" size={20} />Download creative brief</a>
    <Button variant="outline" onClick={resume}>Edit brief</Button>
    <Summary sections={sections} />
    </Card>
  </div>
}

const reuseLabels = {
  'content/Main subject':['Main subject','Featured characters','Product name','Featured artists or emcees'],
  'content/Featured individuals or characters':['Player or team names','Athlete or team names','Featured characters','Featured players'],
  'content/Headlines':['Required text','Promotional message','Key message'],
  'content/Supporting text':['Required text'], 'content/Event information':['Event schedule','Tournament or event information','Venue and schedule'],
  'content/Required call to action':['Required call to action','Call to action'],
}
function priorAnswer(id, answers) {
  if (id === 'palette') return answers.typeColors
  if (id === 'peopleNames') return answers['content/Featured individuals or characters']
  return reuseLabels[id]?.map(label => answers[answers.category + '/' + label]).find(Boolean)
}

export default function PosterInquiry() {
  const [answers, setAnswers] = useState({})
  const [step, setStep] = useState(steps[0])
  const [direction, setDirection] = useState(1)
  const [editing, setEditing] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [busy, setBusy] = useState(false)
  const [blob, setBlob] = useState(null)
  const [failure,setFailure] = useState('')
  const [openedSubmission, setOpenedSubmission] = useState(false)
  const titleRef = useRef(null)
  const resultRef = useRef(null)
  const interacted = useRef(false)
  const delivery = useRef(null)
  const reduced = useReducedMotion()
  const flow = visibleSteps(answers)
  const index = flow.indexOf(step)
  const sectionSteps = flow.filter(item => item.stage === step.stage)
  const sectionLength = step.stage === 0 ? 3 : sectionSteps.length
  const openingSteps = flow.findIndex(item => item.stage !== 0)
  // The three opening screens share the same progress in either branch.
  const progress = step.stage === 0
    ? (index + 1) * 8
    : Math.round(24 + 72 * (index - openingSteps + 1) / (flow.length - openingSteps))
  const fields = visibleFields(step,answers)
  const otherCommission = fields.find(field => field.id === 'otherCommission')
  const sections = briefSections(answers)
  const review = flow.find(s=>s.review)
  const last = index === flow.length-1
  const panel = useRef(null)
  useLayoutEffect(() => {
    if (interacted.current) (blob ? resultRef.current : titleRef.current)?.focus()
  },[step,blob])
  function go(target, edit = false) {
    interacted.current = true
    setDirection(flow.indexOf(target) >= index ? 1 : -1)
    setEditing(edit)
    setStep(target)
    setAttempt(0)
    setFailure('')
    setOpenedSubmission(false)
  }
  function change(id,value) {
    setAnswers(previous => updateAnswers(previous,id,value))
  }
  const invalid = s => visibleFields(s,answers).some(f=>validate(f,answers[f.id]))
  async function advance(event) {
    event.preventDefault()
    if (busy) return
    if (invalid(step)) {
      setAttempt(n=>n+1)
      const first = fields.find(f=>validate(f,answers[f.id]))
      panel.current?.querySelector('[data-field="' + CSS.escape(first.id) + '"] input, [data-field="' + CSS.escape(first.id) + '"] textarea')?.focus()
      return
    }
    if (editing || last) {
      const missing = flow.find(s=>(last || s.stage < 7) && invalid(s))
      if (missing) { go(missing,!last); return }
      if (editing) { go(review); return }
    }
    if (!last) { go(flow[index+1]); return }
    setFailure('')
    if (inquiryEndpoint) {
      if (!openSubmission(answers, delivery)) {
        setFailure('Your brief is too long to email. Go back and shorten the longest answers, then try again.')
        return
      }
      setOpenedSubmission(true)
      return
    }
    setBusy(true)
    try {
      setBlob(await prepareLocalBrief(answers))
    } catch {
      setFailure('The local brief could not be prepared. Your answers are still here. Please try again.')
    }
    finally { setBusy(false) }
  }
  if (blob) return <div ref={resultRef} tabIndex={-1} className={inquiryStyles}><Result blob={blob} sections={sections} resume={()=>{ setBlob(null); go(review); change('ack',false) }} /></div>
  return <div className={styles.shell}>
    <div className={styles.artwork} aria-hidden="true">
      <img className={styles.leftCoil} data-theme-ink src={coil} width="800" height="800" alt="" />
      <img className={styles.rightCoil} data-theme-ink src={coil} width="800" height="800" alt="" />
    </div>
    <div className="mx-auto mb-3 max-w-5xl md:hidden"><BackToPortfolio /></div>
    <div className={inquiryStyles + ' mx-auto grid max-w-5xl gap-5 rounded-obsc-2xl border border-stroke-default bg-background px-3 py-5 sm:p-8'}>
    <header className="grid gap-4">
      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <div className="grid min-w-0 flex-1 grid-cols-[clamp(48px,9cqw,76px)_minmax(0,1fr)] gap-3 sm:gap-4 lg:grid-cols-[clamp(84px,9cqw,116px)_minmax(0,1fr)]">
          <div className="relative">
            <img src={mascot} width="150" height="150" alt=""
              className={styles.mascot + ' pointer-events-none absolute inset-0 size-full object-contain select-none'} />
          </div>
          <div className="grid min-w-0 gap-1">
          <h1 className="text-[clamp(24px,2.6cqw,32px)] leading-[1.1] font-bold tracking-[-0.025em] text-copy wrap-anywhere max-sm:text-[22px]">
            {index > 0 && answers.commission ? answers.commission : 'Design Commission Inquiry'}
          </h1>
          <p className="text-body-small font-regular text-(--color-interface-muted) max-sm:text-[13px]">
            {stages[step.stage]}
            {sectionLength > 1 && <> · Step {sectionSteps.indexOf(step) + 1} of {sectionLength}</>}
          </p>
          </div>
        </div>
        {liveSummaryEnabled ? <details className="ml-auto max-sm:order-first" onKeyDown={event => {
          if (event.key !== 'Escape' || !event.currentTarget.open) return
          event.currentTarget.open = false
          event.currentTarget.querySelector('summary').focus()
        }}>
          <summary className="interactive flex min-h-10! cursor-pointer list-none items-center justify-center rounded-button border border-stroke-default px-4 text-body-default font-medium hover:border-stroke-hover [&::-webkit-details-marker]:hidden">
            Summary
          </summary>
          <Card as="aside" variant="outlined" aria-label="Project summary"
            className="absolute inset-x-0 top-full z-10 mt-2 grid max-h-[60vh] gap-3 overflow-y-auto shadow-obsc-lg sm:left-auto sm:w-80">
            <h2 className="text-h4 font-semibold">Project summary</h2>
            <Summary sections={sections} />
          </Card>
        </details> : (
          <Button variant="outline" shape="circle" disabled className="ml-auto min-h-10! max-sm:hidden!">Summary</Button>
        )}
      </div>
      <progress className="sr-only" aria-label="Inquiry progress" value={progress} max={100} />
    </header>
    <form ref={panel} onSubmit={advance} noValidate className="relative isolate grid min-w-0 gap-5">
      <section aria-labelledby="inquiry-question" className="relative z-10 grid min-w-0 gap-5 rounded-obsc-2xl bg-card px-3 py-5 sm:px-5 sm:py-6">
        <div ref={titleRef} tabIndex={-1} className="flex items-center gap-3.5 border-b border-stroke-subtle pb-4 focus:outline-none sm:gap-4">
          <ChatRoundQuestionMarkIcon aria-hidden="true" size="clamp(50px,5.6cqw,64px)" strokeWidth={1} className="shrink-0 text-(--color-interface-text)" />
          <motion.div key={steps.indexOf(step)} className="min-w-0"
            initial={reduced ? false : { opacity: 0, x: direction * 6 }}
            animate={{ opacity: 1, x: 0 }} transition={{ duration: reduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}>
            {step.headline && <p className="text-body-small text-action-focus">{step.headline}</p>}
            <h2 id="inquiry-question" className="text-[clamp(18px,2cqw,24px)] leading-[1.2] font-medium tracking-[-0.02em] text-(--color-interface-text) wrap-anywhere">{step.title}</h2>
            {step.intro && <p className="mt-1 text-body-small font-regular text-(--color-interface-muted)">{step.intro}</p>}
          </motion.div>
        </div>
          <AnimatePresence initial={false} mode="popLayout" custom={direction}>
            <motion.div key={steps.indexOf(step)} custom={direction} className="grid min-w-0 gap-5"
              variants={{
                enter: d => ({ opacity: reduced ? 1 : 0, x: reduced ? 0 : d * 12 }),
                exit: d => ({ opacity: reduced ? 1 : 0, x: reduced ? 0 : -d * 8, pointerEvents: 'none', transition: { duration: reduced ? 0 : 0.12 } }),
              }}
              initial="enter" animate={{ opacity: 1, x: 0 }} exit="exit"
              transition={{ duration: reduced ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}>
              {fields.filter(f => f !== otherCommission).map(f=><motion.div key={f.id} data-field={f.id} initial={reduced ? false : {opacity:0}} animate={{opacity:1}} transition={{duration:reduced?0:.15}}>
                <InquiryQuestion field={f} value={answers[f.id]} change={change} reuse={priorAnswer(f.id,answers)} emailEnabled={Boolean(inquiryEndpoint)}
                  flipTopSize={answers.commission === 'Battle Rap Poster'}
                  placeholder={inquiryExample(f, answers.commission)} exampleDetails={inquiryExampleDetails(f, answers.commission)}
                  attempt={attempt} error={attempt ? validate(f,answers[f.id]) : ''}
                  followUp={f.id === 'commission' && otherCommission && (
                    <div data-field={otherCommission.id} className="min-w-0">
                      <InquiryQuestion field={otherCommission} value={answers[otherCommission.id]} change={change}
                        placeholder={inquiryExample(otherCommission)} hideLabel attempt={attempt}
                        error={attempt ? validate(otherCommission,answers[otherCommission.id]) : ''} />
                    </div>
                  )} />
              </motion.div>)}
              {step.review && <Summary sections={sections.filter(s=>s.step.stage<7)} edit={s=>go(s,true)} />}
            </motion.div>
          </AnimatePresence>
          {failure && <p role="alert" data-feedback="error">{failure}</p>}
          {openedSubmission && <p role="status" className="text-body-small text-info-text">Check the new tab for the sending result.</p>}
      </section>
      <div className="flex min-w-0 items-center justify-end gap-2 sm:gap-3">
        <Button variant="outline" aria-label="Previous" disabled={!index || busy} onClick={()=>go(flow[index-1],editing)}
          className="min-h-10! shrink-0 border-stroke-default disabled:border-stroke-default disabled:bg-transparent">Prev</Button>
        <Button type="submit" variant="outline" loading={busy} loadingIcon={HourglassIcon}
          className={inquiryAccent + ' min-h-10! min-w-0 text-center hover:border-action-focus! hover:bg-action/25' + (last ? ' max-sm:px-3 max-sm:text-body-small' : '')}>
          {last?'SUBMIT CREATIVE BRIEF':editing?'Save and review':'Next'}
        </Button>
      </div>
    </form>
    </div>
  </div>
}
