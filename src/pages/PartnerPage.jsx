import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import Ticker from '../components/Ticker'
import CertsStrip from '../components/CertsStrip'
import FadeIn from '../components/FadeIn'

const processSteps = [
  { n: 1, title: 'Brief', body: 'Share your brand brief, target market, packaging preferences, and flavour direction. We respond within 48 hours with a capability deck.' },
  { n: 2, title: 'Sample', body: 'We develop a physical sample within 4–6 weeks using our 60+ tested spice library. You receive chips, not a PDF.' },
  { n: 3, title: 'Approval', body: 'Iterate until perfect. We revise spice balance, crunch profile, and packaging until sign-off — no hidden charges for revisions.' },
  { n: 4, title: 'Production', body: 'Full batch production with FSSAI documentation, shelf-life testing, and cold-chain delivery to your warehouse.' },
]

const specs = [
  ['Minimum Order Quantity (MOQ)', '500 kg per SKU', true],
  ['Sample Lead Time', '4–6 weeks from brief sign-off', false],
  ['Production Lead Time', '3–4 weeks from sample approval', false],
  ['Flavours Available', '6 standard + custom development', false],
  ['Frying Medium', '100% Rice Bran Oil — Zero Palm Oil', true],
  ['Preservatives', 'None — clean label', false],
  ['Shelf Life', '6 months from manufacture date', false],
  ['Packaging Options', '25g · 40g · 80g · 150g · 500g bulk', false],
  ['Label Design Support', 'In-house design team available', false],
  ['Regulatory Compliance', 'FSSAI Licensed · GMP Certified', true],
  ['Origin', 'Burhanpur & Khandwa, Madhya Pradesh', false],
  ['Delivery', 'Pan-India cold-chain logistics', false],
  ['Quote Response Time', '48 hours guaranteed', true],
]

function B2BForm() {
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.target)
    const errs = {}
    ;['name', 'company', 'email', 'phone', 'inqType', 'requirements'].forEach(k => {
      if (!data.get(k)?.trim()) errs[k] = true
    })
    if (data.get('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.get('email'))) errs.email = true
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
  }

  if (submitted) return (
    <div className="text-center py-16 px-6">
      <div className="text-5xl mb-4">🍌</div>
      <h3 className="font-display font-bold text-[28px] text-dark mb-2">Enquiry received!</h3>
      <p className="font-body text-[16px] text-dark/65">Our B2B team will respond within 48 hours with a capability deck, pricing guide, and sample timeline.</p>
    </div>
  )

  const f = (name, label, placeholder, type = 'text') => (
    <div className="flex flex-col gap-1.5">
      <label className="font-ui font-bold text-[11px] uppercase tracking-[0.08em] text-dark/55">{label}</label>
      <input name={name} type={type} placeholder={placeholder} className={`w-full px-4 py-3 rounded-xl border-[1.5px] font-body text-[15px] text-dark bg-cream outline-none transition-colors ${errors[name] ? 'border-[#CC3010]' : 'border-dark/12 focus:border-amber focus:bg-white'}`} onChange={() => setErrors(p => ({ ...p, [name]: false }))} />
    </div>
  )

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid sm:grid-cols-2 gap-4">{f('name','Name *','Your name')}{f('company','Company *','Company name')}</div>
      <div className="grid sm:grid-cols-2 gap-4">{f('email','Email *','work@company.com','email')}{f('phone','Phone / WhatsApp *','+91 98765 43210','tel')}</div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="font-ui font-bold text-[11px] uppercase tracking-[0.08em] text-dark/55">Inquiry Type *</label>
          <select name="inqType" className={`w-full px-4 py-3 rounded-xl border-[1.5px] font-body text-[15px] text-dark bg-cream outline-none focus:border-amber ${errors.inqType ? 'border-[#CC3010]' : 'border-dark/12'}`} onChange={() => setErrors(p => ({ ...p, inqType: false }))}>
            <option value="">Select type…</option>
            {['Private Label','Bulk Sourcing','Distribution','Custom Flavour','Export'].map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
        {f('volume','Est. Monthly Volume (kg)','e.g. 2000 kg')}
      </div>
      {f('market','Target Market / Region','e.g. Maharashtra, Export — Middle East')}
      <div className="flex flex-col gap-1.5">
        <label className="font-ui font-bold text-[11px] uppercase tracking-[0.08em] text-dark/55">Requirements *</label>
        <textarea name="requirements" rows={5} placeholder="Describe your requirements, packaging needs, flavour preferences…" className={`w-full px-4 py-3 rounded-xl border-[1.5px] font-body text-[15px] text-dark bg-cream outline-none resize-y transition-colors ${errors.requirements ? 'border-[#CC3010]' : 'border-dark/12 focus:border-amber focus:bg-white'}`} onChange={() => setErrors(p => ({ ...p, requirements: false }))} />
      </div>
      <button type="submit" className="w-full h-[52px] rounded-xl bg-dark text-white font-ui font-bold text-sm uppercase tracking-[0.06em] hover:bg-dark-2 hover:-translate-y-0.5 transition-all">Submit B2B Enquiry →</button>
    </form>
  )
}

