import FeatureSection from "./componets/FeatureSection"
import Footer from "./componets/Footer"
import HeroSection from "./componets/HeroSection"
import Navbar from "./componets/Navbar"
import Testimonials from "./componets/Testimonials"
import Workflow from "./componets/Workflow"
import Pricing from "./componets/Pricing"

const App = ()  => {

  return (
   <>
    <Navbar />
    <HeroSection />
    <FeatureSection />
    <Workflow />
    <Pricing />
    <Testimonials />
    <Footer />
   </>
  )
}

export default App
