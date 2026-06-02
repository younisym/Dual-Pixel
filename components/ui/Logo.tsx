/**
 * Logo — modular SVG reconstruction of the Dual Pixel mark.
 * To swap in the official file: set useOfficial={true} + officialSrc="/logo.svg"
 * Layout stays identical — no other changes needed.
 */

interface LogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  useOfficial?: boolean;
  officialSrc?: string;
}

const scale = {
  sm: { mark: 26, text: "13px", sub: "7px" },
  md: { mark: 32, text: "17px", sub: "8px" },
  lg: { mark: 40, text: "21px", sub: "9px" },
};

export default function Logo({
  variant = "light",
  size = "md",
  useOfficial = false,
  officialSrc = "/logo.svg",
}: LogoProps) {
  if (useOfficial) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={officialSrc} alt="Dual Pixel Media Production" height={scale[size].mark + 8} style={{ height: scale[size].mark + 8 }} />;
  }

  const s = scale[size];
  const textCol = variant === "light" ? "#F5F5F5" : "#050505";
  const subCol  = variant === "light" ? "rgba(245,245,245,0.42)" : "rgba(5,5,5,0.45)";
  const markH   = s.mark;
  const markW   = Math.round(markH * 0.88);

  return (
    <div className="flex items-center gap-2.5 select-none" aria-label="Dual Pixel Media Production">
      {/* Geometric camera-aperture mark */}
      <svg width={markW} height={markH} viewBox="0 0 30 34" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {/* Left triangle — dark charcoal */}
        <path d="M0 34 L14 0 L14 34 Z" fill="#2A2D33"/>
        {/* Right triangle — slightly lighter charcoal */}
        <path d="M16 34 L16 7 L30 34 Z" fill="#1E2124"/>
        {/* Gold accent triangle — top right (signature brand element) */}
        <path d="M18 0 L30 0 L30 14 Z" fill="#C8A96B"/>
        {/* Aperture/lens dot — camera reference at optical centre */}
        <circle cx="15" cy="21" r="2.2" fill="#C8A96B"/>
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col" style={{ gap: "2px" }}>
        <span style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: s.text, fontWeight: 700, letterSpacing: "0.13em", color: textCol, lineHeight: 1, textTransform: "uppercase" }}>
          DUAL{" "}<span style={{ color: "#C8A96B" }}>PIXEL</span>
        </span>
        <span style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: s.sub, fontWeight: 500, letterSpacing: "0.24em", color: subCol, lineHeight: 1, textTransform: "uppercase" }}>
          MEDIA PRODUCTION
        </span>
      </div>
    </div>
  );
}
