import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import WhatsAppButton from "../components/WhatsAppButton"
import CategorySection from "../components/ProductPageProductsSection";
import ProductPageBanner from "../components/ProductPageBanner"

function Products() {
    return(
        <div className="flex flex-col min-h-screen">
                 {/* Navbar */}
                 <Navbar />
                 {/* Main content grows to fill space */}
                 <main className="flex-grow">
                  <ProductPageBanner />

                  <CategorySection />
                   {/* Your page content here */}
                   <WhatsAppButton />
                 </main>
                 {/* Footer */}
                 <Footer />
               </div>
    )    
}

export default Products