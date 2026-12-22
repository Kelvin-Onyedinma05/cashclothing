import { useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import Accordion from '../components/Accordion'
import AssetImage from '../components/AssetImage'
import CashMark from '../components/CashMark'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import SizeGuideModal from '../components/SizeGuideModal'
import { formatPrice, getProduct, products } from '../data/products'
import type { Size } from '../data/products'
import { useBag } from '../lib/bag'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)
  const { add } = useBag()

  const [size, setSize] = useState<Size | null>(null)
  const [view, setView] = useState<'front' | 'back'>('front')
  const [guideOpen, setGuideOpen] = useState(false)
  const [error, setError] = useState(false)
  const [email, setEmail] = useState('')
  const [notified, setNotified] = useState(false)
  const [zoom, setZoom] = useState(false)
  const [origin, setOrigin] = useState({ x: 50, y: 50 })

  if (!product) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 text-center">
        <p className="label text-silver-dim">404</p>
        <h1 className="display mt-4 text-3xl text-white">Piece not found</h1>
        <p className="mt-3 max-w-sm text-sm text-silver">
That piece is not on the rail. Drop 01 has camo and washed tees.
        </p>
        <Link to="/shop" className="btn btn-light mt-8">
          Back to shop
        </Link>
      </div>
    )
  }

  const isSoon = product.status === 'soon'
  const hasBack = Boolean(product.backImage?.trim())
  const activeView = hasBack ? view : 'front'
  const activeImage = activeView === 'back' ? product.backImage : product.frontImage
  const pairings = product.pairing
    .map((pairSlug) => getProduct(pairSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

  const extraPair = products.find(
    (item) => item.slug !== product.slug && !product.pairing.includes(item.slug) && item.status === 'live',
  )
  const fitList = [...pairings, ...(extraPair && pairings.length < 3 ? [extraPair] : [])].slice(0, 3)

  const handleAdd = () => {
    if (isSoon) return
    if (!size) {
      setError(true)
      return
    }
    add(product.slug, size)
  }

  const canHover = () =>
    typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

  const trackOrigin = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!canHover()) return
    const rect = event.currentTarget.getBoundingClientRect()
    setOrigin({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <div className="pt-[84px] pb-24 lg:pt-[100px] lg:pb-0">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-10">
        <nav aria-label="Breadcrumb" className="label flex flex-wrap items-center gap-2 py-4 text-silver-dim">
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <span className="text-white/20">/</span>
          <Link to="/shop" className="transition-colors hover:text-white">
            {product.categoryLabel}
          </Link>
          <span className="text-white/20">/</span>
          <span className="text-white/60">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto grid max-w-[1600px] gap-9 px-5 pb-14 sm:px-6 lg:grid-cols-[1.12fr_1fr] lg:gap-14 lg:px-10 lg:pb-20">
        {/* ------------------------------------------------------- gallery */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div
            className={`relative overflow-hidden rounded-[26px] sm:rounded-[32px] ${
              isSoon || product.frame === 'dark' ? 'frame-dark' : 'frame-light'
            } aspect-[4/5]`}
          >
            {isSoon || !activeImage ? (
              <div className="relative grid h-full w-full place-items-center">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.11),transparent_62%)]" />
                <div className="absolute inset-4 rounded-[20px] border border-white/[0.07] sm:inset-5" />
                <div className="relative flex flex-col items-center gap-6">
                  <CashMark size={112} decorative />
                  <p className="label text-center text-white/40">Next drop coming soon</p>
                </div>
                <div className="absolute inset-x-6 bottom-6 flex items-center justify-between">
                  <span className="label text-[9px] text-white/30">CASH—{product.index}</span>
                  <span className="label text-[9px] text-white/30">Locked</span>
                </div>
              </div>
            ) : (
              <div
                onPointerMove={trackOrigin}
                onPointerEnter={() => canHover() && setZoom(true)}
                onPointerLeave={() => canHover() && setZoom(false)}
                onClick={() => {
                  if (!canHover()) setZoom((value) => !value)
                }}
                className={`group relative h-full w-full touch-pan-y overflow-hidden p-5 sm:p-8 lg:p-10 ${
                  zoom ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
              >
                <AssetImage
                  key={`${activeView}-${product.slug}`}
                  src={activeImage}
                  alt={activeView === 'back' ? product.backImageAlt : product.frontImageAlt}
                  className="h-full w-full object-contain transition-transform duration-300 ease-out"
                  placeholderClassName="rounded-[20px]"
                  style={{
                    transform: zoom ? 'scale(1.9)' : 'scale(1)',
                    transformOrigin: `${origin.x}% ${origin.y}%`,
                  }}
                />
              </div>
            )}

            {hasBack && (
              <div className="absolute top-4 left-4 flex items-center gap-0.5 rounded-full border border-black/[0.06] bg-white/80 p-0.5 shadow-[0_6px_20px_rgba(0,0,0,0.18)] backdrop-blur-md">
                {(['front', 'back'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setView(option)
                      setZoom(false)
                    }}
                    aria-pressed={activeView === option}
                    className={`label rounded-full px-3.5 py-2 text-[9px] transition-colors ${
                      activeView === option ? 'bg-[#060608] text-white' : 'text-black/50 hover:text-black'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            {!isSoon && activeImage && (
              <span
                className={`label pointer-events-none absolute right-4 bottom-4 hidden rounded-full px-3 py-1.5 text-[8px] backdrop-blur-md sm:block ${
                  product.frame === 'dark'
                    ? 'bg-black/30 text-white/45'
                    : 'bg-white/50 text-black/40'
                }`}
              >
                {zoom ? 'Release to exit' : 'Hover to zoom'}
              </span>
            )}
          </div>

          {!isSoon && (
            <div className="mt-3 flex items-center gap-2.5">
              {(['front', 'back'] as const).map((option) => {
                const thumb = option === 'front' ? product.frontImage : product.backImage
                if (!thumb) return null
                if (option === 'back' && !hasBack) return null
                const active = activeView === option
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setView(option)
                      setZoom(false)
                    }}
                    aria-label={`View ${option}`}
                    aria-pressed={active}
                    className={`relative h-20 w-16 overflow-hidden rounded-[16px] border p-1.5 transition-all sm:h-24 sm:w-20 ${
                      product.frame === 'dark' ? 'frame-dark' : 'frame-light'
                    } ${active ? 'border-white/60' : 'border-white/10 opacity-70 hover:opacity-100'}`}
                  >
                    <img src={thumb} alt="" className="h-full w-full object-contain" />
                  </button>
                )
              })}
              <div className="ml-auto hidden text-right sm:block">
                <p className="label text-[8px] text-silver-dim">Studio view</p>
                <p className="label mt-1.5 text-[8px] text-silver-dim">
                  {product.colorway} / {hasBack ? '2 angles' : '1 angle'}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* -------------------------------------------------------- details */}
        <div className="lg:pt-1">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rotate-45 bg-white/50" />
            <p className="label text-silver">{isSoon ? '444 Vault' : 'Drop 01 — pre-order'}</p>
          </div>

          <h1 className="display mt-4 text-[clamp(2rem,5vw,3rem)] text-white">{product.name}</h1>

          <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            {!isSoon && (
              <p className="font-display text-xl font-bold tabular-nums text-white">{formatPrice(product.price)}</p>
            )}
            <p className="text-xs text-silver-dim">{product.colorway}</p>
            <p className="label text-[9px] text-silver-dim">{isSoon ? 'Coming soon' : 'USD'}</p>
          </div>

          <p className="mt-6 max-w-[52ch] text-sm leading-relaxed text-silver">{product.tagline}</p>

          {!isSoon ? (
            <>
              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <p className="label text-white/80">Size</p>
                  <button
                    type="button"
                    onClick={() => setGuideOpen(true)}
                    className="label rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-silver transition-colors hover:border-white/25 hover:text-white"
                  >
                    Size guide
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-4 gap-2">
                  {product.sizes.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setSize(option)
                        setError(false)
                      }}
                      aria-pressed={size === option}
                      className={`label h-12 rounded-full border transition-all ${
                        size === option
                          ? 'border-white bg-white text-obsidian shadow-[0_10px_26px_-14px_rgba(255,255,255,0.6)]'
                          : 'border-white/12 bg-white/[0.03] text-white/75 hover:border-white/35 hover:text-white'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                <div className="mt-2.5 flex items-center justify-between">
                  <p
                    className={`text-[11px] transition-opacity ${error ? 'text-white opacity-100' : 'opacity-0'}`}
                    role={error ? 'alert' : undefined}
                  >
                    Select a size to continue.
                  </p>
                  <p className="label text-[8px] text-silver-dim">
                    {error ? '' : 'Boxy tee fit'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="btn btn-light mt-4 hidden h-14 w-full lg:flex"
              >
                Add to bag
                <span className="tabular-nums opacity-70">— {formatPrice(product.price)}</span>
              </button>

              <p className="mt-4 text-[11px] leading-relaxed text-silver-dim">
                Pre-order — Drop 01. This is a clickable preview; no payment is taken and no order is
                shipped.
              </p>
            </>
          ) : (
            <div className="mt-8">
              <div className="surface rounded-[22px] p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <p className="label text-white/80">Notify me</p>
                  <span className="chip">444 Vault</span>
                </div>

                {notified ? (
                  <div className="mt-4">
                    <p className="text-sm text-white">You&apos;re on the list.</p>
                    <p className="mt-2 text-xs leading-relaxed text-silver">
                      We&apos;ll reach out when the next CASH Clothing drop opens. This is a preview —
                      nothing is sent to a server.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(event) => {
                      event.preventDefault()
                      if (!email.trim()) return
                      setNotified(true)
                    }}
                    className="mt-4 flex items-center gap-2"
                  >
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="Email address"
                      aria-label="Email address for drop notification"
                      className="field"
                    />
                    <button type="submit" className="btn btn-light btn-sm shrink-0">
                      Notify
                    </button>
                  </form>
                )}
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-silver-dim">
                The 444 Vault stays locked until the next drop. Join 444 VIP for first access.
              </p>
            </div>
          )}

          <div className="mt-10 space-y-2.5">
            <Accordion title="Garment specs & fabric" defaultOpen>
              <p className="text-silver">{product.fabric}</p>
              <dl className="mt-5 overflow-hidden rounded-[16px] border border-white/[0.07]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-start justify-between gap-6 border-b border-white/[0.06] px-4 py-3 last:border-b-0"
                  >
                    <dt className="text-[11px] tracking-wide text-silver-dim uppercase">{spec.label}</dt>
                    <dd className="max-w-[62%] text-right text-xs text-white/85">{spec.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-xs leading-relaxed text-silver-dim">
                <span className="text-white/70">Print.</span> {product.print}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-silver-dim">
                <span className="text-white/70">Fit.</span> {product.fit}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-silver-dim">
                <span className="text-white/70">Care.</span> {product.care}
              </p>
            </Accordion>

            <Accordion title="Pre-order info">
              <ul className="space-y-2.5 text-xs leading-relaxed text-silver">
                <li>Drop 01 camo tees are open for pre-order in sizes S, M, L and XL.</li>
                <li>This is a clickable preview — no payment is taken and no order is shipped.</li>
                <li>
                  Drop updates are posted on Instagram at{' '}
                  <a
                    href="https://www.instagram.com/cashclothing444/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline underline-offset-4"
                  >
                    @cashclothing444
                  </a>
                  .
                </li>
              </ul>
            </Accordion>

          </div>
        </div>
      </div>

      {/* ----------------------------------------------------- complete fit */}
      <section>
        <div className="mx-auto max-w-[1600px] px-5 py-12 sm:px-6 sm:py-16 lg:px-10">
          <Reveal className="flex items-end justify-between gap-6">
            <div>
              <p className="label text-silver-dim">Pairs with</p>
              <h2 className="display mt-3 text-[clamp(1.7rem,4vw,2.6rem)] text-white">Complete the fit</h2>
            </div>
            <Link to="/shop" className="btn btn-outline btn-sm hidden sm:inline-flex">
              Shop all
            </Link>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-3 lg:gap-x-6">
            {fitList.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- mobile sticky bar */}
      {!isSoon && (
        <div
          className="fixed inset-x-0 bottom-0 z-40 rounded-t-[24px] border-t border-white/10 bg-[#08080b]/92 shadow-[0_-24px_50px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl lg:hidden"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-[11px] font-bold tracking-[0.1em] text-white/85 uppercase">
                {product.name}
              </p>
              <p className="mt-0.5 text-[11px] tabular-nums text-silver">
                {formatPrice(product.price)} · {size ? `Size ${size}` : 'Select size'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleAdd}
              className="btn btn-light btn-sm h-12 shrink-0 px-6"
            >
              Add to bag
            </button>
          </div>
        </div>
      )}

      <SizeGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} kind="tees" />
    </div>
  )
}