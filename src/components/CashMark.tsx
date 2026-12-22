import { useState } from 'react'

/**
 * CASH Clothing winged-"C" mark.
 * White logo on a transparent background, for dark surfaces.
 */
export default function CashMark({
  size = 36,
  className = '',
  decorative = false,
}: {
  size?: number
  className?: string
  decorative?: boolean
}) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <span
        style={{ width: size, height: size }}
        title="Image pending upload"
        aria-hidden={decorative || undefined}
        aria-label={decorative ? undefined : 'CASH Clothing'}
        role={decorative ? undefined : 'img'}
        className={`grid shrink-0 place-items-center rounded-[6px] border border-dashed border-white/20 bg-[#0b0b0e] text-[8px] leading-none text-white/40 ${className}`}
      >
        C
      </span>
    )
  }

  return (
    <img
      src="/images/cash-logo-white.png"
      alt={decorative ? '' : 'CASH Clothing'}
      aria-hidden={decorative || undefined}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`block shrink-0 object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.25)] ${className}`}
      onError={() => setFailed(true)}
    />
  )
}
