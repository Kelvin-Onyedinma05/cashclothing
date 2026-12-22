import { Link } from 'react-router-dom'
import { useState } from 'react'
import CashMark from './CashMark'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  return (
    <footer className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="mx-auto max-w-[1600px] rounded-[26px] border border-white/[0.07] bg-[linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.008))] px-5 pt-12 pb-7 sm:rounded-[32px] sm:px-8 lg:px-12 lg:pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
          <div>
            <Link to="/" aria-label="CASH Clothing home" className="inline-flex items-center gap-3">
              <CashMark size={52} />
              <span className="font-display text-[14px] font-bold tracking-[0.22em] text-white uppercase">
                CASH
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-silver">
              Creative ideas put on clothing. #CreativityAndStreetHeritage #444
            </p>

            <form
              onSubmit={(event) => {
                event.preventDefault()
                if (!email.trim()) return
                setJoined(true)
                setEmail('')
              }}
              className="mt-8 max-w-sm"
            >
              <label htmlFor="footer-email" className="label block text-silver-dim">
                444 List
              </label>
              {joined ? (
                <p className="mt-3 rounded-full border border-white/12 bg-white/[0.05] px-5 py-3.5 text-sm text-white">
                  You&apos;re on the 444 list. We&apos;ll reach out about upcoming drops and re-orders.
                </p>
              ) : (
                <div className="mt-2 flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] py-1.5 pr-1.5 pl-5 transition-colors focus-within:border-white/40">
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Email address"
                    className="w-full min-w-0 bg-transparent py-2 text-sm text-white outline-none placeholder:text-silver-dim"
                  />
                  <button type="submit" className="btn btn-light btn-sm h-10 shrink-0 px-4">
                    Join
                  </button>
                </div>
              )}
            </form>
          </div>

          <div>
            <p className="label text-silver-dim">Shop</p>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { to: '/#drop', label: 'Drop 01' },
                { to: '/shop', label: 'Shop all' },
                { to: '/lookbook', label: 'Lookbook' },
                { to: '/about', label: 'About' },
                { to: '/vip', label: '444 VIP' },
              ].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-silver transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label text-silver-dim">Info</p>
            <ul className="mt-5 space-y-3 text-sm text-silver">
              <li>Drop 01 — pre-order now open</li>
              <li>Sizes S–XL</li>
              <li>
                <a
                  href="https://www.instagram.com/cashclothing444/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  @cashclothing444
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-silver-dim">© 2026 CASH Clothing</p>
        </div>
      </div>
    </footer>
  )
}
