import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { formatPrice, products } from '../data/products'
import CashMark from './CashMark'

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    setQuery('')
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return products
    return products.filter((product) =>
      [product.name, product.categoryLabel, product.colorway, product.tagline]
        .join(' ')
        .toLowerCase()
        .includes(term),
    )
  }, [query])

  return (
    <div
      className={`fixed inset-0 z-[80] transition-opacity duration-300 ${
        open ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!open}
    >
      <div onClick={onClose} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className={`relative mx-auto mt-0 w-full max-w-3xl rounded-b-[26px] border-b border-white/10 bg-[#08080b]/95 px-5 pt-5 pb-8 backdrop-blur-2xl transition-transform duration-400 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] sm:mt-24 sm:rounded-[26px] sm:border sm:px-7 sm:pt-6 sm:pb-7 ${
          open ? 'translate-y-0' : '-translate-y-6'
        }`}
      >
        <div className="flex items-center justify-between">
          <p className="label text-silver-dim">Search CASH Clothing</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="-mr-1 grid h-9 w-9 place-items-center rounded-full bg-white/[0.05] text-white/60 hover:bg-white/10 hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] px-5 transition-colors focus-within:border-white/35">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 text-white/40">
            <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.3" />
            <path d="m10.6 10.6 3.2 3.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Camo tee, olive, navy, red…"
            className="w-full bg-transparent py-4 font-display text-lg font-bold tracking-tight text-white outline-none placeholder:font-sans placeholder:text-sm placeholder:font-normal placeholder:tracking-normal placeholder:text-white/25 sm:text-xl"
          />
        </div>

        <ul className="mt-4 max-h-[52vh] space-y-1 overflow-y-auto">
          {results.length === 0 && (
            <li className="py-8 text-sm text-silver">No pieces match that. Try “camo” or “tee”.</li>
          )}
          {results.map((product) => (
            <li key={product.slug}>
              <Link
                to={`/product/${product.slug}`}
                onClick={onClose}
                className="group flex items-center gap-4 rounded-[16px] px-2.5 py-2.5 transition-colors hover:bg-white/[0.05]"
              >
                <span
                  className={`grid h-16 w-14 shrink-0 place-items-center overflow-hidden rounded-[12px] ${
                    product.frame === 'dark' ? 'frame-dark' : 'frame-light'
                  }`}
                >
                  {product.frontImage ? (
                    <img src={product.frontImage} alt="" className="h-full w-full object-contain p-1" />
                  ) : (
                    <CashMark size={22} decorative />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[13px] font-bold tracking-[0.08em] text-white/90 uppercase group-hover:text-white">
                    {product.name}
                  </span>
                  <span className="mt-1 block text-xs text-silver-dim">
                    {product.categoryLabel}
                    {product.status === 'soon' ? ' · Coming soon' : ' · Pre-order'}
                  </span>
                </span>
                <span className="text-sm text-silver tabular-nums">
                  {product.status === 'soon' ? 'Locked' : formatPrice(product.price)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
