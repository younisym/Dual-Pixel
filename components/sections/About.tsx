"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const rise = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.72, ease: "easeOut" as const, delay } },
});

export default function About() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="section-pad" style={{ background: "#050505" }} aria-labelledby="about-heading">
      <div className="container-dp">

        {/* Section header */}
        <motion.div variants={rise(0)} initial="hidden" animate={inView ? "show" : "hidden"}
          className="flex items-center gap-4 mb-16">
          <span style={{ width: 32, height: 1, background: "#C8A96B", opacity: 0.5, flexShrink: 0 }} />
          <span className="eyebrow" style={{ opacity: 0.55 }}>About</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left — headline */}
          <div>
            <div style={{ overflow: "hidden", marginBottom: 8 }}>
              <motion.h2
                id="about-heading"
                variants={{ hidden: { y: "100%" }, show: { y: "0%", transition: { duration: 0.85, ease: "easeOut" as const, delay: 0.1 } } }}
                initial="hidden"
                animate={inView ? "show" : "hidden"}
                className="font-serif-dp font-bold leading-[1.08]"
                style={{ fontSize: "clamp(36px, 5vw, 58px)", color: "#F5F5F5" }}
              >
                A creative studio built
              </motion.h2>
            </div>
            <div style={{ overflow: "hidden", marginBottom: 32 }}>
              <motion.h2
                variants={{ hidden: { y: "100%" }, show: { y: "0%", transition: { duration: 0.85, ease: "easeOut" as const, delay: 0.18 } } }}
                initial="hidden"
                animate={inView ? "show" : "hidden"}
                className="font-serif-dp font-bold italic leading-[1.08] text-gold"
                style={{ fontSize: "clamp(36px, 5vw, 58px)" }}
              >
                for the Gulf.
              </motion.h2>
            </div>

            <motion.p variants={rise(0.3)} initial="hidden" animate={inView ? "show" : "hidden"}
              style={{ fontSize: 15, lineHeight: 1.8, color: "#9A9A9A", maxWidth: 420 }}>
              Dual Pixel Media Production is a UAE-based media company with an active presence in
              Riyadh, Saudi Arabia. We specialize in delivering high-end media production and digital
              marketing solutions tailored for businesses, clinics, brands, and events across the
              Gulf region.
            </motion.p>

            <motion.p variants={rise(0.4)} initial="hidden" animate={inView ? "show" : "hidden"}
              style={{ fontSize: 15, lineHeight: 1.8, color: "#9A9A9A", maxWidth: 420, marginTop: 20 }}>
              Our approach combines creativity, storytelling, and strategy to produce impactful
              content that drives real business growth.
            </motion.p>
          </div>

          {/* Right — vision + mission cards */}
          <div className="flex flex-col gap-5">
            {[
              {
                label: "Our Vision",
                text: "To be a leading media production and digital marketing company in the GCC, known for creativity, quality, and innovation.",
                delay: 0.25,
              },
              {
                label: "Our Mission",
                text: "To empower brands in Saudi Arabia and the UAE through professional visual content and result-driven marketing strategies.",
                delay: 0.35,
              },
            ].map(item => (
              <motion.div
                key={item.label}
                variants={rise(item.delay)}
                initial="hidden"
                animate={inView ? "show" : "hidden"}
                style={{
                  padding: "28px 32px",
                  border: "1px solid rgba(255,255,255,0.06)",
                  background: "#0C0C0C",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Gold left accent */}
                <span style={{
                  position: "absolute", left: 0, top: 0, bottom: 0,
                  width: 2, background: "#C8A96B", opacity: 0.7,
                }} />
                <p className="eyebrow" style={{ opacity: 0.45, marginBottom: 12 }}>{item.label}</p>
                <p style={{ fontSize: 14, lineHeight: 1.78, color: "#9A9A9A" }}>{item.text}</p>
              </motion.div>
            ))}

            {/* Locations */}
            <motion.div
              variants={rise(0.45)}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              className="flex gap-4"
            >
              {[
                { flag: "🇦🇪", label: "Head Office", loc: "Sharjah Media City (Shams), UAE" },
                { flag: "🇸🇦", label: "Active Office", loc: "Riyadh, Saudi Arabia" },
              ].map(o => (
                <div key={o.label} style={{ flex: 1, padding: "20px 24px", border: "1px solid rgba(255,255,255,0.055)", background: "#0C0C0C" }}>
                  <span style={{ fontSize: 22 }}>{o.flag}</span>
                  <p className="eyebrow" style={{ opacity: 0.35, marginTop: 10, marginBottom: 4, fontSize: 9 }}>{o.label}</p>
                  <p style={{ fontSize: 12, color: "#9A9A9A", lineHeight: 1.5 }}>{o.loc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
