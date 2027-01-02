import type { FooterColumn } from "../types";
import { PLATFORM_URL } from "./legal";

export const footerColumns: FooterColumn[] = [
  {
    title: "Divisions",
    links: [
      { label: "Crop Farming", href: "#divisions" },
      { label: "Livestock", href: "#divisions" },
      { label: "Crops & Animals", href: "/#produce" },
      { label: "Agro-Processing", href: "#divisions" },
      { label: "Fertilizer", href: "#divisions" },
      { label: "AgriTech", href: "#agritech" },
    ],
  },
  {
    title: "More",
    links: [
      { label: "Cold Chain", href: "#logistics" },
      { label: "Exports", href: "#exports" },
      { label: "Greenhouse", href: "#divisions" },
      { label: "Aquaculture", href: "#divisions" },
      { label: "Equipment Leasing", href: "#divisions" },
    ],
  },
  {
    title: "Sustainability",
    links: [
      { label: "Overview", href: "#circularity" },
      { label: "Waste Management", href: "/sustainability/waste-management" },
      { label: "Climate Effects", href: "/sustainability/climate-effects" },
      { label: "Myths vs Facts", href: "/sustainability/myths-vs-facts" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Our Founder", href: "/about/founder" },
      { label: "Leadership Team", href: "/about/leadership" },
      { label: "Mission, Vision & Values", href: "/about/mission" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "BoazConnect", href: PLATFORM_URL, external: true },
      { label: "Annual Reports", href: "/resources/reports" },
      { label: "Financial Statements", href: "/resources/financials" },
      { label: "Invest With Us", href: "#why" },
      { label: "Careers", href: "#" },
      { label: "Media & Press", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Legal & Compliance", href: "/legal" },
      { label: "Code of Conduct", href: "/code-of-conduct" },
      { label: "Safeguarding Policy", href: "/safeguarding" },
      { label: "Whistleblower Policy", href: "/whistleblower" },
      { label: "AML Policy", href: "/aml-policy" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "End User Licence Agreement", href: "/eula" },
      { label: "Cookie Policy", href: "/cookie-policy" },
      { label: "Refund & Disclaimer Policy", href: "/refund-policy" },
      { label: "🔒 Staff Portal", href: "https://internal.boazagro.com/", external: true },
    ],
  },
];

export const certBadges: string[] = ["NAFDAC", "ISO 9001", "NEXIM"];
