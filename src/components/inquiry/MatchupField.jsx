import { useRef } from 'react'
import { CloseIcon } from '@solar-icons/react/linear/close'
import { splitMatchups } from '../../data/posterInquiry'
import { Input } from '../ui'

export default function MatchupField({ value, onValueChange, onBlur, required, ...props }) {
  const input = useRef(null)
  const entries = value.split(/[,\r\n]+/)
  const draft = entries.pop()
  const matchups = entries.map(entry => entry.trim()).filter(Boolean)
  const save = (tags, text = '') => onValueChange([...tags, text].join('\n'))
  const add = text => save([...matchups, ...splitMatchups(text)])

  return <div className="grid gap-2 rounded-obsc-lg border border-stroke-default bg-(--inquiry-field-surface) p-2.5">
    {matchups.length > 0 && <ol aria-label="Featured battles in priority order" className="grid gap-1.5">
      {matchups.map((matchup, index) => <li key={index} className="flex min-w-0 items-center gap-2">
        <span className="flex w-fit max-w-full items-center gap-1 rounded-full border border-brand-primary bg-action/15 pl-3 text-body-small">
          <span className="min-w-0 wrap-anywhere">{matchup}</span>
          <button type="button" aria-label={'Remove ' + matchup}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-action-focus hover:bg-action/20"
            onClick={() => {
              save(matchups.filter((_, position) => position !== index), draft)
              input.current?.focus()
            }}>
            <CloseIcon size={16} aria-hidden="true" />
          </button>
        </span>
      </li>)}
    </ol>}
    <div className="flex min-w-0 items-center gap-2">
      <Input {...props} ref={input} name="battleMatchups" value={draft} aria-required={required || undefined}
        autoComplete="off" className="min-w-0 grow rounded-full bg-(--inquiry-field-surface) text-body-default"
        onChange={event => save(matchups, event.target.value)}
        onBlur={event => { if (draft.trim()) add(draft); onBlur?.(event) }}
        onKeyDown={event => {
          if (event.nativeEvent.isComposing || !['Enter', ','].includes(event.key)) return
          event.preventDefault()
          add(draft)
        }}
        onPaste={event => {
          const text = event.clipboardData.getData('text')
          if (!/[,\r\n]/.test(text)) return
          event.preventDefault()
          const { selectionStart, selectionEnd } = event.currentTarget
          add(draft.slice(0, selectionStart) + text + draft.slice(selectionEnd))
        }} />
      <button type="button" className="min-h-11 shrink-0 cursor-pointer rounded-full px-3 text-body-small text-action-focus hover:bg-action/20 disabled:opacity-50"
        disabled={!draft.trim()} onMouseDown={event => event.preventDefault()} onClick={() => { add(draft); input.current?.focus() }}>
        Add
      </button>
    </div>
  </div>
}
