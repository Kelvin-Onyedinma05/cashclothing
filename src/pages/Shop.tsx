import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { products } from '../data/products'

type Filter = 'all' | 'tees' | 'vault'
type Sort = 'featured' | 'price-asc' | 'price-desc'

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'tees', label: 'Tees' },
  { id: 'vault', label: '444 Vault' },
]

const SORTS: { id: Sort; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
]

export default function Shop() {
  const [filter, setFilter] = useState<Filter>('all')
  const [sort, setSort] = useState<Sort>('featured')

  const list = useMemo(() => {
    const filtered = filter === 'all' ? products : products.filter((p) => p.category === filter)
    if (sort === 'price-asc') return [...filtered].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...filtered].sort((a, b) => b.price - a.price)
    return filtered
  }, [filter, sort])

  return (
    <div className="pt-[84px] lg:pt-[100px]">
      <header>
        <div className="mx-auto max-w-[1600px] px-5 pt-6 pb-8 sm:px-6 sm:pt-10 lg:px-10 lg:pb-10">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-white/30" />
            <p className="label text-silver-dim">Drop 01 · #444</p>
          </div>
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h1 className="display text-[clamp(2.4rem,7vw,4.5rem)] text-white">Shop all</h1>
            <p className="max-w-xs text-sm leading-relaxed text-silver">
Camo and washed tees, open for pre-order. Creative ideas put on clothing.
            </p>
          </div>
        </div>
      </header>

      <div className="sticky top-[74px] z-30 lg:top-[86px]">
        <div className="mx-auto max-w-[1600px] px-3 sm:px-4 lg:px-4">
          <div className="glass flex items-center justify-between gap-2 rounded-[20px] py-2 pr-2 pl-2.5 sm:rounded-full">
            <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto no-scrollbar">
              {FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={filter === item.id}
                  className={`label shrink-0 rounded-full px-4 py-2.5 transition-colors ${
                    filter === item.id ? 'bg-white text-obsidian' : 'text-white/50 hover:bg-white/[0.07] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span className="label hidden text-silver-dim sm:inline">
                {String(list.length).padStart(2, '0')} pieces
              </span>
              <div className="relative">
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value as Sort)}
                  aria-label="Sort products"
                  className="label appearance-none rounded-full border border-white/12 bg-white/[0.04] py-2.5 pr-9 pl-4 text-white/80 outline-none transition-colors hover:border-white/25"
                >
                  {SORTS.map((option) => (
                    <option key={option.id} value={option.id} className="bg-char text-white">
                      {option.label}
                    </option>
                  ))}
                </select>
                <svg
                  width="10"
                  height="6"
                  viewBox="0 0 10 6"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-white/50"
                >
                  <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-[1600px] px-5 pt-8 pb-12 sm:px-6 sm:pt-10 lg:px-10 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 md:grid-cols-3 lg:gap-x-6 lg:gap-y-14">
          {list.map((product, index) => (
            <Reveal key={product.slug} delay={index * 50}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        {list.length === 0 && <p className="py-20 text-center text-sm text-silver">Nothing here yet.</p>}
      </section>

      <section className="px-3 pb-14 sm:px-4 lg:pb-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="surface relative overflow-hidden px-6 py-10 sm:px-10 sm:py-12">
            <div className="absolute -top-24 -right-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.07),transparent_65%)]" />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="label text-silver-dim">Still deciding</p>
                <h2 className="display mt-3 text-2xl text-white sm:text-3xl">See the pieces worn.</h2>
              </div>
              <Link to="/lookbook" className="btn btn-light self-start sm:self-auto">
                Open the lookbook
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
