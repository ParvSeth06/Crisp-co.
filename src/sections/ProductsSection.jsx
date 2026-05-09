import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import { useProducts } from '../hooks/useProducts'

function ProductCard({ product, delay = 0 }) {
  return (
    <FadeIn delay={delay}>
      <motion.div
        className="relative rounded-3xl overflow-hidden cursor-pointer min-h-[420px] flex flex-col group"
        style={{ background: `linear-gradient(135deg, ${product.bgFrom}, ${product.bgTo})` }}
        whileHover={{ y: -12, scale: 1.015 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      >
        {/* Top accent bar */}
        <div className="h-1 w-full shrink-0" style={{ background: product.accent }} />

        <div className="flex-1 flex flex-col px-7 pt-5">
          {/* Packet image */}
          <div className="flex-1 flex items-center justify-center py-5">
            <motion.img
              src={product.image}
              alt={`Snikks ${product.name} banana chips`}
              className="w-[150px] h-[210px] object-contain"
              style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))' }}
              initial={{ rotate: 8 }}
              whileHover={{ rotate: 4, y: -12, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            />
          </div>
        </div>

        {/* Card meta */}
        <div className="px-7 pb-7">
          <h3 className="font-display font-bold text-[22px] text-white leading-tight mb-1.5">{product.name}</h3>
          <p className="font-body text-[13px] text-white/62 leading-relaxed">{product.tagline}</p>
        </div>

        {/* Hover overlay */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center rounded-3xl"
          style={{ background: `${product.accent}e0` }}
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
        >
          <Link
            to={`/products#${product.slug}`}
            className="font-ui font-bold text-[14px] text-white px-7 py-3.5 rounded-full bg-black/40 backdrop-blur-sm border border-white/40 hover:bg-black/60 transition-colors"
          >
            View Flavor →
          </Link>
        </motion.div>
      </motion.div>
    </FadeIn>
  )
}

export default function ProductsSection() {
  const { products } = useProducts()
  return (
    <section id="products" className="bg-cream py-[clamp(80px,10vw,140px)]">
      <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-10 mb-16">
          <div className="flex-1 min-w-[280px]">
            <FadeIn>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-0.5 bg-gold" />
                <span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">The Products</span>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <h2 className="font-display font-black text-display text-dark leading-[0.95] tracking-[-2px]">
                Six flavors.
              </h2>
            </FadeIn>
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.filter(p => p.active !== false).map((p, i) => (
            <ProductCard key={p.slug} product={p} delay={i * 80} />
          ))}
        </div>

        <FadeIn delay={200} className="text-center mt-12">
          <Link
            to="/products"
            className="inline-flex items-center justify-center font-ui font-bold text-sm px-8 h-[52px] rounded-full bg-gold text-dark hover:bg-amber hover:-translate-y-0.5 transition-all duration-200"
          >
            See Full Catalogue →
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}
