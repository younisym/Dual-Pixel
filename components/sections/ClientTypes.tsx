"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// Exactly as listed in the company profile PDF — no additions
const clients = [
  "Corporates & Enterprises",
  "Startups & Growing Businesses",
  "Clinics & Medical Centers",
  "Influencers & Personal Brands",
  "Event Organizers & Exhibitions",
  "Real Estate Developers & Agencies",
  "Restaurants & Hospitality Brands",
];

export default function ClientTypes() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="section-pad" style={{ background: "#0C0C0C" }} aria-labelledby="clients-heading">
      <div className="container-dp">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20 items-start">

          {/* Left label */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              className="flex items-center gap-4 mb-5">
              <span style={{ width: 32, height: 1, background: "#C8A96B", opacity: 0.5, flexShrink: 0 }} />
              <span className="eyebrow" style={{ opacity: 0.55 }}>Our Clients</span>
            </motion.div>
            <div style={{ overflow: "hidden", marginBottom: 20 }}>
              <motion.h2
                id="clients-heading"
                initial={{ y: "100%" }}
                animate={inView ? { y: "0%" } : {}}
                transition={{ duration: 0.85, ease: "easeOut" as const, delay: 0.1 }}
                className="font-serif-dp font-bold"
                style={{ fontSize: "clamp(32px, 4vw, 50px)", color: "#F5F5F5", lineHeight: 1.1 }}
              >
                Who we
                <span className="text-gold font-italic"> work with.</span>
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}
              style={{ fontSize: 14, color: "#9A9A9A", lineHeight: 1.78, maxWidth: 320 }}>
              We partner with ambitious businesses, healthcare providers, real estate developers,
              and personal brands across the UAE and Saudi Arabia.
            </motion.p>
          </div>

          {/* Right — typographic list */}
          <div className="lg:col-span-3">
            <ul style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
              {clients.map((c, i) => (
                <motion.li
                  key={c}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.55, delay: i * 0.07 + 0.2 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "20px 0",
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                    cursor: "default",
                  }}
                >
                  <div className="flex items-center gap-5">
                    <span style={{
                      fontFamily: "'Inter', system-ui, monospace",
                      fontSize: 10, letterSpacing: "0.1em",
                      color: "#C8A96B", opacity: 0.35,
                      minWidth: 28, flexShrink: 0,
                    }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: "clamp(16px, 2.2vw, 22px)",
                      fontWeight: 600,
                      color: "rgba(245,245,245,0.75)",
                      lineHeight: 1.3,
                    }}>
                      {c}
                    </span>
                  </div>
                  <span style={{
                    width: 24, height: 24,
                    border: "1px solid rgba(200,169,107,0.2)",
                    borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                    opacity: 0.5,
                  }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#C8A96B" strokeWidth="2.5" aria-hidden="true">
                      <path d="M7 17L17 7M17 7H7M17 7v10"/>
                    </svg>
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
