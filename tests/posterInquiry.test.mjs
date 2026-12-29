import assert from 'node:assert/strict'
import test from 'node:test'
import { briefSections, categories, custom, designerLed, steps, visibleFields, visibleSteps, toggleChoice, updateAnswers, validate, prepareLocalBrief } from '../src/data/posterInquiry.js'

test('each category contains its own questions and exports only the current answers', async () => {
  let answers = {}
  for (const [category, labels] of Object.entries(categories)) {
    answers = updateAnswers(answers, 'category', category)
    const fields = visibleSteps(answers).filter(s => s.stage === 2).flatMap(s => visibleFields(s, answers))
    assert.deepEqual(fields.slice(1).map(f => f.label), labels)
    answers = updateAnswers(answers, fields[1].id, 'Only for ' + category)
    const brief = await (await prepareLocalBrief(answers)).text()
    for (const other of Object.keys(categories)) assert.equal(brief.includes('Only for ' + other + '\n'), other === category)
  }
})

test('changing the approach drops its text, reference files and acknowledgment', () => {
  let a = { start:custom, assetDrive:'https://drive.google.com/drive/folders/example', purpose:'Personal gift', ack:true, format:'A3', name:'Client' }
  a = updateAnswers(a, 'start', designerLed)
  assert.deepEqual(a, {start:designerLed,name:'Client'})
  assert.deepEqual(visibleSteps(a).map(s=>s.stage), [0,0,0,6,7,7])
  a = updateAnswers(a, 'quickBrief', 'My poster details')
  assert.deepEqual(updateAnswers(a,'start',custom), {start:custom,name:'Client'})
})

test('dependent dimensions, platform details, sponsor and contact answers are pruned', () => {
  const pairs = [
    [{format:'Custom dimensions',width:'10',height:'12',unit:'Pixels'},'format','A4'],
    [{platforms:['Other'],otherPlatform:'Flyer'},'platforms',['Instagram']],
    [{elements:['Sponsors'],sponsorCount:'2',sponsorFilesAvailable:'Yes'},'elements',['Main subject']],
    [{preferred:'Instagram',instagram:'someone'},'preferred','Email'],
    [{materials:['Logos'],start:custom,assetDrive:'https://drive.google.com/drive/folders/example'},"materials",["I don't have assets yet."]],
  ]
  for (const [input, id, value] of pairs) {
    const expected = { [id]:value }
    if (input.start) expected.start=input.start
    assert.deepEqual(updateAnswers(input,id,value), expected)
  }
})

test('exclusive decisions work in both directions', () => {
  const { exclusive } = steps.flatMap(step => step.fields).find(field => field.id === 'style')
  assert.equal(exclusive, 'None of the above')
  assert.deepEqual(toggleChoice(['Editorial'],exclusive,exclusive),[exclusive])
  assert.deepEqual(toggleChoice([exclusive],'Cinematic',exclusive),['Cinematic'])
  assert.deepEqual(toggleChoice(['Cinematic'],'Cinematic',exclusive),[])
})

test('battle matchups and prices keep their order and formatting in the brief', () => {
  const answers = { commission: 'Battle Rap Poster', category: 'Battle Rap Poster', start: custom,
    battleDate: '2027-02-12', battleMatchups: 'Maxy Presko vs. Si7ick, Keyaru vs. Threb\n',
    battleTickets: '250 presale, P350 walk-in, ₱1,200.50 VIP' }
  const rows = briefSections(answers).flatMap(section => section.rows)
  assert.equal(rows.find(row => row.id === 'battleMatchups').value, 'Maxy Presko vs. Si7ick\nKeyaru vs. Threb')
  assert.equal(rows.find(row => row.id === 'battleDate').value, '2027-02-12')
  assert.equal(rows.find(row => row.id === 'battleTickets').value, '₱250 presale, ₱350 walk-in, ₱1,200.50 VIP')
  assert.ok(validate(steps.flatMap(step => step.fields).find(field => field.id === 'battleMatchups'), ',\n'))
})

