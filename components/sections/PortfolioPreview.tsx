"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

// Premium placeholder cards — structured so real images drop in by adding `src` prop
const previews = [
  {
    category: "Commercial Production",
    type: "Ad Campaign",
    aspect: "wide",     // 16:9
    gradient: "linear-gradient(135deg, #0f0e0c 0%, #1a1612 50%, #0a0906 100%)",
    accent: "rgba(200,169,107,0.12)",
    gridArea: "span-2",
  },
  {
    category: "Corporate Films",
    type: "Brand Film",
    aspect: "portrait",  // 3:4
    gradient: "linear-gradient(160deg, #0c0d10 0%, #111318 60%, #07080a 100%)",
    accent: "rgba(120,140,200,0.06)",
    gridArea: "normal",
  },
  {
    category: "Medical Content",
    type: "Clinic Production",
    aspect: "square",
    gradient: "linear-gradient(135deg, #0a0c0e 0%, #10151a 60%, #060809 100%)",
    accent: "rgba(100,180,220,0.07)",
    gridArea: "normal",
  },
  {
    category: "Real Estate",
    type: "Property Campaign",
    aspect: "portrait",
    gradient: "linear-gradient(150deg, #0e0d0a 0%, #16140f 55%, #090806 100%)",
    accent: "rgba(200,169,107,0.09)",
    gridArea: "normal",
  },
  {
    category: "Photography",
    type: "Editorial",
    aspect: "square",
    gradient: "linear-gradient(120deg, #0d0d0d 0%, #141414 50%, #080808 100%)",
    accent: "rgba(245,245,245,0.04)",
    gridArea: "normal",
  },
  {
    category: "Events",
    type: "Event Coverage",
    aspect: "wide",
    gradient: "linear-gradient(140deg, #100f0d 0%, #1c1a16 55%, #0b0a08 100%)",
    accent: "rgba(200,169,107,0.08)",
    gridArea: "span-2",
  },
];

const aspectRatios: Record<string, string> = {
  wide:    "56.25%",  // 16:9
  portrait: "133%",  // 3:4
  square:  "100%",
};

export default function PortfolioPreview() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="section-pad" style={{ background: "#050505" }} aria-labelledby="portfolio-heading">
      <div className="container-dp">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              className="flex items-center gap-4 mb-5">
              <span style={{ width: 32, height: 1, background: "#C8A96B", opacity: 0.5, flexShrink: 0 }} />
              <span className="eyebrow" style={{ opacity: 0.55 }}>Our Work</span>
            </motion.div>
            <div style={{ overflow: "hidden" }}>
              <motion.h2
                id="portfolio-heading"
                initial={{ y: "100%" }}
                animate={inView ? { y: "0%" } : {}}
                transition={{ duration: 0.85, ease: "easeOut" as const, delay: 0.1 }}
                className="font-serif-dp font-bold"
                style={{ fontSize: "clamp(34px, 4.5vw, 54px)", color: "#F5F5F5", lineHeight: 1.1 }}
              >
                Selected work.
              </motion.h2>
            </div>
          </div>
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
            <Link href="/portfolio" className="btn-secondary" style={{ whiteSpace: "nowrap" }}>
              Full Portfolio
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* Grid — 2 cols desktop, 1 col mobile */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-3"
        >
          {previews.map((p, i) => (
            <motion.div
              key={p.category}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.09 + 0.15 }}
              className="portfolio-card"
              style={{
                gridColumn: p.gridArea === "span-2" ? "span 2" : "span 1",
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              {/* Placeholder visual */}
              <div
                className="card-placeholder"
                style={{
                  paddingBottom: p.gridArea === "span-2" ? "40%" : aspectRatios[p.aspect],
                  position: "relative",
                  background: p.gradient,
                  overflow: "hidden",
                  minHeight: 180,
                }}
              >
                {/* Inner light accent */}
                <div style={{
                  position: "absolute", inset: 0,
                  background: `radial-gradient(ellipse at 70% 30%, ${p.accent} 0%, transparent 65%)`,
                  pointerEvents: "none",
                }} />

                {/* Horizontal scan lines */}
                <div style={{
                  position: "absolute", inset: 0, pointerEvents: "none",
                  backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.008) 0px, rgba(255,255,255,0.008) 1px, transparent 1px, transparent 5px)",
                }} />

                {/* Category label — large typographic element */}
                <div style={{
                  position: "absolute",
                  bottom: 0, left: 0, right: 0,
                  padding: "clamp(20px, 3vw, 36px)",
                  background: "linear-gradient(to top, rgba(5,5,5,0.7) 0%, transparent 100%)",
                }}>
                  <p className="eyebrow" style={{ opacity: 0.5, marginBottom: 6, fontSize: 9 }}>{p.type}</p>
                  <p style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: "clamp(18px, 2.5vw, 28px)",
                    fontWeight: 700,
                    color: "#F5F5F5",
                    lineHeight: 1.15,
                    opacity: 0.9,
                  }}>
                    {p.category}
                  </p>
                </div>

                {/* Top-right tag */}
                <div style={{
                  position: "absolute", top: 16, right: 16,
                  padding: "5px 10px",
                  border: "1px solid rgba(200,169,107,0.2)",
                  borderRadius: 1,
                  fontSize: 9,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(200,169,107,0.6)",
                  fontFamily: "'Inter', system-ui, sans-serif",
                  fontWeight: 500,
                  background: "rgba(5,5,5,0.4)",
                }}>
                  {p.type}
                </div>
              </div>

              {/* Hover info overlay */}
              <div className="card-info">
                <div>
                  <p className="eyebrow" style={{ opacity: 0.5, marginBottom: 6, fontSize: 9 }}>{p.type}</p>
                  <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(16px, 2vw, 22px)", fontWeight: 700, color: "#F5F5F5" }}>
                    {p.category}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note for client review */}
        <motion.p
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.8 }}
          style={{ marginTop: 20, fontSize: 11, color: "#4A4A4A", textAlign: "center", letterSpacing: "0.06em" }}
        >
          Portfolio images to be replaced with actual project work — structure and layout are final.
        </motion.p>
      </div>
    </section>
  );
}
