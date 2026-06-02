"use client";
import { useEffect } from "react";
import Logo from "./Logo";

export default function Loader() {
  useEffect(() => {
    const el = document.getElementById("dp-loader");
    if (!el) return;

    // Skip if already shown this session
    if (sessionStorage.getItem("dp_v2_loaded")) {
      el.classList.add("hidden");
      return;
    }

    let p = 0;
    const bar   = document.getElementById("dp-loader-bar");
    const count = document.getElementById("dp-loader-count");

    const tick = () => {
      p += Math.random() * 14 + 5;
      if (p > 100) p = 100;
      if (bar)   bar.style.width = p + "%";
      if (count) count.textContent = String(Math.floor(p)).padStart(2, "0");

      if (p < 100) {
        setTimeout(tick, 60 + Math.random() * 40);
      } else {
        setTimeout(() => {
          el.classList.add("hidden");
          sessionStorage.setItem("dp_v2_loaded", "1");
        }, 280);
      }
    };

    setTimeout(tick, 120);
  }, []);

  return (
    <div id="dp-loader" aria-hidden="true">
      <div style={{ marginBottom: 48, opacity: 0.9 }}>
        <Logo size="lg" />
      </div>
      <div style={{ width: 160, height: 1, background: "rgba(255,255,255,0.08)", position: "relative", overflow: "hidden" }}>
        <div id="dp-loader-bar" style={{ width: "0%", height: "100%", background: "linear-gradient(90deg, #A88745, #C8A96B, #DEC082)", transition: "width 0.08s linear", position: "absolute", left: 0, top: 0 }} />
      </div>
      <div id="dp-loader-count" style={{ marginTop: 14, fontFamily: "'Inter', system-ui, monospace", fontSize: 11, letterSpacing: "0.14em", color: "rgba(245,245,245,0.25)" }}>00</div>
      <p style={{ position: "absolute", bottom: 40, fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic", fontSize: 13, color: "rgba(245,245,245,0.22)", letterSpacing: "0.06em" }}>
        Every Pixel Tells A Story
      </p>
    </div>
  );
}
