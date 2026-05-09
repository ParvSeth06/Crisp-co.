import { useState, useEffect } from 'react'
import { products as localProducts } from '../data/products'

const BACKEND = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000'

let _cache = null

export function useProducts() {
  const [products, setProducts] = useState(_cache || localProducts)
  const [loading, setLoading]   = useState(!_cache)

  useEffect(() => {
    if (_cache) { setProducts(_cache); setLoading(false); return }

    setLoading(true)
    fetch(`${BACKEND}/api/products`)
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then(data => {
        if (data?.length) {
          _cache = data
          setProducts(data)
        }
      })
      .catch(() => {}) // silently fall back to local data
      .finally(() => setLoading(false))
  }, [])

  return { products, loading }
}
