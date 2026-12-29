import { useLayoutEffect, useRef, useState } from 'react'
import { CloseIcon } from '@solar-icons/react/linear/close'
import { StarsIcon } from '@solar-icons/react/bold/stars'
import { isMatchupAnswer, splitMatchups } from '../../data/posterInquiry'
import InquiryHighlight from './InquiryHighlight'
import InquiryTextControl from './InquiryTextControl'

const newMatchup = name => ({ name, tournament: false })

export default function MatchupField({ value, onValueChange, onBlur, required, ...props }) {
  const input = useRef(null)
  const [editing, setEditing] = useState(null)
  const { matchups, draft } = isMatchupAnswer(value) ? value : {
    matchups: splitMatchups(value || '').map(newMatchup), draft: '',
  }
  const editingIndex = editing?.index
  const text = editing?.text ?? draft
  const parts = splitMatchups(text)
  const canSave = editing ? parts.length === 1 : parts.length > 0
  const save = (matchups, draft = '') => onValueChange({ matchups, draft })

  useLayoutEffect(() => {
    if (editingIndex === undefined) return
    input.current?.focus()
    input.current?.select()
  }, [editingIndex])

  function saveText() {
    if (!canSave) return
    if (editing) {
      save(matchups.map((matchup, index) => index === editingIndex ? { ...matchup, name: parts[0] } : matchup), draft)
      setEditing(null)
    } else {
      save([...matchups, ...parts.map(newMatchup)])
    }
  }

  return <div className="grid min-w-0 gap-2" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) saveText()
  }}>
    {matchups.length > 0 && <div className="flex min-w-0 items-start justify-between gap-3">
      <ol aria-label="Featured battles in priority order" className="grid min-w-0 flex-1 grid-cols-1 gap-1.5">
        {matchups.map(({ name, tournament }, index) => <li key={index} className="flex min-w-0 max-w-full flex-wrap items-center gap-x-2 gap-y-1">
          <span className="flex w-fit min-w-0 max-w-full items-center gap-1 rounded-full border border-brand-primary bg-action/15 px-1 text-body-small">
            <button type="button" aria-label={'Edit ' + name} aria-pressed={editingIndex === index}
              className="inline-flex min-h-7! min-w-0 cursor-pointer items-center rounded-full pl-3 text-left select-none wrap-anywhere hover:text-action-focus aria-pressed:text-action-focus"
              onClick={() => {
                setEditing({ index, text: editingIndex === index ? text : name })
                input.current?.focus()
              }}>
                <span className="min-w-0">{name}</span>
            </button>
            <button type="button" aria-label={'Remove ' + name}
              className="grid size-7 min-h-7! shrink-0 cursor-pointer place-items-center rounded-full text-action-focus hover:bg-action/20"
              onClick={() => {
                save(matchups.filter((_, position) => position !== index), draft)
                if (editingIndex === index) setEditing(null)
                else if (editingIndex > index) setEditing({ ...editing, index: editingIndex - 1 })
                input.current?.focus()
              }}>
              <CloseIcon size={14} aria-hidden="true" />
            </button>
          </span>
          {index === 0 && <InquiryHighlight>Main event</InquiryHighlight>}
          <button type="button" role="switch" aria-label={'Tournament for ' + name} aria-checked={tournament}
            className="group/tournament relative inline-grid min-h-6! shrink-0 cursor-pointer grid-cols-[1.75rem_4.75rem] items-center rounded-full border border-stroke-default bg-surface-end p-px text-[11px] leading-4 font-medium text-(--color-interface-muted) hover:border-stroke-hover"
            onClick={() => save(matchups.map((matchup, position) => position === index ? { ...matchup, tournament: !tournament } : matchup), draft)}>
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-px left-px w-7 rounded-full bg-stroke-default group-aria-checked/tournament:w-[4.75rem] group-aria-checked/tournament:translate-x-7 group-aria-checked/tournament:bg-[#bdbdbd] motion-safe:transition-[translate,width,background-color] motion-safe:duration-(--motion-normal) motion-safe:ease-(--ease-entrance)" />
            <span aria-hidden="true" className="relative justify-self-center text-[#ffffff] group-aria-checked/tournament:text-(--color-interface-muted) motion-safe:transition-colors motion-safe:duration-(--motion-fast)">Off</span>
            <span aria-hidden="true" className="relative inline-flex items-center justify-center gap-0.5 group-aria-checked/tournament:text-[#141414] motion-safe:transition-colors motion-safe:duration-(--motion-fast)">
              <StarsIcon size={11} /> Tournament
            </span>
          </button>
        </li>)}
      </ol>
      <button type="button" className="inline-flex min-h-[30px]! shrink-0 cursor-pointer items-center justify-center rounded-full px-2 text-body-small text-error-text hover:bg-error-surface"
        onClick={() => { save([], draft); setEditing(null); input.current?.focus() }}>
        Clear all
      </button>
    </div>}
    <div className="flex min-w-0 items-center gap-2">
      <div className="min-w-0 flex-1">
        <InquiryTextControl {...props} controlRef={input} name="battleMatchups" kind="text" fieldLabel="Featured Battles"
          value={text} aria-required={required || undefined} autoComplete="off" onBlur={onBlur}
          onValueChange={next => {
            if (editing) setEditing({ ...editing, text: next })
            else save(matchups, next)
          }}
          onKeyDown={event => {
            if (event.nativeEvent.isComposing) return
            if (event.key === 'Enter' || (!editing && event.key === ',')) {
              event.preventDefault()
              saveText()
            } else if (editing && event.key === 'Escape') {
              event.preventDefault()
              setEditing(null)
            }
          }}
          onPaste={event => {
            const pasted = event.clipboardData.getData('text')
            if (editing || !/[,\r\n]/.test(pasted)) return
            event.preventDefault()
            const { selectionStart, selectionEnd } = event.currentTarget
            const names = splitMatchups(draft.slice(0, selectionStart) + pasted + draft.slice(selectionEnd))
            save([...matchups, ...names.map(newMatchup)])
          }} />
      </div>
      <button type="button" className={`min-h-target! shrink-0 cursor-pointer rounded-full px-3 text-body-small disabled:opacity-50 ${editing ? 'text-action-focus hover:bg-action/20' : 'text-success-text enabled:hover:bg-success-surface'}`}
        disabled={!canSave} onMouseDown={event => event.preventDefault()} onClick={() => { saveText(); input.current?.focus() }}>
        {editing ? 'Save' : 'Add'}
      </button>
    </div>
  </div>
}
