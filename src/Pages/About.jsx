import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import WhatsAppButton from "../components/WhatsAppButton"
import NeedMoreHelp from "../components/NeedMorehelp"
import InClassShopping from "../components/AboutPageShoppingExperience"
import AboutSection from "../components/AboutPageHeroSection"
import GroupSection from "../components/GroNextGroupSection"
import OurLeadership from "../components/OurLeadership"
import InsightsSection from "../components/InsightsSection"
import OurStory from "../components/OurStory"
import MileStone from "../components/MileStone"
import Quote from "../components/Quote"



function About() {
  return (
    <div className="flex flex-col min-h-screen">
         {/* Navbar */}
         <Navbar />
         {/* Main content grows to fill space */}
         <main className="flex-grow">
          <AboutSection />
          <OurStory/>
          <OurLeadership />
          <Quote />
          <InsightsSection />
          <MileStone />
          {/* <InClassShopping /> */}
          <GroupSection />
          <NeedMoreHelp />
           {/* Your page content here */}
           <WhatsAppButton />
         </main>
         {/* Footer */}
         <Footer />
       </div>
  )
}

export default About