test('Tournament is included only for flagged matchups in their original order', () => {
  const answers = { commission: 'Battle Rap Poster', category: 'Battle Rap Poster', start: custom }
  const value = {
    matchups: [{ name: 'Loonie vs. Mhot', tournament: false }, { name: 'Keyaru vs. Threb', tournament: true }],
    draft: 'Another battle',
  }
  const next = updateAnswers(answers, 'battleMatchups', value)
  const row = briefSections(next).flatMap(section => section.rows).find(row => row.id === 'battleMatchups')
  assert.equal(row.value, 'Loonie vs. Mhot\nKeyaru vs. Threb (Tournament)\nAnother battle')
  const field = steps.flatMap(step => step.fields).find(field => field.id === 'battleMatchups')
  assert.equal(validate(field, value), '')
  assert.ok(validate(field, { matchups: [], draft: '' }))
})

test('one shared tournament name is required when any matchup is flagged', () => {
  const base = { commission: 'Battle Rap Poster', category: 'Battle Rap Poster', start: custom }
  const matchups = [{ name: 'A vs. B', tournament: true }, { name: 'C vs. D', tournament: true }]
  const answers = { ...base, battleMatchups: { matchups, draft: '' }, battleTournamentName: 'Isa Buhay 2027' }
  const details = visibleSteps(answers).find(step => step.fields.some(field => field.id === 'battleMatchups'))
  const shown = visibleFields(details, answers)
  assert.deepEqual(shown.map(field => field.id), ['battleLeague', 'battleMatchups', 'battleTournamentName', 'battleTitle'])
  assert.ok(validate(shown[2], ''))
  assert.equal(briefSections(answers).flatMap(section => section.rows).find(row => row.id === 'battleTournamentName').value, 'Isa Buhay 2027')
  const oneOn = updateAnswers(answers, 'battleMatchups', { matchups: [{ ...matchups[0], tournament: false }, matchups[1]], draft: '' })
  assert.equal(oneOn.battleTournamentName, 'Isa Buhay 2027')
  const allOff = updateAnswers(answers, 'battleMatchups', { matchups: matchups.map(matchup => ({ ...matchup, tournament: false })), draft: '' })
  assert.equal(allOff.battleTournamentName, undefined)
  assert.ok(!visibleFields(details, allOff).some(field => field.id === 'battleTournamentName'))
})

test('custom theme is required only when none of the styles fits', () => {
  const step = steps.find(step => step.fields[0]?.id === 'style')
  const styles = step.fields[0].options
  assert.equal(styles[0], 'FlipTop Style')
  assert.ok(!styles.includes('Luxury / Premium'))
  assert.ok(!steps.flatMap(step => step.fields).some(field => field.id === 'specific'))
  const answers = { style: ['None of the above'], customStyle: 'My own theme' }
  const theme = visibleFields(step, answers).find(field => field.id === 'customStyle')
  assert.ok(validate(theme, ''))
  assert.equal(validate(theme, answers.customStyle), '')
  assert.deepEqual(updateAnswers(answers, 'style', ['FlipTop Style']), { style: ['FlipTop Style'] })
})

test('commission selection puts battle rap first and routes other work away from poster questions', async () => {
  assert.equal(steps[0].fields[0].options[0], 'Battle Rap Poster')
  let answers = updateAnswers({ start: custom }, 'commission', 'Battle Rap Poster')
  assert.equal(answers.category, 'Battle Rap Poster')
  assert.ok(visibleSteps(answers).some(step => step.fields.some(f => f.id === 'battleVenue') && step.fields.some(f => f.id === 'battleGates')))
  assert.ok(!visibleSteps(answers).some(step => step.fields.some(field => field.id === 'category')))
  answers = updateAnswers(answers, 'battleLeague', 'Sample League')
  for (const commission of ['Brand Identity', 'Illustrations', 'Social Media Design', 'Publication Design', 'Other Commission']) {
    const next = updateAnswers(answers, 'commission', commission)
    const flow = visibleSteps(next)
    assert.ok(flow.some(step => step.title === commission + ' details'))
    assert.ok(!flow.some(step => step.stage === 1 || step.stage === 4))
    assert.doesNotMatch(await (await prepareLocalBrief(next)).text(), /Sample League/)
  }
  answers = updateAnswers(answers, 'commission', 'Other Poster Design')
  assert.ok(visibleSteps(answers).some(step => step.fields.some(field => field.id === 'category')))
})

