import NavBar from './components/NavBar'
import Hero from './components/Hero'
import Services from './components/Services'
import BrandSelector from './components/BrandSelector'
import Gallery from './components/Gallery'
import Highlights from './components/Highlights'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SectionDivider from './components/SectionDivider'

function App() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <Hero />
      <SectionDivider variant="accent" />
      <Services />
      <SectionDivider />
      <BrandSelector />
      <SectionDivider />
      <Gallery />
      <SectionDivider variant="accent" />
      <Highlights />
      <SectionDivider />
      <Contact />
      <Footer />
    </div>
  )
}

export default App

