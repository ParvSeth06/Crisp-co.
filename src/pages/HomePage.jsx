import Nav from '../components/Nav'
import Footer from '../components/Footer'
import Ticker from '../components/Ticker'
import CertsStrip from '../components/CertsStrip'
import Hero from '../sections/Hero'
import Story from '../sections/Story'
import WhyBanana from '../sections/WhyBanana'
import ProductsSection from '../sections/ProductsSection'
import B2BSection from '../sections/B2BSection'
import ContactSection from '../sections/ContactSection'

export default function HomePage() {
  return (
    <>
      <Nav />
      <Hero />
      <Ticker />
      <Story />
      <WhyBanana />
      <ProductsSection />
      <CertsStrip />
      <B2BSection />
      <ContactSection />
      <Footer />
    </>
  )
}
