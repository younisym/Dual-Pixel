"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const services = [
  {
    n: "01",
    title: "Media Production",
    items: ["Corporate & Brand Videos", "Commercial Campaigns", "Social Media Content", "Event Coverage", "Medical Content", "Real Estate Production", "Interviews & Documentary"],
  },
  {
    n: "02",
    title: "Photography",
    items: ["Product Photography", "Corporate Photography", "Medical & Clinic", "Event Photography", "Personal Branding Sessions"],
  },
  {
    n: "03",
    title: "Post Production",
    items: ["Professional Video Editing", "Motion Graphics & Animation", "Color Correction", "Sound Design", "Social Media Formats"],
  },
  {
    n: "04",
    title: "Branding & Design",
    items: ["Logo Design", "Brand Identity", "Social Media Creatives", "Marketing Materials"],
  },
  {
    n: "05",
    title: "Digital Marketing",
    items: ["Social Media Management", "Content Creation & Strategy", "Paid Ads (Meta, Google, TikTok)", "Influencer Campaigns", "Performance Marketing"],
  },
  {
    n: "06",
    title: "Web Services",
    items: ["Website Design & Development", "Landing Pages", "SEO Optimization"],
  },
];

export default function ServicesGrid() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="section-pad" style={{ background: "#0C0C0C" }} aria-labelledby="services-heading">
      <div className="container-dp">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              className="flex items-center gap-4 mb-5">
              <span style={{ width: 32, height: 1, background: "#C8A96B", opacity: 0.5, flexShrink: 0 }} />
              <span className="eyebrow" style={{ opacity: 0.55 }}>What We Do</span>
            </motion.div>
            <div style={{ overflow: "hidden" }}>
              <motion.h2
                id="services-heading"
                initial={{ y: "100%" }}
                animate={inView ? { y: "0%" } : {}}
                transition={{ duration: 0.85, ease: "easeOut" as const, delay: 0.1 }}
                className="font-serif-dp font-bold"
                style={{ fontSize: "clamp(34px, 4.5vw, 54px)", color: "#F5F5F5", lineHeight: 1.1 }}
              >
                Full-service creative
                <span className="text-gold font-italic"> studio.</span>
              </motion.h2>
            </div>
          </div>
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }}>
            <Link href="/services" className="btn-secondary" style={{ whiteSpace: "nowrap" }}>
              All Services
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)", borderLeft: "1px solid rgba(255,255,255,0.06)" }}>
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 + 0.15 }}
              className="service-card"
              style={{ borderRight: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            >
              {/* Number */}
              <p style={{ fontFamily: "'Inter', system-ui, monospace", fontSize: 10, letterSpacing: "0.12em", color: "#C8A96B", opacity: 0.45, marginBottom: 20 }}>{s.n}</p>

              <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(20px,2.2vw,26px)", fontWeight: 700, color: "#F5F5F5", marginBottom: 20, lineHeight: 1.15 }}>
                {s.title}
              </h3>

              <ul className="flex flex-col gap-2">
                {s.items.map(item => (
                  <li key={item} style={{ fontSize: 13, color: "#9A9A9A", paddingLeft: 14, position: "relative", lineHeight: 1.5 }}>
                    <span style={{ position: "absolute", left: 0, top: "0.52em", width: 4, height: 4, borderRadius: "50%", background: "#C8A96B", opacity: 0.4 }} />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/services"
                style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 28, fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(200,169,107,0.6)", transition: "color 0.25s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#C8A96B")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(200,169,107,0.6)")}
              >
                Learn More
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
