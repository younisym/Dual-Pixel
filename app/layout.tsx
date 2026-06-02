import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dual Pixel Media Production | UAE & Saudi Arabia",
  description:
    "Premier media production and digital marketing studio. Cinematic brand films, commercial campaigns, photography, and branding for businesses across UAE and Saudi Arabia.",
  keywords: "media production UAE, video production Dubai, commercial production Riyadh, media agency Saudi Arabia, brand films GCC, photography Dubai",
  openGraph: {
    title: "Dual Pixel Media Production",
    description: "Every Pixel Tells A Story — Media Production & Digital Marketing across UAE & Saudi Arabia",
    type: "website",
    locale: "en_AE",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect for runtime font loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Load at runtime — not during build */}
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="grain" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
