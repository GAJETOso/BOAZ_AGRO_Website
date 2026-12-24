import { Bebas_Neue, Cormorant_Garamond, DM_Sans } from "next/font/google";

// Fonts are downloaded at build time and served from this site, so pages make
// no requests to Google. Only the weights the CSS uses are included.

export const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-dm-sans",
});

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
  variable: "--font-cormorant",
});

// Italic headings words (<em>) and quotes. Not preloaded: they are a small part
// of each page and can arrive just after the first paint.
export const cormorantItalic = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["italic"],
  display: "swap",
  preload: false,
  variable: "--font-cormorant-italic",
});

export const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-bebas",
});

export const fontVariables = [dmSans, cormorant, cormorantItalic, bebas].map((f) => f.variable).join(" ");