test('related answers share a screen without exposing irrelevant follow-ups', () => {
  const answers = { commission: 'Battle Rap Poster', category: 'Battle Rap Poster', start: custom }
  const flow = visibleSteps(answers)
  assert.equal(flow.length, 13)
  assert.ok(!flow.some(step => step.stage === 4))
  const eventFields = flow.filter(step => step.stage === 2).flatMap(step => visibleFields(step, answers))
  assert.equal(eventFields.length, 10)
  assert.deepEqual(eventFields.slice(3, 7).map(field => field.id), ['battleVenue', 'battleDate', 'battleGates', 'battleStarts'])
  assert.deepEqual(eventFields.filter(field => !validate(field, '')).map(field => field.id), ['battleSponsors', 'battleNotes'])
  assert.deepEqual(updateAnswers({ ...answers, elements: ['Sponsors'], sponsorCount: '2' }, 'battleMatchups', 'Sample match'),
    { ...answers, battleMatchups: 'Sample match' })
  const format = flow.find(step => step.stage === 1)
  assert.ok(!visibleFields(format, answers).some(f => f.id === 'width'))
  assert.deepEqual(visibleFields(format, { ...answers, format: 'Custom dimensions' }).map(f => f.id), ['format', 'width', 'height', 'unit', 'platforms'])
  const otherPoster = { ...answers, commission: 'Other Poster Design', category: 'Event Poster' }
  const content = visibleSteps(otherPoster).find(step => step.fields.some(f => f.id === 'sponsorCount'))
  assert.deepEqual(visibleFields(content, { ...otherPoster, elements: ['Sponsors', 'Headlines'] }).map(f => f.id),
    ['content/Headlines', 'content/Sponsors', 'sponsorCount', 'sponsorFilesAvailable', 'instructions'])
  const contact = flow.find(step => step.fields.some(f => f.id === 'name'))
  const assets = flow.find(step => step.stage === 5)
  assert.deepEqual(visibleFields(assets, answers).map(f => f.id), ['materials', 'assetDrive', 'links'])
  assert.ok(visibleFields(assets, answers).every(f => !validate(f, '')))
  const available = visibleFields(assets, { ...answers, materials: ['Portrait photographs'] })
  const drive = available.find(f => f.id === 'assetDrive')
  assert.ok(validate(drive, ''))
  assert.ok(validate(drive, 'https://example.org/images'))
  assert.equal(validate(drive, 'https://drive.google.com/drive/folders/example'), '')
  assert.equal(validate(available.find(f => f.id === 'links'), ''), '')
  assert.ok(!visibleFields(assets, { ...answers, materials: ["I don't have assets yet."] }).some(f => f.id === 'assetDrive'))
  assert.ok(visibleFields(contact, { ...answers, preferred: 'Instagram' }).some(f => f.id === 'instagram'))
  assert.ok(!visibleFields(contact, { ...answers, preferred: 'Instagram' }).some(f => f.id === 'facebook'))
})

test('invalid dimensions, count, contact details, URLs and acknowledgment block progression', () => {
  const fields = steps.flatMap(s=>s.fields)
  for (const [id,bad,good] of [
    ['width','0','0.5'],['height','-3','12'],['sponsorCount','3.4','3'],['email','x','x@example.org'],
    ['links','ftp://example.org','https://example.org'],['facebook','example.org','https://example.org/user'],
    ['instagram','user name','@user'],['ack',false,true],['platforms',[],['Instagram']],
    ['quickDrive','https://example.org/file','https://drive.google.com/file/d/example/view'],
    ['assetDrive','https://drive.google.com.example.org/file','https://drive.google.com/drive/folders/example'],
    ['battleSponsors','https://example.org/file','https://drive.google.com/drive/folders/example'],
    ['battleDate','2027-02-29','2028-02-29'],
  ]) {
    const field = fields.find(f=>f.id===id)
    assert.ok(validate(field,bad),id)
    assert.equal(validate(field,good),'',id)
  }
})
