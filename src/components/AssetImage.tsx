import { useState } from 'react'
import type { CSSProperties } from 'react'

type AssetImageProps = {
  src: string
  alt: string
  className?: string
  placeholderClassName?: string
  style?: CSSProperties
  loading?: 'eager' | 'lazy'
  fetchPriority?: 'high' | 'low' | 'auto'
  decoding?: 'async' | 'sync' | 'auto'
}

/**
 * Renders a supplied image file. If the file has not been uploaded yet,
 * it falls back to a plain solid dark box with a subtle label.
 */
export default function AssetImage({
  src,
  alt,
  className = '',
  placeholderClassName = '',
  style,
  loading,
  fetchPriority,
  decoding,
}: AssetImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={style}
        className={`grid place-items-center bg-[#0b0b0e] ${className} ${placeholderClassName}`}
      >
        <span className="label px-3 text-center text-[9px] text-white/35">Image pending upload</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      style={style}
      className={className}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding={decoding}
      onError={() => setFailed(true)}
    />
  )
}
