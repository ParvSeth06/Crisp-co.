import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'

const PRICE_PER_PACKET = 50

function CartRow({ product, qty }) {
  const { updateQty, removeFromCart } = useCart()
  const lineTotal = qty * PRICE_PER_PACKET

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.25 }}
      className="grid grid-cols-[auto_1fr_auto_auto] gap-5 items-center py-6 border-b border-dark/8"
    >
      {/* Packet thumbnail */}
      <div
        className="w-20 h-24 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${product.bgFrom}, ${product.bgTo})` }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-14 h-20 object-contain"
          style={{ filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.4))' }}
        />
      </div>

      {/* Name + tagline */}
      <div>
        <h3 className="font-display font-bold text-[20px] text-dark leading-tight">{product.name}</h3>
        <p className="font-body text-[13px] text-dark/55 mt-0.5">{product.tagline}</p>
        <p className="font-ui font-bold text-[12px] text-amber mt-1">₹{PRICE_PER_PACKET} per packet</p>
      </div>

      {/* Qty stepper */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQty(product.slug, qty - 1)}
          className="w-9 h-9 rounded-full bg-cream-dark font-ui font-bold text-[18px] text-dark flex items-center justify-center hover:bg-dark hover:text-white transition-colors"
        >
          −
        </button>
        <span className="font-ui font-bold text-[18px] text-dark min-w-[28px] text-center">{qty}</span>
        <button
          onClick={() => updateQty(product.slug, qty + 1)}
          className="w-9 h-9 rounded-full bg-cream-dark font-ui font-bold text-[18px] text-dark flex items-center justify-center hover:bg-dark hover:text-white transition-colors"
        >
          +
        </button>
      </div>

      {/* Line total + remove */}
      <div className="text-right">
        <p className="font-ui font-black text-[20px] text-dark">₹{lineTotal}</p>
        <button
          onClick={() => removeFromCart(product.slug)}
          className="font-body text-[12px] text-dark/40 hover:text-red-500 transition-colors mt-1"
        >
          Remove
        </button>
      </div>
    </motion.div>
  )
}

export default function CartPage() {
  const { cart, totalItems, totalPrice, clearCart } = useCart()
  const [ordered, setOrdered] = useState(false)

  const cartProducts = products.filter(p => cart[p.slug])

  const handleCheckout = () => {
    clearCart()
    setOrdered(true)
  }

  return (
    <>
      <Nav />
      <div className="bg-cream min-h-screen pt-36 pb-[clamp(60px,8vw,100px)]">
        <div className="max-w-[900px] mx-auto px-[clamp(20px,4vw,60px)]">

          {/* Header */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-0.5 bg-gold" />
              <span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">Your Cart</span>
            </div>
            <h1 className="font-display font-black text-[clamp(40px,6vw,72px)] text-dark leading-[0.93] tracking-[-2px]">
              {ordered ? 'Order Placed!' : totalItems === 0 ? 'Cart is empty.' : `${totalItems} packet${totalItems !== 1 ? 's' : ''}.`}
            </h1>
          </div>

          {/* Success state */}
          {ordered && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-forest rounded-2xl p-10 text-center"
            >
              <div className="text-5xl mb-4">🎉</div>
              <h2 className="font-display font-bold text-[28px] text-white mb-3">Thank you for your order!</h2>
              <p className="font-body text-[16px] text-white/72 mb-6">We've received your order and will be in touch shortly.</p>
              <Link
                to="/products"
                className="inline-flex items-center justify-center font-ui font-bold text-sm px-8 h-[52px] rounded-full bg-gold text-dark hover:bg-amber transition-all"
              >
                Shop More →
              </Link>
            </motion.div>
          )}

          {/* Empty state */}
          {!ordered && totalItems === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-5">🛒</div>
              <p className="font-body text-[18px] text-dark/55 mb-8">No flavors added yet. Go explore Snikks!</p>
              <Link
                to="/products"
                className="inline-flex items-center justify-center font-ui font-bold text-sm px-8 h-[52px] rounded-full bg-gold text-dark hover:bg-amber transition-all"
              >
                Browse Flavors →
              </Link>
            </div>
          )}

          {/* Cart items */}
          {!ordered && totalItems > 0 && (
            <div className="grid lg:grid-cols-[1fr_320px] gap-10 items-start">
              {/* Items list */}
              <div>
                <AnimatePresence>
                  {cartProducts.map(p => (
                    <CartRow key={p.slug} product={p} qty={cart[p.slug]} />
                  ))}
                </AnimatePresence>
              </div>

              {/* Order summary */}
              <div className="lg:sticky lg:top-[120px] bg-white rounded-2xl p-8 shadow-[0_4px_40px_rgba(26,15,5,0.07)]">
                <h2 className="font-display font-bold text-[22px] text-dark mb-6">Order Summary</h2>

                <div className="space-y-3 mb-6">
                  {cartProducts.map(p => (
                    <div key={p.slug} className="flex justify-between items-center">
                      <span className="font-body text-[14px] text-dark/70">{p.name} × {cart[p.slug]}</span>
                      <span className="font-ui font-bold text-[14px] text-dark">₹{cart[p.slug] * PRICE_PER_PACKET}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-dark/8 pt-4 mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-body text-[15px] text-dark/60">Subtotal</span>
                    <span className="font-ui font-bold text-[15px] text-dark">₹{totalPrice}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-body text-[15px] text-dark/60">Shipping</span>
                    <span className="font-ui font-bold text-[15px] text-forest">Free</span>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-dark/8">
                    <span className="font-ui font-bold text-[16px] text-dark">Total</span>
                    <span className="font-display font-black text-[28px] text-dark">₹{totalPrice}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full h-[54px] rounded-xl font-ui font-bold text-[14px] uppercase tracking-[0.06em] transition-all hover:-translate-y-0.5"
                  style={{ background: '#F4C430', color: '#1A0F05' }}
                >
                  Checkout →
                </button>

                <Link
                  to="/products"
                  className="block text-center font-body text-[13px] text-dark/45 hover:text-dark mt-4 transition-colors"
                >
                  ← Continue Shopping
                </Link>
              </div>
            </div>
          )}

        </div>
      </div>
      <Footer />
    </>
  )
}
