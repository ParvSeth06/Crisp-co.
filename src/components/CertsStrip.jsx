import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const certs = [
  { icon: '🏛️', label: 'FSSAI Licensed', sub: 'Food Safety & Standards Authority of India' },
  { icon: '✅', label: 'GMP Certified', sub: 'Good Manufacturing Practice' },
  { icon: '🌿', label: 'Zero Palm Oil', sub: '100% Rice Bran Oil Fry' },
  { icon: '🌾', label: 'Gluten Free', sub: 'Certified Gluten-Free Facility' },
  { icon: '🏷️', label: 'Private Label Ready', sub: 'Full Co-Packing Capability' },
]

export default function CertsStrip() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <div className="bg-forest py-5" ref={ref}>
      <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,60px)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {certs.map((c, i) => (
            <motion.div
              key={c.label}
              className="flex items-center gap-2.5"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <span className="text-xl">{c.icon}</span>
              <div className="flex flex-col">
                <span className="font-ui font-bold text-[11px] uppercase tracking-[0.1em] text-white leading-tight">{c.label}</span>
                <span className="font-body text-[10px] text-white/58 leading-tight">{c.sub}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
