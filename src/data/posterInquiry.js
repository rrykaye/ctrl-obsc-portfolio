export const stages = [
  'The Starting Point', 'The Format', 'Project Requirements', 'The Creative Direction',
  'Content and Elements', 'Assets and References', 'Project Details and Review', 'Contact and Submission',
]
const field = (id, label, type = 'text', extra = {}) => ({ id, label, type, ...extra })
const choice = (id, label, options, extra = {}) => field(id, label, 'choice', { options, required: true, ...extra })
const notes = (id, label, extra) => field(id, label, 'textarea', extra)
const when = (id, value) => a => Array.isArray(a[id]) ? a[id].includes(value) : a[id] === value
const links = (id, label = 'External reference links (one per line)') => field(id, label, 'links')
const driveLink = (id, label, extra) => field(id, label, 'url', {
  drive: true,
  placeholder: 'https://drive.google.com/drive/folders/EXAMPLE_FOLDER_ID',
  helperText: 'Put your images in one Google Drive folder. In Share, set General access to Anyone with the link and choose Viewer, then paste the link here.',
  ...extra,
})
const availability = (id, label) => choice(id, label, ['Yes', 'No', 'Not sure yet'])
export const custom = 'I want a custom design'
export const designerLed = 'I’ll leave the design to you'
const battleRap = 'Battle Rap Poster'
const customStyle = 'None of the above'
const otherPoster = 'Other Poster Design'
const commissionDetails = {
  'Brand Identity': ['Brand or organization name', 'Which brand assets do you need?'],
  Illustrations: ['What should the illustration depict?', 'Where will the illustration be used?'],
  'Social Media Design': ['Which platforms and graphics do you need?', 'What content should the graphics include?'],
  'Publication Design': ['What kind of publication is it?', 'Approximate page count and available copy or images'],
  'Other Commission': ['What files or deliverables do you need?'],
}
const isPoster = a => !a.commission || [battleRap, otherPoster].includes(a.commission)
const battleFields = [
  field('battleLeague', 'League Name & Organizer', 'text', { required: true, helperText: 'Enter the battle rap league and, if applicable, the organizer’s name.' }),
  field('battleMatchups', 'Featured Battles', 'tags', { required: true, helperText: 'Add the main event first. Press Enter or type a comma after each matchup.' }),
  field('battleTournamentName', 'Tournament Name', 'text', {
    required: true,
    when: answers => isMatchupAnswer(answers.battleMatchups) && answers.battleMatchups.matchups.some(matchup => matchup.tournament),
    placeholder: 'Isabuhay 2027',
  }),
  field('battleTitle', 'Event Title', 'text', { required: true, helperText: 'Enter the official event title.' }),
  notes('battleVenue', 'Event Venue', { required: true, helperText: 'Include the complete venue name and address.' }),
  field('battleDate', 'Event Date', 'date', { required: true }),
  field('battleGates', 'Gates Open', 'time', { required: true }),
  field('battleStarts', 'Event Starts', 'time', { required: true }),
  field('battleTickets', 'Ticket Pricing', 'text', { required: true, helperText: 'Enter presale and walk-in prices separated by a comma. The peso sign is added automatically.' }),
  field('battleSponsors', 'Sponsors & Partner Logos', 'url', { drive: true, helperText: 'If you have sponsor or partner logos, share a Google Drive link. Enable viewing and downloading for recipients.' }),
  notes('battleNotes', 'Additional Notes & Instructions', { helperText: 'Include special requests, required elements, or other important poster details.' }),
]
export const noAssets = "I don't have assets yet."

