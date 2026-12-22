import { Link } from 'react-router-dom'
import AssetImage from '../components/AssetImage'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { products } from '../data/products'

export default function Home() {
  const dropProducts = products.filter((product) =>
    ['olive-camo-tee', 'navy-camo-tee', 'red-camo-tee', '444-vault'].includes(product.slug),
  )

  return (
    <div>
      {/* ---------------------------------------------------------------- hero */}
      <section>
        <div className="relative flex min-h-[75svh] flex-col justify-start overflow-hidden sm:min-h-[calc(100svh-1.75rem)]">
          <AssetImage
            src="/images/cash-hero.jpg"
            alt="Model in the olive camo CASH Clothing tee holding a camcorder beside a stack of CRT TVs in a white studio"
            className="absolute inset-0 h-full w-full object-cover object-center brightness-[0.8] contrast-[1.06] saturate-[0.92] sm:object-[68%_38%]"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060608] via-[#060608]/72 to-[#060608]/8" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#060608_0%,rgba(6,6,8,0.68)_30%,rgba(6,6,8,0.14)_58%,rgba(6,6,8,0)_82%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_60%,rgba(6,6,8,0.88),transparent_64%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-[#060608]/70" />
          <div className="absolute inset-0 grain" />

          <div className="relative mx-auto w-full max-w-[1600px] px-5 pt-[max(6rem,35svh)] pb-16 sm:px-8 sm:pt-[max(6rem,50svh)] sm:pb-20 lg:px-12 lg:pb-28">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-white/40" />
              <p className="label text-white/60">Pre-order now open · #444</p>
            </div>

            <h1 className="display mt-4 max-w-[18ch] text-[clamp(1.9rem,6vw,4.6rem)] text-white">
              Not wishing
              <br />
              for it.
            </h1>

            <p className="mt-3 max-w-sm font-display text-[10px] font-bold tracking-[0.22em] text-white/55 uppercase sm:text-[11px]">
              Creative ideas put on clothing.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
              <a href="#drop" className="btn btn-light group">
                Explore Drop 01
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </a>
              <a href="#lookbook" className="btn btn-outline">
                The Lookbook
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------- drop */}
      <section id="drop" className="relative scroll-mt-24 bg-obsidian">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_50%_-10%,rgba(255,255,255,0.045),transparent_65%)]" />
        <div className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <Reveal className="flex items-end justify-between gap-6">
            <div>
              <p className="label text-silver-dim">Drop 01 — 4 pieces</p>
              <h2 className="display mt-4 text-[clamp(2rem,5vw,3.4rem)] text-white">The Drop 01</h2>
            </div>
            <Link to="/shop" className="btn btn-outline btn-sm group hidden sm:inline-flex">
              Shop all
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 md:grid-cols-4 lg:mt-12 lg:gap-x-5">
            {dropProducts.map((product, index) => (
              <Reveal key={product.slug} delay={index * 60}>
                <ProductCard product={product} priority={index < 2} />
              </Reveal>
            ))}
          </div>

          <Link to="/shop" className="btn btn-outline mt-10 w-full sm:hidden">
            Shop all pieces
          </Link>
        </div>
      </section>

      {/* --------------------------------------------------------------- split */}
      <section id="lookbook" className="scroll-mt-24 bg-obsidian pb-16 sm:pb-20 lg:pb-24">
        <div className="mx-auto grid max-w-[1600px] gap-3 px-3 sm:gap-4 sm:px-4 lg:grid-cols-2 lg:px-4">
          <Reveal>
            <Link to="/shop" className="group relative block overflow-hidden rounded-[24px] sm:rounded-[28px]">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]">
                <AssetImage
                  src="/images/cash-editorial-camo.jpg"
                  alt="Model in the navy camo CASH Clothing tee seated beside stacked CRT TVs in a white studio"
                  className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute inset-0 grain opacity-60" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-7">
                  <div>
                    <span className="chip">03 pieces</span>
                    <h3 className="display mt-3 text-[clamp(1.5rem,3.4vw,2.4rem)] text-white">
                      The Camo Drop
                    </h3>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 bg-white/5 text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-obsidian">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={100}>
            <Link to="/lookbook" className="group relative block overflow-hidden rounded-[24px] sm:rounded-[28px]">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]">
                <AssetImage
                  src="/images/cash-editorial-lookbook.jpg"
                  alt="Washed blue CASH Clothing tee with red script reading Creativity And Street Heritage"
                  className="h-full w-full object-cover object-center transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute inset-0 grain opacity-60" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-7">
                  <div>
                    <span className="chip">444</span>
                    <h3 className="display mt-3 text-[clamp(1.5rem,3.4vw,2.4rem)] text-white">
                      Lookbook / 444
                    </h3>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 bg-white/5 text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-obsidian">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------- ticker */}
      <div className="overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-4">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
          {[0, 1].map((group) => (
            <div key={group} className="flex items-center gap-8" aria-hidden={group === 1}>
              {[
                'Creativity and Street Heritage',
                '#444',
                'Pre-order now open',
                '$55.80',
                'S–XL',
              ].map((word) => (
                <span key={word} className="flex items-center gap-8">
                  <span className="label text-white/35">{word}</span>
                  <span className="h-1 w-1 rotate-45 bg-white/25" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ------------------------------------------------------------- member */}
      <section className="relative overflow-hidden bg-obsidian">
        <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-28">
          <Reveal className="surface relative overflow-hidden px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            <div className="absolute -top-32 -right-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.07),transparent_65%)]" />
            <div className="absolute -top-20 -right-10 h-48 w-48 rounded-full border border-white/[0.06]" />
            <div className="absolute -right-4 top-6 h-24 w-24 rounded-full border border-white/[0.06]" />

            <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
              <div>
                <p className="label text-silver-dim">444 member access</p>
                <h2 className="display mt-4 max-w-[14ch] text-[clamp(2rem,5.4vw,3.6rem)] text-white">
                  Join 444
                </h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-silver">
                  Get first access to upcoming drops and re-orders before they hit DMs.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row lg:justify-end">
                <Link to="/vip" className="btn btn-light group">
                  Get early access
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                </Link>
                <Link to="/lookbook" className="btn btn-outline">
                  See the campaign
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
