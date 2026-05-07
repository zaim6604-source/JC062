import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Opportunities from './components/Opportunities'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import Contact from './components/Contact'
import MapSection from './components/MapSection'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  return (
    <div className="bg-[#080C10] min-h-screen">
      <Navbar />
      <Hero />
      <Opportunities />
      <Services />
      <div id="why-us">
        <WhyUs />
      </div>
      <Contact />
      <MapSection />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
