import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import Ticker from '../components/Ticker'
import CertsStrip from '../components/CertsStrip'
import FadeIn from '../components/FadeIn'
import { useProducts } from '../hooks/useProducts'
import { useCart } from '../context/CartContext'

function AddToCart({ product }) {
  const { cart, addToCart, updateQty } = useCart()
  const qty = cart[product.slug] || 0

  if (qty === 0) {
    return (
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={() => addToCart(product.slug)}
        className="inline-flex items-center justify-center font-ui font-bold text-sm px-6 py-3 rounded-full transition-all"
        style={{ background: '#F4C430', color: '#1A0F05' }}
      >
        Add to Cart
      </motion.button>
    )
  }

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => updateQty(product.slug, qty - 1)}
        className="w-10 h-10 rounded-full font-ui font-bold text-[20px] text-dark flex items-center justify-center transition-colors"
        style={{ background: 'rgba(255,255,255,0.25)' }}
      >−</button>
      <AnimatePresence mode="wait">
        <motion.span
          key={qty}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          className="font-ui font-black text-[22px] text-white min-w-[36px] text-center"
        >{qty}</motion.span>
      </AnimatePresence>
      <button
        onClick={() => updateQty(product.slug, qty + 1)}
        className="w-10 h-10 rounded-full font-ui font-bold text-[20px] text-dark flex items-center justify-center transition-colors"
        style={{ background: '#F4C430' }}
      >+</button>
      <span className="font-body text-[13px] text-white/60 ml-2">₹{qty * (product.price || 50)}</span>
    </div>
  )
}

function DetailCard({ product }) {
  return (
    <FadeIn>
      <div
        id={product.slug}
        className="grid md:grid-cols-[280px_1fr] rounded-3xl overflow-hidden mb-6"
        style={{ background: `linear-gradient(135deg, ${product.bgFrom}, ${product.bgTo})` }}
      >
        <div className="flex items-center justify-center p-10 min-h-[260px]">
          <img
            src={product.image}
            alt={`Snikks ${product.name} banana chips`}
            className="w-[150px] h-[210px] object-contain"
            style={{ transform: 'rotate(8deg)', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))' }}
          />
        </div>
        <div className="p-10" style={{ background: 'rgba(0,0,0,0.25)' }}>
          <h2 className="font-display font-bold text-[clamp(28px,4vw,44px)] text-white mb-2">{product.name}</h2>
          <p className="font-body text-[16px] text-white/62 mb-6">{product.tagline}</p>
          <div className="mb-4">
            <h4 className="font-ui font-bold text-[11px] uppercase tracking-[0.1em] text-white/45 mb-2">Tasting Notes</h4>
            <p className="font-body text-[15px] text-white/72 leading-relaxed">{product.tastingNotes}</p>
          </div>
          <div className="mb-7">
            <h4 className="font-ui font-bold text-[11px] uppercase tracking-[0.1em] text-white/45 mb-2">Pairs With</h4>
            <p className="font-body text-[15px] text-white/72 leading-relaxed">{product.pairings}</p>
          </div>
          <div className="flex items-center gap-4 flex-wrap">
            <AddToCart product={product} />
            <span className="font-ui font-bold text-[12px] text-white/45">₹{product.price || 50} per packet</span>
          </div>
        </div>
      </div>
    </FadeIn>
  )
}

const quizSteps = [
  { q: 'How much heat do you like?', options: ['None at all', 'Just a kick', 'Turn it up!'] },
  { q: 'Your snacking mood?', options: ['Classic & familiar', 'Tangy & fun', 'Bold & complex'] },
  { q: 'Pick your vibe:', options: ['Everyday snack', 'Party bowl', 'Late-night craving'] },
]

const quizResults = {
  '000': { slug: 'salt-pepper', name: 'Salt & Pepper', reason: 'Pure, clean, and satisfying — the classic you keep reaching for.' },
  '001': { slug: 'cream-onion', name: 'Cream N Onion', reason: 'Mellow and crowd-friendly. The one everyone loves.' },
  '010': { slug: 'tomato-rasila', name: 'Tomato Rasila', reason: 'Bright tangy kick with a fun energy.' },
  '011': { slug: 'cocktail-masala', name: 'Cocktail Masala', reason: 'Complex, layered, made for party bowls.' },
  '100': { slug: 'mint-masala', name: 'Mint Masala', reason: 'Cool mint upfront, warming masala to finish.' },
  '101': { slug: 'peri-peri', name: 'Peri Peri', reason: 'All heat, all flavour. Built for late-night cravings.' },
  '110': { slug: 'cocktail-masala', name: 'Cocktail Masala', reason: 'Every note. One chip. Bold palates only.' },
  '111': { slug: 'peri-peri', name: 'Peri Peri', reason: 'Maximum heat, maximum flavour. You asked for it.' },
}

