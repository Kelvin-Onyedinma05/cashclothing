import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import CashMark from '../components/CashMark'

function makeMemberNumber() {
  const block = Math.floor(1000 + Math.random() * 9000)
  return `CASH-444-${block}`
}

export default function Vip() {
  const [handle, setHandle] = useState('')
  const [joined, setJoined] = useState(false)
  const [memberNo, setMemberNo] = useState('')
  const [error, setError] = useState('')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const value = handle.trim()
    if (value.length < 3) {
      setError('Enter an email address or Instagram handle.')
      return
    }
    setError('')
    setMemberNo(makeMemberNumber())
    setJoined(true)
  }

  const displayHandle = handle.trim().replace(/^@/, '') || 'MEMBER'

  return (
    <div className="pt-[84px] lg:pt-[100px]">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-8 sm:px-6 sm:py-12 lg:grid-cols-[1fr_0.95fr] lg:gap-20 lg:px-10 lg:py-16">
        {/* ----------------------------------------------------- left copy */}
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-white/30" />
            <p className="label text-silver-dim">444 member access</p>
          </div>

          <h1 className="display mt-6 text-[clamp(2.4rem,7.4vw,4.8rem)] text-white">Join 444</h1>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-silver sm:text-[15px]">
            Drop 01 is open for pre-order. 444 VIP gets first access to upcoming drops and re-orders
            before they hit DMs.
          </p>

          <ul className="mt-10 space-y-2">
            {[
              ['01', 'First access', 'Early access to upcoming drops and re-orders before they hit DMs.'],
              ['02', 'Digital member pass', 'A pass with your number, generated the moment you sign up.'],
              ['03', 'Drop updates', 'News on the next CASH Clothing drop before it opens.'],
            ].map(([num, title, body]) => (
              <li key={num} className="surface-flat flex gap-4 px-5 py-4">
                <span className="label pt-1 text-silver-dim">{num}</span>
                <div>
                  <p className="font-display text-[12px] font-bold tracking-[0.1em] text-white uppercase">{title}</p>
                  <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-silver">{body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <span className="chip">Pre-order now open</span>
            <span className="chip">No spam. Only 444 updates.</span>
          </div>
        </div>

        {/* --------------------------------------------------------- form */}
        <div className="lg:pt-2">
          {!joined ? (
            <Reveal className="surface p-6 sm:p-8">
              <span className="chip">Registration</span>
              <h2 className="display mt-4 text-2xl text-white">Get your pass</h2>
              <p className="mt-3 text-sm leading-relaxed text-silver">
                Email or Instagram handle. Whichever you actually check.
              </p>

              <form onSubmit={submit} className="mt-7 space-y-5" noValidate>
                <div>
                  <label htmlFor="vip-handle" className="label block text-silver-dim">
                    Email or @handle
                  </label>
                  <input
                    id="vip-handle"
                    value={handle}
                    onChange={(event) => {
                      setHandle(event.target.value)
                      setError('')
                    }}
                    placeholder="you@email.com or @yourhandle"
                    aria-invalid={Boolean(error)}
                    className="field mt-2"
                  />
                  {error && (
                    <p className="mt-2 text-[11px] text-white" role="alert">
                      {error}
                    </p>
                  )}
                </div>

                <label className="flex items-start gap-3 rounded-[14px] border border-white/[0.07] bg-white/[0.02] p-3.5 text-[11px] leading-relaxed text-silver-dim">
                  <input
                    type="checkbox"
                    required
                    className="mt-0.5 h-4 w-4 shrink-0 appearance-none rounded-[5px] border border-white/25 bg-transparent checked:border-white checked:bg-white"
                  />
                  <span>Send me 444 updates about Drop 01 and future drops.</span>
                </label>

                <button type="submit" className="btn btn-light w-full">
                  Generate my pass
                </button>
              </form>

              <p className="mt-5 text-[11px] leading-relaxed text-silver-dim">
                By registering you agree to be contacted about CASH Clothing drops. Unsubscribe at any
                time. This is a preview — nothing is sent to a server.
              </p>
            </Reveal>
          ) : (
            <div className="animate-[cd-pass-in_0.8s_cubic-bezier(0.16,1,0.3,1)]">
              <div className="relative overflow-hidden rounded-[26px] border border-white/15 bg-[linear-gradient(160deg,#15151c_0%,#0a0a0f_55%,#08080b_100%)] p-5 shadow-[0_30px_70px_-40px_rgba(0,0,0,1)] sm:rounded-[30px] sm:p-6">
                <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full border border-white/[0.07]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,rgba(255,255,255,0.12),transparent_55%)]" />

                <div className="relative flex items-start justify-between">
                  <CashMark size={34} />
                  <div className="text-right">
                    <p className="label text-[8px] text-white/40">444 member</p>
                    <p className="label mt-1 text-[8px] text-white/70">CASH</p>
                  </div>
                </div>

                <div className="relative mt-9">
                  <p className="label text-[8px] text-white/35">Member</p>
                  <p className="mt-2 truncate font-display text-xl font-bold tracking-[0.04em] text-white uppercase sm:text-2xl">
                    {displayHandle}
                  </p>
                </div>

                <div className="relative mt-7 grid grid-cols-[1fr_auto_auto] items-end gap-4">
                  <div className="min-w-0">
                    <p className="label text-[8px] text-white/35">Pass no.</p>
                    <p className="mt-1.5 font-display text-[11px] font-bold tracking-[0.06em] whitespace-nowrap text-white/90 tabular-nums sm:text-[13px] sm:tracking-[0.1em]">
                      {memberNo}
                    </p>
                  </div>
                  <div>
                    <p className="label text-[8px] text-white/35">Access</p>
                    <p className="mt-1.5 font-display text-[11px] font-bold tracking-[0.06em] whitespace-nowrap text-white/90 sm:text-[13px] sm:tracking-[0.1em]">
                      444 VIP
                    </p>
                  </div>
                  <div className="flex h-8 items-end gap-[2px] sm:gap-[3px]" aria-hidden="true">
                    {Array.from({ length: 14 }).map((_, index) => (
                      <span
                        key={index}
                        className="w-[2px] bg-white/60"
                        style={{ height: `${30 + ((index * 37) % 70)}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="relative mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                  <p className="label text-[8px] whitespace-nowrap text-white/35">Drop 01 — pre-order</p>
                  <p className="label text-[8px] whitespace-nowrap text-white/50">Welcome to 444</p>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <Link to="/shop" className="btn btn-light flex-1">
                  Enter the shop
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setJoined(false)
                    setHandle('')
                  }}
                  className="btn btn-outline"
                >
                  Register another
                </button>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-silver-dim">
                Screenshot the pass or keep this page. Drop 01 is open for pre-order now — follow{' '}
                <a
                  href="https://www.instagram.com/cashclothing444/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 underline underline-offset-4"
                >
                  @cashclothing444
                </a>{' '}
                for drop updates.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
