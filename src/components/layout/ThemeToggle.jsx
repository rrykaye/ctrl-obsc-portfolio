import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ light, onToggle }) {
  return (
    <button type="button" role="switch" aria-label="Light mode" aria-checked={light} onClick={onToggle}
      className="group/theme relative inline-grid h-10 w-[4.5rem] shrink-0 cursor-pointer grid-cols-2 place-items-center rounded-full border border-stroke-default bg-card p-[3px] text-copy-soft">
      <span aria-hidden="true" className="col-start-1 row-start-1 aspect-square w-full rounded-full bg-action group-aria-checked/theme:translate-x-full motion-safe:transition-transform motion-safe:duration-(--motion-normal)" />
      <Moon aria-hidden="true" className="relative col-start-1 row-start-1 size-4! text-[#ffffff] group-aria-checked/theme:text-copy-soft" />
      <Sun aria-hidden="true" className="relative col-start-2 row-start-1 size-4! group-aria-checked/theme:text-[#ffffff]" />
    </button>
  )
}
