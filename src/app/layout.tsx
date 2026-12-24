import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { fontVariables } from "./fonts";
import { photoVariables } from "../data/images";

export const metadata: Metadata = {
  title: "BOAZ AGRO LIMITED — From Soil to Summit",
  description:
    "BOAZ AGRO LIMITED is a fully integrated agricultural enterprise driving food security, rural development, and global commodity export.",
  // Staging deployments set SITE_ENV=staging so search engines skip them.
  ...(process.env.SITE_ENV === "staging" && { robots: { index: false, follow: false } }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables} style={photoVariables}>
      <body>
        {children}
        {/* The chat button is not needed to read the page: load it once the page is idle. */}
        <Script
          src="https://komvia-ai-os.vercel.app/js/embed.js"
          data-project="boaz-agro"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
