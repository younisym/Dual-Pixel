import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/ui/Cursor";
import WAButton from "@/components/ui/WAButton";
import ServicesPageContent from "@/components/sections/ServicesPageContent";

export const metadata: Metadata = {
  title: "Services | Dual Pixel Media Production",
  description: "Media production, photography, post production, branding, digital marketing and web services across UAE and Saudi Arabia.",
};

export default function ServicesPage() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <ServicesPageContent />
      </main>
      <Footer />
      <WAButton />
    </>
  );
}
