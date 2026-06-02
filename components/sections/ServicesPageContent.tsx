"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import CTASection from "./CTASection";

const categories = [
  {
    id: "media", n: "01", title: "Media Production",
    tagline: "Cinematic content for Gulf brands.",
    desc: "From commercial advertising campaigns to corporate brand films, we produce high-end video content that positions your brand at the level it deserves. Our production covers the full spectrum — from concept development and scripting to on-location filming and final delivery.",
    items: ["Corporate & Brand Videos", "Commercial & Advertising Campaigns", "Social Media Video Content", "Event Coverage (Conferences, Launches, Exhibitions)", "Medical & Clinic Content Production", "Interviews & Documentary Production", "Real Estate Photography & Videography"],
  },
  {
    id: "photography", n: "02", title: "Photography",
    tagline: "Editorial quality, commercial purpose.",
    desc: "Our photography team delivers images that work — on websites, in campaigns, across social channels and print materials. Every shoot is directed with the same cinematic attention to light, composition and brand alignment.",
    items: ["Product Photography", "Corporate Photography", "Medical & Clinic Photography", "Event Photography", "Personal Branding Sessions"],
  },
  {
    id: "post", n: "03", title: "Post Production",
    tagline: "Where footage becomes story.",
    desc: "Professional editing, colour grading, motion graphics and sound design — all handled in-house. We deliver content optimised for every platform, from broadcast-quality masters to social-ready vertical formats.",
    items: ["Professional Video Editing", "Motion Graphics & Animation", "Colour Correction & Grading", "Sound Design & Audio Mixing", "Social Media Formats (Reels, Shorts, Ads)"],
  },
  {
    id: "branding", n: "04", title: "Branding & Design",
    tagline: "Identity systems that command attention.",
    desc: "We build brand identities from the ground up — logo design, visual systems, social media creatives and marketing materials. Every element is designed with consistency and long-term brand equity in mind.",
    items: ["Logo Design", "Brand Identity Development", "Social Media Creatives", "Marketing Materials (Brochures, Ads, Flyers)"],
  },
  {
    id: "digital", n: "05", title: "Digital Marketing",
    tagline: "Strategy, content and performance.",
    desc: "From social media management to paid advertising across Meta, Google and TikTok, our digital marketing team builds and executes campaigns that generate measurable results for Gulf-market brands.",
    items: ["Social Media Management", "Content Creation & Strategy", "Paid Ads (Meta, Google, TikTok)", "Influencer Marketing Campaigns", "Performance Marketing & Analytics"],
  },
  {
    id: "web", n: "06", title: "Web Services",
    tagline: "Digital presence that converts.",
    desc: "We design and build websites and landing pages that represent your brand's quality online — fast, beautiful, mobile-first and optimised for search engines from launch day.",
    items: ["Website Design & Development", "Landing Pages", "SEO Optimization"],
  },
];

const process = [
  { n: "01", title: "Brief & Discovery", desc: "We begin with a thorough understanding of your brand, audience, goals and timeline." },
  { n: "02", title: "Creative Concept", desc: "Our team develops a bespoke creative direction — moodboards, scripts and storyboards." },
  { n: "03", title: "Production", desc: "On-location or in-studio — we execute with precision and film-grade equipment." },
  { n: "04", title: "Delivery", desc: "Polished deliverables, optimised for every platform you need, delivered on time." },
];

function SectionReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, ease: "easeOut" as const, delay }}>
      {children}
    </motion.div>
  );
}

