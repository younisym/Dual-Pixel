"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import CTASection from "./CTASection";

const categories = ["All", "Commercial", "Corporate Films", "Photography", "Medical", "Real Estate", "Branding", "Events", "Social Media"];

// Premium case study placeholders — structured for real image drop-in
// To add a real image: set `img: "/your-image.jpg"` on any card
const cards = [
  { id: 1,  cat: "Commercial",     type: "Ad Campaign",         title: "Commercial Production",  desc: "Advertising campaign content for Gulf brands.", aspect: "wide",     g: "linear-gradient(135deg,#0e0d0a,#1a1612,#0a0906)", a: "rgba(200,169,107,0.1)" },
  { id: 2,  cat: "Corporate Films",type: "Brand Film",           title: "Corporate Brand Film",   desc: "Corporate storytelling and brand video production.", aspect: "portrait", g: "linear-gradient(150deg,#0c0d10,#111318,#07080a)", a: "rgba(130,150,210,0.07)" },
  { id: 3,  cat: "Photography",    type: "Editorial",            title: "Editorial Photography",  desc: "Product and corporate editorial photography.", aspect: "square",   g: "linear-gradient(120deg,#0d0d0d,#141414,#080808)", a: "rgba(245,245,245,0.05)" },
  { id: 4,  cat: "Medical",        type: "Clinic Production",    title: "Medical Content",        desc: "Professional medical and clinic content creation.", aspect: "square",   g: "linear-gradient(140deg,#090c0e,#0f1518,#060809)", a: "rgba(100,190,230,0.07)" },
  { id: 5,  cat: "Real Estate",    type: "Property Campaign",    title: "Real Estate Production", desc: "Property photography and videography for developers.", aspect: "wide",     g: "linear-gradient(130deg,#0e0d0a,#16140f,#090806)", a: "rgba(200,169,107,0.08)" },
  { id: 6,  cat: "Branding",       type: "Identity System",      title: "Brand Identity",         desc: "Logo design and full visual identity development.", aspect: "portrait", g: "linear-gradient(155deg,#0d0c0c,#141212,#080808)", a: "rgba(220,160,100,0.07)" },
  { id: 7,  cat: "Events",         type: "Event Coverage",       title: "Event Production",       desc: "Conference, launch and exhibition coverage.", aspect: "wide",     g: "linear-gradient(145deg,#100f0d,#1c1a16,#0b0a08)", a: "rgba(200,169,107,0.06)" },
  { id: 8,  cat: "Social Media",   type: "Reels & Content",      title: "Social Media Content",   desc: "Reels, shorts and social-first video production.", aspect: "portrait", g: "linear-gradient(160deg,#0c0c0e,#121214,#080808)", a: "rgba(180,130,240,0.05)" },
  { id: 9,  cat: "Photography",    type: "Personal Branding",    title: "Personal Brand Shoot",   desc: "Personal branding photography and portrait sessions.", aspect: "portrait", g: "linear-gradient(150deg,#0d0c0a,#151310,#080706)", a: "rgba(200,169,107,0.09)" },
  { id: 10, cat: "Commercial",     type: "Social Ads",           title: "Paid Ad Creatives",      desc: "Social media ad content for Meta and TikTok campaigns.", aspect: "square",   g: "linear-gradient(135deg,#0a0b0d,#10121a,#060709)", a: "rgba(100,140,220,0.07)" },
  { id: 11, cat: "Corporate Films",type: "Documentary",          title: "Interview Production",   desc: "Interview and documentary-style corporate films.", aspect: "wide",     g: "linear-gradient(140deg,#0e0e0e,#181818,#080808)", a: "rgba(245,245,245,0.04)" },
  { id: 12, cat: "Real Estate",    type: "Architectural",        title: "Architectural Visuals",  desc: "Interior and exterior architectural photography.", aspect: "square",   g: "linear-gradient(145deg,#0c0b09,#14120e,#080706)", a: "rgba(200,169,107,0.1)" },
];

const aspectPad: Record<string, string> = { wide: "56.25%", portrait: "133%", square: "100%" };

