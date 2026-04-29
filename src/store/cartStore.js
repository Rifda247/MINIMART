// src/store/cartStore.js
import { create } from 'zustand'

export const useCartStore = create((set, get) => ({
  items: [],
  isOpen: false,

  addItem: (product, qty = 1) => {
    const { items } = get()
    const existing = items.find(i => i.id === product.id)
    if (existing) {
      set({ items: items.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i) })
    } else {
      set({ items: [...items, { ...product, qty }] })
    }
  },

  removeItem: (id) => set(s => ({ items: s.items.filter(i => i.id !== id) })),

  updateQty: (id, qty) => {
    if (qty < 1) return
    set(s => ({ items: s.items.map(i => i.id === id ? { ...i, qty } : i) }))
  },

  clearCart: () => set({ items: [] }),

  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),

  get total() {
    return get().items.reduce((s, i) => s + i.price * i.qty, 0)
  },
  get count() {
    return get().items.reduce((s, i) => s + i.qty, 0)
  },
}))
