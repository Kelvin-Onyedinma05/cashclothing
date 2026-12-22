import { Link } from 'react-router-dom'
import AssetImage from '../components/AssetImage'
import Reveal from '../components/Reveal'
import { getProduct } from '../data/products'

const looks = [
  {
    title: 'Look 01 — Camo Tee, Front Graphic',
    pieces: ['olive-camo-tee', 'navy-camo-tee'],
    copy: 'The hand-drawn “NOT WISHING FOR iT. I\'M WORKiN FOR iT.” graphic on the front of each boxy camo tee, with the CASH winged-C mark below.',
  },
  {
    title: 'Look 02 — The Red Rotation',
    pieces: ['red-camo-tee', 'olive-camo-tee'],
    copy: 'Three camo colourways — olive, navy and red — cut boxy and open for pre-order in sizes S–XL.',
  },
]

export default function Lookbook() {
  return (
    <div className="pt-[84px] lg:pt-[100px]">
      {/* ----------------------------------------------------------- header */}
      <header className="mx-auto max-w-[1600px] px-5 pt-6 pb-8 sm:px-6 sm:pt-10 lg:px-10 lg:pt-12 lg:pb-12">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-white/30" />
          <p className="label text-silver-dim">CASH Clothing · #444</p>
        </div>
        <h1 className="display mt-6 max-w-[18ch] text-[clamp(2.6rem,9vw,7rem)] text-white">
          Not wishing
          <br />
          for it.
        </h1>
        <div className="mt-8 flex flex-col gap-5 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-lg text-sm leading-relaxed text-silver">
            Creative ideas put on clothing. Drop 01 is three boxy camo tees, shot in the studio beside
            a stack of CRT TVs. Pre-order is open now.
          </p>
          <span className="chip self-start sm:self-auto">#CreativityAndStreetHeritage</span>
        </div>
      </header>

      {/* ------------------------------------------------------ full bleed */}
      <section className="px-3 sm:px-4">
        <div className="relative h-[74svh] min-h-[500px] w-full overflow-hidden rounded-[26px] sm:rounded-[34px]">
          <AssetImage
            src="/images/cash-editorial-camo.jpg"
            alt="Model in the navy camo CASH Clothing tee holding a camcorder beside stacked CRT TVs"
            className="h-full w-full object-cover object-[72%_35%]"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-[#060608]/40" />
          <div className="absolute inset-0 grain" />

          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-[1600px] px-5 pb-7 sm:px-7 lg:px-9">
              <div className="flex flex-wrap items-end justify-between gap-5">
                <div>
                  <p className="label text-white/50">Drop 01</p>
                  <p className="display mt-2 text-[clamp(1.4rem,3.4vw,2.2rem)] text-white">The camo drop</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['olive-camo-tee', 'navy-camo-tee', 'red-camo-tee'].map((slug) => {
                    const item = getProduct(slug)
                    if (!item) return null
                    return (
                      <Link
                        key={slug}
                        to={`/product/${slug}`}
                        className="label rounded-full border border-white/25 bg-black/30 px-4 py-2.5 text-white backdrop-blur-md transition-colors hover:border-white hover:bg-white hover:text-obsidian"
                      >
                        {item.name}
                      </Link>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- details */}
      <section className="mx-auto max-w-[1600px] px-5 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <p className="label text-silver-dim">The graphic</p>
            <h2 className="display mt-4 text-[clamp(1.8rem,4.4vw,3rem)] text-white">
              NOT WISHING FOR iT.
              <br />
              I&apos;M WORKiN FOR iT.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-silver">
              The front graphic is hand-drawn, white ink across the camo. The CASH winged-C mark sits
              below the last line. It is the same print on all three colourways — olive, navy and red.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-silver">
              Creative ideas put on clothing. Drop 01 is open for pre-order in sizes S–XL.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/[0.08] pt-6 sm:max-w-sm">
              {[
                ['Graphic', 'Front print'],
                ['Fit', 'Boxy tee'],
                ['Colourways', 'Olive / Navy / Red'],
                ['Run', 'Drop 01 — pre-order'],
              ].map(([term, value]) => (
                <div key={term}>
                  <dt className="label text-silver-dim">{term}</dt>
                  <dd className="mt-2 text-sm text-white/90">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-[26px] sm:rounded-[30px]">
              <AssetImage
                src="/images/cash-editorial-lookbook.jpg"
                alt="Washed blue CASH Clothing tee with red script reading Creativity And Street Heritage"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 grain opacity-70" />
              <p className="label absolute bottom-4 left-4 rounded-full bg-black/35 px-3 py-1.5 text-white/70 backdrop-blur-md">
                Creativity and Street Heritage / #444
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ----------------------------------------------------------- looks */}
      <section className="bg-white/[0.012] py-14 lg:py-20">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-10">
          <Reveal>
            <p className="label text-silver-dim">The colourways</p>
            <h2 className="display mt-3 text-[clamp(1.8rem,4.6vw,3rem)] text-white">Worn together</h2>
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-2 lg:gap-6">
            {looks.map((look, index) => (
              <Reveal key={look.title} delay={index * 100}>
                <div className="surface h-full p-5 sm:p-6 lg:p-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-sm font-bold tracking-[0.12em] text-white uppercase">
                      {look.title}
                    </h3>
                    <span className="label text-[9px] text-silver-dim">0{index + 1}</span>
                  </div>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-silver">{look.copy}</p>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {look.pieces.map((slug) => {
                      const item = getProduct(slug)
                      if (!item) return null
                      return (
                        <Link
                          key={slug}
                          to={`/product/${slug}`}
                          className={`group relative overflow-hidden rounded-[18px] ${
                            item.frame === 'dark' ? 'frame-dark' : 'frame-light'
                          }`}
                        >
                          <div className="aspect-[4/5] p-3 transition-transform duration-500 group-hover:scale-[1.03]">
                            {item.frontImage && (
                              <img
                                src={item.frontImage}
                                alt={item.frontImageAlt}
                                className="h-full w-full object-contain"
                                loading="lazy"
                              />
                            )}
                          </div>
                          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 pt-6">
                            <span className="label text-[9px] text-white">{item.name}</span>
                            <span className="label text-[9px] text-white/70">→</span>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- cta */}
      <section className="px-3 py-14 sm:px-4 lg:py-20">
        <div className="surface relative mx-auto max-w-[1600px] overflow-hidden px-6 py-10 sm:px-10 sm:py-12">
          <div className="absolute -top-28 -right-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.07),transparent_65%)]" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="label text-silver-dim">Drop 01 · Pre-order now open</p>
              <h2 className="display mt-3 max-w-[18ch] text-[clamp(1.7rem,4.4vw,2.8rem)] text-white">
                The drop is open.
              </h2>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Link to="/shop" className="btn btn-light">
                Shop the drop
              </Link>
              <Link to="/vip" className="btn btn-outline">
                Join 444
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
