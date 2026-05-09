import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'

const PRICE = 50

function DrawerRow({ product, qty }) {
  const { updateQty } = useCart()
  return (
    <div className="flex items-center gap-4 py-4 border-b border-dark/8">
      <div
        className="w-14 h-16 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: `linear-gradient(135deg, ${product.bgFrom}, ${product.bgTo})` }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-10 h-14 object-contain"
          style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.4))' }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-display font-bold text-[16px] text-dark leading-tight truncate">{product.name}</p>
        <p className="font-body text-[12px] text-dark/50 mt-0.5">₹{PRICE} each</p>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          onClick={() => updateQty(product.slug, qty - 1)}
          className="w-8 h-8 rounded-full bg-cream-dark font-ui font-bold text-[16px] text-dark flex items-center justify-center hover:bg-dark hover:text-white transition-colors"
        >−</button>
        <span className="font-ui font-black text-[16px] text-dark min-w-[24px] text-center">{qty}</span>
        <button
          onClick={() => updateQty(product.slug, qty + 1)}
          className="w-8 h-8 rounded-full font-ui font-bold text-[16px] text-dark flex items-center justify-center hover:opacity-90 transition-opacity"
          style={{ background: '#F4C430' }}
        >+</button>
      </div>
      <span className="font-ui font-bold text-[15px] text-dark shrink-0 w-14 text-right">₹{qty * PRICE}</span>
    </div>
  )
}

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, totalItems, totalPrice } = useCart()
  const cartProducts = products.filter(p => cart[p.slug])

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[60]"
            style={{ background: 'rgba(26,15,5,0.55)', backdropFilter: 'blur(4px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
          />

          {/* Drawer panel */}
          <motion.div
            className="fixed top-0 right-0 h-full w-full max-w-[420px] bg-cream z-[70] flex flex-col"
            style={{ boxShadow: '-8px 0 60px rgba(26,15,5,0.2)' }}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 38 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-7 py-5 border-b border-dark/8 shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="font-display font-bold text-[22px] text-dark leading-none">Cart</span>
                {totalItems > 0 && (
                  <span
                    className="font-ui font-black text-[11px] w-6 h-6 rounded-full flex items-center justify-center text-dark"
                    style={{ background: '#F4C430' }}
                  >{totalItems}</span>
                )}
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-9 h-9 rounded-full bg-cream-dark font-ui text-[18px] text-dark flex items-center justify-center hover:bg-dark hover:text-white transition-colors"
              >✕</button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-7 py-2">
              {cartProducts.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center pb-10">
                  <span className="text-5xl mb-4">🛒</span>
                  <p className="font-body text-[16px] text-dark/50">Your cart is empty.</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="mt-5 font-ui font-bold text-[13px] text-amber hover:text-dark transition-colors"
                  >Browse flavors →</button>
                </div>
              ) : (
                <AnimatePresence>
                  {cartProducts.map(p => (
                    <DrawerRow key={p.slug} product={p} qty={cart[p.slug]} />
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {totalItems > 0 && (
              <div className="px-7 py-6 border-t border-dark/8 shrink-0">
                <div className="flex justify-between items-center mb-5">
                  <span className="font-body text-[15px] text-dark/60">Total</span>
                  <span className="font-display font-black text-[28px] text-dark">₹{totalPrice}</span>
                </div>
                <Link
                  to="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="flex items-center justify-center w-full h-[54px] rounded-xl font-ui font-bold text-[14px] uppercase tracking-[0.06em] transition-all hover:-translate-y-0.5"
                  style={{ background: '#F4C430', color: '#1A0F05' }}
                >
                  Checkout →
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
