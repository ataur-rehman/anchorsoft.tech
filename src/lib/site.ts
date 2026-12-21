/**
 * Site-wide settings. Every value in [BRACKETS] is a placeholder to replace
 * before launch.
 */
export const site = {
  name: "AnchorSoft Systems",
  domain: "anchorsoft.tech",
  url: "https://anchorsoft.tech",
  description:
    "AnchorSoft Systems is a senior product team in Pakistan building AI, CRM, document and commerce software for clients in the US, Canada, the UK and the Gulf.",
  contact: {
    email: "[CONTACT EMAIL]",
    phone: "[PHONE OR WHATSAPP]",
    hours: "[WORKING HOURS]",
    budgetRanges: ["[YOUR RANGE 1]", "[YOUR RANGE 2]", "[YOUR RANGE 3]"],
  },
  social: {
    github: "#",
    linkedin: "#",
  },
  /**
   * Our live overlap window, in Pakistan time (PKT, UTC+5), as 24h hours.
   * Drives the "your day vs our day" bar. Replace with the real hours.
   */
  pktWindow: { start: 10, end: 22 },
  pktOffset: 5,
  year: 2027,
} as const;

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const overlapNote =
  "Based in Pakistan (PKT, UTC+5). Full-day overlap with the Gulf, afternoons with the UK, and early mornings with the US and Canada.";
