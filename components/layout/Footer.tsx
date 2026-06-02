"use client";
import Link from "next/link";
import Logo from "@/components/ui/Logo";

const serviceLinks = [
  "Media Production", "Photography", "Post Production",
  "Branding & Design", "Digital Marketing", "Web Services",
];

const navLinks = [
  { href: "/",          label: "Home" },
  { href: "/services",  label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact",   label: "Contact" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#0C0C0C", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="container-dp" style={{ paddingTop: "clamp(60px,8vw,100px)", paddingBottom: "clamp(40px,6vw,64px)" }}>

        {/* Top grid */}
        <div className="grid grid-cols-1 gap-12" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>

          {/* Brand column */}
          <div style={{ gridColumn: "span 1" }}>
            <div className="mb-5"><Logo size="md" /></div>
            <p style={{ fontSize: 13, color: "#9A9A9A", lineHeight: 1.75, maxWidth: 280 }}>
              Media production & digital marketing studio. UAE & Saudi Arabia.
            </p>
            <p className="font-serif-dp mt-5" style={{ fontStyle: "italic", fontSize: 13, color: "rgba(200,169,107,0.6)" }}>
              Every Pixel Tells A Story
            </p>
          </div>

          {/* Services */}
          <div>
            <p className="eyebrow mb-5" style={{ opacity: 0.5 }}>Services</p>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map(s => (
                <li key={s}>
                  <Link href="/services" style={{ fontSize: 13, color: "#9A9A9A", transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#C8A96B")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#9A9A9A")}>
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <p className="eyebrow mb-5" style={{ opacity: 0.5 }}>Navigation</p>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map(l => (
                <li key={l.href}>
                  <Link href={l.href} style={{ fontSize: 13, color: "#9A9A9A", transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#C8A96B")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#9A9A9A")}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="eyebrow mb-5" style={{ opacity: 0.5 }}>Contact</p>
            <ul className="flex flex-col gap-3">
              {[
                { label: "UAE Office", value: "Sharjah Media City (Shams)" },
                { label: "KSA Office", value: "Riyadh, Saudi Arabia" },
              ].map(loc => (
                <li key={loc.label}>
                  <p className="eyebrow" style={{ fontSize: 9, opacity: 0.4, marginBottom: 2 }}>{loc.label}</p>
                  <p style={{ fontSize: 13, color: "#9A9A9A" }}>{loc.value}</p>
                </li>
              ))}
              <li style={{ marginTop: 4 }}>
                <a href="mailto:Dualpixel.uae@gmail.com"
                  style={{ fontSize: 13, color: "#9A9A9A", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#C8A96B")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#9A9A9A")}>
                  Dualpixel.uae@gmail.com
                </a>
              </li>
              <li>
                <a href="https://wa.me/971563300205" target="_blank" rel="noopener"
                  style={{ fontSize: 13, color: "#9A9A9A", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#C8A96B")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#9A9A9A")}>
                  +971 563 300 205
                </a>
              </li>
              <li>
                <a href="https://instagram.com/dual.pixelmedia" target="_blank" rel="noopener"
                  style={{ fontSize: 13, color: "#9A9A9A", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#C8A96B")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#9A9A9A")}>
                  @DUALPixelMedia
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <hr className="hr-gold" style={{ marginTop: "clamp(40px,5vw,60px)", marginBottom: 24 }} />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p style={{ fontSize: 12, color: "#4A4A4A" }}>
            © {new Date().getFullYear()} Dual Pixel Media Production. All rights reserved.
          </p>
          <p style={{ fontSize: 12, color: "#4A4A4A" }}>
            UAE · Saudi Arabia · GCC
          </p>
        </div>
      </div>
    </footer>
  );
}
