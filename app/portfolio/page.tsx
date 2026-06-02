import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/ui/Cursor";
import WAButton from "@/components/ui/WAButton";
import PortfolioPageContent from "@/components/sections/PortfolioPageContent";

export const metadata: Metadata = {
  title: "Portfolio | Dual Pixel Media Production",
  description: "Commercial production, corporate films, photography, branding, events and medical content — work by Dual Pixel across UAE and Saudi Arabia.",
};

export default function PortfolioPage() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <PortfolioPageContent />
      </main>
      <Footer />
      <WAButton />
    </>
  );
}
