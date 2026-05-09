import { useRef, useState, useEffect } from 'react'
import { useInView } from 'framer-motion'
import FadeIn from '../components/FadeIn'

const stats = [
  { target: 130, suffix: '+', label: 'Direct Farm Partners', sub: 'Burhanpur & Khandwa, MP' },
  { target: 6,   suffix: '',  label: 'Bold Snikks Flavors', sub: 'Competing vs. potato chip profiles' },
  { target: 70,  suffix: '%', label: 'Lower Water Footprint', sub: 'vs. equivalent potato crop yield' },
  { target: 0,   suffix: 'g', label: 'Trans Fat per Serve', sub: 'Rice bran oil fry, clean label' },
]

function CounterCard({ stat }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (stat.target === 0) return
    let start = null
    const duration = 1500
    const raf = (ts) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(eased * stat.target))
      if (p < 1) requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
  }, [inView, stat.target])

  return (
    <div
      ref={ref}
      className="relative bg-dark-2 rounded-2xl p-8 overflow-hidden transition-transform duration-300 hover:-translate-y-2"
    >
      <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: 'linear-gradient(to right, #F4C430, #E8951A)' }} />
      <div className="font-display font-black text-[60px] leading-none text-gold mb-2">
        {stat.target === 0 ? '0g' : `${count}${stat.suffix}`}
      </div>
      <div className="font-ui font-bold text-[13px] text-white mb-1">{stat.label}</div>
      <div className="font-body text-[12px] text-white/45">{stat.sub}</div>
    </div>
  )
}

export default function WhyBanana() {
  return (
    <section id="why" className="bg-dark py-[clamp(80px,10vw,140px)]">
      <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
        <FadeIn>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-0.5 bg-gold" />
            <span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">Why Banana</span>
          </div>
        </FadeIn>
        <FadeIn delay={100}>
          <h2 className="font-display font-black text-display text-white leading-[0.95] tracking-[-2px] mb-4">The smarter crunch.</h2>
        </FadeIn>
        <FadeIn delay={150}>
          <p className="font-body text-[18px] text-white/55 mb-16 max-w-[560px]">We're not anti-potato. We're pro-better.</p>
        </FadeIn>

        {/* Comparison */}
        <FadeIn delay={200}>
          <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 items-center mb-20">
            {/* Banana card */}
            <div className="rounded-2xl p-10 overflow-hidden" style={{ background: '#1A3A1C' }}>
              <div className="h-[3px] -mx-10 -mt-10 mb-7" style={{ background: 'linear-gradient(to right, #F4C430, #E8951A)' }} />
              <div className="flex items-center gap-2.5 mb-4">
                <span className="text-2xl">🍌</span>
                <span className="font-ui font-bold text-[11px] uppercase tracking-[0.1em] text-amber">Snikks Banana Chips</span>
              </div>
              <h3 className="font-display font-bold text-[22px] text-white mb-6">The smarter crunch.</h3>
              <ul className="space-y-3.5">
                {['4g fibre per 30g serve', 'Zero cholesterol — rice bran oil fry', 'Lower glycemic index vs potato', 'Traceable to specific MP farm district'].map(item => (
                  <li key={item} className="flex items-start gap-2.5 font-body text-[15px] text-white/85">
                    <span className="text-gold shrink-0 mt-0.5">✦</span>{item}
                  </li>
                ))}
              </ul>
            </div>

            {/* VS badge */}
            <div className="hidden md:flex w-14 h-14 rounded-full bg-gold items-center justify-center font-ui font-black text-[15px] text-dark shadow-[0_4px_20px_rgba(244,196,48,0.5)] shrink-0">VS</div>

            {/* Potato card */}
            <div className="rounded-2xl p-10 overflow-hidden bg-cream-dark">
              <div className="h-[3px] -mx-10 -mt-10 mb-7 bg-dark/8" />
              <div className="flex items-center gap-2.5 mb-4">
                <span className="text-2xl">🥔</span>
                <span className="font-ui font-bold text-[11px] uppercase tracking-[0.1em] text-dark/50">Conventional Potato Chips</span>
              </div>
              <h3 className="font-display font-bold text-[22px] text-dark mb-6">The familiar choice.</h3>
              <ul className="space-y-3.5">
                {['High water content → more oil absorption', 'Palm oil in most mass-market brands', 'Generic agricultural origin', 'No regional identity story'].map(item => (
                  <li key={item} className="flex items-start gap-2.5 font-body text-[15px] text-dark/65">
                    <span className="text-dark/30 shrink-0 mt-0.5">—</span>{item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <FadeIn key={s.label} delay={i * 80}>
              <CounterCard stat={s} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
