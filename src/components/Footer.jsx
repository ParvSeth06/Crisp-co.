import { Link } from 'react-router-dom'

const flavors = [
  { label: 'Salt & Pepper', slug: 'salt-pepper' },
  { label: 'Peri Peri', slug: 'peri-peri' },
  { label: 'Tomato Rasila', slug: 'tomato-rasila' },
  { label: 'Cream N Onion', slug: 'cream-onion' },
  { label: 'Mint Masala', slug: 'mint-masala' },
  { label: 'Cocktail Masala', slug: 'cocktail-masala' },
]

const explore = [
  { label: 'Our Story', to: '/story' },
  { label: 'Why Banana?', to: '/#why' },
  { label: 'Products', to: '/products' },
  { label: 'For Business', to: '/partner' },
  { label: 'Contact', to: '/#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-dark pt-20 pb-0">
      <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
          {/* Brand */}
          <div>
            <span className="block font-display font-extrabold text-[28px] text-gold leading-none mb-4">Crisp&amp;Co.</span>
            <p className="font-body text-[14px] leading-relaxed text-white/70 mb-6">
              From India's richest banana belt<br />to your shelf.
            </p>
            <div className="flex gap-2.5">
              {['📷', '💼', '🐦'].map((icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center text-base hover:bg-white/18 transition-colors">{icon}</a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <div className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-white/60 mb-5">Explore</div>
            <ul className="space-y-3 list-none">
              {explore.map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="font-body text-[14px] text-white/70 hover:text-white transition-colors duration-200">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Snikks Flavors */}
          <div>
            <div className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-white/60 mb-5">Snikks Flavors</div>
            <ul className="space-y-3 list-none">
              {flavors.map(f => (
                <li key={f.slug}>
                  <Link to={`/products#${f.slug}`} className="font-body text-[14px] text-white/70 hover:text-white transition-colors duration-200">{f.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="font-ui font-bold text-[11px] uppercase tracking-[0.12em] text-white/60 mb-5">Reach Us</div>
            <div className="flex flex-col gap-2.5 mb-5">
              {[
                { href: 'mailto:b2b@crispandco.in', label: 'b2b@crispandco.in' },
                { href: 'mailto:hello@crispandco.in', label: 'hello@crispandco.in' },
                { href: 'tel:+919999999999', label: '+91 99999 99999' },
              ].map(item => (
                <a key={item.label} href={item.href} className="font-body text-[13px] text-white/70 hover:text-white transition-colors">{item.label}</a>
              ))}
              <span className="font-body text-[13px] text-white/70">Burhanpur, MP</span>
            </div>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-ui font-bold text-[12px] text-white px-4 py-2.5 rounded-full border-[1.5px] border-white/20 hover:bg-[#25D366] hover:border-[#25D366] transition-all duration-200"
            >
              💬 WhatsApp Us →
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 py-5 flex flex-wrap items-center justify-between gap-3">
          <p className="font-body text-[12px] text-white/55">© 2024 Crisp&amp;Co. All rights reserved. | FSSAI Lic. No. XXXXXXXXXX</p>
          <div className="flex gap-5">
            <a href="#" className="font-body text-[12px] text-white/55 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="font-body text-[12px] text-white/55 hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
