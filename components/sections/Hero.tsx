"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  const frameRef = useRef<SVGRectElement>(null);

  // Subtle viewfinder draw-in
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const len = el.getTotalLength?.() ?? 1200;
    el.style.strokeDasharray  = `${len}`;
    el.style.strokeDashoffset = `${len}`;
    el.style.transition = "stroke-dashoffset 2.4s cubic-bezier(0.25, 1, 0.5, 1) 1.2s";
    requestAnimationFrame(() => { el.style.strokeDashoffset = "0"; });
  }, []);

  const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.14, delayChildren: 0.45 } } };
  const word    = {
    hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0 },
    show:   { clipPath: "inset(0 0 0% 0)",   opacity: 1, transition: { duration: 0.85, ease: "easeOut" as const } },
  };
  const fade = (delay = 0) => ({
    hidden: { opacity: 0, y: 18 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const, delay } },
  });

  return (
    <section
      className="relative flex items-center overflow-hidden"
      style={{ minHeight: "100svh", background: "#050505" }}
      aria-label="Hero"
    >
      {/* ── Cinematic light leaks (CSS-only, no external assets) ── */}
      <div className="hero-light-primary" aria-hidden="true" />
      <div className="hero-light-secondary" aria-hidden="true" />

      {/* ── Subtle horizontal scan lines ── */}
      <div aria-hidden="true" style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.012) 0px, rgba(255,255,255,0.012) 1px, transparent 1px, transparent 4px)",
        backgroundSize: "100% 4px",
      }} />

      {/* ── Viewfinder SVG frame ── */}
      <svg
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          right: "clamp(20px, 8vw, 120px)",
          top: "50%",
          transform: "translateY(-50%) rotate(1.5deg)",
          width: "clamp(260px, 40vw, 520px)",
          height: "clamp(200px, 32vw, 420px)",
          opacity: 0.28,
        }}
        viewBox="0 0 520 420"
        fill="none"
      >
        <rect ref={frameRef} x="1" y="1" width="518" height="418" stroke="#C8A96B" strokeWidth="0.75" fill="none" rx="1" />
        {/* Corner ticks */}
        <line x1="1"   y1="1"   x2="32"  y2="1"   stroke="#C8A96B" strokeWidth="1.5"/>
        <line x1="1"   y1="1"   x2="1"   y2="32"  stroke="#C8A96B" strokeWidth="1.5"/>
        <line x1="519" y1="1"   x2="488" y2="1"   stroke="#C8A96B" strokeWidth="1.5"/>
        <line x1="519" y1="1"   x2="519" y2="32"  stroke="#C8A96B" strokeWidth="1.5"/>
        <line x1="1"   y1="419" x2="32"  y2="419" stroke="#C8A96B" strokeWidth="1.5"/>
        <line x1="1"   y1="419" x2="1"   y2="388" stroke="#C8A96B" strokeWidth="1.5"/>
        <line x1="519" y1="419" x2="488" y2="419" stroke="#C8A96B" strokeWidth="1.5"/>
        <line x1="519" y1="419" x2="519" y2="388" stroke="#C8A96B" strokeWidth="1.5"/>
        {/* Centre crosshair */}
        <line x1="255" y1="202" x2="265" y2="202" stroke="#C8A96B" strokeWidth="0.75" opacity="0.5"/>
        <line x1="260" y1="197" x2="260" y2="207" stroke="#C8A96B" strokeWidth="0.75" opacity="0.5"/>
        <circle cx="260" cy="202" r="12" stroke="#C8A96B" strokeWidth="0.5" opacity="0.3"/>
        {/* Label */}
        <text x="8" y="14" fill="#C8A96B" fontSize="7" fontFamily="monospace" opacity="0.6">DUAL PIXEL / REC</text>
        <text x="430" y="414" fill="#C8A96B" fontSize="7" fontFamily="monospace" opacity="0.6">© 2025</text>
      </svg>

      {/* ── Content ── */}
      <div className="container-dp relative z-10 w-full" style={{ paddingTop: 100, paddingBottom: 80 }}>

        {/* Eyebrow */}
        <motion.div
          variants={fade(0.1)}
          initial="hidden"
          animate="show"
          className="flex items-center gap-3 mb-10"
        >
          <span className="eyebrow" style={{ opacity: 0.7 }}>
            UAE &amp; Saudi Arabia
          </span>
          <span style={{ width: 32, height: 1, background: "#C8A96B", opacity: 0.5, display: "inline-block", flexShrink: 0 }} />
          <span className="eyebrow" style={{ opacity: 0.5 }}>
            Media Production
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.div variants={stagger} initial="hidden" animate="show" className="mb-8">
          {[
            { text: "EVERY PIXEL",  style: { color: "#F5F5F5" } },
            { text: "TELLS A",      style: { color: "rgba(245,245,245,0.35)", fontStyle: "italic" } },
            { text: "STORY.",       style: { color: "#C8A96B" } },
          ].map(line => (
            <div key={line.text} style={{ overflow: "hidden", lineHeight: 1 }}>
              <motion.h1
                variants={word}
                className="font-serif-dp font-black leading-none"
                style={{
                  fontSize: "clamp(52px, 9.5vw, 128px)",
                  letterSpacing: "-0.025em",
                  display: "block",
                  paddingBottom: "0.08em",
                  ...line.style,
                }}
              >
                {line.text}
              </motion.h1>
            </div>
          ))}
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={fade(0.9)}
          initial="hidden"
          animate="show"
          style={{
            fontSize: "clamp(14px, 1.6vw, 17px)",
            color: "#9A9A9A",
            lineHeight: 1.7,
            maxWidth: 420,
            marginBottom: 44,
          }}
        >
          Cinematic media production and digital marketing for brands across the Gulf.
          From commercial campaigns to corporate films — crafted in UAE, active in Saudi Arabia.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fade(1.05)}
          initial="hidden"
          animate="show"
          className="flex flex-wrap gap-3"
        >
          <Link href="/portfolio" className="btn-primary">
            View Our Work
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M7 17L17 7M17 7H7M17 7v10"/>
            </svg>
          </Link>
          <Link href="/contact" className="btn-secondary">
            Start a Project
          </Link>
        </motion.div>

        {/* Bottom meta row */}
        <motion.div
          variants={fade(1.2)}
          initial="hidden"
          animate="show"
          className="flex flex-wrap items-center gap-6 mt-16"
          style={{ paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          {[
            { label: "Registered", value: "Sharjah Media City (Shams)" },
            { label: "Active in",  value: "Riyadh, Saudi Arabia" },
            { label: "Instagram",  value: "@DUALPixelMedia", href: "https://instagram.com/dual.pixelmedia" },
          ].map(item => (
            <div key={item.label}>
              <p className="eyebrow" style={{ opacity: 0.35, fontSize: 9, marginBottom: 3 }}>{item.label}</p>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener"
                  style={{ fontSize: 12, color: "rgba(245,245,245,0.55)", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#C8A96B")}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(245,245,245,0.55)")}>
                  {item.value}
                </a>
              ) : (
                <p style={{ fontSize: 12, color: "rgba(245,245,245,0.55)" }}>{item.value}</p>
              )}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 flex flex-col items-center gap-2"
        style={{ transform: "translateX(-50%)" }}
        aria-hidden="true"
      >
        <span className="eyebrow" style={{ opacity: 0.25, fontSize: 8 }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: 1, height: 32, background: "linear-gradient(to bottom, #C8A96B, transparent)" }}
        />
      </motion.div>
    </section>
  );
}
