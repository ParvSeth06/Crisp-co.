import { useState, useEffect } from 'react'

const BACKEND = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000'

const defaults = {
  heroHeadline:    'Tastes like potato.\nBorn from banana.',
  heroSubtext:     'Crisp&Co. crafts premium banana chips from the heart of India\'s richest banana-growing region.',
  whyBananaIntro:  'Bananas grow in India year-round. Potatoes don\'t. Rice bran oil. No palm oil. Better for you, better for the farmer.',
  contactEmail:    'hello@crispandco.in',
  contactPhone:    '+91 99999 99999',
  contactAddress:  'Burhanpur, MP',
  whatsappNumber:  '919999999999',
}

export function useSiteSettings() {
  const [settings, setSettings] = useState(defaults)

  useEffect(() => {
    fetch(`${BACKEND}/api/settings`)
      .then(r => r.json())
      .then(data => { if (data) setSettings({ ...defaults, ...data }) })
      .catch(() => {})
  }, [])

  return settings
}
