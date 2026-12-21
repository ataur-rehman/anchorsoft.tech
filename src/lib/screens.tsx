import { MarketOps, MarketRider, MarketStore } from "@/components/product-screens";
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
    url: "ledgerlens.app/review-queue",
    screens: [
      { label: "Landing page", src: "/work/ledgerlens/landing.webp" },
      { label: "Overview", src: "/work/ledgerlens/overview.webp" },
      { label: "Review queue", src: "/work/ledgerlens/review-queue.webp" },
      { label: "Evidence review", src: "/work/ledgerlens/evidence-mismatch.webp" },
      { label: "Corrected and ready", src: "/work/ledgerlens/evidence-corrected.webp" },
      { label: "AI assistant", src: "/work/ledgerlens/ai-assistant.webp" },
      { label: "Search", src: "/work/ledgerlens/search.webp" },
      { label: "Audit history", src: "/work/ledgerlens/audit.webp" },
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