export const categories = {
  'Event Poster': ['Event name', 'Event date', 'Venue', 'Event schedule', 'Organizer', 'Ticket information', 'Important announcements'],
  'Promotional Poster': ['Product or service', 'Promotional offer', 'Main selling point', 'Call to action', 'Target audience'],
  'Gaming / Esports Poster': ['Game title', 'Featured characters', 'Player or team names', 'Preferred skins or character appearances', 'Tournament or event information'],
  [battleRap]: battleFields.filter(f => !f.when).map(f => f.label),
  'Personal / Portrait Poster': ['Main subject', 'Occasion or purpose', 'Preferred visual treatment', 'Required text'],
  // Proposed branch copy for Carlo's review.
  'Product Advertisement': ['Product name', 'Product description', 'Key product features', 'Target audience', 'Promotional message', 'Required call to action', 'Available product photographs'],
  'Sports Poster': ['Sport', 'Athlete or team names', 'Featured players', 'Match or tournament information', 'Event date and venue', 'Team colors', 'Available photographs and logos'],
  'Branding / Campaign Poster': ['Brand or organization name', 'Campaign name', 'Campaign objective', 'Target audience', 'Existing brand guidelines', 'Key message', 'Required call to action'],
  Other: ['Describe the project in detail'],
}
const moods = {
  'FlipTop Style': 'Battle rap artwork with bold event typography and a clear matchup hierarchy.',
  Cinematic: 'Dramatic lighting and a film-like composition.', Minimalist: 'Clean space and only the essentials.',
  Futuristic: 'Sharp shapes and technology-inspired details.', 'Dark / Atmospheric': 'Deep tones and a moody atmosphere.',
  'Vibrant / Colorful': 'Bright colors and energetic contrasts.', 'Vintage / Retro': 'Nostalgic type, textures and colors.',
  Editorial: 'Strong typography and magazine-like layouts.', 'Experimental / Abstract': 'Unexpected shapes and expressive compositions.',
  'Sports-inspired': 'Movement, energy and bold type.', 'Street-inspired': 'Raw textures and urban lettering.',
  [customStyle]: 'Describe the theme or visual direction you have in mind.',
}
const ratios = { Square: '1:1', Portrait: '4:5', Vertical: '9:16', Landscape: '16:9', A3: '297 × 420 mm', A4: '210 × 297 mm', A5: '148 × 210 mm' }
const pieces = [
  ['Main subject', 'Describe the main subject'], ['Featured individuals or characters', 'Who should appear?'],
  ['Names and titles', 'Names and titles to print'], ['Headlines', 'Exact headline copy'], ['Event information', 'Exact event information to print'],
  ['Logos', 'Which logos must appear?'], ['Sponsors', 'Sponsor names'], ['Supporting text', 'Exact supporting copy'],
  ['Additional graphic elements', 'Describe the additional graphic elements'], ['Required call to action', 'Exact call to action'],
]
const step = (stage, title, fields, extra = {}) => ({ stage, title, fields, ...extra })
const hasMaterials = a => !a.materials?.includes(noAssets)
const categorySteps = Object.entries(categories).flatMap(([category, labels]) =>
  category === battleRap ? [
    step(2, 'Battle Rap Poster details', battleFields.slice(0, 4), {
      when: when('category', category), intro: 'Share the event name, league, and matchups you want featured.',
    }),
    step(2, 'Venue, schedule, tickets and sponsors', battleFields.slice(4), {
      when: when('category', category), intro: 'Add the venue, times, ticket prices, and a sharing link for sponsor and partner logos.',
    }),
  ] : [step(2, category + ' details',
    labels.map(label => notes(category + '/' + label, label, { required: category === 'Other' })),
    { when: when('category', category), intro: 'Share the details that should appear on this poster.' })])

