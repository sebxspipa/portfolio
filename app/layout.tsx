import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
});

function siteUrl(): URL {
  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }
  return new URL("http://localhost:3000");
}

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: "Sebastian Pinto — Data analyst",
  description:
    "Sebastian Pinto — junior data analyst. SQL, Python, Power BI, SAP, ETL. US Green Card (no sponsorship). Production data + confidential bank internship; public portfolio project in progress.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} bg-[#0a0a0a] text-[#e8e8e8]`}
      style={{ backgroundColor: "#0a0a0a", color: "#e8e8e8" }}
    >
      <body
        className="relative font-sans antialiased"
        style={{
          margin: 0,
          minHeight: "100vh",
          backgroundColor: "#0a0a0a",
          color: "#e8e8e8",
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0 transition-[background_600ms_ease]"
          style={{
            background: "var(--bg-shift, rgba(0,0,0,0))",
          }}
        />
        <div className="relative z-10 min-h-0">{children}</div>
      </body>
    </html>
  );
}
