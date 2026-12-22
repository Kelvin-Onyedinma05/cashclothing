import { Link } from 'react-router-dom'
import CashMark from '../components/CashMark'
import Reveal from '../components/Reveal'

export default function About() {
  return (
    <div className="pt-[84px] lg:pt-[100px]">
      <header className="mx-auto max-w-[1600px] px-5 pt-6 pb-8 sm:px-6 sm:pt-10 lg:px-10 lg:pb-12">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-white/30" />
          <p className="label text-silver-dim">About CASH Clothing</p>
        </div>
        <h1 className="display mt-6 max-w-[16ch] text-[clamp(2.4rem,8vw,6rem)] text-white">
          Creative ideas
          <br />
          put on clothing.
        </h1>
        <div className="mt-8 flex flex-col gap-5 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-lg text-sm leading-relaxed text-silver">
            CASH Clothing is an independent streetwear label. Drop 01 is the first run — three boxy
            camo tees with the hand-drawn “NOT WISHING FOR iT. I&apos;M WORKiN FOR iT.” front
            graphic.
          </p>
          <span className="chip self-start sm:self-auto">#CreativityAndStreetHeritage</span>
        </div>
      </header>

      <section className="mx-auto max-w-[1600px] px-5 pb-16 sm:px-6 lg:px-10 lg:pb-24">
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
          <Reveal className="surface p-6 sm:p-8 lg:p-10">
            <CashMark size={64} />
            <p className="label mt-6 text-silver-dim">The label</p>
            <h2 className="display mt-3 text-[clamp(1.6rem,3.4vw,2.4rem)] text-white">CASH / 444</h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-silver">
              Creative ideas put on clothing. #CreativityAndStreetHeritage #444. Every drop starts as
              a drawing — the winged-C mark and the hand-lettered graphics come first, then the
              garment.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-silver">
              Drop 01 is open for pre-order now. The 444 Vault holds the next drop until it is ready.
            </p>
            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
              <Link to="/shop" className="btn btn-light">
                Shop Drop 01
              </Link>
              <Link to="/vip" className="btn btn-outline">
                Join 444
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100} className="surface flex flex-col justify-between p-6 sm:p-8 lg:p-10">
            <div>
              <p className="label text-silver-dim">Find us</p>
              <h2 className="display mt-3 text-[clamp(1.6rem,3.4vw,2.4rem)] text-white">
                @cashclothing444
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-silver">
                Drop updates, behind-the-scenes shots and re-order news are posted on Instagram.
              </p>
            </div>
            <ul className="mt-10 space-y-3 text-sm text-silver">
              <li>
                <a
                  href="https://www.instagram.com/cashclothing444/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-4 transition-colors hover:text-silver"
                >
                  instagram.com/cashclothing444
                </a>
              </li>
              <li>Drop 01 — pre-order now open</li>
              <li>Camo tees — sizes S, M, L, XL</li>
              <li>444 VIP — first access to upcoming drops and re-orders</li>
            </ul>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
