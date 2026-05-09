import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function stagger(i) {
  return { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: i * 0.12 + 0.1, ease: [0.16, 1, 0.3, 1] } }
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(26,15,5,0.78) 50%, rgba(26,15,5,0.22) 100%), url('/hero-bg.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center top',
      }}
    >
      <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)] w-full py-16">
        <div className="grid lg:grid-cols-[55%_1fr] gap-10 items-center">
          {/* Left */}
          <div className="flex flex-col">
            {/* Headline */}
            <div className="mb-6">
              {[
                { text: 'Tastes like', italic: false },
                { text: 'potato.', italic: true },
                { text: 'Born from banana.', italic: false },
              ].map((line, i) => (
                <motion.span
                  key={i}
                  className={`block font-display font-black text-hero leading-[0.93] tracking-[-3px] ${line.italic ? 'italic text-gold' : 'text-white'}`}
                  {...stagger(i + 1)}
                >
                  {line.text}
                </motion.span>
              ))}
            </div>

            {/* Body */}
            <motion.p className="font-body text-[17px] leading-[1.75] text-white/72 max-w-[480px] mb-8" {...stagger(4)}>
              Crisp&amp;Co. crafts premium banana chips from the heart of India's richest
              banana-growing region.
            </motion.p>

            {/* CTAs */}
            <motion.div className="flex gap-4 flex-wrap mb-8" {...stagger(5)}>
              <Link to="/products" className="inline-flex items-center justify-center font-ui font-bold text-sm px-8 h-[52px] rounded-full bg-gold text-dark hover:bg-amber transition-all duration-200 hover:-translate-y-0.5">
                Shop Snikks →
              </Link>
              <Link to="/partner" className="inline-flex items-center justify-center font-ui font-bold text-sm px-8 h-[52px] rounded-full bg-white text-dark hover:bg-cream transition-all duration-200">
                Partner With Us
              </Link>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  )
}
