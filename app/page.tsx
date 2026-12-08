import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import DestinationsSection from "@/components/sections/DestinationsSections";
import FAQSection from "@/components/sections/FaqSection";
import GallerySection from "@/components/sections/GallerySection";
import HeroSection from "@/components/sections/HeroSections";
import ServicesSection from "@/components/sections/ServicesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import WhyChooseUsSection from "@/components/sections/WhyChoose";




export default function Home() {
  return (
    <>
      <Header />

      <main>
        <HeroSection />
        
        <AboutSection />

        <DestinationsSection />


        <ServicesSection />

        <WhyChooseUsSection />

        <TestimonialsSection />

        <GallerySection />

        <FAQSection />

        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
