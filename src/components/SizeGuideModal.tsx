import { useEffect } from 'react'
import { sizeGuide } from '../data/products'

type SizeGuideModalProps = {
  open: boolean
  onClose: () => void
  kind: 'tees'
}

export default function SizeGuideModal({ open, onClose, kind }: SizeGuideModalProps) {
  const guide = sizeGuide[kind]

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <div
      className={`fixed inset-0 z-[85] flex items-end justify-center sm:items-center sm:p-6 ${
        open ? '' : 'pointer-events-none'
      }`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Size guide"
        className={`relative w-full max-w-lg rounded-t-[26px] border border-white/10 bg-[#0b0b0f] p-6 transition-all duration-400 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] sm:rounded-[26px] sm:p-7 ${
          open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="label text-silver-dim">Size guide</p>
            <h2 className="display mt-2 text-2xl text-white">Camo Tees</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.05] text-white/60 hover:bg-white/10 hover:text-white"
          >
            <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-[16px] border border-white/[0.08]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-white/[0.05]">
                {guide.columns.map((column) => (
                  <th key={column} className="label px-3 py-3 text-[8.5px] font-medium text-silver">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {guide.rows.map((row) => (
                <tr key={row[0]} className="border-t border-white/[0.06]">
                  {row.map((cell, index) => (
                    <td
                      key={`${row[0]}-${index}`}
                      className={`px-3 py-3 text-xs tabular-nums ${
                        index === 0 ? 'font-display font-bold text-white' : 'text-silver'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-silver-dim">{guide.note}</p>
        <p className="mt-3 text-xs leading-relaxed text-silver-dim">
          Between sizes? Take the larger one — Drop 01 tees are cut boxy and meant to sit away from
          the body.
        </p>
      </div>
    </div>
  )
}
