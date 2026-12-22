import { useState } from 'react'
import type { Product } from '../data/products'
import AssetImage from './AssetImage'
import CashMark from './CashMark'

type ProductMediaProps = {
  product: Product
  ratio?: string
  padding?: string
  priority?: boolean
  className?: string
}

export default function ProductMedia({
  product,
  ratio = 'aspect-[4/5]',
  padding = 'p-5 sm:p-7',
  priority = false,
  className = '',
}: ProductMediaProps) {
  const [view, setView] = useState<'front' | 'back'>('front')
  const hasBack = Boolean(product.backImage?.trim())
  const activeView = hasBack ? view : 'front'
  const src = activeView === 'back' ? product.backImage : product.frontImage
  const isDarkFrame = product.frame === 'dark'
  const imageFit = isDarkFrame ? 'object-cover' : 'object-contain'
  const imagePadding = isDarkFrame ? '' : padding

  return (
    <div
      className={`relative overflow-hidden rounded-[20px] transition-shadow duration-500 sm:rounded-[26px] ${
        isDarkFrame ? 'frame-dark' : 'frame-light'
      } ${ratio} ${className}`}
    >
      {product.status === 'soon' ? (
        <div className="relative grid h-full w-full place-items-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,rgba(255,255,255,0.1),transparent_62%)]" />
          <div className="absolute inset-3 rounded-[16px] border border-white/[0.07] sm:inset-4 sm:rounded-[20px]" />
          <div className="relative flex flex-col items-center gap-5">
            <CashMark size={88} decorative />
            <p className="label text-center text-white/45">Next drop coming soon</p>
          </div>
          <span className="absolute inset-x-5 bottom-5 flex items-center justify-between">
            <span className="label text-[9px] text-white/35">Locked</span>
            <span className="label text-[9px] text-white/35">CASH—{product.index}</span>
          </span>
        </div>
      ) : !src ? (
        <div className={`grid h-full w-full place-items-center bg-[#0b0b0e] ${padding}`}>
          <span className="label text-center text-[9px] text-white/35">Image pending upload</span>
        </div>
      ) : (
        <div className={`relative h-full w-full ${imagePadding}`}>
          <AssetImage
            key={activeView}
            src={src}
            alt={activeView === 'back' ? product.backImageAlt : product.frontImageAlt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className={`h-full w-full ${imageFit} transition-transform duration-[900ms] ease-out group-hover:scale-[1.035]`}
          />
        </div>
      )}

      {hasBack && (
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-0.5 rounded-full border border-black/[0.06] bg-white/80 p-0.5 shadow-[0_4px_18px_rgba(0,0,0,0.16)] backdrop-blur-md">
          {(['front', 'back'] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={(event) => {
                event.preventDefault()
                event.stopPropagation()
                setView(option)
              }}
              aria-pressed={activeView === option}
              className={`label rounded-full px-3 py-1.5 text-[9px] transition-colors ${
                activeView === option ? 'bg-[#060608] text-white' : 'text-black/50 hover:text-black'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
