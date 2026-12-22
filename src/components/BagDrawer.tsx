import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useBag } from '../lib/bag'
import { formatPrice, getProduct } from '../data/products'
import CashMark from './CashMark'

export default function BagDrawer() {
  const { items, isOpen, close, setQty, remove, subtotal, count } = useBag()

  useEffect(() => {
    if (!isOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, close])

  return (
    <div className={`fixed inset-0 z-[70] ${isOpen ? '' : 'pointer-events-none'}`} aria-hidden={!isOpen}>
      <div
        onClick={close}
        className={`absolute inset-0 bg-black/70 backdrop-blur-[3px] transition-opacity duration-400 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={`absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col border-l border-white/10 bg-[#08080b] transition-transform duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] sm:rounded-l-[26px] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4">
          <div>
            <p className="label text-white">Your bag</p>
            <p className="mt-1.5 text-xs text-silver-dim">
              {count} {count === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close bag"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.05] text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="display text-2xl text-white/90">Nothing in the bag</p>
            <p className="mt-3 max-w-[24ch] text-sm leading-relaxed text-silver">
              Drop 01 is open for pre-order. Three camo tees, sizes S–XL.
            </p>
            <Link to="/shop" onClick={close} className="btn btn-light mt-8">
              Shop Drop 01
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4">
              <ul className="space-y-2.5">
                {items.map((item) => {
                  const product = getProduct(item.slug)
                  if (!product) return null
                  return (
                    <li key={item.key} className="flex gap-3.5 rounded-[18px] border border-white/[0.06] bg-white/[0.025] p-2.5">
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={close}
                        className={`relative h-28 w-24 shrink-0 overflow-hidden rounded-[13px] ${
                          product.frame === 'dark' ? 'frame-dark' : 'frame-light'
                        }`}
                      >
                        {product.frontImage ? (
                          <img
                            src={product.frontImage}
                            alt={product.frontImageAlt}
                            className="h-full w-full object-contain p-2"
                          />
                        ) : (
                          <span className="grid h-full w-full place-items-center bg-char">
                            <CashMark size={30} decorative />
                          </span>
                        )}
                      </Link>

                      <div className="min-w-0 flex-1 py-0.5 pr-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              to={`/product/${product.slug}`}
                              onClick={close}
                              className="font-display text-[12px] font-bold tracking-[0.08em] text-white uppercase"
                            >
                              {product.name}
                            </Link>
                            <p className="mt-1 text-[11px] text-silver-dim">
                              Size {item.size} · {product.colorway}
                            </p>
                          </div>
                          <p className="shrink-0 text-[13px] text-white tabular-nums">
                            {formatPrice(product.price * item.qty)}
                          </p>
                        </div>

                        <div className="mt-3.5 flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-white/12 bg-white/[0.03]">
                            <button
                              type="button"
                              onClick={() => setQty(item.key, item.qty - 1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="grid h-7 w-8 place-items-center rounded-full text-white/60 transition-colors hover:text-white"
                            >
                              −
                            </button>
                            <span className="w-5 text-center text-[11px] text-white tabular-nums">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => setQty(item.key, item.qty + 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="grid h-7 w-8 place-items-center rounded-full text-white/60 transition-colors hover:text-white"
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(item.key)}
                            className="label text-silver-dim transition-colors hover:text-white"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="px-5 pt-5 pb-6">
              <div className="surface-flat px-4 py-4">
                <div className="flex items-center justify-between">
                  <span className="label text-silver">Subtotal</span>
                  <span className="font-display text-lg font-bold text-white tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-silver-dim">
                  Drop 01 camo tees are pre-order items. This is a preview storefront — no payment is
                  taken.
                </p>
              </div>
              <Link to="/checkout" onClick={close} className="btn btn-light mt-4 w-full">
                Checkout
              </Link>
              <button
                type="button"
                onClick={close}
                className="label mt-2 w-full py-2.5 text-silver-dim transition-colors hover:text-white"
              >
                Continue shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
