import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import Ticker from '../components/Ticker'
import CertsStrip from '../components/CertsStrip'
import FadeIn from '../components/FadeIn'

const timeline = [
  { year: '2019 🎯', title: 'The Blind Taste Test', body: 'Our founder passed around an unlabelled bag of banana chips at a food expo. 8 of 10 tasters guessed potato. The founding thesis was born.' },
  { year: '2020 🌱', title: 'Farm Partnership Programme', body: '130+ direct partnerships forged with farmers in Burhanpur and Khandwa — securing year-round raw material and above-mandi pricing for farmers.' },
  { year: '2021 🔬', title: '18 Months of R&D', body: '60+ spice combinations tested. 3 fryer configurations evaluated. Rice bran oil adopted — not because it was cheaper, but because it was right.' },
  { year: '2022 🎨', title: 'Brand Development', body: 'Snikks built from scratch to compete directly on the potato chip shelf. Six distinct flavour worlds. A brand designed to earn attention.' },
  { year: '2023 🚀', title: 'Snikks Launches', body: 'Six flavours, zero palm oil, shelf-ready retail brand. Snikks enters the market and wins the taste test again — this time with its own name.' },
  { year: '2024 📈', title: 'The B2B Engine', body: 'Private-label lines open for retail brands and exporters. Full FSSAI compliance documentation. MOQ from 500kg per SKU. 48hr quote TAT guaranteed.' },
]

const processSteps = [
  { n: '01', icon: '🍌', title: 'Bananas Arrive', body: 'Raw bananas from our 130+ farm partners in Burhanpur and Khandwa arrive at the unit within 24 hours of harvest — no cold-chain delay, no moisture loss.' },
  { n: '02', icon: '🚿', title: 'First Wash', body: 'Every incoming batch is thoroughly washed in clean running water to strip field dust, surface residue, and any handling contamination from transit.' },
  { n: '03', icon: '👩', title: 'Hand-Peeled by Female Workers', body: 'Skilled women from the local community hand-peel every single banana. This ensures consistent thickness, minimal flesh loss — and sustains livelihoods for 40+ women in Burhanpur.' },
  { n: '04', icon: '💧', title: 'Second Wash', body: 'Peeled bananas are washed again in treated water before entering the slicing line. Zero shortcuts on hygiene — at every stage.' },
  { n: '05', icon: '⚙️', title: 'Precision Sliced', body: 'Each banana passes through our calibrated slicer for perfectly uniform thickness. Uniform slices mean uniform frying — no half-raw, no over-crisp.' },
  { n: '06', icon: '🛢️', title: '100% Rice Bran Oil', body: 'Every batch is fried exclusively in cold-pressed rice bran oil. Zero palm oil. Zero compromise. Rice bran oil has a naturally high smoke point and a clean neutral flavour — ideal for snack frying.' },
  { n: '07', icon: '🌡️', title: '180°C — Exactly', body: 'Oil temperature is held at a precise 180°C throughout each fry cycle. Too low and the chips stay soft; too high and they burn. 180°C is the number we tested over 18 months.' },
  { n: '08', icon: '⏱️', title: '5-Minute Fry Window', body: 'Each batch fries for exactly 5 minutes. Long enough to lock in crunch. Short enough to preserve the banana\'s natural colour, aroma, and clean taste.' },
  { n: '09', icon: '🔄', title: 'Deoiling', body: 'Post-fry, chips pass through the centrifugal deoiler — spinning out residual surface oil so every packet is lighter, cleaner, and lower in fat than the industry average.' },
  { n: '10', icon: '🔍', title: 'Hand-Sorted for Quality', body: 'Quality workers inspect and sort each batch by hand — removing over-fried, discoloured, or broken chips. Only the perfect ones advance to flavouring. This is where most snack brands cut corners. We don\'t.' },
  { n: '11', icon: '🌶️', title: 'Tumble-Flavoured', body: 'Approved chips enter the flavour drum. Each of our six spice blends — refined over 60+ tested combinations — is applied with precision for an even, consistent coating on every chip.' },
  { n: '12', icon: '📦', title: 'Nitrogen-Flushed & Packed', body: 'Finished chips are packed in nitrogen-flushed pouches at the same facility — sealing in freshness, crunch, and a 6-month shelf life. FSSAI licensed. Shelf-ready. Traceable to source.' },
]

const farmers = [
  { icon: '👨‍🌾', title: 'Direct Procurement', location: 'Burhanpur District', body: 'We buy directly — no mandis, no middlemen. Farmers receive 15–20% above mandi price with guaranteed off-take for the full harvest.' },
  { icon: '🌱', title: 'Varietal Selection', location: 'Khandwa District', body: 'We work exclusively with Nendran and G9 Cavendish varieties — lower moisture content, denser flesh, and higher starch retention when sliced thin.' },
  { icon: '📋', title: 'Traceability System', location: 'Both Districts', body: 'Each batch is traceable to its source farm via a QR system on bulk packaging — giving B2B clients provenance documentation for their labels.' },
]

