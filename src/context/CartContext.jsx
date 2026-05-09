import { createContext, useContext, useState } from 'react'
import { products as localProducts } from '../data/products'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cart, setCart] = useState({})
  const [isCartOpen, setIsCartOpen] = useState(false)

  const addToCart = (slug) =>
    setCart(prev => ({ ...prev, [slug]: (prev[slug] || 0) + 1 }))

  const updateQty = (slug, qty) => {
    if (qty <= 0) {
      setCart(prev => { const n = { ...prev }; delete n[slug]; return n })
    } else {
      setCart(prev => ({ ...prev, [slug]: qty }))
    }
  }

  const removeFromCart = (slug) =>
    setCart(prev => { const n = { ...prev }; delete n[slug]; return n })

  const clearCart = () => setCart({})

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0)
  const totalPrice = Object.entries(cart).reduce((sum, [slug, qty]) => {
    const p = localProducts.find(x => x.slug === slug)
    return sum + qty * (p?.price || 50)
  }, 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeFromCart, clearCart, totalItems, totalPrice, isCartOpen, setIsCartOpen }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
