import { briefSections, isDriveLink, isMatchupAnswer, steps, validate, visibleFields, visibleSteps } from '../src/data/posterInquiry.js'

const recipient = 'ctrl.obsc@gmail.com'
const fields = new Map(steps.flatMap(step => step.fields).map(field => [field.id, field]))
const maxBodyLength = 64 * 1024
const validEmail = value => typeof value === 'string' && /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(value)
const escapeHtml = value => value.replace(/[&<>"']/g, character =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
const fillTemplate = (template, slots) => template.replace(/%%([A-Z]+)%%/g, (_, slot) => slots[slot])
const emailRow = ({ id, label, value }) => fillTemplate(INQUIRY_EMAIL_TEMPLATES.row, {
  LABEL: escapeHtml(label),
  VALUE: fields.get(id)?.drive && isDriveLink(value)
    ? '<a style="color:#700c96" href="' + escapeHtml(value) + '">Open Google Drive</a>'
    : escapeHtml(String(value)).replace(/\r?\n/g, '<br>'),
})
const sectionTitles = {
  commission: 'Service details',
  quickBrief: 'Project brief',
  battleVenue: 'Event logistics',
  category: 'Poster category',
  style: 'Visual style',
  palette: 'Creative direction',
  elements: 'Poster elements',
  deadline: 'Timeline',
}

function emailSections(answers) {
  const sections = briefSections(answers).filter(section => section.step.fields[0]?.id !== 'ack').map(({ title, step, rows }) => ({
    title: sectionTitles[step.fields[0]?.id] ?? title,
    contact: step.fields[0]?.id === 'name',
    rows: rows.filter(row => row.id !== 'commission' && row.id !== 'start'),
  })).filter(section => section.rows.length)
  return sections.sort((a, b) => Number(b.contact) - Number(a.contact))
}

function validAnswer(field, value) {
  if (field.type === 'checkbox') return value === true
  if (field.type === 'tags') return typeof value === 'string' || isMatchupAnswer(value)
  if (field.type !== 'choice') return typeof value === 'string'
  if (!field.multiple) return field.options.includes(value)
  // Accept briefs from a portfolio tab opened before the style options changed.
  if (field.id === 'style' && Array.isArray(value)) {
    if (value.includes('Let the designer decide')) return value.length === 1
    if (value.includes('Luxury / Premium')) {
      return validAnswer(field, value.filter(option => option !== 'Luxury / Premium')) && !value.includes(field.exclusive)
    }
  }
  return Array.isArray(value) && value.length <= field.options.length &&
    value.every(option => field.options.includes(option)) &&
    (!value.includes(field.exclusive) || value.length === 1)
}

function briefProblem(answers) {
  if (!answers || typeof answers !== 'object' || Array.isArray(answers)) return 'Return to the portfolio and submit the brief again.'
  if (!validEmail(answers.email)) return 'Email address: Enter a valid email address.'
  for (const [id, value] of Object.entries(answers)) {
    const field = fields.get(id)
    if (id === 'category' && answers.commission === 'Battle Rap Poster' && value === 'Battle Rap Poster') continue
    if (id === 'specific' && typeof value === 'string') continue
    if (!field) return 'This brief uses a different version of the form. Reload the portfolio before starting a new brief.'
    if (!validAnswer(field, value)) return field.label + ': Check your answer and submit again.'
  }
  for (const field of visibleSteps(answers).flatMap(step => visibleFields(step, answers))) {
    const value = answers[field.id]
    if (field.drive && value && !isDriveLink(value)) return field.label + ': Enter a Google Drive sharing link.'
    // Apps Script does not dereference reference URLs.
    const validation = ['url', 'links'].includes(field.type) ? { ...field, type: 'text', drive: false } : field
    const issue = validate(validation, value)
    if (issue) return field.label + ': ' + issue
  }
  return ''
}

function validContact(answers) {
  return Boolean(answers && ['name', 'subject', 'message'].every(key =>
    typeof answers[key] === 'string' && answers[key].trim()) && validEmail(answers.email))
}

function result(title, message, success = false) {
  return HtmlService.createHtmlOutput(`<!doctype html><html lang="en"><head><meta charset="utf-8">
    <title>${title}</title></head><body style="margin:0;background:#000;color:#fff;font:16px Arial,sans-serif">
    <main style="box-sizing:border-box;display:grid;min-height:100vh;place-items:center;padding:24px">
      <section style="box-sizing:border-box;width:100%;max-width:520px;padding:clamp(24px,5vw,40px);border:1px solid #404040;border-radius:24px;background:linear-gradient(135deg,#202020,#141414);text-align:center">
        <img src="data:image/png;base64,${INQUIRY_CONFIRMATION.logo}" alt="ctrl.obsc" width="96" height="31" style="display:block;width:96px;height:auto;margin:0 auto 24px">
        ${success ? `<span aria-hidden="true" style="display:grid;place-items:center;width:40px;height:40px;margin:0 auto 16px;border-radius:50%;background:#700c96;color:#fff">${INQUIRY_CONFIRMATION.check}</span>` : ''}
        <h1 style="margin:0 0 12px;font-size:clamp(22px,5vw,30px);line-height:1.2">${title}</h1>
        <p role="${success ? 'status' : 'note'}" style="max-width:36ch;margin:0 auto;color:#d5d5d5;line-height:1.55">${escapeHtml(message)}</p>
        <button type="button" id="close-result" style="min-height:44px;margin-top:24px;padding:0 24px;border:1px solid #575757;border-radius:9999px;background:transparent;color:#fff;font:inherit;cursor:pointer">Close</button>
        <p hidden id="close-help" role="status" style="margin:12px 0 0;color:#bdbdbd;font-size:14px">Use your browser’s close-tab control.</p>
      </section>
    </main>
    <script>
      document.getElementById('close-result').addEventListener('click', function () {
        document.getElementById('close-help').hidden = false;
        window.top.close();
      });
    </script></body></html>`).setTitle(title).addMetaTag('viewport', 'width=device-width, initial-scale=1')
}

export function showInquiryInstructions() {
  return result('Open the portfolio', 'Use Inquire or Contact on the portfolio to send a message to Carlo.')
}

function submissionConfirmation(alreadySubmitted = false) {
  return result(
    alreadySubmitted ? 'Brief already submitted' : 'Creative brief submitted',
    alreadySubmitted
      ? 'This inquiry was already sent to Carlo.'
      : 'Thanks for sharing your idea. Carlo will review your brief and follow up using your preferred contact details.',
    true,
  )
}

export function submitInquiry(event) {
  let submission
  try {
    if (!event?.parameter?.brief || event.contentLength > maxBodyLength) {
      return result('Unable to send brief', 'Return to the portfolio and check your inquiry.')
    }
    submission = JSON.parse(event.parameter.brief)
  } catch {
    return result('Unable to send brief', 'Return to the portfolio and check your inquiry.')
  }

  const { answers, requestId, kind } = submission ?? {}
  const contact = kind === 'contact'
  const errorTitle = 'Unable to send ' + (contact ? 'message' : 'brief')
  if (typeof requestId !== 'string' || !/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(requestId) ||
    (kind !== undefined && !contact)) {
    return result(errorTitle, 'Return to the portfolio and submit again.')
  }
  if (contact && !validContact(answers)) return result(errorTitle, 'Return to the portfolio and check the required fields.')
  const issue = contact ? '' : briefProblem(answers)
  if (issue) return result(errorTitle, issue)

  const lock = LockService.getScriptLock()
  if (!lock.tryLock(5000)) return result('Please try again', 'The inquiry service is busy. Submit again from the portfolio.')

  try {
    const cache = CacheService.getScriptCache()
    const key = (contact ? 'contact:' : 'brief:') + requestId
    if (cache.get(key)) return contact
      ? result('Message already sent', 'Carlo has already received this message.', true)
      : submissionConfirmation(true)
    if (Number(cache.get('recent-sends')) >= 3 || MailApp.getRemainingDailyQuota() < 1) {
      return result('Please try again later', 'The inquiry service has reached its sending limit.')
    }

    const sections = contact ? [] : emailSections(answers)
    const brief = contact ? [
      `From: ${answers.name} <${answers.email}>`, `Subject: ${answers.subject}`, answers.message,
    ].join('\n\n') : [
      `Service: ${answers.commission}\nDesign approach: ${answers.start}`,
      ...sections.map(({ title, rows }) => [title, ...rows.map(row => `${row.label}\nAnswer: ${row.value}`)].join('\n\n')),
    ].join('\n\n') + '\n\nBooking acknowledgment accepted.'
    const htmlBody = fillTemplate(INQUIRY_EMAIL_TEMPLATES.email, {
      EMAILTITLE: contact ? 'Contact message' : 'Design Commission Inquiry',
      NAME: escapeHtml(answers.name),
      INITIALS: escapeHtml(answers.name.trim().split(/\s+/).slice(0, 2)
        .map(word => Array.from(word)[0].toUpperCase()).join('')),
      EMAIL: escapeHtml(answers.email),
      EMAILADDRESS: encodeURIComponent(answers.email).replace('%40', '@'),
      SUMMARY: (contact ? [
        { label: 'Subject', value: answers.subject },
        { label: 'Message', value: answers.message },
      ] : [
        { label: 'What would you like to commission?', value: answers.commission },
        { label: 'How would you like to approach your project?', value: answers.start },
      ]).map(emailRow).join(''),
      SECTIONS: sections.map(({ title, rows }) => fillTemplate(INQUIRY_EMAIL_TEMPLATES.section, {
        TITLE: escapeHtml(title),
        ROWS: rows.filter(({ id }) => id !== 'name' && id !== 'email').map(emailRow).join(''),
      })).join(''),
    })
    MailApp.sendEmail(recipient, contact ? 'New Contact Message | ctrl.obsc' : 'New Design Commission Inquiry | ctrl.obsc', brief, {
      htmlBody,
      inlineImages: {
        ctrlObscLogo: Utilities.newBlob(Utilities.base64Decode(INQUIRY_EMAIL_LOGO), 'image/png', 'ctrl-obsc.png'),
      },
      name: 'ctrl.obsc Portfolio',
      replyTo: answers.email,
    })
    cache.put(key, 'sent', 21600)
    const recent = Number(cache.get('recent-sends')) + 1
    cache.put('recent-sends', String(recent), 60)
    return contact
      ? result('Message sent', 'Thanks for reaching out. Carlo can reply to the email address you provided.', true)
      : submissionConfirmation()
  } catch {
    return result('Delivery could not be confirmed', 'Your answers are still in the portfolio tab. Please try again from there.')
  } finally {
    lock.releaseLock()
  }
}
/* global HtmlService, MailApp, LockService, CacheService, Utilities, INQUIRY_CONFIRMATION, INQUIRY_EMAIL_LOGO, INQUIRY_EMAIL_TEMPLATES */

