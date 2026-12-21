import type { ProductSlug } from "@/lib/products";

/** The illustrative product screen at the top of each case study. */
export function DemoPanel({ slug }: { slug: ProductSlug }) {
  if (slug === "relay") return <RelayDemo />;
  if (slug === "ledgerlens") return <LedgerDemo />;
  return <MarketDemo />;
}

const Stat = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-[14px] bg-white p-3">
    <span className="text-[13px] text-graphite">{label}</span>
    <div className="text-[28px] font-medium">{value}</div>
  </div>
);

function RelayDemo() {
  const cols: [string, [string, string, boolean?][]][] = [
    ["New", [["Studio North", "Website inquiry"], ["Harbor Dental", "Chat widget"]]],
    ["Qualified", [["Cedar Realty", "AI score 92", true], ["Atlas Co.", "Pricing question"]]],
    ["Follow-up", [["Pine Legal", "Draft awaiting approval"]]],
    ["Booked", [["Oak Advisory", "Tue 10:00"]]],
  ];
  return (
    <div className="grid h-full grid-cols-1 gap-4 md:grid-cols-[170px_minmax(0,1fr)]">
      <div className="hidden flex-col gap-1.5 text-sm text-graphite md:flex">
        <b className="mb-2 font-semibold text-ink">Relay</b>
        <span className="px-2.5">Overview</span>
        <span className="rounded-[10px] bg-white px-2.5 py-2 font-semibold text-relay">Pipeline</span>
        <span className="px-2.5">Inbox</span>
        <span className="px-2.5">Automations</span>
        <span className="px-2.5">AI agent</span>
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        <div className="grid grid-cols-3 gap-2.5">
          <Stat label="New leads" value="128" />
          <Stat label="Qualified" value="42" />
          <Stat label="Meetings" value="18" />
        </div>
        <div className="flex-1 overflow-x-auto">
          <div className="grid h-full min-w-[520px] grid-cols-4 gap-2.5">
            {cols.map(([name, cards]) => (
              <div key={name} className="flex flex-col gap-2 rounded-[14px] bg-sand p-2.5">
                <span className="text-[13px] text-graphite">{name}</span>
                {cards.map(([t, s, hot]) => (
                  <div key={t} className={`rounded-[10px] bg-white p-2.5 text-[13px] ${hot ? "shadow-[0_0_0_2px_#4f46e5]" : ""}`}>
                    <b className="font-semibold">{t}</b>
                    <br />
                    <span className={hot ? "text-relay" : "text-graphite"}>{s}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LedgerDemo() {
  return (
    <div className="grid h-full grid-cols-1 gap-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="flex flex-col gap-2.5 rounded-2xl bg-white p-[22px] text-sm">
        <div className="flex justify-between">
          <b className="font-bold tracking-[.04em]">INVOICE</b>
          <span className="text-graphite">#024</span>
        </div>
        <span className="self-start rounded-md bg-teal/15 px-1.5 py-0.5 font-semibold text-teal-ink">Northstar Supplies</span>
        <span className="h-[7px] rounded bg-sand" />
        <span className="h-[7px] w-4/5 rounded bg-sand" />
        <span className="h-[7px] w-3/5 rounded bg-sand" />
        <div className="mt-auto flex flex-col gap-1.5 border-t border-sand pt-2.5">
          <div className="flex justify-between"><span>Subtotal</span><span>$1,200</span></div>
          <div className="flex justify-between rounded-md bg-coral/12 px-1.5 py-0.5"><span>Tax</span><span>$96</span></div>
          <div className="flex justify-between rounded-md bg-teal/15 px-1.5 py-0.5 font-semibold"><span>Total</span><span>$1,296</span></div>
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-col gap-2 rounded-2xl bg-white p-4 text-sm">
          <b className="font-semibold">Extracted fields</b>
          <div className="flex justify-between font-mono text-[13px]"><span className="text-graphite">vendor</span><span>Northstar</span></div>
          <div className="flex justify-between font-mono text-[13px]"><span className="text-graphite">amount</span><span>$1,296</span></div>
          <div className="flex justify-between font-mono text-[13px] text-rust"><span>tax category</span><span>review</span></div>
          <div className="mt-1 flex gap-2">
            <span className="rounded-full bg-ledger px-3.5 py-2 font-medium text-white">Approve</span>
            <span className="rounded-full border border-stone px-3.5 py-2">Edit</span>
          </div>
        </div>
        <div className="flex flex-col gap-2 rounded-2xl bg-white p-4 text-sm">
          <span className="text-graphite">What is the invoice total?</span>
          <span>
            <b className="font-semibold">$1,296</b> · <span className="text-teal-ink underline">Invoice 024, page 1</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function MarketDemo() {
  return (
    <div className="grid h-full grid-cols-1 gap-4 md:grid-cols-[minmax(0,1.3fr)_220px]">
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2.5">
          <Stat label="Orders" value="48" />
          <Stat label="Revenue" value="$840" />
          <Stat label="In transit" value="9" />
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            ["Apples", "$3.20 / kg"],
            ["Avocado", "$1.10 each"],
            ["Milk", "$2.40 / L"],
          ].map(([n, p]) => (
            <div key={n} className="flex flex-col gap-1.5 rounded-[14px] bg-white p-2.5">
              <div className="h-16 rounded-[10px] bg-[#e7efe9]" />
              <b className="text-[13px] font-semibold">{n}</b>
              <span className="text-[13px] text-graphite">{p}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2.5 rounded-[26px] bg-ink p-3.5 text-[13px] text-white">
        <span className="text-muted">Rider app</span>
        <b className="text-base font-semibold">Order #1042</b>
        <span className="text-muted">2 bags · 1.8 km</span>
        <div className="relative h-[70px] rounded-xl bg-[#1f2a24]">
          <span className="absolute top-[60%] left-[20%] size-2.5 rounded-full bg-[#6fe0a4]" />
          <span className="absolute top-1/4 left-[70%] size-2.5 rounded-full bg-coral" />
        </div>
        <span className="mt-auto rounded-full bg-market p-2.5 text-center font-semibold">Mark delivered</span>
      </div>
    </div>
  );
}
