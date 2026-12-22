import { useState } from 'react'
import type { ReactNode } from 'react'

type AccordionProps = {
  title: string
  children: ReactNode
  defaultOpen?: boolean
}

export default function Accordion({ title, children, defaultOpen = false }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div
      className={`rounded-[18px] border px-5 transition-colors duration-300 ${
        open ? 'border-white/12 bg-white/[0.045]' : 'border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.035]'
      }`}
    >
      <h3>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-4 py-5 text-left"
        >
          <span className="label text-white/85">{title}</span>
          <span
            className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-colors ${
              open ? 'border-white/25 bg-white/10 text-white/80' : 'border-white/12 text-white/55'
            }`}
          >
            <span className="relative h-4 w-4">
              <span className="absolute top-1/2 left-0 h-px w-3.5 -translate-y-1/2 bg-current" />
              <span
                className={`absolute top-0 left-1/2 h-3.5 w-px -translate-x-1/2 bg-current transition-transform duration-300 ${
                  open ? 'scale-y-0' : 'scale-y-100'
                }`}
              />
            </span>
          </span>
        </button>
      </h3>
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-400 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-6 text-sm leading-relaxed text-silver">{children}</div>
        </div>
      </div>
    </div>
  )
}
