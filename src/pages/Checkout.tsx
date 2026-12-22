import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { formatPrice, getProduct } from '../data/products'
import { useBag } from '../lib/bag'
import CashMark from '../components/CashMark'

function Field({
  label,
  id,
  children,
  className = '',
}: {
  label: string
  id: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label block text-silver-dim">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
    </div>
  )
}

const inputClass = 'field'

export default function Checkout() {
  const { items, subtotal, count, clear } = useBag()
  const [placed, setPlaced] = useState(false)
  const [orderRef, setOrderRef] = useState('')

  const shipping = subtotal >= 200 || subtotal === 0 ? 0 : 12
  const total = subtotal + shipping

  const placeOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setOrderRef(`CASH-${Math.floor(10000 + Math.random() * 89999)}`)
    setPlaced(true)
    clear()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (placed) {
    return (
      <div className="flex min-h-[80vh] items-center px-5 pt-32 pb-16 sm:px-6">
        <div className="mx-auto w-full max-w-lg text-center">
          <span className="chip">Order received</span>
          <h1 className="display mt-5 text-[clamp(2rem,6vw,3.2rem)] text-white">
            You&apos;re in the 444.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-silver">
            Order <span className="text-white">{orderRef}</span> is logged as a preview. No payment
            was taken and no order will be shipped.
          </p>
          <div className="surface mt-8 p-5 text-left">
            <div className="flex items-center justify-between">
              <span className="label text-silver-dim">Reference</span>
              <span className="font-display text-sm font-bold tracking-[0.1em] text-white">{orderRef}</span>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-3">
              <span className="label text-silver-dim">Status</span>
              <span className="label text-white/80">Preview only</span>
            </div>
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-silver-dim">
            Preview storefront — no payment has been taken and no card details were stored.
          </p>
          <Link to="/shop" className="btn btn-light mt-8">
            Back to the drop
          </Link>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-[75vh] items-center px-5 pt-32 pb-16 sm:px-6">
        <div className="mx-auto w-full max-w-md text-center">
          <span className="chip">Checkout</span>
          <h1 className="display mt-5 text-[clamp(2rem,6vw,3rem)] text-white">Bag is empty</h1>
          <p className="mt-4 text-sm leading-relaxed text-silver">
            Three camo tees in Drop 01, open for pre-order.
          </p>
          <Link to="/shop" className="btn btn-light mt-8">
            Shop Drop 01
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-[84px] lg:pt-[100px]">
      <div className="mx-auto max-w-[1400px] px-5 py-8 sm:px-6 sm:py-12 lg:px-10">
        <div className="flex items-end justify-between gap-6 pb-8">
          <div>
            <nav aria-label="Breadcrumb" className="label flex items-center gap-2 text-silver-dim">
              <Link to="/shop" className="transition-colors hover:text-white">
                Shop
              </Link>
              <span className="text-white/20">/</span>
              <span className="text-white/60">Checkout</span>
            </nav>
            <h1 className="display mt-4 text-[clamp(1.9rem,5vw,2.8rem)] text-white">Checkout</h1>
          </div>
          <p className="label hidden text-silver-dim sm:block">
            {count} {count === 1 ? 'piece' : 'pieces'}
          </p>
        </div>

        <div className="mt-2 grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <form onSubmit={placeOrder} className="order-2 space-y-4 lg:order-1">
            {/* contact */}
            <section className="surface p-5 sm:p-7">
              <div className="flex items-baseline justify-between">
                <h2 className="label text-white">01 — Contact</h2>
                <Link to="/vip" className="label text-[9px] text-silver-dim hover:text-white">
                  Get drop access
                </Link>
              </div>
              <div className="mt-5">
                <Field label="Email" id="email">
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@email.com"
                    className={inputClass}
                  />
                </Field>
              </div>
            </section>

            {/* delivery */}
            <section className="surface p-5 sm:p-7">
              <h2 className="label text-white">02 — Delivery</h2>
              <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4">
                <Field label="First name" id="first">
                  <input id="first" required autoComplete="given-name" className={inputClass} />
                </Field>
                <Field label="Last name" id="last">
                  <input id="last" required autoComplete="family-name" className={inputClass} />
                </Field>
                <Field label="Address" id="address" className="col-span-2">
                  <input id="address" required autoComplete="street-address" className={inputClass} />
                </Field>
                <Field label="Apartment / unit" id="apt" className="col-span-2">
                  <input id="apt" autoComplete="address-line2" className={inputClass} />
                </Field>
                <Field label="City" id="city">
                  <input id="city" required autoComplete="address-level2" className={inputClass} />
                </Field>
                <Field label="State / region" id="region">
                  <input id="region" required autoComplete="address-level1" className={inputClass} />
                </Field>
                <Field label="Postal code" id="postal">
                  <input id="postal" required autoComplete="postal-code" className={inputClass} />
                </Field>
                <Field label="Country" id="country">
                  <select id="country" required defaultValue="US" className={`${inputClass} appearance-none`}>
                    {['US', 'UK', 'CA', 'DE', 'FR', 'NG', 'AU', 'JP'].map((code) => (
                      <option key={code} value={code} className="bg-char text-white">
                        {code}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
            </section>

            {/* payment */}
            <section className="surface p-5 sm:p-7">
              <div className="flex items-baseline justify-between">
                <h2 className="label text-white">03 — Payment</h2>
                <span className="chip">Preview only</span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4">
                <Field label="Name on card" id="card-name" className="col-span-2">
                  <input id="card-name" required autoComplete="cc-name" className={inputClass} />
                </Field>
                <Field label="Card number" id="card-number" className="col-span-2">
                  <input
                    id="card-number"
                    required
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="0000 0000 0000 0000"
                    className={inputClass}
                  />
                </Field>
                <Field label="Expiry" id="expiry">
                  <input id="expiry" required placeholder="MM / YY" autoComplete="cc-exp" className={inputClass} />
                </Field>
                <Field label="CVC" id="cvc">
                  <input
                    id="cvc"
                    required
                    inputMode="numeric"
                    placeholder="000"
                    autoComplete="cc-csc"
                    className={inputClass}
                  />
                </Field>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-silver-dim">
                This is a preview storefront. No card is charged, and nothing entered here is stored or
                sent anywhere.
              </p>
              <button type="submit" className="btn btn-light mt-6 h-14 w-full gap-3">
                Place order — {formatPrice(total)}
              </button>
            </section>

            <Link
              to="/shop"
              className="label inline-flex items-center gap-2 px-1 py-2 text-silver-dim transition-colors hover:text-white"
            >
              ← Back to the drop
            </Link>
          </form>

          {/* summary */}
          <aside className="order-1 lg:order-2">
            <div className="surface p-5 sm:p-6 lg:sticky lg:top-28">
              <div className="flex items-center justify-between">
                <p className="label text-white/80">Order summary</p>
                <p className="label text-silver-dim">
                  {count} {count === 1 ? 'piece' : 'pieces'}
                </p>
              </div>

              <ul className="mt-4 space-y-3">
                {items.map((item) => {
                  const product = getProduct(item.slug)
                  if (!product) return null
                  return (
                    <li key={item.key} className="flex gap-3 rounded-[16px] bg-white/[0.03] p-2.5">
                      <div
                        className={`h-20 w-16 shrink-0 overflow-hidden rounded-[12px] ${
                          product.frame === 'dark' ? 'frame-dark' : 'frame-light'
                        }`}
                      >
                        {product.frontImage ? (
                          <img
                            src={product.frontImage}
                            alt=""
                            className="h-full w-full object-contain p-1"
                            loading="lazy"
                          />
                        ) : (
                          <span className="grid h-full w-full place-items-center bg-[#0B0B0E]">
                            <CashMark size={26} decorative />
                          </span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1 py-1">
                        <p className="font-display text-[11px] font-bold tracking-[0.08em] text-white uppercase">
                          {product.name}
                        </p>
                        <p className="mt-1 text-[11px] text-silver-dim">
                          Size {item.size} · Qty {item.qty}
                        </p>
                        <p className="mt-1.5 text-xs text-white/85 tabular-nums">
                          {formatPrice(product.price * item.qty)}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ul>

              <dl className="mt-5 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="text-silver">Subtotal</dt>
                  <dd className="text-white/90 tabular-nums">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-silver">Shipping (preview)</dt>
                  <dd className="text-white/90 tabular-nums">
                    {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-t border-white/[0.08] pt-3">
                  <dt className="label text-white">Total</dt>
                  <dd className="font-display text-base font-bold text-white tabular-nums">{formatPrice(total)}</dd>
                </div>
              </dl>

              <p className="mt-4 text-[11px] leading-relaxed text-silver-dim">
                Preview totals only. No payment is taken and no order is shipped.
              </p>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-2.5 pl-5">
              <p className="label text-[9px] text-silver-dim">444 VIP gets first access</p>
              <Link
                to="/vip"
                className="label rounded-full bg-white/[0.07] px-3 py-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
              >
                Join →
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