function FlavourFinder() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState([])
  const [result, setResult] = useState(null)

  const pick = (i) => {
    const next = [...answers, Math.min(i, 1)]
    if (step < quizSteps.length - 1) {
      setAnswers(next)
      setStep(s => s + 1)
    } else {
      const key = next.join('')
      setResult(quizResults[key] || quizResults['000'])
    }
  }

  const reset = () => { setStep(0); setAnswers([]); setResult(null) }

  return (
    <FadeIn>
      <div className="bg-dark rounded-3xl p-[clamp(40px,6vw,64px)] text-center mt-20">
        <h2 className="font-display font-extrabold text-[clamp(28px,4vw,48px)] text-white tracking-tight mb-3">Not sure which to try?</h2>
        <p className="font-body text-[17px] text-white/58 mb-10">Answer 3 quick questions and we'll find your perfect Snikks flavor.</p>

        {!result ? (
          <>
            <p className="font-display font-bold text-[24px] text-white mb-6">{quizSteps[step].q}</p>
            <div className="flex gap-3 justify-center flex-wrap">
              {quizSteps[step].options.map((opt, i) => (
                <motion.button
                  key={opt}
                  onClick={() => pick(i)}
                  className="px-6 py-3 rounded-full border-[1.5px] border-white/20 text-white font-ui font-bold text-[13px] tracking-[0.04em] hover:bg-gold hover:text-dark hover:border-gold transition-all"
                  whileTap={{ scale: 0.97 }}
                >
                  {opt}
                </motion.button>
              ))}
            </div>
            <div className="flex justify-center gap-1.5 mt-8">
              {quizSteps.map((_, i) => (
                <div key={i} className={`w-1.5 h-1.5 rounded-full transition-colors ${i <= step ? 'bg-gold' : 'bg-white/20'}`} />
              ))}
            </div>
          </>
        ) : (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="bg-white/5 rounded-2xl p-8">
            <h3 className="font-display font-bold text-[28px] text-gold mb-3">Your Flavor: {result.name}</h3>
            <p className="font-body text-[16px] text-white/65 mb-6">{result.reason}</p>
            <div className="flex gap-3 justify-center flex-wrap">
              <a href={`#${result.slug}`} className="inline-flex items-center justify-center font-ui font-bold text-sm px-7 py-3 rounded-full bg-gold text-dark hover:bg-amber transition-all">
                Explore {result.name} →
              </a>
              <button onClick={reset} className="px-7 py-3 rounded-full border-[1.5px] border-white/30 text-white font-ui font-bold text-sm hover:border-white/60 transition-colors">
                Try Again
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </FadeIn>
  )
}

export default function ProductsPage() {
  const { products } = useProducts()
  return (
    <>
      <Nav />
      {/* Page hero */}
      <div className="bg-cream-dark pt-36 pb-20">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-0.5 bg-gold" />
              <span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">The Products</span>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <h1 className="font-display font-black text-[clamp(44px,7vw,88px)] text-dark leading-[0.92] tracking-[-3px] mb-5">
              Six flavors.
            </h1>
          </FadeIn>
        </div>
      </div>

      <Ticker />

      {/* Detail cards */}
      <section className="bg-cream py-[clamp(60px,8vw,100px)]">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
          <FadeIn>
            <div className="flex items-center gap-3 mb-12">
              <span className="w-10 h-0.5 bg-gold" />
              <span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">Every Flavor, Up Close</span>
            </div>
          </FadeIn>
          {products.filter(p => p.active !== false).map(p => <DetailCard key={p.slug} product={p} />)}
          <FlavourFinder />
        </div>
      </section>

      <CertsStrip />

      {/* B2B callout */}
      <section className="bg-dark-2 py-[clamp(60px,8vw,100px)] text-center">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
          <FadeIn><div className="flex items-center gap-3 justify-center mb-5"><span className="w-10 h-0.5 bg-gold" /><span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">For Business</span></div></FadeIn>
          <FadeIn delay={100}><h2 className="font-display font-black text-display text-white tracking-[-2px] leading-[0.95] mb-5">Want to sell Snikks<br />under your brand?</h2></FadeIn>
          <FadeIn delay={200}><p className="font-body text-[18px] text-white/58 mb-9 max-w-[520px] mx-auto">Private-label and white-label manufacturing. MOQ from 500kg per SKU.</p></FadeIn>
          <FadeIn delay={300}><div className="flex gap-4 justify-center flex-wrap">
            <Link to="/partner" className="inline-flex items-center justify-center font-ui font-bold text-sm px-8 h-[52px] rounded-full bg-gold text-dark hover:bg-amber transition-all">Explore B2B Options →</Link>
            <a href="mailto:b2b@crispandco.in" className="inline-flex items-center justify-center font-ui font-bold text-sm px-8 h-[52px] rounded-full border-[1.5px] border-white text-white hover:bg-white hover:text-dark transition-all">Email Us Directly</a>
          </div></FadeIn>
        </div>
      </section>

      <Footer />
    </>
  )
}
