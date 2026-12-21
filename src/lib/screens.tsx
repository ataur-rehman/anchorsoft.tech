import { LedgerAsk, LedgerDocuments, LedgerReview, MarketOps, MarketRider, MarketStore } from "@/components/product-screens";
import type { Screen } from "@/components/screen-gallery";
import type { ProductSlug } from "./products";

/** Product screens per product: Relay from its design boards, the others drawn in code. */
export const productScreens: Record<ProductSlug, { url: string; screens: Screen[] }> = {
  relay: {
    url: "relay.app/overview",
    screens: [
      { label: "Overview", src: "/work/relay/overview.webp" },
      { label: "Pipeline", src: "/work/relay/pipeline.webp" },
      { label: "Inbox", src: "/work/relay/inbox.webp" },
      { label: "Lead and AI score", src: "/work/relay/lead.webp" },
      { label: "Calendar", src: "/work/relay/calendar.webp" },
      { label: "Workflow run", src: "/work/relay/workflow-run.webp" },
      { label: "AI agent setup", src: "/work/relay/ai-agent.webp" },
      { label: "Website form", src: "/work/relay/inquiry-form.webp" },
    ],
  },
  ledgerlens: {
    url: "ledgerlens.app/review",
    screens: [
      { label: "Review and approve", node: <LedgerReview /> },
      { label: "Ask with citations", node: <LedgerAsk /> },
      { label: "Documents", node: <LedgerDocuments /> },
    ],
  },
  marketflow: {
    url: "marketflow.app/orders",
    screens: [
      { label: "Storefront", node: <MarketStore /> },
      { label: "Operations", node: <MarketOps /> },
      { label: "Rider and tracking", node: <MarketRider /> },
    ],
  },
};
