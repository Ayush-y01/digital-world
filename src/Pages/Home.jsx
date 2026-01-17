import Navbar from "../components/Navbar.jsx"
import CategoryCarousel from "../components/HomePageCategorySection.jsx"
import Hero from "../components/HomePageHero.jsx"
import LogoMarquee from "../components/HomePageBrandSection.jsx"
import GroupSection  from "../components/GroNextGroupSection.jsx"
import WhatsAppButton from "../components/WhatsAppButton.jsx"
import Footer from "../components/Footer.jsx"
import ServicePageOurClient from "../components/ServicesPageOurClient.jsx"
import BrandSection from "../components/BrandSection.jsx"



function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar />
      {/* Main content grows to fill space */}
      <main className="flex-grow">
        {/* Your page content here */}
        <Hero />
        <CategoryCarousel />
        {/* <LogoMarquee /> */}
        <BrandSection />
        <ServicePageOurClient />
        {/* <GroupSection /> */}
        <WhatsAppButton />
      </main>
      {/* Footer */}
      <Footer />
    </div>
  )
}

export default Home