import Navbar from "../components/Navbar.jsx"
import OurClient from "../components/ServicesPageOurClient.jsx"
import WhatsAppButton from "../components/WhatsAppButton.jsx"
import Footer from "../components/Footer.jsx"
import OurServices from '../components/ServicePageOurServices.jsx'
import TechEmpowerSection from "../components/TechEmpowerSection.jsx";
import WhyDigitalWorld from "../components/WhyDigitalWorld.jsx"


function Corporate() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar />
      {/* Main content grows to fill space */}
      <main className="flex-grow">
        {/* Your page content here */}
        <TechEmpowerSection />
        <WhyDigitalWorld />
        <OurServices />
        <OurClient />
        <WhatsAppButton />
      </main>
      {/* Footer */}
      <Footer />
    </div>
  )
}

export default Corporate