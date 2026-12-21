/** Site-wide settings. */
export const site = {
  name: "AnchorSoft Systems",
  domain: "anchorsoft.tech",
  url: "https://anchorsoft.tech",
  description:
    "AnchorSoft Systems is a senior product team in Pakistan building AI, CRM, document and commerce software for clients in the US, Canada, the UK and the Gulf.",
  contact: {
    /** Set this once the inbox exists; the contact form shows it when set. */
    email: "",
    budgetRanges: ["Under $10k", "$10k to $25k", "$25k to $50k", "$50k and up", "Not sure yet"],
  },
  year: new Date().getFullYear(),
} as const;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const overlapNote = "Gulf all day · UK afternoons · US and Canada mornings";
