import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useBag } from '../lib/bag'
import CashMark from './CashMark'

const LINKS = [
  { to: '/#drop', label: 'DROP 01' },
  { to: '/shop', label: 'SHOP' },
  { to: '/lookbook', label: 'LOOKBOOK' },
  { to: '/about', label: 'ABOUT' },
  { to: '/vip', label: '444 VIP' },
]

export default function Navbar({ onSearch }: { onSearch: () => void }) {
  const { count, open } = useBag()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!menuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 px-3 pt-3 pb-4 transition-colors duration-500 sm:px-4 ${
          scrolled
            ? 'bg-gradient-to-b from-[#060608] via-[#060608]/85 to-transparent'
            : 'bg-transparent'
        }`}
        style={{ paddingTop: 'calc(env(safe-area-inset-top) + 0.75rem)' }}
      >
        <div
          className={`mx-auto flex h-14 items-center justify-between rounded-full pr-2 pl-2 transition-all duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] lg:h-16 lg:pr-3 lg:pl-3 ${
            scrolled
              ? 'max-w-[1240px] border border-white/10 bg-[#08080b]/88 shadow-[0_24px_60px_-34px_rgba(0,0,0,0.95)] backdrop-blur-2xl'
              : 'max-w-[1600px] border border-transparent bg-transparent'
          }`}
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="grid h-10 w-10 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 6.5h14M3 13.5h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </button>

            <Link
              to="/"
              aria-label="CASH Clothing home"
              className="group flex items-center gap-2.5 rounded-full py-1.5 pr-2 pl-1"
            >
              <CashMark size={40} className="transition-opacity group-hover:opacity-75" />
              <span className="hidden font-display text-[12px] font-bold tracking-[0.22em] text-white uppercase sm:block">
                CASH
              </span>
            </Link>
          </div>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full p-1 lg:flex">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `label rounded-full px-4 py-2.5 transition-colors duration-300 ${
                    isActive ? 'bg-white/10 text-white' : 'text-white/55 hover:bg-white/[0.06] hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onSearch}
              className="label flex h-10 items-center gap-2 rounded-full px-2.5 text-white/70 transition-colors hover:bg-white/[0.08] hover:text-white sm:px-3.5"
              aria-label="Search products"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.3" />
                <path d="m10.6 10.6 3.2 3.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={open}
              aria-label={`Open bag, ${count} ${count === 1 ? 'item' : 'items'}`}
              className="label flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3 text-white transition-colors hover:border-white/30 hover:bg-white/[0.1] sm:px-4"
            >
              <span className="hidden sm:inline">Bag</span>
              <span className="tabular-nums" aria-hidden="true">
                [{String(count).padStart(2, '0')}]
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${menuOpen ? '' : 'pointer-events-none'}`}
        aria-hidden={!menuOpen}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col rounded-r-[28px] border-r border-white/10 bg-[#08080b] transition-transform duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
            menuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between px-5 py-4">
            <CashMark size={36} />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.06] text-white/70 transition-colors hover:text-white"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center px-4">
            {LINKS.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `group flex items-baseline justify-between rounded-2xl px-4 py-4 transition-colors ${
                    isActive ? 'bg-white/[0.07]' : 'hover:bg-white/[0.04]'
                  }`
                }
              >
                <span className="display text-[1.9rem] leading-none text-white/90 transition-colors group-hover:text-white">
                  {link.label}
                </span>
                <span className="label text-silver-dim">0{index + 1}</span>
              </NavLink>
            ))}
          </nav>

          <div className="space-y-3 px-6 pb-8">
            <span className="chip">Pre-order now open · #444</span>
            <p className="text-sm leading-relaxed text-silver">
              Creative ideas put on clothing.
              <br />
              #CreativityAndStreetHeritage
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
