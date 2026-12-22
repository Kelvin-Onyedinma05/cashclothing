import { Link } from 'react-router-dom'
import type { Product } from '../data/products'
import { formatPrice } from '../data/products'
import ProductMedia from './ProductMedia'

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const isSoon = product.status === 'soon'

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group block"
      aria-label={isSoon ? `${product.name} — coming soon` : `${product.name} — ${formatPrice(product.price)}`}
    >
      <div className="relative transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
        <ProductMedia product={product} priority={priority} />

        <div className="pointer-events-none absolute inset-x-3.5 top-3.5 flex items-start justify-between gap-2">
          <span className={`label text-[9px] ${product.frame === 'dark' ? 'text-white/35' : 'text-black/35'}`}>
            {product.index}
          </span>
          {isSoon ? (
            <span className="label rounded-full border border-white/12 bg-black/55 px-2.5 py-1 text-[8px] whitespace-nowrap text-white/80 backdrop-blur-md">
              Coming soon
            </span>
          ) : (
            <span className="label rounded-full border border-black/[0.06] bg-white/65 px-2.5 py-1 text-[8px] whitespace-nowrap text-black/55 backdrop-blur-md">
              Pre-order
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 px-0.5">
        <h3 className="font-display text-[12px] font-bold uppercase tracking-[0.07em] text-white/90 transition-colors group-hover:text-white sm:text-[13px]">
          {product.name}
        </h3>
        <div className="mt-1.5 flex items-baseline justify-between gap-2">
          <p className="min-w-0 truncate text-[11px] text-silver-dim">{product.colorway}</p>
          <p className="shrink-0 font-display text-[12px] font-bold tabular-nums text-white/80 transition-colors group-hover:text-white sm:text-[13px]">
            {isSoon ? 'Coming soon' : formatPrice(product.price)}
          </p>
        </div>
      </div>
    </Link>
  )
}
