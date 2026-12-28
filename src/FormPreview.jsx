import { useState } from 'react'
import { Check, Mail, Search, User } from 'lucide-react'
import { Button, Card, FormField, Input, SectionHeading, Select, Textarea } from './components/ui'

const options = [
  { label: 'General question', value: 'question' },
  { label: 'Project inquiry', value: 'project' },
  { label: 'Unavailable example', value: 'unavailable', disabled: true },
]

const sampleOptions = [
  ...options,
  { label: 'A longer example that wraps across multiple lines on narrow screens', value: 'long' },
  ...Array.from({ length: 9 }, (_, index) => ({ label: 'Example ' + (index + 1), value: String(index) })),
]

const tones = ['error', 'success', 'warning', 'info']

export default function FormPreview() {
  const [sample, setSample] = useState('project')
  const [attempt, setAttempt] = useState(0)
  const submitted = attempt > 0
  const [complete, setComplete] = useState(false)
  const [errors, setErrors] = useState({})

  function validate(field) {
    if (!field.value.trim()) return 'This field is required.'
    if (field.validity.typeMismatch) return 'Enter a valid email.'
    return ''
  }

  function update(event) {
    const field = event.target
    const { name } = field
    const message = validate(field)
    setErrors(previous => ({ ...previous, [name]: message }))
    if (event.type === 'change') setComplete(false)
  }

  function handleBlur(event) {
    const target = event.target
    if (target.dataset.state === 'open') return
    const field = target.closest('[data-select]')?.querySelector('select') ?? target
    if (!field.required) return
    const message = validate(field)
    setErrors(previous => ({ ...previous, [field.name]: message }))
  }

  function checkForm(event) {
    event.preventDefault()
    const fields = Array.from(event.currentTarget.elements).filter(field => field.required)
    const next = Object.fromEntries(fields.map(field => [field.name, validate(field)]))
    const firstInvalid = fields.find(field => next[field.name])
    setAttempt(previous => previous + 1)
    setErrors(next)
    setComplete(!firstInvalid)
    const trigger = firstInvalid?.closest('[data-select]')?.querySelector('[role="combobox"]')
    const focusTarget = trigger || firstInvalid
    focusTarget?.focus()
  }

  return (
    <section className="grid min-w-0 gap-grid-gap">
      <SectionHeading title="Form controls" description="Preview only. Use sample data. Nothing is sent or saved." />
      <div className="grid min-w-0 gap-grid-gap md:grid-cols-3">
        <FormField label="Small">
          <Input size="sm" leadingIcon={Search} placeholder="Search" />
        </FormField>
        <FormField label="Medium" success="Example value accepted.">
          <Input defaultValue="Sample" trailingIcon={Check} />
        </FormField>
        <FormField label="Large">
          <Input size="lg" leadingIcon={User} trailingIcon={Check} defaultValue="Example" />
        </FormField>
        <FormField label="Read only"><Input defaultValue="Preview" readOnly /></FormField>
        <FormField label="Disabled"><Input defaultValue="Unavailable" disabled /></FormField>
      </div>

      <div className="bento-grid">
        {tones.map(tone => (
          <div key={tone} data-feedback={tone} className="grid gap-2 rounded-button border border-(--feedback-border) bg-(--feedback-surface) p-4">
            <span className="font-medium capitalize">{tone}</span>
            <div className="flex gap-2" aria-hidden="true">
              <span className="size-6 rounded-obsc-xs bg-(--feedback-base)" />
              <span className="size-6 rounded-obsc-xs bg-current" />
              <span className="size-6 rounded-obsc-xs bg-(--feedback-border)" />
            </div>
          </div>
        ))}
      </div>
      <div className="grid min-w-0 gap-grid-gap md:grid-cols-2">
        <FormField label="Option list" info="Type to find an option. Escape closes the list.">
          <Select options={sampleOptions} value={sample} placeholder="Choose an example"
            onChange={event => setSample(event.target.value)} />
        </FormField>
        <FormField label="Disabled list">
          <Select disabled options={options} defaultValue="question" />
        </FormField>
        <FormField label="Short note" warning="This example is close to its character limit.">
          <Textarea readOnly rows={2} defaultValue="Sample note" maxLength={12} showCounter />
        </FormField>
      </div>
      <p className="text-body-small">
        Leave a required field empty and check the form to replay the shake.
        <span className="motion-safe:hidden"> Reduced motion is on. Feedback appears without animation.</span>
      </p>
      <Card as="form" noValidate autoComplete="off" onSubmit={checkForm} onChange={update}
        onBlur={handleBlur}
        aria-label="Inquiry preview" className="grid gap-grid-gap md:grid-cols-2">
        <FormField label="Name" required reserveFeedback error={errors.name} submitted={submitted} attempt={attempt}>
          <Input name="name" leadingIcon={User} placeholder="Your name" />
        </FormField>
        <FormField label="Email" required reserveFeedback error={errors.email} submitted={submitted} attempt={attempt}
          helperText="Use an example address.">
          <Input name="email" type="email" leadingIcon={Mail} placeholder="name@example.com" />
        </FormField>
        <FormField label="Topic" className="md:col-span-2" required reserveFeedback error={errors.topic} submitted={submitted} attempt={attempt}>
          <Select name="topic" placeholder="Choose a topic" options={options} />
        </FormField>
        <FormField label="Message" className="md:col-span-2" required reserveFeedback error={errors.message} submitted={submitted} attempt={attempt}>
          <Textarea name="message" rows={4} maxLength={500} showCounter placeholder="Describe your idea" />
        </FormField>
        <Button type="submit" size="lg">Check form</Button>
        <p role="status" data-feedback="success" className="self-center">{complete && 'All fields are valid. Nothing was sent.'}</p>
      </Card>
    </section>
  )
}
