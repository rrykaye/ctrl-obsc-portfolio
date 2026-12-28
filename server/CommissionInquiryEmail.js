import { createElement as h } from 'react'
import { Html } from '@react-email/html'
import { Preview } from '@react-email/preview'
import { Text } from '@react-email/text'

const text = { fontSize: 16, lineHeight: '24px', margin: 0, overflowWrap: 'anywhere', wordBreak: 'break-word' }
const labelColor = '#595260'
const answer = { color: '#202020', fontWeight: 600 }

export function BriefSection({ title, rows }) {
  return h('div', { style: { borderTop: '1px solid #e5dce9', padding: '20px 0 4px' } },
    h('h3', { style: { fontSize: 19, lineHeight: '26px', fontWeight: 700, textTransform: 'uppercase', color: '#202020', margin: '0 0 14px' } }, title),
    rows,
  )
}

export function BriefRow({ label, value }) {
  return h('div', { className: 'brief-column', style: {
    display: 'inline-block', verticalAlign: 'top', width: '100%', maxWidth: 440,
    boxSizing: 'border-box', padding: '0 20px 18px 0',
  } },
    h(Text, { style: { ...text, color: labelColor } }, label),
    h(Text, { style: { ...text, ...answer, marginTop: 3 } }, value),
  )
}

export default function CommissionInquiryEmail({ title, name, initials, email, emailAddress, summary, sections }) {
  return h(Html, { lang: 'en' },
    h('head', null, h('meta', { charSet: 'utf-8' }),
      h('style', null, '@media screen and (min-width: 680px) { .brief-column { width: 50% !important; max-width: 50% !important; } }'),
    ),
    h('body', { style: { margin: 0, backgroundColor: '#ffffff', color: '#202020', fontFamily: 'Segoe UI, system-ui, Arial, sans-serif' } },
      h(Preview, null, 'New message for ctrl.obsc'),
      h('div', { style: { backgroundColor: '#ffffff', maxWidth: 960, boxSizing: 'border-box', margin: '0 auto', textAlign: 'left',
        border: '0.5px solid #700c96', borderRadius: 12 } },
        h('div', { style: { borderTop: '10px solid #700c96', borderRadius: '11px 11px 0 0', padding: '18px 20px', textAlign: 'center' } },
          h('img', { src: 'cid:ctrlObscLogo', alt: 'ctrl.obsc', width: 96, height: 31,
            style: { display: 'block', width: '96px', height: '31px', margin: '0 auto', color: '#202020', fontWeight: 700 } }),
          h('h1', { style: { fontSize: 26, lineHeight: '32px', margin: '10px 0 0' } }, title),
        ),
        h('div', { style: { padding: '20px 16px 8px' } },
          h('table', { role: 'presentation', width: '100%', cellPadding: 0, cellSpacing: 0, style: { tableLayout: 'fixed' } },
            h('tbody', null, h('tr', null,
              h('td', { width: 54, valign: 'middle' },
                h('div', { 'aria-hidden': true, style: {
                  width: 44, height: 44, lineHeight: '44px', textAlign: 'center', borderRadius: 22,
                  border: '1px solid #700c96', color: '#700c96', fontSize: 16, fontWeight: 700,
                } }, initials),
              ),
              h('td', { valign: 'middle' },
                h(Text, { style: { ...text, color: labelColor } },
                  'Name: ',
                  h('span', { style: answer }, name),
                ),
                h(Text, { style: { ...text, color: labelColor, marginTop: 3 } },
                  'Email: ',
                  h('a', { href: `mailto:${emailAddress}`, style: { ...answer, textDecoration: 'underline' } }, email),
                ),
              ),
            )),
          ),
          h('div', { style: { borderTop: '1px solid #e5dce9', marginTop: 18, paddingTop: 18 } }, summary, sections),
        ),
      ),
    ),
  )
}
