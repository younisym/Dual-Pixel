"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "@/components/ui/Logo";

const links = [
  { href: "/",          label: "Home" },
  { href: "/services",  label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact",   label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const pathname                = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* Main nav bar */}
      <header
        className="fixed top-0 left-0 right-0 z-[900] transition-all duration-500"
        style={{
          background: scrolled ? "rgba(5,5,5,0.94)" : "transparent",
          backdropFilter: scrolled ? "blur(18px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(18px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
        }}
      >
        <div className="container-dp flex items-center justify-between" style={{ height: 72 }}>
          <Link href="/" aria-label="Dual Pixel — Home">
            <Logo size="md" />
          </Link>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-10" aria-label="Primary navigation">
            {links.map(l => (
              <Link key={l.href} href={l.href} className={`nav-item ${pathname === l.href ? "active" : ""}`}>
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link href="/contact" className="btn-primary hidden md:inline-flex text-[11px]" style={{ padding: "10px 22px" }}>
            Start a Project
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M7 17L17 7M17 7H7M17 7v10"/>
            </svg>
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-end gap-[5px] w-10 h-10 z-[9001] relative"
            onClick={() => setOpen(v => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className="block h-px bg-dp-text transition-all duration-300 origin-right"
              style={{ width: open ? "24px" : "24px", transform: open ? "rotate(-45deg) translate(0, 0)" : "none", background: "#F5F5F5" }} />
            <span className="block h-px transition-all duration-300"
              style={{ width: open ? 0 : "16px", background: "#C8A96B", overflow: "hidden" }} />
            <span className="block h-px bg-dp-text transition-all duration-300 origin-right"
              style={{ width: open ? "24px" : "24px", transform: open ? "rotate(45deg) translate(0, 0)" : "none", background: "#F5F5F5", marginTop: open ? "-6px" : "0" }} />
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav"
            className="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <nav className="flex flex-col items-center gap-1" aria-label="Mobile navigation">
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ delay: i * 0.07, duration: 0.38 }}
                >
                  <Link
                    href={l.href}
                    className="block px-8 py-4 font-serif-dp text-[clamp(32px,8vw,48px)] font-bold leading-tight transition-colors"
                    style={{ color: pathname === l.href ? "#C8A96B" : "rgba(245,245,245,0.75)" }}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute bottom-10 flex flex-col items-center gap-4"
            >
              <Link href="/contact" className="btn-primary text-[11px]">
                Start a Project
              </Link>
              <p className="eyebrow" style={{ opacity: 0.4 }}>
                Sharjah, UAE · Riyadh, KSA
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
