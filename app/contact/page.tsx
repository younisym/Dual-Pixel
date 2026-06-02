import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/ui/Cursor";
import WAButton from "@/components/ui/WAButton";
import ContactPageContent from "@/components/sections/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact | Dual Pixel Media Production",
  description: "Get in touch with Dual Pixel. Based in UAE and Saudi Arabia — ready to bring your project to life.",
};

export default function ContactPage() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <ContactPageContent />
      </main>
      <Footer />
      <WAButton />
    </>
  );
}
