import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Loader from "@/components/ui/Loader";
import Cursor from "@/components/ui/Cursor";
import WAButton from "@/components/ui/WAButton";
import Hero from "@/components/sections/Hero";
import ServicesStrip from "@/components/sections/ServicesStrip";
import About from "@/components/sections/About";
import ServicesGrid from "@/components/sections/ServicesGrid";
import PortfolioPreview from "@/components/sections/PortfolioPreview";
import ClientTypes from "@/components/sections/ClientTypes";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <Loader />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <ServicesStrip />
        <About />
        <ServicesGrid />
        <PortfolioPreview />
        <ClientTypes />
        <CTASection />
      </main>
      <Footer />
      <WAButton />
    </>
  );
}
