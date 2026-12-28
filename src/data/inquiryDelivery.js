const configuredEndpoint = import.meta.env.VITE_INQUIRY_ENDPOINT?.trim()
  || 'https://script.google.com/macros/s/AKfycbwvjvtlioInKedc9kPJws6Ab4RYi5AnsICH292qJuJwd-IzZpXBCSfY5sRbJHuNpTCEFw/exec'
export const inquiryEndpoint = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(configuredEndpoint) ? configuredEndpoint : null

export function openSubmission(answers, delivery, kind) {
  const payload = JSON.stringify(answers)
  if (delivery.current?.payload !== payload) delivery.current = { payload, id: crypto.randomUUID() }
  const brief = JSON.stringify({ answers, requestId: delivery.current.id, kind })
  if (new URLSearchParams({ brief }).toString().length > 64 * 1024) return false
  const submission = document.createElement('form')
  submission.action = inquiryEndpoint
  submission.method = 'post'
  submission.target = '_blank'
  submission.rel = 'noopener'
  const field = document.createElement('input')
  Object.assign(field, { type: 'hidden', name: 'brief', value: brief })
  submission.append(field)
  document.body.append(submission)
  try {
    submission.submit()
  } finally {
    submission.remove()
  }
  return true
}
