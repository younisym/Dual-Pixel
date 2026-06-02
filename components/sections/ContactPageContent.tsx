"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65, ease: "easeOut" as const, delay }}>
      {children}
    </motion.div>
  );
}

const serviceOptions = ["Media Production", "Photography", "Post Production", "Branding & Design", "Digital Marketing", "Web Services", "Multiple Services", "Not Sure Yet"];

export default function ContactPageContent() {
  const [form, setForm]       = useState({ name: "", company: "", email: "", phone: "", service: "", message: "" });
  const [state, setState]     = useState<"idle"|"sending"|"sent">("idle");
  const headerRef             = useRef(null);
  const headerInView          = useInView(headerRef, { once: true });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    setTimeout(() => setState("sent"), 1600);
  };

  return (
    <>
      {/* Hero */}
      <section ref={headerRef} style={{ background: "#050505", paddingTop: "clamp(120px,14vw,180px)", paddingBottom: "clamp(40px,5vw,64px)" }}>
        <div className="container-dp">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={headerInView ? { opacity: 1, y: 0 } : {}}
            className="flex items-center gap-4 mb-8">
            <span style={{ width: 32, height: 1, background: "#C8A96B", opacity: 0.5, flexShrink: 0 }} />
            <span className="eyebrow" style={{ opacity: 0.55 }}>Contact</span>
          </motion.div>
          <div style={{ overflow: "hidden", marginBottom: 8 }}>
            <motion.h1
              initial={{ y: "100%" }} animate={headerInView ? { y: "0%" } : {}}
              transition={{ duration: 0.9, ease: "easeOut" as const }}
              className="font-serif-dp font-black"
              style={{ fontSize: "clamp(52px,9vw,110px)", letterSpacing: "-0.025em", lineHeight: 0.95, color: "#F5F5F5" }}
            >
              Let&apos;s talk.
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 18 }} animate={headerInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.45 }}
            style={{ fontSize: "clamp(14px,1.5vw,16px)", color: "#9A9A9A", lineHeight: 1.7, maxWidth: 380, marginTop: 24 }}
          >
            Tell us about your project and we&apos;ll respond within 24 hours.
          </motion.p>
        </div>
      </section>

      {/* Main content */}
      <section style={{ background: "#050505", paddingBottom: "clamp(80px,10vw,140px)" }}>
        <div className="container-dp">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">

            {/* Form — 3 cols */}
            <div className="lg:col-span-3">
              <Reveal>
                <h2 style={{ fontFamily: "var(--font-playfair,serif)", fontSize: "clamp(22px,2.5vw,30px)", fontWeight: 700, color: "#F5F5F5", marginBottom: 32 }}>
                  Send a message
                </h2>
              </Reveal>

              {state === "sent" ? (
                <Reveal>
                  <div style={{ padding: "40px 36px", border: "1px solid rgba(200,169,107,0.2)", background: "#0C0C0C", textAlign: "center" }}>
                    <div style={{ width: 48, height: 48, borderRadius: "50%", border: "1px solid #C8A96B", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8A96B" strokeWidth="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    <p style={{ fontFamily: "var(--font-playfair,serif)", fontSize: 22, fontWeight: 700, color: "#F5F5F5", marginBottom: 8 }}>Message received.</p>
                    <p style={{ fontSize: 14, color: "#9A9A9A" }}>We&apos;ll be in touch within 24 hours. Thank you, {form.name}.</p>
                  </div>
                </Reveal>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" style={{ marginBottom: 16 }}>
                    {[
                      { key: "name",    label: "Full Name",   type: "text",  placeholder: "Your name",     required: true },
                      { key: "company", label: "Company",     type: "text",  placeholder: "Company name",  required: false },
                    ].map(f => (
                      <Reveal key={f.key}>
                        <div>
                          <label style={{ display: "block", fontSize: 10, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(245,245,245,0.3)", marginBottom: 8 }}>
                            {f.label}{f.required && <span style={{ color: "#C8A96B" }}> *</span>}
                          </label>
                          <input type={f.type} required={f.required} placeholder={f.placeholder}
                            className="dp-field" value={(form as Record<string,string>)[f.key]} onChange={set(f.key)} />
                        </div>
                      </Reveal>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" style={{ marginBottom: 16 }}>
                    <Reveal delay={0.05}>
                      <div>
                        <label style={{ display: "block", fontSize: 10, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(245,245,245,0.3)", marginBottom: 8 }}>
                          Email <span style={{ color: "#C8A96B" }}>*</span>
                        </label>
                        <input type="email" required placeholder="you@company.com" className="dp-field" value={form.email} onChange={set("email")} />
                      </div>
                    </Reveal>
                    <Reveal delay={0.08}>
                      <div>
                        <label style={{ display: "block", fontSize: 10, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(245,245,245,0.3)", marginBottom: 8 }}>
                          Phone / WhatsApp
                        </label>
                        <input type="tel" placeholder="+971 or +966..." className="dp-field" value={form.phone} onChange={set("phone")} />
                      </div>
                    </Reveal>
                  </div>

                  <Reveal delay={0.1}>
                    <div style={{ marginBottom: 16 }}>
                      <label style={{ display: "block", fontSize: 10, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(245,245,245,0.3)", marginBottom: 8 }}>
                        Service Required
                      </label>
                      <select className="dp-field" value={form.service} onChange={set("service")}
                        style={{ cursor: "pointer", appearance: "none", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%234A4A4A' stroke-width='2'%3E%3Cpath d='M19 9l-7 7-7-7'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center", backgroundSize: "14px" }}>
                        <option value="">Select a service...</option>
                        {serviceOptions.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </Reveal>

                  <Reveal delay={0.12}>
                    <div style={{ marginBottom: 28 }}>
                      <label style={{ display: "block", fontSize: 10, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(245,245,245,0.3)", marginBottom: 8 }}>
                        About Your Project <span style={{ color: "#C8A96B" }}>*</span>
                      </label>
                      <textarea required rows={5} placeholder="Tell us about your vision, goals, timeline and any specific requirements..."
                        className="dp-field" style={{ resize: "none" }} value={form.message} onChange={set("message")} />
                    </div>
                  </Reveal>

                  <Reveal delay={0.15}>
                    <button type="submit" disabled={state === "sending"} className="btn-primary" style={{ width: "100%", justifyContent: "center", opacity: state === "sending" ? 0.7 : 1 }}>
                      {state === "sending" ? (
                        <>
                          <span style={{ width: 14, height: 14, border: "2px solid rgba(5,5,5,0.3)", borderTopColor: "#050505", borderRadius: "50%", animation: "spin 0.8s linear infinite", display: "inline-block" }} />
                          Sending...
                        </>
                      ) : (
                        <>Send Message <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg></>
                      )}
                    </button>
                  </Reveal>
                </form>
              )}
            </div>

            {/* Sidebar — 2 cols */}
            <div className="lg:col-span-2 flex flex-col gap-5">
              <Reveal>
                <h2 style={{ fontFamily: "var(--font-playfair,serif)", fontSize: "clamp(22px,2.5vw,30px)", fontWeight: 700, color: "#F5F5F5", marginBottom: 24 }}>
                  Quick contact
                </h2>
              </Reveal>

              {/* WhatsApp — UAE */}
              {[
                { label: "WhatsApp (UAE)", value: "+971 563 300 205", href: "https://wa.me/971563300205?text=Hello%2C%20I'd%20like%20to%20discuss%20a%20project.", color: "#25D366", icon: "wa" },
                { label: "WhatsApp (KSA)", value: "+966 506 094 980", href: "https://wa.me/966506094980?text=Hello%2C%20I'd%20like%20to%20discuss%20a%20project.", color: "#25D366", icon: "wa" },
                { label: "Email", value: "Dualpixel.uae@gmail.com", href: "mailto:Dualpixel.uae@gmail.com", color: "#C8A96B", icon: "mail" },
                { label: "Instagram", value: "@DUALPixelMedia", href: "https://instagram.com/dual.pixelmedia", color: "#C8A96B", icon: "ig" },
              ].map((contact, i) => (
                <Reveal key={contact.label} delay={i * 0.07}>
                  <a href={contact.href} target={contact.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                    style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px 20px", border: "1px solid rgba(255,255,255,0.06)", background: "#0C0C0C", transition: "border-color 0.25s, background 0.25s" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(200,169,107,0.2)"; (e.currentTarget as HTMLElement).style.background = "#111"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLElement).style.background = "#0C0C0C"; }}
                  >
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: contact.color === "#25D366" ? "rgba(37,211,102,0.1)" : "rgba(200,169,107,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {contact.icon === "wa" && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                      )}
                      {contact.icon === "mail" && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C8A96B" strokeWidth="1.75" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                      )}
                      {contact.icon === "ig" && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C8A96B" strokeWidth="1.75" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                      )}
                    </div>
                    <div>
                      <p style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(245,245,245,0.3)", marginBottom: 3, fontWeight: 500 }}>{contact.label}</p>
                      <p style={{ fontSize: 13, color: "#F5F5F5", opacity: 0.75 }}>{contact.value}</p>
                    </div>
                  </a>
                </Reveal>
              ))}

              {/* Locations */}
              <Reveal delay={0.3}>
                <div style={{ marginTop: 8 }}>
                  <p className="eyebrow" style={{ opacity: 0.4, marginBottom: 16 }}>Locations</p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { flag: "🇦🇪", label: "UAE — Head Office", addr: "Sharjah Media City (Shams)" },
                      { flag: "🇸🇦", label: "Saudi Arabia",      addr: "Riyadh, KSA" },
                    ].map(loc => (
                      <div key={loc.label} style={{ padding: "16px 18px", border: "1px solid rgba(255,255,255,0.055)", background: "#0C0C0C" }}>
                        <span style={{ fontSize: 20 }}>{loc.flag}</span>
                        <p style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(245,245,245,0.25)", margin: "10px 0 4px", fontWeight: 500 }}>{loc.label}</p>
                        <p style={{ fontSize: 12, color: "#9A9A9A", lineHeight: 1.45 }}>{loc.addr}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Spin keyframe for button */}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </>
  );
}
