export type ProductSlug = "relay" | "ledgerlens" | "marketflow";

export type Product = {
  slug: ProductSlug;
  name: string;
  category: string;
  kicker: string;
  tagline: string;
  cardBlurb: string;
  audience: string;
  /** "working": built and runs; "designed": design and architecture done, build planned */
  status: "working" | "designed";
  /** What a business gets, in plain words */
  outcomes: { title: string; body: string }[];
  accent: string;
  accentSoft: string;
  /** Colour used for small text on light ground (passes contrast) */
  accentText: string;
  problem: string;
  built: string;
  story: string[];
  screens: string[];
  stack: string;
  architecture: { title: string; body: string }[];
  tests: string[];
  next: string;
};

export const products: Product[] = [
  {
    slug: "relay",
    name: "Relay",
    category: "AI sales CRM",
    kicker: "AI sales and customer engagement",
    tagline:
      "Every inquiry captured, qualified with a reason, and booked, in one workspace.",
    cardBlurb:
      "Captures inquiries, qualifies leads with reasons, and books the meeting.",
    audience: "Agencies, real estate teams and service businesses",
    status: "working",
    outcomes: [
      { title: "No lead waits", body: "Every inquiry gets a reply drafted in minutes, day or night." },
      { title: "Focus on the right calls", body: "Each lead is scored with a plain reason, so your team knows who to call first." },
      { title: "Meetings book themselves", body: "Approved replies offer times, and the meeting lands in your calendar." },
    ],
    accent: "#4f46e5",
    accentSoft: "#e8e7fc",
    accentText: "#4f46e5",
    problem:
      "Leads sit for hours, nobody knows which are worth a call, and booking takes five emails.",
    built:
      "Relay pulls every inquiry into one pipeline. An AI agent scores each lead with structured output and a plain reason, drafts the follow-up for a person to approve, and books the meeting into a test calendar. Every automated step is logged and can be retried.",
    story: [
      "Visitor submits an inquiry",
      "Lead appears in the CRM",
      "AI qualifies and explains why",
      "Employee approves the follow-up",
      "Meeting booked in a test calendar",
      "Dashboard and run history update",
    ],
    screens: [
      "Overview with trend charts and pipeline funnel",
      "Kanban with contact detail drawer",
      "Split-pane inbox with AI suggestions",
      "Automation canvas with live step states",
    ],
    stack:
      "Next.js · TypeScript · FastAPI · PostgreSQL · background worker · LLM structured output",
    architecture: [
      { title: "Next.js app", body: "Pipeline, inbox, embeddable form and chat widget" },
      { title: "FastAPI", body: "Leads, dedup, approvals" },
      { title: "Worker", body: "Qualification, follow-ups, retries" },
      { title: "PostgreSQL", body: "Leads, runs, audit" },
      { title: "Adapters", body: "LLM, email, calendar, sandboxed" },
    ],
    tests: [
      "Submit a new lead end to end",
      "Duplicate lead is merged, not doubled",
      "State persists across restarts",
      "Human approval before any message",
      "Meeting booked in test calendar",
      "Retry after a simulated provider failure",
    ],
    next: "Optional n8n workflows or a Retell voice agent, added only after the core flow passes.",
  },
  {
    slug: "ledgerlens",
    name: "LedgerLens",
    category: "Document AI",
    kicker: "Intelligent document workspace",
    tagline:
      "Incoming documents become reviewed records and answers you can trace to the page.",
    cardBlurb:
      "Turns invoices into reviewed records, and answers questions with page citations.",
    audience: "Accounting firms and professional services",
    status: "designed",
    outcomes: [
      { title: "No more retyping", body: "Invoices and receipts become clean records automatically." },
      { title: "People stay in control", body: "Anything the AI is unsure about goes to a person to check side by side." },
      { title: "Answers you can trust", body: "Ask a question and get the answer with the exact page it came from." },
    ],
    accent: "#0b1220",
    accentSoft: "#e3f3ec",
    accentText: "#047857",
    problem:
      "Staff retype invoices by hand, and nobody can say where a number came from.",
    built:
      "LedgerLens runs OCR and structured extraction, then sends low-confidence fields to a review queue beside the original page. Approved records feed search and a cited assistant, and every change lands in an audit log with role-based access.",
    story: [
      "Upload a synthetic invoice",
      "Extraction begins",
      "Review and correct a field",
      "Approve the record",
      "Ask a question, get a page citation",
      "Export the approved data",
    ],
    screens: [
      "Document intelligence dashboard",
      "PDF viewer with extracted field highlights",
      "Review queue with filters and statuses",
      "AI assistant with clickable sources",
    ],
    stack:
      "Next.js · TypeScript · FastAPI · PostgreSQL · pgvector · Redis · Celery · S3 storage · OCR · LLMs",
    architecture: [
      { title: "Next.js app", body: "Upload, review, ask" },
      { title: "FastAPI", body: "Documents, roles, audit" },
      { title: "Jobs", body: "OCR, extraction, retries" },
      { title: "Postgres + pgvector", body: "Records and embeddings" },
      { title: "Object storage", body: "Original files, per tenant" },
    ],
    tests: [
      "Field accuracy on 20 labelled sample documents",
      "Citation correctness reported honestly",
      "Says \u201cI don\u2019t know\u201d when the answer is missing",
      "One tenant cannot read another\u2019s documents",
      "Low-confidence fields go to review",
      "Processing retry after a failure",
    ],
    next: "Accounting integrations such as Xero or QuickBooks, after CSV export is solid.",
  },
  {
    slug: "marketflow",
    name: "MarketFlow",
    category: "Commerce and delivery",
    kicker: "Smart commerce and delivery",
    tagline:
      "One real order, from storefront to rider to doorstep, without overselling.",
    cardBlurb:
      "One real order from storefront to rider to doorstep, without overselling.",
    audience: "Retailers and delivery businesses",
    status: "working",
    outcomes: [
      { title: "Never oversell", body: "Stock is held the moment an order is placed." },
      { title: "Dispatch without phone calls", body: "Orders flow from shop to packing to rider in one system." },
      { title: "Customers stop asking where", body: "They follow their order live, right to the door." },
    ],
    accent: "#1f7a4d",
    accentSoft: "#e4efe8",
    accentText: "#1f7a4d",
    problem:
      "Stores oversell, dispatch runs on phone calls, and customers can\u2019t see their order.",
    built:
      "MarketFlow joins three apps on one backend: a responsive storefront, an admin for catalog, stock and dispatch, and a rider app. Stock is reserved at checkout, status changes follow strict rules, and every screen updates live.",
    story: [
      "Customer orders groceries",
      "Admin sees the order, stock is reserved",
      "Admin assigns a rider",
      "Rider accepts and delivers",
      "Customer timeline updates",
      "Analytics update",
    ],
    screens: [
      "Editorial storefront with product photography",
      "Mobile-first checkout and tracking",
      "Admin analytics with order drawer",
      "Rider task list with delivery confirmation",
    ],
    stack:
      "Next.js · React Native or Flutter · NestJS or FastAPI · PostgreSQL · WebSocket/SSE · test payments",
    architecture: [
      { title: "Storefront + admin", body: "Next.js" },
      { title: "Rider app", body: "React Native or Flutter" },
      { title: "API", body: "NestJS or FastAPI" },
      { title: "PostgreSQL", body: "Orders, stock, riders" },
      { title: "Live updates", body: "WebSocket or SSE" },
    ],
    tests: [
      "Complete one order across all three apps",
      "Overselling is prevented",
      "Only allowed status changes go through",
      "Rider and admin permissions enforced",
      "Test payments only",
      "Cancellation returns stock",
    ],
    next: "Route batching for riders and a loyalty programme, once the core order flow is proven.",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
