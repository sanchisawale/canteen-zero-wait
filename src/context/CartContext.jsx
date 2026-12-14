import { useCallback, useEffect, useMemo, useState } from 'react'
import { CartContext } from './useCart'

const CART_STORAGE_KEY = 'czw_cart_v1'
const QR_ENTRY_STORAGE_KEY = 'czw_qr_entry_v1'

function readStoredCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function readStoredQrEntry() {
  try {
    const raw = window.sessionStorage.getItem(QR_ENTRY_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [qrContext, setQrContext] = useState(readStoredQrEntry)

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [items])

  const recordQrEntry = useCallback((sourceInfo) => {
    const payload = {
      zone: sourceInfo?.zone || 'Campus Table QR',
      scannedAt: new Date().toISOString(),
    }
    setQrContext(payload)
    try {
      window.sessionStorage.setItem(QR_ENTRY_STORAGE_KEY, JSON.stringify(payload))
    } catch {
      // Ignore sessionStorage errors
    }
  }, [])

  const addItem = (food) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.id === food.id)
      if (existing) {
        return prev.map((entry) =>
          entry.id === food.id ? { ...entry, quantity: entry.quantity + 1 } : entry,
        )
      }
      return [...prev, { ...food, quantity: 1 }]
    })
  }

  const updateQuantity = (foodId, nextQuantity) => {
    if (nextQuantity <= 0) {
      setItems((prev) => prev.filter((entry) => entry.id !== foodId))
      return
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === foodId ? { ...entry, quantity: nextQuantity } : entry,
      ),
    )
  }

  const removeItem = (foodId) => {
    setItems((prev) => prev.filter((entry) => entry.id !== foodId))
  }

  const clearCart = useCallback(() => setItems([]), [])

  const getItemQuantity = (foodId) =>
    items.find((entry) => entry.id === foodId)?.quantity || 0

  const summary = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const estimatedPrepMinutes =
      items.length === 0
        ? 0
        : Math.max(...items.map((item) => item.prepTime || 6)) +
          Math.min(4, Math.max(0, totalItems - 1))

    return {
      totalItems,
      subtotal,
      estimatedPrepMinutes,
    }
  }, [items])

  const value = {
    items,
    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    toggleCart: () => setIsCartOpen((open) => !open),
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    getItemQuantity,
    qrContext,
    recordQrEntry,
    ...summary,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
