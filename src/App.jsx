import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import PartnerPage from './pages/PartnerPage'
import StoryPage from './pages/StoryPage'
import CartPage from './pages/CartPage'
import WhatsAppFab from './components/WhatsAppFab'
import CartDrawer from './components/CartDrawer'
import ScrollToHash from './components/ScrollToHash'
import { CartProvider } from './context/CartContext'

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToHash />
        <WhatsAppFab />
        <CartDrawer />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/partner" element={<PartnerPage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}
