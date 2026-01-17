import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import WhatsAppButton from "../components/WhatsAppButton"
import NeedMoreHelp from "../components/NeedMorehelp"
import ContactTextSection from "../components/ContactPageHeroSection"
import ContactSection from "../components/ContactPageMapAdressCard"
import BranchSection from "../components/ContactPageBranchSection"




function About() {
  return (
    <div className="flex flex-col min-h-screen">
         {/* Navbar */}
         <Navbar />
         {/* Main content grows to fill space */}
         <main className="flex-grow">
          <ContactTextSection />
          <ContactSection />
          <BranchSection />
           {/* Your page content here */}
           <WhatsAppButton />
         </main>
         {/* Footer */}
         <Footer />
       </div>
  )
}

export default About