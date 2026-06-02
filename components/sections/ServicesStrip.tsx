const services = [
  "Corporate Films", "Commercial Production", "Photography",
  "Post Production", "Motion Graphics", "Social Media Content",
  "Event Coverage", "Medical Content", "Real Estate Production",
  "Branding & Identity", "Digital Marketing", "Paid Advertising",
  "Social Management", "Web Design", "SEO", "Documentary Production",
];

export default function ServicesStrip() {
  return (
    <div style={{ background: "#0C0C0C", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)", overflowX: "auto", overflowY: "hidden" }}>
      <div
        className="container-dp"
        style={{ paddingTop: 20, paddingBottom: 20, display: "flex", gap: 8, flexWrap: "nowrap", whiteSpace: "nowrap", minWidth: "max-content" }}
      >
        {services.map((s, i) => (
          <span
            key={s}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "7px 16px",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 2,
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.08em",
              color: "rgba(245,245,245,0.5)",
              fontFamily: "'Inter', system-ui, sans-serif",
              background: "transparent",
              flexShrink: 0,
            }}
          >
            {i > 0 && <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#C8A96B", opacity: 0.4, flexShrink: 0 }} />}
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
