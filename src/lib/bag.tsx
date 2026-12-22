import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { getProduct } from '../data/products'
import type { Size } from '../data/products'

export type BagItem = {
  key: string
  slug: string
  size: Size
  qty: number
}

type BagContextValue = {
  items: BagItem[]
  count: number
  subtotal: number
  isOpen: boolean
  add: (slug: string, size: Size, qty?: number) => void
  remove: (key: string) => void
  setQty: (key: string, qty: number) => void
  clear: () => void
  open: () => void
  close: () => void
}

const BagContext = createContext<BagContextValue | null>(null)
const STORAGE_KEY = 'cashclothing.bag.v1'

function readBag(): BagItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item): item is BagItem =>
        !!item &&
        typeof item.slug === 'string' &&
        typeof item.size === 'string' &&
        typeof item.qty === 'number' &&
        !!getProduct(item.slug),
    )
  } catch {
    return []
  }
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setItems(readBag())
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage may be unavailable — the bag still works for this session */
    }
  }, [items, hydrated])

  const add = useCallback((slug: string, size: Size, qty = 1) => {
    const key = `${slug}__${size}`
    setItems((prev) => {
      const existing = prev.find((item) => item.key === key)
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: Math.min(item.qty + qty, 9) } : item,
        )
      }
      return [...prev, { key, slug, size, qty }]
    })
    setIsOpen(true)
  }, [])

  const remove = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key))
  }, [])

  const setQty = useCallback((key: string, qty: number) => {
    setItems((prev) =>
      prev.flatMap((item) => {
        if (item.key !== key) return [item]
        if (qty <= 0) return []
        return [{ ...item, qty: Math.min(qty, 9) }]
      }),
    )
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const { count, subtotal } = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        const product = getProduct(item.slug)
        if (!product) return acc
        return {
          count: acc.count + item.qty,
          subtotal: acc.subtotal + product.price * item.qty,
        }
      },
      { count: 0, subtotal: 0 },
    )
  }, [items])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const value: BagContextValue = {
    items,
    count,
    subtotal,
    isOpen,
    add,
    remove,
    setQty,
    clear,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  }

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>
}

export function useBag() {
  const ctx = useContext(BagContext)
  if (!ctx) throw new Error('useBag must be used inside BagProvider')
  return ctx
}