export default function PartnerPage() {
  return (
    <>
      <Nav />

      {/* Hero */}
      <div
        className="bg-dark pt-40 pb-24 text-center"
        style={{ backgroundImage: 'linear-gradient(to bottom, rgba(26,15,5,0.92), rgba(26,15,5,0.97)), url(https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=1920&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
          <FadeIn><div className="flex items-center gap-3 justify-center mb-5"><span className="w-10 h-0.5 bg-gold" /><span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">For Business</span></div></FadeIn>
          <FadeIn delay={100}>
            <h1 className="font-display font-black text-[clamp(44px,8vw,100px)] text-white leading-[0.92] tracking-[-3px] mb-5">
              Your brand.<br /><span className="text-gold italic">Our chips.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={200}><p className="font-body text-[18px] leading-[1.7] text-white/62 max-w-[560px] mx-auto mb-9">India's premium banana chip manufacturer. Private label, bulk sourcing, and custom flavour development — FSSAI-compliant, from India's banana belt.</p></FadeIn>
          <FadeIn delay={350}><div className="flex gap-4 justify-center flex-wrap mb-10">
            <a href="#quote-form" className="inline-flex items-center justify-center font-ui font-bold text-sm px-8 h-[52px] rounded-full bg-gold text-dark hover:bg-amber transition-all">Get a Quote →</a>
            <a href="#process" className="inline-flex items-center justify-center font-ui font-bold text-sm px-8 h-[52px] rounded-full border-[1.5px] border-white text-white hover:bg-white hover:text-dark transition-all">See How It Works</a>
          </div></FadeIn>
          <FadeIn delay={500}><div className="flex gap-2.5 justify-center flex-wrap">
            {['🏛️ FSSAI Licensed','✅ GMP Certified','🌿 Zero Palm Oil','📦 MOQ 500kg','⚡ 48hr Quote TAT'].map(b => (
              <span key={b} className="font-ui font-semibold text-[11px] text-white/85 px-3.5 py-1.5 rounded-full bg-black/38 border border-white/10">{b}</span>
            ))}
          </div></FadeIn>
        </div>
      </div>

      <Ticker />

      {/* Process */}
      <section id="process" className="bg-cream py-[clamp(80px,10vw,120px)]">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
          <FadeIn><div className="flex items-center gap-3 mb-4"><span className="w-10 h-0.5 bg-gold" /><span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">How It Works</span></div></FadeIn>
          <FadeIn delay={100}><h2 className="font-display font-bold text-h2 text-dark tracking-[-1px] mb-14">Four steps to your shelf.</h2></FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((s, i) => (
              <FadeIn key={s.n} delay={i * 100}>
                <motion.div className="bg-white rounded-2xl p-9 text-center shadow-[0_2px_20px_rgba(26,15,5,0.06)]" whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }}>
                  <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center font-display font-extrabold text-[20px] text-dark mx-auto mb-5">{s.n}</div>
                  <h3 className="font-display font-bold text-[20px] text-dark mb-3">{s.title}</h3>
                  <p className="font-body text-[14px] leading-[1.65] text-dark/60">{s.body}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="bg-dark-2 py-[clamp(80px,10vw,120px)]">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
          <FadeIn><div className="flex items-center gap-3 mb-4"><span className="w-10 h-0.5 bg-gold" /><span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">Specifications</span></div></FadeIn>
          <FadeIn delay={100}><h2 className="font-display font-bold text-h2 text-white tracking-[-1px] mb-10">Everything you need to know.</h2></FadeIn>
          <FadeIn delay={200}>
            <table className="w-full border-collapse">
              <thead>
                <tr><th className="font-ui font-bold text-[11px] uppercase tracking-[0.1em] text-white/45 text-left px-5 py-3.5 border-b border-white/8">Parameter</th><th className="font-ui font-bold text-[11px] uppercase tracking-[0.1em] text-white/45 text-left px-5 py-3.5 border-b border-white/8">Details</th></tr>
              </thead>
              <tbody>
                {specs.map(([param, detail, highlight]) => (
                  <tr key={param} className="hover:bg-white/3 transition-colors">
                    <td className="font-body text-[15px] font-semibold text-white px-5 py-4.5 border-b border-white/6">{param}</td>
                    <td className={`font-body text-[15px] px-5 py-4.5 border-b border-white/6 ${highlight ? 'text-gold font-bold' : 'text-white/80'}`}>{detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </FadeIn>
        </div>
      </section>

      {/* Founder note */}
      <section className="bg-cream-dark py-[clamp(80px,10vw,120px)]">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
          <FadeIn><div className="flex items-center gap-3 justify-center mb-8"><span className="w-10 h-0.5 bg-gold" /><span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">A Word From the Founder</span></div></FadeIn>
          <FadeIn delay={100}>
            <div className="max-w-[820px] mx-auto text-center bg-white rounded-3xl p-[clamp(36px,5vw,64px)] shadow-[0_4px_40px_rgba(26,15,5,0.07)]">
              <p className="font-display italic font-normal text-[clamp(20px,3vw,30px)] text-dark leading-[1.4] mb-8 relative pl-8">
                <span className="absolute top-3 left-0 text-[80px] text-gold leading-0 font-serif not-italic">"</span>
                We started Crisp&amp;Co. because we believed India's banana belt deserved to be on the global snack map. When you partner with us, you're not buying chips — you're buying a story your consumers will want to share.
              </p>
              <div className="font-display font-bold text-[18px] text-dark mb-1">Founder, Crisp&amp;Co.</div>
              <div className="font-ui font-bold text-[11px] uppercase tracking-[0.1em] text-amber">Burhanpur, Madhya Pradesh</div>
            </div>
          </FadeIn>
        </div>
      </section>

      <CertsStrip />

      {/* Quote form */}
      <section id="quote-form" className="bg-cream py-[clamp(80px,10vw,120px)]">
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <div>
              <FadeIn><div className="flex items-center gap-3 mb-4"><span className="w-10 h-0.5 bg-gold" /><span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">Get a Quote</span></div></FadeIn>
              <FadeIn delay={100}><h2 className="font-display font-black text-[clamp(40px,5vw,64px)] text-dark leading-[0.95] tracking-[-2px] mb-5">Let's work together.</h2></FadeIn>
              <FadeIn delay={150}><p className="font-body text-[17px] leading-[1.75] text-dark/68 mb-8">Fill in the form and our B2B team will respond within 48 hours with a full capability deck, pricing guide, and sample timeline.</p></FadeIn>
              <FadeIn delay={200}>
                <div className="flex flex-col gap-4 mb-6">
                  {[{icon:'📧',label:'B2B Enquiries',val:'b2b@crispandco.in',href:'mailto:b2b@crispandco.in'},{icon:'📱',label:'WhatsApp',val:'+91 99999 99999',href:'https://wa.me/919999999999'},{icon:'📍',label:'Based In',val:'Burhanpur, Madhya Pradesh'}].map(i => (
                    <div key={i.label} className="flex items-start gap-3.5">
                      <span className="text-lg w-5 shrink-0 mt-0.5">{i.icon}</span>
                      <div><span className="block font-ui font-bold text-[10px] uppercase tracking-[0.1em] text-amber mb-0.5">{i.label}</span>{i.href ? <a href={i.href} className="font-body text-[15px] text-dark font-medium hover:opacity-70 transition-opacity">{i.val}</a> : <span className="font-body text-[15px] text-dark font-medium">{i.val}</span>}</div>
                    </div>
                  ))}
                </div>
              </FadeIn>
              <FadeIn delay={250}>
                <div className="bg-forest rounded-xl px-6 py-5">
                  <div className="font-ui font-bold text-[11px] uppercase tracking-[0.1em] text-gold mb-2">⚡ Response Commitment</div>
                  <p className="font-body text-[14px] leading-[1.6] text-white/72">All enquiries responded to within 24 hours. We'll include a capability deck, pricing range, and sample timeline.</p>
                </div>
              </FadeIn>
            </div>
            <FadeIn direction="right" delay={200}>
              <div className="bg-white rounded-2xl p-9 shadow-[0_4px_40px_rgba(26,15,5,0.06)]">
                <B2BForm />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
