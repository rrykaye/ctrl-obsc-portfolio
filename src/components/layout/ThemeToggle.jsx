import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ light, onToggle }) {
  return (
    <button type="button" role="switch" aria-label="Light mode" aria-checked={light} onClick={onToggle}
      className="group/theme relative inline-grid h-10 w-[4.5rem] shrink-0 cursor-pointer grid-cols-2 items-center justify-items-center rounded-full border border-stroke-default bg-card text-copy-soft">
      <span aria-hidden="true" className="absolute inset-y-1 left-1 w-[calc(50%_-_0.25rem)] rounded-full bg-action group-aria-checked/theme:translate-x-full motion-safe:transition-transform motion-safe:duration-(--motion-normal)" />
      <Moon aria-hidden="true" className="relative size-4! text-[#ffffff] group-aria-checked/theme:text-copy-soft" />
      <Sun aria-hidden="true" className="relative size-4! group-aria-checked/theme:text-[#ffffff]" />
    </button>
  )
}
