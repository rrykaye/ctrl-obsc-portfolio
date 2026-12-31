import { useRef, useState } from 'react'
import { Button, Card, FormField, Input, SocialLink, Textarea, Typography } from '../components/ui'
import { credentials } from '../data/credentials'
import { home } from '../data/home'
import { inquiryEndpoint, openSubmission } from '../data/inquiryDelivery'
import SpiralBackdrop from '../components/layout/SpiralBackdrop'
import smileyCoins from '../assets/credentials/experience-coins.png'
import mail from '../assets/contact/mail.png'
import phone from '../assets/contact/phone.png'
import locationIcon from '../assets/contact/location.png'
import styles from './Contact.module.css'

const emails = ['ctrl.obsc@gmail.com', 'carlobascuna17@gmail.com']
const fields = [
  { name: 'name', label: 'Name', autoComplete: 'name' },
  { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject' },
  { name: 'message', label: 'Message' },
]

function ContactInfo() {
  return (
    <section>
      <Typography as="h2" weight="bold" className="uppercase">Contact info</Typography>
      <address className={styles.info}>
        <div>
          <span className={styles.infoIcon}><img data-light-purple src={mail} alt="" /></span>
          <div>
            <h3>Mail me</h3>
            {emails.map(email => <a key={email} href={`mailto:${email}`}>{email}</a>)}
          </div>
        </div>
        <div>
          <span className={styles.infoIcon}><img data-light-purple src={phone} alt="" /></span>
          <div>
            <h3>Contact me</h3>
            <p>{credentials.name}</p>
            <p>09XX XXX XXXX</p>
          </div>
        </div>
        <div>
          <span className={styles.infoIcon}><img data-light-purple src={locationIcon} alt="" /></span>
          <div><h3>Location</h3>Metro Manila,<br />Philippines</div>
        </div>
      </address>
      <Typography as="h2" weight="bold" className="uppercase">Social info</Typography>
      <div className="mt-5 flex flex-wrap gap-4">
        {credentials.social.map(link => (
          <SocialLink key={link.platform} {...link} size="lg" className={styles.social} />
        ))}
      </div>
    </section>
  )
}

function ContactForm() {
  const [attempt, setAttempt] = useState(0)
  const [errors, setErrors] = useState({})
  const [failure, setFailure] = useState('')
  const delivery = useRef(null)

  function validate(control) {
    if (!control.value.trim()) return 'This field is required.'
    if (control.validity.typeMismatch) return 'Enter a valid email address.'
  }

  function sendMessage(event) {
    event.preventDefault()
    const controls = event.currentTarget.elements
    const next = {}
    for (const { name } of fields) {
      const field = controls.namedItem(name)
      const error = validate(field)
      if (error) next[name] = error
    }
    setErrors(next)
    setAttempt(count => count + 1)
    const first = Object.keys(next)[0]
    setFailure('')
    if (first) {
      controls.namedItem(first).focus()
      return
    }
    if (!inquiryEndpoint) return
    const answers = Object.fromEntries(fields.map(({ name }) => [name, controls.namedItem(name).value.trim()]))
    if (!openSubmission(answers, delivery, 'contact')) {
      setFailure('Your message is too long to send. Shorten it and try again.')
    }
  }

  return (
    <form noValidate onSubmit={sendMessage} className={styles.form}>
      {fields.map(({ name, label, ...props }) => {
        const Control = name === 'message' ? Textarea : Input
        return (
          <FormField key={name} label={label} required requiredMarkClassName="text-error-text" error={errors[name]}
            submitted={attempt > 0} attempt={attempt}>
            <Control {...props} name={name} rows={name === 'message' ? 4 : undefined}
              onChange={event => {
                setFailure('')
                const error = validate(event.target)
                setErrors(previous => ({ ...previous, [name]: error }))
              }}
            />
          </FormField>
        )
      })}
      {inquiryEndpoint
        ? <span id="contact-notice" className="sr-only">The sending result opens in a new tab.</span>
        : <p id="contact-notice" className="text-body-small">Please email <a href={`mailto:${emails[0]}`}>{emails[0]}</a> directly.</p>}
      {failure && <p role="alert" data-feedback="error">{failure}</p>}
      <div className={styles.formActions}>
        <Button type="submit" variant="outline" disabled={!inquiryEndpoint} aria-describedby="contact-notice"
          className="min-h-target border-brand-primary! bg-action/15 text-action-focus hover:border-action-focus! hover:bg-action/25">
          Send
        </Button>
      </div>
    </form>
  )
}

export default function Contact() {
  return (
    <div className={styles.contact}>
      <SpiralBackdrop />
      <Typography as="h1" className="sr-only">Contact</Typography>
      <ContactInfo />
      <Card as="section" className={styles.panel}>
        <img className={styles.drip} data-light-brand src={home.contact.drip} alt="" />
        <Typography as="h2" variant="h2" weight="bold">Let’s work <span>together.</span></Typography>
        <ContactForm />
        <div className={styles.decorationClip} aria-hidden="true">
          <img className={styles.formDecoration} src={smileyCoins} data-theme-ink alt="" width="800" height="800" loading="lazy" />
        </div>
      </Card>
    </div>
  )
}

