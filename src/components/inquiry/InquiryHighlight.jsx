import { StarsIcon } from '@solar-icons/react/bold/stars'

export default function InquiryHighlight({ children }) {
  return <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-(--inquiry-highlight-border) bg-(--inquiry-highlight-surface) px-2 py-0.5 text-caption font-medium whitespace-nowrap text-(--color-highlight-gold)">
    <StarsIcon size={14} aria-hidden="true" />
    {children}
  </span>
}
