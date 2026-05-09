import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'

const features = [
  { icon: '🏷️', title: 'Private Label & White Label Manufacturing', body: 'Your brand, our chips. Full co-packing with custom packaging, label design support, and brand-specific spice profiles. MOQ from 500kg per SKU.' },
  { icon: '🚛', title: 'Consistent Bulk Supply from MP', body: '130+ farm partnerships, year-round raw material stability, cold-chain handling, and pan-India delivery infrastructure.' },
  { icon: '🔬', title: 'Co-Development & Custom Flavours', body: '4–6 weeks from brief to physical sample. 60+ tested spice combinations as your starting library.' },
  { icon: '📋', title: 'FSSAI Compliance & Clean Label Guarantee', body: 'Every batch ships with full FSSAI documentation. No artificial preservatives. Retailer-ready clean labels.' },
  { icon: '📈', title: 'Category Intelligence & GTM Support', body: 'Planogram advice, shelf placement data, and consumer research sharing — so your launch lands well.' },
]

const bStats = [
  { num: '130+', label: 'Farm Partners' },
  { num: '48hr', label: 'Quote TAT' },
  { num: '6+',   label: 'SKU Variants' },
  { num: '500kg', label: 'Min. MOQ' },
]

function FeatureRow({ feature, delay }) {
  return (
    <FadeIn direction="left" delay={delay}>
      <motion.div
        className="flex gap-5 p-6 border-l-[3px] border-transparent rounded-r-xl transition-all duration-250 cursor-default"
        whileHover={{ x: 8, borderLeftColor: '#F4C430', backgroundColor: 'rgba(244,196,48,0.05)' }}
      >
        <div className="text-[28px] w-10 shrink-0 flex justify-center pt-0.5">{feature.icon}</div>
        <div>
          <h4 className="font-display font-bold text-[18px] text-white mb-2 leading-tight">{feature.title}</h4>
          <p className="font-body text-[15px] leading-[1.7] text-white/58">{feature.body}</p>
        </div>
      </motion.div>
    </FadeIn>
  )
}

export default function B2BSection() {
  return (
    <section id="b2b" className="bg-dark-2 py-[clamp(80px,10vw,140px)]">
      <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
        <FadeIn>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-0.5 bg-gold" />
            <span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">For Business</span>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-[58%_42%] gap-16 items-start">
          {/* Left */}
          <div>
            <FadeIn delay={100}>
              <h2 className="font-display font-black text-display text-white leading-[0.95] tracking-[-2px] mb-12">
                Scale with India's banana chip specialist.
              </h2>
            </FadeIn>
            <div className="flex flex-col gap-1">
              {features.map((f, i) => <FeatureRow key={f.title} feature={f} delay={i * 80} />)}
            </div>
          </div>

          {/* Right: sticky CTA card */}
          <FadeIn direction="right" delay={200}>
            <div className="lg:sticky lg:top-[120px] bg-gold rounded-3xl p-10">
              <h3 className="font-display font-bold text-[26px] text-dark leading-tight mb-3">
                Ready to source banana chips at scale?
              </h3>
              <p className="font-body text-[15px] leading-[1.65] text-dark/72 mb-6">
                We work with retail brands, distributors, and private-label buyers. Get a quote in 48 hours — guaranteed.
              </p>
              <div className="flex flex-col gap-3 mb-8">
                <Link
                  to="/partner#quote-form"
                  className="flex items-center justify-center font-ui font-bold text-[13px] uppercase tracking-[0.06em] h-[52px] rounded-xl hover:-translate-y-0.5 transition-all"
                  style={{ background: '#1A0F05', color: '#FBF3E4' }}
                >
                  Get a Quote →
                </Link>
                <a
                  href="mailto:b2b@crispandco.in?subject=B2B Catalogue Request"
                  className="flex items-center justify-center font-ui font-bold text-[13px] uppercase tracking-[0.06em] h-[52px] rounded-xl border-[1.5px] border-dark text-dark bg-transparent hover:bg-dark hover:text-white transition-all"
                >
                  Download B2B Catalogue
                </a>
              </div>
              <div className="grid grid-cols-2 border border-dark/15 rounded-xl overflow-hidden">
                {bStats.map((s, i) => (
                  <div
                    key={s.label}
                    className="p-5"
                    style={{
                      borderRight: i % 2 === 0 ? '0.5px solid rgba(0,0,0,0.15)' : 'none',
                      borderBottom: i < 2 ? '0.5px solid rgba(0,0,0,0.15)' : 'none',
                    }}
                  >
                    <div className="font-display font-bold text-[30px] text-dark leading-none mb-1">{s.num}</div>
                    <div className="font-ui font-bold text-[10px] uppercase tracking-[0.1em] text-dark/55">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