const contentFields = pieces.flatMap(([name, label]) => {
  const selected = when('elements', name)
  const fields = [notes('content/' + name, label)]
  if (name === 'Featured individuals or characters') {
    fields.push(availability('multiplePeople', 'Are multiple individuals featured?'),
      notes('peopleNames', 'Their names and titles', { when: when('multiplePeople', 'Yes') }))
  }
  if (name === 'Logos') fields.push(availability('logoFilesAvailable', 'Are original logo files available?'))
  if (name === 'Sponsors') fields.push(field('sponsorCount', 'Number of sponsor logos', 'number', { required: true, integer: true }), availability('sponsorFilesAvailable', 'Are sponsor logo files available?'))
  return fields.map(f => ({ ...f, when: a => selected(a) && (!f.when || f.when(a)) }))
})
export const steps = [
  step(0, 'What would you like to commission?', [
    choice('commission', 'Selected service', [battleRap, 'Publication Design', 'Brand Identity', 'Illustrations', 'Social Media Design', otherPoster, 'Other Commission']),
    field('otherCommission', 'What would you like designed?', 'text', { when: when('commission', 'Other Commission'), required: true }),
  ], { intro: 'Choose the service that best fits your project.' }),
  step(0, 'How would you like to approach your project?', [choice('start', 'Design approach', [custom, designerLed])],
    { intro: 'Guide the design with your own ideas, or share a short brief and leave the creative direction to me.' }),
  step(0, 'Project details', [
    notes('quickBrief', 'What do you want exactly?', { required: true, helperText: 'In one paragraph, tell me what you need, what it’s for, and what must be included. I’ll handle the design.' }),
    driveLink('quickDrive', 'Google Drive link to source images'),
  ], { when: when('start', designerLed), intro: 'Tell me what you need in your own words. A link to source images is optional.' }),
  step(0, 'Project goals and concept', [
    notes('purpose', 'What is the project for?', { required: true }), notes('communicate', 'What do you want the design to communicate?'),
    notes('theme', 'Do you have a preferred theme or inspiration?'),
    notes('composition', 'How do you envision the composition?'), notes('typeColors', 'Do you have preferred typography or colors?'),
    notes('preserve', 'Which parts of your original concept must be preserved?'),
  ], { when: when('start', custom), intro: 'Start with what the project is for, then share any ideas you already have.' }),
  step(1, 'Poster format and platforms', [
    choice('format', 'Poster dimensions', [...Object.keys(ratios), 'Custom dimensions', 'Not sure yet'], { descriptions: ratios, ratios: true }),
    field('width', 'Width', 'number', { required: true, when: when('format', 'Custom dimensions') }),
    field('height', 'Height', 'number', { required: true, when: when('format', 'Custom dimensions') }),
    choice('unit', 'Measurement unit', ['Pixels', 'Millimeters', 'Centimeters', 'Inches'], { when: when('format', 'Custom dimensions') }),
    choice('platforms', 'Intended platforms', ['Facebook / Social Media','Instagram','TikTok / Story','YouTube thumbnail or cover','Printed material','Multiple platforms','Other'], { multiple: true }),
    field('otherPlatform', 'Specify the intended platform', 'text', { when: when('platforms','Other'), required: true }),
  ], { intro: 'Choose a poster size and tell me where you plan to use it.' }),
  step(2, 'What kind of poster do you need?', [choice('category','Poster category',Object.keys(categories).filter(category => category !== battleRap))],
    { when: a => isPoster(a) && a.commission !== battleRap, intro: 'Pick the category closest to what you’re making.' }), ...categorySteps,
  ...Object.entries(commissionDetails).map(([commission, labels]) => step(2, commission + ' details',
    labels.map((label, index) => notes('commissionDetail' + index, label, { required: index === 0 })),
    { when: when('commission', commission), intro: 'Tell me what you need designed and share any details specific to this service.' })),
  step(3, 'What should the design feel like?', [
    choice('style','Visual style',Object.keys(moods), { multiple: true, exclusive: customStyle, descriptions: moods }),
    notes('customStyle', 'What theme or style would you like?', { required: true, when: when('style', customStyle) }),
  ], { intro: 'Choose the styles that fit your idea, or describe your own.' }),
  step(3, 'Fine-tune the creative direction', [notes('palette','Do you have a preferred color palette?'),notes('mood','What mood should the design communicate?'),notes('inspiration','Are there specific designs or artists that inspire you?')],
    { intro: 'Share any colors, moods, or inspirations you’d like me to work with.' }),
  step(4, 'What needs to appear in your poster?', [choice('elements','Required content',pieces.map(([name]) => name).concat('Not sure yet'), { multiple: true, exclusive: 'Not sure yet' })],
    { intro: 'Select the elements you want included. You can add the specifics on the next screen.' }),
  step(4, 'Poster content and instructions', [...contentFields, notes('instructions','Additional detailed instructions')],
    { intro: 'Add the details for the elements you picked and any other instructions.' }),
  step(5, 'Assets and references', [
    choice('materials','Available materials',['Portrait photographs','Character images','Logos','Existing designs','Sketches','Reference posters','Sponsor logos','Other supporting materials',noAssets],{multiple:true,exclusive:noAssets,required:false}),
    driveLink('assetDrive', 'Google Drive link to images and reference files', {
      when: hasMaterials,
      requiredWhen: a => a.materials?.some(material => material !== noAssets) ?? false,
    }),
    links('links'),
  ], { intro: 'If you select materials, share one Google Drive link with those files. Choose “I don’t have assets yet” if they aren’t ready.' }),
  step(6, "Let's review your project.", [field('deadline','Target completion date','date'),choice('urgency','Project urgency',['Flexible timeline','Standard timeline','Urgent','Not sure yet']),notes('considerations','Additional important considerations')],
    { intro: 'Share your preferred deadline and how urgent the project is. Timing depends on availability.' }),
  step(6, 'Review your creative brief', [], { review:true, intro: 'Check your answers and edit anything you’d like to change before continuing.' }),
  step(7, 'Contact details', [
    field('name','Full name','text',{required:true,autoComplete:'name'}),field('email','Email address','email',{required:true,autoComplete:'email'}),
    choice('preferred','Preferred contact platform',['Email','Facebook / Messenger','Instagram','Other']),
    field('facebook','Facebook profile or Messenger link','url',{when:when('preferred','Facebook / Messenger'),required:true}),
    field('instagram','Instagram username','text',{when:when('preferred','Instagram'),required:true}),
    field('otherContact','Other contact details','text',{when:when('preferred','Other'),required:true}),notes('message','Additional message'),
  ], {headline:"LET'S KEEP IN TOUCH.",intro:'Your vision is almost ready. Where can I reach you?'}),
  step(7, 'Submit your creative brief', [field('ack','I understand that submitting this inquiry does not automatically confirm or start my project.','checkbox',{required:true})],
    { intro: 'Read the note below before preparing your downloadable brief.' }),
]
export const disclaimer = [
  'Submitting this creative brief does not automatically confirm your booking or initiate the project.',
  'This submission serves as an initial inquiry to help me understand your requirements and creative direction.',
  "Once received, I'll review your brief and contact you to discuss availability, pricing, payment arrangements, and other project details.",
  'Work will only commence once all necessary details have been discussed and mutually agreed upon.',
]