export default function ServicesPageContent() {
  return (
    <>
      {/* Page hero */}
      <section className="section-pad" style={{ background: "#050505", paddingTop: "clamp(120px,14vw,180px)" }}>
        <div className="container-dp">
          <SectionReveal>
            <div className="flex items-center gap-4 mb-8">
              <span style={{ width: 32, height: 1, background: "#C8A96B", opacity: 0.5, flexShrink: 0 }} />
              <span className="eyebrow" style={{ opacity: 0.55 }}>Services</span>
            </div>
          </SectionReveal>
          <div style={{ overflow: "hidden", marginBottom: 16 }}>
            <motion.h1
              initial={{ y: "100%" }} animate={{ y: "0%" }}
              transition={{ duration: 0.9, ease: "easeOut" as const, delay: 0.1 }}
              className="font-serif-dp font-black"
              style={{ fontSize: "clamp(52px, 9vw, 110px)", letterSpacing: "-0.025em", lineHeight: 0.95, color: "#F5F5F5" }}
            >
              What we do.
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.65 }}
            style={{ fontSize: "clamp(14px,1.6vw,17px)", color: "#9A9A9A", lineHeight: 1.7, maxWidth: 440, marginTop: 24 }}
          >
            Six service pillars. One integrated studio. Crafted for UAE and Saudi Arabia&apos;s most ambitious brands.
          </motion.p>
        </div>
      </section>

      {/* Sticky category nav */}
      <div style={{ position: "sticky", top: 72, zIndex: 800, background: "rgba(5,5,5,0.95)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(255,255,255,0.05)", overflowX: "auto" }}>
        <div className="container-dp" style={{ display: "flex", gap: 0, paddingTop: 0, paddingBottom: 0, whiteSpace: "nowrap" }}>
          {categories.map(c => (
            <a key={c.id} href={`#${c.id}`}
              style={{ padding: "14px 20px", fontSize: 11, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(245,245,245,0.4)", display: "inline-block", transition: "color 0.2s", borderBottom: "2px solid transparent", flexShrink: 0 }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#C8A96B"; (e.currentTarget as HTMLElement).style.borderBottomColor = "#C8A96B"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(245,245,245,0.4)"; (e.currentTarget as HTMLElement).style.borderBottomColor = "transparent"; }}
            >
              {c.n} {c.title}
            </a>
          ))}
        </div>
      </div>

      {/* Service sections */}
      {categories.map((s, i) => {
        const flip = i % 2 !== 0;
        return (
          <section key={s.id} id={s.id}
            style={{ background: i % 2 === 0 ? "#050505" : "#0C0C0C", borderBottom: "1px solid rgba(255,255,255,0.04)" }}
          >
            <div className="container-dp section-pad">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start ${flip ? "lg:grid-flow-dense" : ""}`}>

                {/* Text */}
                <div className={flip ? "lg:col-start-2" : ""}>
                  <SectionReveal>
                    <div className="flex items-center gap-4 mb-6">
                      <span style={{ fontFamily: "'Inter', system-ui, monospace", fontSize: 10, letterSpacing: "0.12em", color: "#C8A96B", opacity: 0.4 }}>{s.n}</span>
                      <span className="eyebrow" style={{ opacity: 0.5 }}>{s.title}</span>
                    </div>
                    <h2 className="font-serif-dp font-bold" style={{ fontSize: "clamp(28px, 3.5vw, 44px)", color: "#F5F5F5", lineHeight: 1.15, marginBottom: 16 }}>
                      {s.tagline}
                    </h2>
                    <p style={{ fontSize: 14, lineHeight: 1.8, color: "#9A9A9A", marginBottom: 28, maxWidth: 440 }}>{s.desc}</p>
                    <ul className="flex flex-col gap-2.5" style={{ marginBottom: 32 }}>
                      {s.items.map(item => (
                        <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 12, fontSize: 13, color: "rgba(245,245,245,0.65)", lineHeight: 1.5 }}>
                          <span style={{ width: 4, height: 4, borderRadius: "50%", background: "#C8A96B", opacity: 0.5, marginTop: 7, flexShrink: 0 }} />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link href="/contact" className="btn-secondary" style={{ display: "inline-flex" }}>
                      Enquire
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </Link>
                  </SectionReveal>
                </div>

                {/* Placeholder visual */}
                <div className={flip ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <SectionReveal delay={0.12}>
                    <div style={{
                      paddingBottom: "70%",
                      position: "relative",
                      background: `linear-gradient(${135 + i * 15}deg, #0a0a0a 0%, #141414 50%, #080808 100%)`,
                      borderRadius: 2,
                      overflow: "hidden",
                      border: "1px solid rgba(255,255,255,0.05)",
                    }}>
                      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 65% 35%, rgba(200,169,107,0.07) 0%, transparent 60%)` }} />
                      <div style={{ position: "absolute", bottom: 20, left: 24, right: 24 }}>
                        <p className="eyebrow" style={{ opacity: 0.3, fontSize: 9, marginBottom: 6 }}>Service {s.n}</p>
                        <p className="font-serif-dp" style={{ fontSize: "clamp(16px, 2.5vw, 24px)", fontWeight: 700, color: "rgba(245,245,245,0.35)", fontStyle: "italic" }}>{s.title}</p>
                      </div>
                      <div style={{ position: "absolute", top: 16, right: 16, padding: "5px 10px", border: "1px solid rgba(200,169,107,0.15)", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(200,169,107,0.4)" }}>
                        Image TBD
                      </div>
                    </div>
                  </SectionReveal>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Process */}
      <section style={{ background: "#050505" }}>
        <div className="container-dp section-pad">
          <SectionReveal>
            <div className="flex items-center gap-4 mb-5">
              <span style={{ width: 32, height: 1, background: "#C8A96B", opacity: 0.5, flexShrink: 0 }} />
              <span className="eyebrow" style={{ opacity: 0.55 }}>How We Work</span>
            </div>
            <h2 className="font-serif-dp font-bold" style={{ fontSize: "clamp(32px, 4vw, 52px)", color: "#F5F5F5", marginBottom: "clamp(40px,5vw,64px)", lineHeight: 1.1 }}>
              Our process.
            </h2>
          </SectionReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {process.map((p, i) => (
              <SectionReveal key={p.n} delay={i * 0.08}>
                <div style={{ padding: "28px 24px", border: "1px solid rgba(255,255,255,0.06)", background: "#0C0C0C", height: "100%" }}>
                  <p style={{ fontFamily: "'Inter', system-ui, monospace", fontSize: 28, fontWeight: 700, color: "#C8A96B", opacity: 0.2, marginBottom: 20, lineHeight: 1 }}>{p.n}</p>
                  <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 18, fontWeight: 700, color: "#F5F5F5", marginBottom: 12 }}>{p.title}</h3>
                  <p style={{ fontSize: 13, color: "#9A9A9A", lineHeight: 1.72 }}>{p.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
