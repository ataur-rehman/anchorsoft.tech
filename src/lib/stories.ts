import type { ProductSlug } from "./products";

/** Plain-language story for each product, told in step with its live demo. */
export type Story = {
  slug: ProductSlug;
  name: string;
  kind: string;
  what: string;
  forWho: string;
  color: string;
  /** Number of demo steps, and which caption each step shows */
  steps: number;
  map: number[];
  captions: { title: string; body: string }[];
};

export const stories: Story[] = [
  {
    slug: "relay",
    name: "Relay",
    kind: "AI sales assistant",
    what: "Answers every new lead in minutes, so none go cold.",
    forWho: "Real estate teams, agencies and service businesses",
    color: "#4f46e5",
    steps: 5,
    map: [0, 1, 2, 3, 3],
    captions: [
      { title: "A lead comes in", body: "Someone fills in the form on your website." },
      { title: "AI qualifies it", body: "It checks budget and timing, then scores the lead with a reason." },
      { title: "Your team approves the reply", body: "AI drafts the follow-up. A person clicks approve." },
      { title: "The meeting is booked", body: "It lands straight in your calendar." },
    ],
  },
  {
    slug: "ledgerlens",
    name: "LedgerLens",
    kind: "Document AI",
    what: "Reads your invoices and shows where every number came from.",
    forWho: "Accounting firms and professional services",
    color: "#1b2a4a",
    steps: 6,
    map: [0, 1, 1, 1, 1, 2],
    captions: [
      { title: "An invoice arrives", body: "A PDF or a phone photo, like any other day." },
      { title: "AI reads it", body: "Vendor, amounts and totals are filled in for you." },
      { title: "Every number has a source", body: "Click a value to see the exact page it came from." },
    ],
  },
  {
    slug: "marketflow",
    name: "MarketFlow",
    kind: "Online store and delivery",
    what: "One system for your shop, your stock and your riders.",
    forWho: "Retailers, grocers and delivery businesses",
    color: "#1f7a4d",
    steps: 4,
    map: [0, 1, 2, 3],
    captions: [
      { title: "An order is placed", body: "Stock is held at once, so you never sell what you don\u2019t have." },
      { title: "The store packs it", body: "Staff see the order and mark it packed." },
      { title: "A rider is on the way", body: "The customer follows it live on a map." },
      { title: "Delivered", body: "Everyone is updated automatically." },
    ],
  },
];
