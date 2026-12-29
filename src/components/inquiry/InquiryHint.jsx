import { InfoCircleIcon } from '@solar-icons/react/bold/info-circle'

export default function InquiryHint({ children, className = '', id }) {
  return (
    <span id={id} className={'flex items-start gap-2 text-body-small text-[#909090] ' + className}>
      <InfoCircleIcon aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-info-text" />
      <span>{children}</span>
    </span>
  )
}
