import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/CartContext'

const links = [
  { label: 'Our Story', to: '/story' },
  { label: 'Why Banana', to: '/#why' },
  { label: 'Products', to: '/products' },
  { label: 'For Business', to: '/partner' },
  { label: 'Contact', to: '/#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { totalItems, setIsCartOpen } = useCart()
  const onProductsPage = pathname === '/products'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50"
        animate={{
          backgroundColor: scrolled ? '#FBF3E4' : 'transparent',
          boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none',
          paddingTop: scrolled ? '12px' : '24px',
          paddingBottom: scrolled ? '12px' : '24px',
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)] flex items-center justify-between gap-5">
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-none shrink-0">
            <span className="font-display font-extrabold text-[30px] text-dark tracking-tight leading-none">Crisp&amp;Co.</span>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-8 list-none">
            {links.map(l => (
              <li key={l.label}>
                <Link
                  to={l.to}
                  className="font-ui text-[13px] text-dark hover:text-amber transition-colors duration-200"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              to="/partner"
              className="font-ui font-bold text-[13px] px-[18px] py-2 rounded-full border-[1.5px] border-dark text-dark hover:bg-dark hover:text-white transition-all duration-200"
            >
              Partner With Us
            </Link>
            {onProductsPage ? (
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative font-ui font-bold text-[13px] px-5 py-2 rounded-full transition-all duration-200 flex items-center gap-2"
                style={{ background: '#F4C430', color: '#1A0F05' }}
              >
                🛒 Cart
                {totalItems > 0 && (
                  <span
                    className="w-5 h-5 rounded-full font-ui font-black text-[10px] flex items-center justify-center"
                    style={{ background: '#1A0F05', color: '#F4C430' }}
                  >{totalItems}</span>
                )}
              </button>
            ) : (
              <Link
                to="/products"
                className="font-ui font-bold text-[13px] px-5 py-2 rounded-full bg-gold text-dark hover:bg-amber transition-all duration-200"
              >
                Shop Snikks →
              </Link>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-1 text-dark"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            className="fixed inset-0 z-[999] bg-dark flex flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              className="absolute top-6 right-6 text-white"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X size={32} />
            </button>
            <ul className="list-none text-center space-y-8">
              {links.map((l, i) => (
                <motion.li
                  key={l.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="font-display font-bold text-[clamp(32px,8vw,52px)] text-white hover:text-gold transition-colors"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="flex gap-4 mt-10 flex-wrap justify-center">
              <Link to="/partner" onClick={() => setOpen(false)} className="font-ui font-bold text-sm px-6 py-3 rounded-full border-[1.5px] border-white text-white hover:bg-white hover:text-dark transition-all">Partner With Us</Link>
              <Link to="/products" onClick={() => setOpen(false)} className="font-ui font-bold text-sm px-6 py-3 rounded-full bg-gold text-dark hover:bg-amber transition-all">Shop Snikks →</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