export default function PortfolioPageContent() {
  const [filter, setFilter] = useState("All");
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  const filtered = filter === "All" ? cards : cards.filter(c => c.cat === filter);

  return (
    <>
      {/* Hero */}
      <section ref={headerRef} style={{ background: "#050505", paddingTop: "clamp(120px,14vw,180px)", paddingBottom: "clamp(40px,5vw,64px)" }}>
        <div className="container-dp">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={headerInView ? { opacity: 1, y: 0 } : {}}
            className="flex items-center gap-4 mb-8">
            <span style={{ width: 32, height: 1, background: "#C8A96B", opacity: 0.5, flexShrink: 0 }} />
            <span className="eyebrow" style={{ opacity: 0.55 }}>Work</span>
          </motion.div>
          <div style={{ overflow: "hidden" }}>
            <motion.h1
              initial={{ y: "100%" }} animate={headerInView ? { y: "0%" } : {}}
              transition={{ duration: 0.9, ease: "easeOut" as const }}
              className="font-serif-dp font-black"
              style={{ fontSize: "clamp(52px, 9vw, 110px)", letterSpacing: "-0.025em", lineHeight: 0.95, color: "#F5F5F5" }}
            >
              Portfolio.
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 18 }} animate={headerInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.45 }}
            style={{ fontSize: "clamp(14px,1.5vw,16px)", color: "#9A9A9A", lineHeight: 1.7, maxWidth: 400, marginTop: 24 }}
          >
            Visual work across media production, photography, branding and digital content for Gulf brands.
          </motion.p>
        </div>
      </section>

      {/* Sticky filter */}
      <div style={{ position: "sticky", top: 72, zIndex: 800, background: "rgba(5,5,5,0.96)", backdropFilter: "blur(18px)", borderBottom: "1px solid rgba(255,255,255,0.05)", overflowX: "auto" }}>
        <div className="container-dp" style={{ display: "flex", gap: 6, paddingTop: 14, paddingBottom: 14, whiteSpace: "nowrap" }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: "6px 14px",
                borderRadius: 2,
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                border: "1px solid",
                borderColor: filter === cat ? "#C8A96B" : "rgba(255,255,255,0.08)",
                background:   filter === cat ? "rgba(200,169,107,0.1)" : "transparent",
                color:        filter === cat ? "#C8A96B" : "rgba(245,245,245,0.35)",
                cursor: "pointer",
                transition: "all 0.2s",
                flexShrink: 0,
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section style={{ background: "#050505", padding: "clamp(32px,4vw,48px) 0 clamp(60px,8vw,100px)" }}>
        <div className="container-dp">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
            >
              {filtered.map((card, i) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="portfolio-card"
                  style={{
                    borderRadius: 2,
                    overflow: "hidden",
                    gridColumn: (card.aspect === "wide" && i === 0) ? "span 2" : "span 1",
                  }}
                >
                  <div style={{ paddingBottom: card.aspect === "wide" && i === 0 ? "44%" : aspectPad[card.aspect], position: "relative", background: card.g, minHeight: 160 }}>
                    <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 70% 30%, ${card.a} 0%, transparent 65%)` }} />
                    <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg,rgba(255,255,255,0.007) 0px,rgba(255,255,255,0.007) 1px,transparent 1px,transparent 5px)" }} />

                    {/* Category label — big typographic */}
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "clamp(16px,3vw,28px)", background: "linear-gradient(to top, rgba(5,5,5,0.7) 0%, transparent 100%)" }}>
                      <p className="eyebrow" style={{ opacity: 0.4, marginBottom: 5, fontSize: 9 }}>{card.type}</p>
                      <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(15px,2vw,22px)", fontWeight: 700, color: "rgba(245,245,245,0.85)", lineHeight: 1.2 }}>
                        {card.title}
                      </p>
                    </div>

                    {/* Tag badge */}
                    <div style={{ position: "absolute", top: 12, left: 12, padding: "4px 9px", border: "1px solid rgba(200,169,107,0.18)", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(200,169,107,0.5)", background: "rgba(5,5,5,0.5)" }}>
                      {card.cat}
                    </div>
                  </div>

                  {/* Hover overlay */}
                  <div className="card-info">
                    <div>
                      <p className="eyebrow" style={{ opacity: 0.45, marginBottom: 6, fontSize: 9 }}>{card.type}</p>
                      <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(15px,2vw,22px)", fontWeight: 700, color: "#F5F5F5", marginBottom: 8 }}>{card.title}</p>
                      <p style={{ fontSize: 12, color: "#9A9A9A" }}>{card.desc}</p>
                    </div>
                    <Link href="/contact" style={{ marginTop: 16, display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C8A96B" }}>
                      Discuss This
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          <p style={{ marginTop: 32, fontSize: 11, color: "#4A4A4A", textAlign: "center", letterSpacing: "0.06em" }}>
            Portfolio images to be replaced with actual project work — categories, layout and interaction are final.
          </p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