export const visibleSteps = a => steps.filter(s =>
  (a.start !== designerLed || s.stage === 0 || s.review || s.stage === 7) &&
  (isPoster(a) || s.stage !== 1) && (s.stage !== 4 || (isPoster(a) && a.commission !== battleRap)) &&
  (!s.when || s.when(a)))
export const visibleFields = (s,a) => s.fields
  .filter(f => !f.when || f.when(a))
  .map(f => f.requiredWhen ? { ...f, required: f.requiredWhen(a) } : f)
export function updateAnswers(answers,id,value) {
  const next = { ...answers,[id]:value }
  if (id === 'commission' && value !== answers.commission) {
    delete next.category
    delete next.commissionDetail0
    delete next.commissionDetail1
    if (value === battleRap) next.category = battleRap
  }
  if (id !== 'ack') delete next.ack
  const keys = new Set(visibleSteps(next).flatMap(s => visibleFields(s,next).map(f => f.id)))
  if (next.commission === battleRap) keys.add('category')
  return Object.fromEntries(Object.entries(next).filter(([key]) => keys.has(key)))
}
export function toggleChoice(selected,option,exclusive) {
  if (selected.includes(option)) return selected.filter(item => item !== option)
  return option === exclusive ? [option] : [...selected.filter(item => item !== exclusive),option]
}
const webLink = s => { try { return ['https:','http:'].includes(new URL(s).protocol) } catch { return false } }
export const isDriveLink = value => /^https?:\/\/(?:drive|docs)\.google\.com(?:[/?#][^\s]*)?$/i.test(value)
export const splitMatchups = value => value.split(/[,\r\n]+/).map(entry => entry.trim()).filter(Boolean)
export const isMatchupAnswer = value => Boolean(value && typeof value.draft === 'string' &&
  Array.isArray(value.matchups) && value.matchups.every(matchup => matchup &&
    typeof matchup.name === 'string' && matchup.name.trim() && typeof matchup.tournament === 'boolean'))

function matchupLines(value) {
  if (typeof value === 'string') return splitMatchups(value)
  if (!isMatchupAnswer(value)) return []
  return [
    ...value.matchups.map(({ name, tournament }) => tournament ? `${name} (Tournament)` : name),
    ...splitMatchups(value.draft),
  ]
}
export const formatTicketPrices = value => value.replace(
  /(^|[^\p{L}\p{N}₱])(?:₱\s*|(?:PHP|P)\s*)?(\d+(?:,\d{3})*(?:\.\d+)?)(?![\p{L}\p{N}])/giu,
  '$1₱$2',
)
export function validate(f,v) {
  if (f.type === 'tags') v = matchupLines(v).join('\n')
  if (!v || !String(v).trim()) return f.required ? 'Please complete this question.' : ''
  if (f.type === 'date') {
    const date = new Date(`${v}T00:00:00Z`)
    if (!/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(v) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== v) {
      return 'Enter a valid date.'
    }
  }
  if (f.type === 'time' && !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(v)) return 'Enter a 24-hour time, such as 18:30.'
  if (f.type === 'number' && (!(Number.isFinite(+v) && +v > 0) || (f.integer && !Number.isInteger(+v)))) return f.integer ? 'Enter a positive whole number.' : 'Enter a dimension greater than zero.'
  if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Enter a valid email address.'
  if (f.type === 'url' && !webLink(v)) return 'Enter a complete http:// or https:// link.'
  if (f.drive && !isDriveLink(v)) return 'Enter a Google Drive sharing link.'
  if (f.type === 'links' && v.split(/\r?\n/).filter(s=>s.trim()).some(s=>!webLink(s.trim()))) return 'Use a complete http:// or https:// address on each line.'
  if (f.id === 'instagram' && !/^@?[\w.]{1,30}$/.test(v.trim())) return 'Enter your Instagram username, with or without @.'
  return ''
}
export function briefSections(answers) {
  return visibleSteps(answers).filter(s=>!s.review).map(step => ({
    title:step.title,step,rows:visibleFields(step,answers).flatMap(f=>{
      let v=answers[f.id]
      if (!v || !String(v).trim()) return []
      if (f.type === 'tags') v = matchupLines(v).join('\n')
      if (f.id === 'battleTickets') v = formatTicketPrices(v)
      if (!v) return []
      return [{
        id: f.id,
        label: f.label,
        selections: f.type === 'choice' ? [v].flat() : null,
        value: Array.isArray(v) ? v.join(', ') : v === true ? 'Acknowledged' : v,
      }]
    }),
  }))
}
export async function prepareLocalBrief(answers) {
  const sections=briefSections(answers).filter(s=>s.rows.length)
  const content=['ctrl.obsc | Design commission inquiry',...sections.map(s=>[s.title,...s.rows.map(r=>r.label+': '+r.value)].join('\n')),'PLEASE NOTE:',...disclaimer,'Prepared locally. Nothing was sent to Carlo.'].join('\n\n')
  return new Blob([content],{type:'text/plain;charset=utf-8'})
}
