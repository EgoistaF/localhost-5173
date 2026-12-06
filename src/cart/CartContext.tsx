import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { findProduct } from '../data/products'
import type { CartLine, Finish, Product } from '../types'

const STORAGE_KEY = 'len-i-dub.cart.v1'

interface CartApi {
  lines: CartLine[]
  count: number
  total: number
  add: (product: Product, colorName: string, colorHex: string, finish: Finish, qty?: number) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clear: () => void
}

const CartContext = createContext<CartApi | null>(null)

function load(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    // отбрасываем строки с товарами, которых больше нет в каталоге
    return (parsed as CartLine[]).filter((l) => l && typeof l.id === 'string' && findProduct(l.id))
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(load)

  // корзина переживает перезагрузку страницы
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* приватный режим браузера — просто не сохраняем */
    }
  }, [lines])

  const add = useCallback(
    (product: Product, colorName: string, colorHex: string, finish: Finish, qty = 1) => {
      const key = `${product.id}|${colorHex}|${finish}`
      setLines((prev) => {
        const found = prev.find((l) => l.key === key)
        if (found) return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(l.qty + qty, 99) } : l))
        return [...prev, { key, id: product.id, colorName, colorHex, finish, qty }]
      })
    },
    [],
  )

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty: Math.min(qty, 99) } : l)),
    )
  }, [])

  const remove = useCallback((key: string) => setLines((prev) => prev.filter((l) => l.key !== key)), [])
  const clear = useCallback(() => setLines([]), [])

  const api = useMemo<CartApi>(() => {
    const count = lines.reduce((sum, l) => sum + l.qty, 0)
    const total = lines.reduce((sum, l) => sum + (findProduct(l.id)?.price ?? 0) * l.qty, 0)
    return { lines, count, total, add, setQty, remove, clear }
  }, [lines, add, setQty, remove, clear])

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}

export function useCart(): CartApi {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart можно вызывать только внутри <CartProvider>')
  return ctx
}