function TimelineItem({ item }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <div ref={ref} className="flex gap-6 py-8 border-b border-dark/8 last:border-0">
      <motion.div
        className="w-5 h-5 rounded-full border-[2.5px] border-gold shrink-0 mt-1"
        animate={inView ? { backgroundColor: '#F4C430', scale: 1.3 } : { backgroundColor: '#1A0F05', scale: 1 }}
        transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
      />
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

export default function StoryPage() {
  return (
    <>
      <Nav />

      {/* Hero */}
      <div className="bg-cream-dark pt-36 pb-20">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
          <FadeIn><div className="flex items-center gap-3 mb-5"><span className="w-10 h-0.5 bg-gold" /><span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">Our Story</span></div></FadeIn>
          <FadeIn delay={100}><h1 className="font-display font-black text-display text-dark leading-[0.92] tracking-[-3px] mb-6 max-w-[720px]">Where the land makes <em className="text-amber not-italic">the crunch.</em></h1></FadeIn>
          <FadeIn delay={200}><p className="font-body text-[18px] leading-[1.75] text-dark/65 max-w-[600px]">The story of a family kitchen in Burhanpur, a blind taste test that stunned a food expo, and a banana chip that changed how India snacks.</p></FadeIn>
        </div>
      </div>

      <Ticker />

      {/* Origin story */}
      <section className="bg-cream py-[clamp(80px,10vw,120px)]">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <FadeIn>
              <div className="flex items-center gap-3 mb-5"><span className="w-10 h-0.5 bg-gold" /><span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">The Beginning</span></div>
              <h2 className="font-display font-bold text-h2 text-dark tracking-[-1px] mb-6">A kitchen experiment that became a company.</h2>
              {['The Narmada valley in Madhya Pradesh produces some of India\'s most mineral-rich bananas. High altitude, alluvial soil, and moderate humidity create a raw ingredient that chips differently — denser, crunchier, more flavourful.', 'In 2019, our founder attended a food expo and passed around an unlabelled bag of banana chips. Eight of ten tasters guessed potato. That moment became the founding thesis of Crisp&Co.', 'Two years of R&D, 130+ farm partnerships, and six obsessively developed flavours later — Snikks became the answer. Clean-label, palm oil–free, and engineered to compete with the potato chip shelf.'].map((p, i) => (
                <p key={i} className="font-body text-[17px] leading-[1.75] text-dark/72 mb-4">{p}</p>
              ))}
            </FadeIn>
            <FadeIn direction="right" delay={150}>
              <div className="bg-dark rounded-3xl p-12 flex flex-col justify-between min-h-[400px]">
                <div>
                  <div className="text-5xl mb-5">🍌</div>
                  <h3 className="font-display font-extrabold text-[36px] text-gold leading-none mb-4">The Blind Test Stat</h3>
                  <p className="font-body text-[17px] leading-[1.75] text-white/65">8 out of 10 tasters at a food expo in 2019 identified Crisp&amp;Co. banana chips as potato chips — without any prompting.</p>
                </div>
                <div className="border-t border-white/10 pt-6 mt-6">
                  <div className="font-display font-black text-[72px] text-gold leading-none">80%</div>
                  <div className="font-ui font-bold text-[12px] uppercase tracking-[0.1em] text-white/40 mt-2">Tasters who thought it was potato</div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Map / Origin */}
      <section className="bg-forest py-[clamp(80px,10vw,120px)]">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="left">
              <div className="flex items-center gap-3 mb-5"><span className="w-10 h-0.5 bg-white/40" /><span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-white/50">Where We're From</span></div>
              <h2 className="font-display font-extrabold text-[clamp(32px,5vw,60px)] text-white leading-[0.95] tracking-[-2px] mb-6">Burhanpur &amp; Khandwa, MP.</h2>
              <p className="font-body text-[17px] leading-[1.75] text-white/68 mb-4">Two districts in the Narmada belt that account for a significant share of India's raw banana production. Alluvial soil, moderate altitude, and predictable monsoon create a starch-dense banana that fries with exceptional crunch.</p>
              <p className="font-body text-[17px] leading-[1.75] text-white/68 mb-6">We don't source nationally. We source locally, from farmers we know by name, so that every bag of Snikks carries a story that can be traced back to a specific field.</p>
              <div className="flex gap-2 flex-wrap">
                {['Burhanpur District','Khandwa District','Narmada Belt','Alluvial Soil'].map(tag => (
                  <span key={tag} className="font-ui font-bold text-[10px] uppercase tracking-[0.08em] text-white px-3 py-1.5 rounded-full bg-white/12 border border-white/20">{tag}</span>
                ))}
              </div>
            </FadeIn>
            <FadeIn direction="right" delay={150}>
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5">
                <img
                  src="/mp-map.png"
                  alt="Madhya Pradesh — Sourcing Districts: Burhanpur & Khandwa"
                  className="w-full object-contain"
                />
                <div className="px-6 py-5 flex items-center justify-between flex-wrap gap-3 border-t border-white/10">
                  <div className="font-ui font-bold text-[11px] uppercase tracking-[0.1em] text-amber">Sourcing Districts</div>
                  <div className="flex gap-4">
                    <span className="font-body text-[13px] text-white/70">📍 Burhanpur</span>
                    <span className="font-body text-[13px] text-white/70">📍 Khandwa</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Farmer stories */}
      <section className="bg-cream py-[clamp(80px,10vw,120px)]">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
          <FadeIn><div className="flex items-center gap-3 mb-4"><span className="w-10 h-0.5 bg-gold" /><span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">The Farmers</span></div></FadeIn>
          <FadeIn delay={100}><h2 className="font-display font-bold text-h2 text-dark tracking-[-1px] mb-4">130+ partners. One mission.</h2></FadeIn>
          <FadeIn delay={150}><p className="font-body text-[17px] leading-[1.75] text-dark/65 max-w-[560px] mb-14">Every Crisp&amp;Co. farmer receives a fixed-price contract, technical training, and advance payment.</p></FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {farmers.map((f, i) => (
              <FadeIn key={f.title} delay={i * 100}>
                <motion.div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(26,15,5,0.06)]" whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }}>
                  <div className="w-16 h-16 rounded-full bg-cream-dark flex items-center justify-center text-3xl mb-5">{f.icon}</div>
                  <h4 className="font-display font-bold text-[18px] text-dark mb-1">{f.title}</h4>
                  <div className="font-ui font-bold text-[11px] uppercase tracking-[0.08em] text-amber mb-3">{f.location}</div>
                  <p className="font-body text-[14px] leading-[1.65] text-dark/65">{f.body}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Full timeline */}
      <section className="bg-cream-dark py-[clamp(80px,10vw,120px)]">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <div className="lg:sticky lg:top-[120px]">
              <FadeIn><div className="flex items-center gap-3 mb-5"><span className="w-10 h-0.5 bg-gold" /><span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">The Journey</span></div></FadeIn>
              <FadeIn delay={100}><h2 className="font-display font-extrabold text-display text-dark leading-[0.95] tracking-[-2px] mb-6">Five years to get here.</h2></FadeIn>
              <FadeIn delay={150}><p className="font-body text-[17px] leading-[1.75] text-dark/72 mb-8">From a blind taste test in 2019 to a full B2B operation in 2024 — built one decision at a time.</p></FadeIn>
              <FadeIn delay={200}>
                <div className="bg-forest rounded-2xl p-7">
                  <div className="font-ui font-bold text-[10px] uppercase tracking-[0.14em] text-amber mb-2.5">📍 Sourcing District</div>
                  <h4 className="font-display font-semibold text-[20px] text-white mb-2">Burhanpur &amp; Khandwa, MP</h4>
                  <p className="font-body text-[13px] text-white/62 mb-4">130+ direct farm partners · Alluvial soil · Year-round supply</p>
                  <div className="flex gap-2 flex-wrap">{['Make in India','MP Proud','Farm to Shelf'].map(t => <span key={t} className="font-ui font-bold text-[10px] uppercase text-white px-3 py-1.5 rounded-full bg-white/12 border border-white/20">{t}</span>)}</div>
                </div>
              </FadeIn>
            </div>
            <div>{timeline.map(item => <TimelineItem key={item.year} item={item} />)}</div>
          </div>
        </div>
      </section>

      {/* Video placeholder */}
      <section className="bg-dark py-[clamp(80px,10vw,120px)]">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
          <FadeIn><div className="flex items-center gap-3 mb-4"><span className="w-10 h-0.5 bg-gold" /><span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">The Film</span></div></FadeIn>
          <FadeIn delay={100}><h2 className="font-display font-bold text-h2 text-white tracking-[-1px] mb-4">See the farm. Smell the crunch.</h2></FadeIn>
          <FadeIn delay={200}>
            <div className="relative rounded-3xl overflow-hidden cursor-pointer" style={{ aspectRatio: '16/9', background: 'var(--color-dark)' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-gold/15 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="w-20 h-20 rounded-full bg-gold flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <div style={{ borderStyle: 'solid', borderWidth: '12px 0 12px 22px', borderColor: 'transparent transparent transparent #1A0F05', marginLeft: '4px' }} />
                </motion.div>
              </div>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-ui font-bold text-[12px] uppercase tracking-[0.1em] text-white/50 whitespace-nowrap">
                Crisp&amp;Co. Origin Story — MP Banana Belt — Coming Soon
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* From Farm to Packet — production process */}
      <section className="bg-dark py-[clamp(80px,10vw,140px)]">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-0.5 bg-gold" />
              <span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">How We Make Snikks</span>
            </div>
          </FadeIn>
          <FadeIn delay={80}>
            <h2 className="font-display font-black text-[clamp(36px,5.5vw,72px)] text-white leading-[0.93] tracking-[-2px] mb-4">
              From Farm<br /><em className="text-gold not-italic">to Packet.</em>
            </h2>
          </FadeIn>
          <FadeIn delay={140}>
            <p className="font-body text-[17px] leading-[1.75] text-white/55 max-w-[540px] mb-20">
              Every bag of Snikks passes through 12 controlled steps inside our Burhanpur unit. Here's exactly what happens — nothing hidden.
            </p>
          </FadeIn>

          {/* Steps grid — alternating cards */}
          <div className="relative">
            {/* Vertical connector line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-white/8" style={{ transform: 'translateX(-0.5px)' }} />

            <div className="flex flex-col gap-10">
              {processSteps.map((step, i) => {
                const isRight = i % 2 === 1
                return (
                  <FadeIn key={step.n} direction={isRight ? 'right' : 'left'} delay={i * 60}>
                    <div className={`grid lg:grid-cols-2 gap-8 items-center ${isRight ? '' : ''}`}>
                      {/* Card — alternates side on desktop */}
                      <div className={`${isRight ? 'lg:order-2' : 'lg:order-1'} bg-white/5 border border-white/10 rounded-2xl p-8 flex gap-6 items-start hover:bg-white/8 transition-colors`}>
                        <div className="w-14 h-14 rounded-xl bg-gold/15 border border-gold/25 flex items-center justify-center text-[26px] shrink-0">
                          {step.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="font-ui font-black text-[11px] uppercase tracking-[0.12em] text-gold">Step {step.n}</span>
                          </div>
                          <h3 className="font-display font-bold text-[21px] text-white leading-tight mb-2">{step.title}</h3>
                          <p className="font-body text-[14px] leading-[1.7] text-white/60">{step.body}</p>
                        </div>
                      </div>

                      {/* Centre dot on desktop */}
                      <div className={`hidden lg:flex ${isRight ? 'lg:order-1 justify-end' : 'lg:order-2 justify-start'} items-center`}>
                        <div className="relative flex items-center">
                          {!isRight && <div className="w-12 h-px bg-white/15 mr-0" />}
                          <div className="w-8 h-8 rounded-full bg-dark border-[2px] border-gold flex items-center justify-center z-10 shrink-0">
                            <div className="w-2.5 h-2.5 rounded-full bg-gold" />
                          </div>
                          {isRight && <div className="w-12 h-px bg-white/15 ml-0" />}
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                )
              })}
            </div>
          </div>

          {/* Bottom callout */}
          <FadeIn delay={200}>
            <div className="mt-20 bg-gold/10 border border-gold/25 rounded-2xl px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="text-4xl shrink-0">🏆</div>
              <div>
                <h4 className="font-display font-bold text-[20px] text-gold mb-1.5">Zero compromise. Every batch.</h4>
                <p className="font-body text-[15px] leading-[1.7] text-white/60">No batch leaves our unit without passing the full 12-step process. Every bag you open is the result of this exact sequence.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <CertsStrip />

      {/* CTA band */}
      <section className="bg-cream py-[clamp(60px,8vw,100px)] text-center">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
          <FadeIn><div className="flex items-center gap-3 justify-center mb-5"><span className="w-10 h-0.5 bg-gold" /><span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">What's Next</span></div></FadeIn>
          <FadeIn delay={100}><h2 className="font-display font-bold text-h2 text-dark tracking-[-1px] mb-5">Taste the story.</h2></FadeIn>
          <FadeIn delay={200}><div className="flex gap-4 justify-center flex-wrap mt-6">
            <Link to="/products" className="inline-flex items-center justify-center font-ui font-bold text-sm px-8 h-[52px] rounded-full bg-gold text-dark hover:bg-amber transition-all">Explore Snikks Flavors →</Link>
            <Link to="/partner" className="inline-flex items-center justify-center font-ui font-bold text-sm px-8 h-[52px] rounded-full border-[1.5px] border-dark text-dark hover:bg-dark hover:text-white transition-all">Partner With Us</Link>
          </div></FadeIn>
        </div>
      </section>

      <Footer />
    </>
  )
}
