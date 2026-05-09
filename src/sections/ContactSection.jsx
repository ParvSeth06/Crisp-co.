import { useState } from 'react'
import FadeIn from '../components/FadeIn'

function ContactItem({ icon, label, value, href }) {
  const content = (
    <div className="flex items-start gap-3.5">
      <span className="text-lg w-5 shrink-0 mt-0.5">{icon}</span>
      <div>
        <span className="block font-ui font-bold text-[10px] uppercase tracking-[0.1em] text-amber mb-0.5">{label}</span>
        <span className="font-body text-[15px] text-dark font-medium">{value}</span>
      </div>
    </div>
  )
  return href ? <a href={href} className="hover:opacity-75 transition-opacity">{content}</a> : <div>{content}</div>
}

function ContactForm({ type }) {
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = (data) => {
    const e = {}
    if (!data.get('name')?.trim()) e.name = true
    if (!data.get('email')?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.get('email'))) e.email = true
    if (type === 'b2b') {
      if (!data.get('company')?.trim()) e.company = true
      if (!data.get('phone')?.trim()) e.phone = true
      if (!data.get('inqType')?.trim()) e.inqType = true
      if (!data.get('requirements')?.trim()) e.requirements = true
    } else {
      if (!data.get('message')?.trim()) e.message = true
    }
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.target)
    const errs = validate(data)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
  }

  const field = (name, label, placeholder, type = 'text', required = false) => (
    <div className="flex flex-col gap-1.5">
      <label className="font-ui font-bold text-[11px] uppercase tracking-[0.08em] text-dark/55">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className={`w-full px-4 py-3 rounded-xl border-[1.5px] font-body text-[15px] text-dark bg-cream outline-none transition-colors ${errors[name] ? 'border-peri-peri' : 'border-dark/12 focus:border-amber focus:bg-white'}`}
        onChange={() => setErrors(p => ({ ...p, [name]: false }))}
      />
    </div>
  )

  if (submitted) {
    return (
      <div className="text-center py-12 px-6">
        <div className="text-5xl mb-4">🍌</div>
        <h3 className="font-display font-bold text-[28px] text-dark mb-2">Message received!</h3>
        <p className="font-body text-[16px] text-dark/65">
          We'll crunch through your inquiry and get back to you within {type === 'b2b' ? '48 hours' : '24 hours'}.
        </p>
      </div>
    )
  }

  if (type === 'consumer') {
    return (
      <form onSubmit={handleSubmit} className="space-y-4 pt-2" noValidate>
        <div className="grid sm:grid-cols-2 gap-4">
          {field('name', 'Name *', 'Your name', 'text', true)}
          {field('phone', 'Phone', '+91 98765 43210', 'tel')}
        </div>
        {field('email', 'Email *', 'you@email.com', 'email', true)}
        <div className="flex flex-col gap-1.5">
          <label className="font-ui font-bold text-[11px] uppercase tracking-[0.08em] text-dark/55">Topic</label>
          <select name="topic" className="w-full px-4 py-3 rounded-xl border-[1.5px] border-dark/12 font-body text-[15px] text-dark bg-cream outline-none focus:border-amber">
            <option value="">Select topic…</option>
            {['Product Enquiry', 'Where to Buy', 'Feedback', 'Other'].map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-ui font-bold text-[11px] uppercase tracking-[0.08em] text-dark/55">Message *</label>
          <textarea name="message" rows={4} placeholder="Tell us what's on your mind…" className={`w-full px-4 py-3 rounded-xl border-[1.5px] font-body text-[15px] text-dark bg-cream outline-none resize-y transition-colors ${errors.message ? 'border-peri-peri' : 'border-dark/12 focus:border-amber focus:bg-white'}`} onChange={() => setErrors(p => ({ ...p, message: false }))} />
        </div>
        <button type="submit" className="w-full h-[52px] rounded-xl bg-dark text-white font-ui font-bold text-sm uppercase tracking-[0.06em] hover:bg-dark-2 hover:-translate-y-0.5 transition-all">Send Message →</button>
      </form>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 pt-2" noValidate>
      <div className="grid sm:grid-cols-2 gap-4">
        {field('name', 'Name *', 'Your name', 'text', true)}
        {field('company', 'Company *', 'Company name', 'text', true)}
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {field('email', 'Email *', 'work@company.com', 'email', true)}
        {field('phone', 'Phone / WhatsApp *', '+91 98765 43210', 'tel', true)}
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="font-ui font-bold text-[11px] uppercase tracking-[0.08em] text-dark/55">Inquiry Type *</label>
          <select name="inqType" className={`w-full px-4 py-3 rounded-xl border-[1.5px] font-body text-[15px] text-dark bg-cream outline-none focus:border-amber ${errors.inqType ? 'border-peri-peri' : 'border-dark/12'}`} onChange={() => setErrors(p => ({ ...p, inqType: false }))}>
            <option value="">Select type…</option>
            {['Private Label', 'Bulk Sourcing', 'Distribution', 'Custom Flavour', 'Export'].map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
        {field('volume', 'Est. Monthly Volume (kg)', 'e.g. 2000 kg')}
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="font-ui font-bold text-[11px] uppercase tracking-[0.08em] text-dark/55">Requirements *</label>
        <textarea name="requirements" rows={4} placeholder="Describe your requirements, packaging needs, target market…" className={`w-full px-4 py-3 rounded-xl border-[1.5px] font-body text-[15px] text-dark bg-cream outline-none resize-y transition-colors ${errors.requirements ? 'border-peri-peri' : 'border-dark/12 focus:border-amber focus:bg-white'}`} onChange={() => setErrors(p => ({ ...p, requirements: false }))} />
      </div>
      <button type="submit" className="w-full h-[52px] rounded-xl bg-dark text-white font-ui font-bold text-sm uppercase tracking-[0.06em] hover:bg-dark-2 hover:-translate-y-0.5 transition-all">Submit Enquiry →</button>
    </form>
  )
}

export default function ContactSection() {
  const [activeTab, setActiveTab] = useState('consumer')

  return (
    <section id="contact" className="bg-cream py-[clamp(80px,10vw,140px)]">
      <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
        <div className="grid lg:grid-cols-[45%_1fr] gap-20 items-start">
          {/* Left */}
          <div>
            <FadeIn>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-0.5 bg-gold" />
                <span className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-amber">Contact Us</span>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <h2 className="font-display font-black text-[clamp(48px,6vw,80px)] text-dark leading-[0.92] tracking-[-2px] mb-5">Let's talk crunch.</h2>
            </FadeIn>
            <FadeIn delay={150}>
              <p className="font-body text-[17px] leading-[1.75] text-dark/68 mb-9">
                Whether you're a retailer, distributor, or consumer — we're here and we're fast.
              </p>
            </FadeIn>
            <FadeIn delay={200}>
              <div className="flex flex-col gap-4 mb-7">
                <ContactItem icon="📧" label="B2B Enquiries" value="b2b@crispandco.in" href="mailto:b2b@crispandco.in" />
                <ContactItem icon="💬" label="Consumer Support" value="hello@crispandco.in" href="mailto:hello@crispandco.in" />
                <ContactItem icon="📱" label="WhatsApp" value="+91 99999 99999" href="https://wa.me/919999999999" />
                <ContactItem icon="📍" label="Based In" value="Burhanpur, Madhya Pradesh" />
              </div>
            </FadeIn>
            <FadeIn delay={250}>
              <div className="bg-forest rounded-xl px-6 py-5">
                <div className="font-ui font-bold text-[11px] uppercase tracking-[0.1em] text-gold mb-2">⚡ Response Commitment</div>
                <p className="font-body text-[14px] leading-[1.6] text-white/72">
                  All messages responded to within 24 hours.
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Right: Form */}
          <FadeIn direction="right" delay={200}>
            <div className="bg-white rounded-2xl p-9 shadow-[0_4px_40px_rgba(26,15,5,0.06)]">
              {/* Tabs */}
              <div className="flex bg-cream-dark rounded-xl p-1 mb-7">
                {[{ id: 'consumer', label: 'Consumer / General' }, { id: 'b2b', label: 'B2B / Trade' }].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 py-2.5 px-4 rounded-[10px] font-ui font-bold text-[13px] tracking-[0.04em] transition-all duration-200 ${activeTab === tab.id ? 'bg-dark text-white shadow-sm' : 'text-dark/45'}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <ContactForm type={activeTab} />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
