import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import FadeIn from '../components/FadeIn'

const timeline = [
  { year: '2019', title: 'The Blind Taste Test', body: 'Unlabelled bag at a food expo. 8/10 tasters guessed potato.' },
  { year: '2020', title: 'Farm Partnership', body: '130+ direct farm partnerships for traceable, year-round raw materials.' },
  { year: '2021', title: '18 Months of R&D', body: '60+ spices tested. Rice bran oil adopted. Chips that truly pop.' },
  { year: '2023', title: 'Snikks Launches', body: 'Six clean-label flavours hit the market to rival potato chips.' },
  { year: '2024', title: 'The B2B Engine', body: 'Co-packing and private-label lines open for retail brands.' },
]

function TimelineItem({ item }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div ref={ref} className="flex gap-6 py-8 border-b border-dark/8 last:border-0">
      {/* Dot */}
      <motion.div
        className="w-5 h-5 rounded-full border-[2.5px] border-gold shrink-0 mt-1"
        animate={inView ? { backgroundColor: '#F4C430', scale: 1.3 } : { backgroundColor: '#1A0F05', scale: 1 }}
        transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
      />
      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="block font-ui font-bold text-[11px] uppercase tracking-[0.1em] text-amber mb-2">{item.year}</span>
        <h3 className="font-display font-bold text-[22px] text-dark leading-tight mb-2.5">{item.title}</h3>
        <p className="font-body text-[15px] leading-[1.7] text-dark/68">{item.body}</p>
      </motion.div>
    </div>
  )
}

export default function Story() {
  return (
    <section id="story" className="bg-cream py-[clamp(80px,10vw,140px)]">
      <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left: sticky */}
          <div className="lg:sticky lg:top-[120px]">
            <FadeIn>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-0.5 bg-gold" />
                <span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">Our Story</span>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <h2 className="font-display font-extrabold text-h2 text-dark leading-[0.95] tracking-[-2px] mb-6">
                Where the land makes the crunch.
              </h2>
            </FadeIn>
            {[
              'The Narmada valley in Madhya Pradesh produces some of India\'s most mineral-rich bananas. High altitude, alluvial soil, and moderate humidity create a raw ingredient that chips differently — denser, crunchier, more flavourful.',
              'Crisp&Co. was born here — not in a boardroom, but in a family kitchen in Burhanpur, where a simple question changed everything: "Why do banana chips taste like banana chips?"',
              'Two years of R&D, 130+ farm partnerships, and six obsessively developed flavours later, Snikks became the answer. Clean-label, palm oil–free, and engineered to compete with the potato chip shelf.',
            ].map((p, i) => (
              <FadeIn key={i} delay={150 + i * 50}>
                <p className="font-body text-[17px] leading-[1.75] text-dark/72 mb-4">{p}</p>
              </FadeIn>
            ))}
            <FadeIn delay={300}>
              <div className="bg-forest rounded-2xl p-7 mt-8">
                <div className="font-ui font-bold text-[10px] uppercase tracking-[0.14em] text-amber mb-2.5">📍 Sourcing District</div>
                <h4 className="font-display font-semibold text-[20px] text-white mb-2">Burhanpur &amp; Khandwa, Madhya Pradesh</h4>
                <p className="font-body text-[13px] text-white/62 mb-4">130+ direct farm partners · Alluvial soil · Year-round supply</p>
                <div className="flex gap-2 flex-wrap">
                  {['Make in India', 'MP Proud', 'Farm to Shelf'].map(tag => (
                    <span key={tag} className="font-ui font-bold text-[10px] uppercase tracking-[0.08em] text-white px-3 py-1.5 rounded-full bg-white/12 border border-white/20">{tag}</span>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right: timeline */}
          <div>
            {timeline.map(item => <TimelineItem key={item.year} item={item} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
